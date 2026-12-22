// Supabase Google PKCE. Never persist access, provider or refresh tokens.
// Only the initiating tab keeps the single-use verifier during the redirect.
const site='https://liangguo1353.github.io/maple-academy/'
const lifetime=10*60*1000
const encode=bytes=>btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
const error=code=>Object.assign(new Error('Google sign-in could not finish'),{code})
const validCode=s=>typeof s==='string' && /^[a-zA-Z0-9_-]{20,256}$/.test(s)
export function googleLogin(auth,config,env=window){
  const project=config.url
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(project))throw error('GOOGLE_CONFIG')
  const {location,history}=env
  const here=location.origin+location.pathname
  const target=here===site||here===site+'index.html'
  const params=new URLSearchParams(location.search)
  const bad=params.has('error')||params.has('error_code')||params.has('error_description')||
    /(?:^#|[&])(?:access_token|refresh_token|error|error_code|provider_token)=/.test(location.hash)
  const callback=bad||params.has('code')
  if(callback&&target)history.replaceState(null,'',site)
  const storageKey='maple.academy.pkce.v1/'+project
  const supported=target && env.top===env && !!env.crypto?.subtle
  let used=false,departing=false
  return {
    callback,supported,
    async begin(consent){
      if(!supported||consent!==true||departing)throw error('GOOGLE_CONSENT')
      departing=true
      try{
        const status=await auth.googleStatus()
        if(!status.enabled||!status.signup)throw error('GOOGLE_WAIT')
        const verifier=encode(env.crypto.getRandomValues(new Uint8Array(32)))
        const digest=await env.crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))
        const url=new URL('/auth/v1/authorize',project)
        url.searchParams.set('provider','google')
        url.searchParams.set('redirect_to',site)
        url.searchParams.set('code_challenge',encode(new Uint8Array(digest)))
        url.searchParams.set('code_challenge_method','s256')
        url.searchParams.set('prompt','select_account')
        env.sessionStorage.setItem(storageKey,JSON.stringify({verifier,issued:Date.now()}))
        location.assign(url.href)
      }catch(e){
        departing=false
        try{env.sessionStorage.removeItem(storageKey)}catch{}
        throw e
      }
    },
    returned(){
      departing=false
      try{env.sessionStorage.removeItem(storageKey)}catch{}
    },
    async finish(){
      if(used||!callback||!supported)throw error('GOOGLE_RESTART')
      used=true
      const raw=env.sessionStorage.getItem(storageKey)
      env.sessionStorage.removeItem(storageKey)
      if(bad)throw error('GOOGLE_CANCELLED')
      if(!raw||params.getAll('code').length!==1||!validCode(params.get('code')))throw error('GOOGLE_RESTART')
      let proof
      try{proof=JSON.parse(raw)}catch{throw error('GOOGLE_RESTART')}
      const age=Date.now()-proof?.issued
      if(!Number.isSafeInteger(proof?.issued)||age<0||age>=lifetime||
         typeof proof?.verifier!=='string'||!(/^[A-Za-z0-9_-]{43}$/).test(proof.verifier))throw error('GOOGLE_RESTART')
      return auth.exchangeGoogle(params.get('code'),proof.verifier)
    }
  }
}
