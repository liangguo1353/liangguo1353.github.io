async function send(request,url,method,headers,body,lifetime) {
  const timeout=AbortSignal.timeout(12000)
  const response=await request(url,{
    method,headers:{'Content-Type':'application/json',...headers},
    body:body===undefined?undefined:JSON.stringify(body),
    credentials:'omit',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer',
    signal:lifetime && AbortSignal.any ? AbortSignal.any([lifetime,timeout]) : timeout
  })
  const text=await response.text()
  let data=null
  if(text)try{data=JSON.parse(text)}catch{
    if(response.ok)throw Object.assign(new Error('Invalid service response'),{code:'INVALID_RESPONSE'})
  }
  if(!response.ok)throw Object.assign(new Error('Service request failed'),{
    status:response.status,code:data?.code
  })
  return data
}
const uuid=value=>typeof value==='string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value)
const nickname=value=>typeof value==='string' && !!value && value.trim()===value &&
  [...value].length<=32 && !/\p{Cc}/u.test(value)
const bucketNames=new Set(['math6','math7','math8','preferences','senior'])
const record=value=>value!==null && typeof value==='object' && !Array.isArray(value)
const revision=n=>Number.isInteger(n) && n>=1 && n<=2147483647
const timestamp=s=>typeof s==='string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(s) &&
  Number.isFinite(Date.parse(s))
const authError=message=>Object.assign(new Error(message),{status:401})
function valid(ok){
  if(!ok)throw Object.assign(new Error('Invalid service response'),{code:'INVALID_RESPONSE'})
}
function googleIdentity(who){
  const meta=who.app_metadata
  return timestamp(who.email_confirmed_at) && /^[^\s@]+@[^\s@]+$/.test(who.email) &&
    record(meta) && (meta.provider==='google' ||
      (Array.isArray(meta.providers) && meta.providers.includes('google')))
}
function credentials(data,address,owner,google){
  const who=data?.user
  const token=s=>typeof s==='string' && /^[\x21-\x7e]+$/.test(s)
  if(!uuid(who?.id) || (owner && who.id!==owner) ||
     who.role!=='authenticated' || who.is_anonymous!==false ||
     typeof who.email!=='string' || !address || who.email.trim().toLowerCase()!==address ||
     (google && !googleIdentity(who)) ||
     !token(data.access_token) || !token(data.refresh_token) ||
     (data.expires_at!==undefined && (!Number.isSafeInteger(data.expires_at)||data.expires_at<=0)))
    throw authError(owner?'Session expired':'No verified identity')
  return {access:data.access_token,refresh:data.refresh_token,expires:data.expires_at}
}
function profileRows(rows){
  valid(Array.isArray(rows))
  const ids=new Set(),names=new Set()
  return rows.map(item=>{
    valid(record(item) && uuid(item.id) && nickname(item.nickname) &&
      !ids.has(item.id) && !names.has(item.nickname))
    ids.add(item.id)
    names.add(item.nickname)
    return {id:item.id,nickname:item.nickname}
  })
}
function receipt(row,learner){
  valid(record(row) && row.learner_id===learner && bucketNames.has(row.bucket) &&
    revision(row.revision) && timestamp(row.updated_at))
  const {learner_id,bucket,revision:version,updated_at}=row
  return {learner_id,bucket,revision:version,updated_at}
}

export function supabaseAuth(config,request=fetch) {
  const {mode,url,publishableKey}=config
  if(mode!=='supabase' || typeof url!=='string' || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) ||
      typeof publishableKey!=='string' || !/^sb_publishable_[\w-]+$/.test(publishableKey))throw new Error('Configuration disabled')
  const call=(path,body,access,extra={},signal)=>send(request,url+path,body===undefined?'GET':'POST',
    {apikey:publishableKey,...(access?{Authorization:'Bearer '+access}:{}),...extra},body,signal)
  function exchange(code,verifier){
    valid(typeof code==='string' && /^[a-zA-Z0-9_-]{20,256}$/.test(code) &&
      typeof verifier==='string' && /^[a-zA-Z0-9_-]{43}$/.test(verifier))
    return call('/auth/v1/token?grant_type=pkce',{auth_code:code,code_verifier:verifier})
  }
  return {
    async googleStatus(){
      const settings=await call('/auth/v1/settings')
      valid(record(settings) && record(settings.external) &&
        typeof settings.external.google==='boolean' && typeof settings.disable_signup==='boolean')
      return {enabled:settings.external.google,signup:!settings.disable_signup}
    },
    async exchangeGoogle(code,verifier){
      const initial=await exchange(code,verifier)
      return open(initial?.user?.email,initial,true)
    },
  }
  function open(email,initial,google=false){
      const address=typeof email==='string'?email.trim().toLowerCase():''
      const session=credentials(initial,address,undefined,google)
      // Keep the raw OAuth response, including provider tokens, outside the session closure.
      return family(address,initial.user.id,session,google)
  }
  function family(address,owner,session,google){
      const lifetime=new AbortController()
      let refreshing=null, members=new Set(), profileQueue=Promise.resolve()

      function invalidate(){
        session=null
        members.clear()
        lifetime.abort()
      }
      function check(learner){
        if(!session)throw authError('Signed out')
        if(learner!==undefined && (!uuid(learner)||!members.has(learner)))
          throw Object.assign(new Error('Profile unavailable'),{status:403,code:'42501'})
      }
      function renew(){
        check()
        if(!refreshing)refreshing=call('/auth/v1/token?grant_type=refresh_token',
          {refresh_token:session.refresh},undefined,{},lifetime.signal)
          .then(data=>{
            check()
            session=credentials(data,address,owner,google)
          }).catch(e=>{
            // A network failure may be retried. A rejected refresh token or
            // inconsistent identity requires an entirely new sign-in.
            if(!session)throw authError('Signed out')
            if([400,401,403].includes(e.status) || e.code==='INVALID_RESPONSE'){
              invalidate()
              throw authError('Session expired')
            }
            throw e
          }).finally(()=>{refreshing=null})
        return refreshing
      }
      async function rest(path,body,extra,learner){
        check(learner)
        if(refreshing || (session.expires && session.expires*1000<Date.now()+60000))await renew()
        for(let attempt=0;attempt<2;attempt++){
          check(learner)
          const access=session.access
          try{
            const result=await call('/rest/v1/'+path,body,access,extra,lifetime.signal)
            if(refreshing)await refreshing
            check(learner)
            return result
          }catch(e){
            check(learner)
            if(e.status!==401)throw e
            if(attempt){
              if(session.access===access)invalidate()
              throw e
            }
            if(session.access===access)await renew()
          }
        }
      }
      // Avoid a slow list response removing a newly created learner.
      function profiles(job){
        const pending=profileQueue.then(()=>{check();return job()})
        profileQueue=pending.catch(()=>{})
        return pending
      }
      return Object.freeze({
        owner:url+'/'+owner,
        list:()=>profiles(async()=>{
          try{
            const rows=profileRows(await rest('learners?select=id,nickname&order=id.asc'))
            check()
            members=new Set(rows.map(item=>item.id))
            return rows
          }catch(e){
            if(e.code==='INVALID_RESPONSE')members.clear()
            throw e
          }
        }),
        create:name=>profiles(async()=>{
          if(!nickname(name))throw new TypeError('Invalid nickname')
          const rows=profileRows(await rest('learners?select=id,nickname',{nickname:name},{Prefer:'return=representation'}))
          check()
          valid(rows.length===1 && rows[0].nickname===name && !members.has(rows[0].id))
          members.add(rows[0].id)
          return rows[0]
        }),
        async read(learner){
          check(learner??null)
          const rows=await rest('progress?select=learner_id,bucket,revision,payload,updated_at&learner_id=eq.'+learner,undefined,{},learner)
          check(learner)
          valid(Array.isArray(rows) && rows.length<=bucketNames.size)
          const seen=new Set()
          return rows.map(row=>{
            const meta=receipt(row,learner)
            valid(!seen.has(row.bucket) && record(row.payload))
            seen.add(row.bucket)
            return {...meta,payload:row.payload}
          })
        },
        async save(learner,bucket,expected,payload){
          check(learner??null)
          if(!bucketNames.has(bucket) || !Number.isInteger(expected) || !revision(expected+1) || !record(payload))
            throw new TypeError('Invalid progress request')
          const row=await rest('rpc/save_progress',{
            p_learner_id:learner,p_bucket:bucket,p_expected:expected,p_payload:payload
          },{},learner)
          check(learner)
          const meta=receipt(row,learner)
          valid(meta.bucket===bucket && meta.revision===expected+1)
          return meta
        },
        async logout(){
          // Stop pending operations immediately. No successful callback may
          // reopen this session, even if remote revocation fails.
          const access=session?.access
          invalidate()
          if(access)await call('/auth/v1/logout?scope=local',{},access)
        }
      })
  }
}
