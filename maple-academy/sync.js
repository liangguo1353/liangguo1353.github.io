import {validateBucket} from './legacy.js?v=g1'

export const courseKeys = Object.freeze({
  'maple.math.on6.v2': 'math6', 'maple.math.on7.v2': 'math7',
  'maple.math.on8.v2': 'math8', 'maple.senior.1': 'senior',
  'maple.math.preferences': 'preferences'
})
export const buckets = Object.freeze(Object.values(courseKeys))
function check(ok) { if (!ok) throw new TypeError('Invalid state') }
const between = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi
const equivalent = (a,b) => JSON.stringify(a, ordered) === JSON.stringify(b, ordered)
function ordered(_,value) {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(Object.keys(value).sort().map(k=>[k,value[k]])) : value
}

// The file importer intentionally ignores markup and volatile exercise data.
// Native saves can additionally replay a seeded round from the local question bank.
export function nativePayload(bucket, data) {
  const clean = validateBucket(bucket,data)
  for (const [id,rec] of Object.entries(clean.records || {})) {
    if (id==='t') continue
    const src = data.records[id]
    for (const [j,values] of Object.entries(src.params || {})) {
      if (/^\d$/.test(j) && Array.isArray(values) && values.length<=16 && values.every(Number.isFinite))
        rec.params[j] = [...values] // Bounds are checked against actual controls by loadGrade.
    }
    const q=src.quiz || src.resumeRound
    if (q && between(q.seed,0,4294967295) && between(q.i,0,4) &&
        between(q.hints,0,2) && between(q.mistakes,0,Number.MAX_SAFE_INTEGER) &&
        typeof q.solved==='boolean' && typeof q.draft==='string') {
      const {seed,i,hints,mistakes,solved,draft}=q
      rec.resumeRound={seed,i,hints,mistakes,solved,draft:draft.slice(0,64)}
    }
  }
  return clean
}

export class Replica {
  constructor({api=null, learner='guest', storage, notify=()=>{}}) {
    check(typeof learner==='string' && learner.length>0)
    check(!api || (typeof api.owner==='string' && api.owner && api.owner!=='guest' && learner!=='guest'))
    this.api=api
    this.learner=learner
    this.storage=storage
    this.notify=notify
    this.prefix='maple.academy.1/'+[api?.owner || 'guest', learner].map(encodeURIComponent).join('/')+'/'
    this.rows=new Map()
    this.conflicts=new Map()
    this.skipped=new Set()
    this.savedGuest=new Map()
    this.staleGuest=new Set()
    this.closed=false
    this.failed=false
    this.unstored=new Set()
    for(const key of buckets) {
      const str=storage.getItem(this.prefix+key)
      if(!api)this.savedGuest.set(key,str)
      if(str===null) continue
      const {revision,payload,createOnly=false}=JSON.parse(str)
      check(between(revision,0,2147483647) && typeof createOnly==='boolean')
      check(!createOnly || (api && revision===0))
      this.rows.set(key,{revision,payload:nativePayload(key,payload),dirty:!!api,createOnly})
    }
  }
  get importing(){return [...this.rows.values()].some(row=>row.createOnly)}
  get pending(){return [...this.rows.values()].some(v=>v.dirty)}
  get data(){return Object.fromEntries([...this.rows].map(([k,row])=>[k,row.payload]))}
  remember(key,row) {
    if(this.closed) return
    this.rows.set(key,row)
    try {
      // Guests persist locally. Family sessions only journal unsent changes in this tab.
      if(!this.api || row.dirty) {
        const content=JSON.stringify({revision:row.revision,payload:row.payload,createOnly:!!row.createOnly})
        // Guest localStorage has no atomic compare-and-set. Stop on a known
        // stale snapshot; keep this tab's work in memory for an explicit export.
        if(!this.api && this.savedGuest.get(key)!==this.storage.getItem(this.prefix+key)){
          this.staleGuest.add(key)
          throw new Error('Guest progress changed in another tab')
        }
        this.storage.setItem(this.prefix+key,content)
        if(!this.api)this.savedGuest.set(key,content)
      } else this.storage.removeItem(this.prefix+key)
      this.unstored.delete(key)
    } catch { this.unstored.add(key) }
    this.notify(this)
  }
  write(key,value) {
    check(!this.closed)
    const payload=nativePayload(key,value)
    const old=this.rows.get(key)
    if(old && equivalent(old.payload,payload) && !this.unstored.has(key))return
    check(!old?.createOnly)
    this.remember(key,{revision:old?.revision || 0,payload,dirty:!!this.api})
    if(this.unstored.has(key))throw new Error('Storage unavailable')
  }
  importEmpty(selected) {
    const entries=Object.entries(selected)
    check(entries.length && !this.closed)
    const checked=entries.map(([key,value])=>{
      check(!this.rows.has(key))
      return [key,validateBucket(key,value)]
    })
    // Reserve every empty destination in local storage first. No network
    // action or in-memory publication until the complete selection fits.
    const created=new Map()
    try {
      for(const [key,payload] of checked) {
        const path=this.prefix+key
        check(this.storage.getItem(path)===null)
        const content=JSON.stringify({revision:0,payload,createOnly:!!this.api})
        this.storage.setItem(path,content)
        created.set(path,content)
      }
    } catch(e) {
      let incomplete=false
      for(const [path,content] of created)try{
        if(this.storage.getItem(path)===content)this.storage.removeItem(path)
        else incomplete=true
      }catch{incomplete=true}
      throw Object.assign(new Error('Import stopped'),{code:incomplete?'IMPORT_PARTIAL':'IMPORT_STOPPED',cause:e})
    }
    for(const [key,payload] of checked){
      if(!this.api)this.savedGuest.set(key,created.get(this.prefix+key))
      this.rows.set(key,{revision:0,payload,dirty:!!this.api,createOnly:!!this.api})
    }
    this.notify(this)
  }
  compare(key,remote) {
    const here=this.rows.get(key)
    if(here && here.revision>remote.revision)throw new Error('Remote revision went backwards')
    if(here?.dirty && !equivalent(here.payload,remote.payload)){
      if(!here.createOnly){
        if(here.revision!==remote.revision)this.conflicts.set(key,remote)
        return
      }
      // Imports never become updates. A competing writer keeps the row.
      this.skipped.add(key)
    }
    this.conflicts.delete(key)
    this.remember(key,remote)
  }
  validated(entries) {
    check(Array.isArray(entries) && entries.length<=buckets.length)
    const next=new Map()
    for(const entry of entries) {
      const {bucket:key,revision,payload}=entry
      check(entry.learner_id===this.learner && !next.has(key) && between(revision,1,2147483647))
      next.set(key,{revision,payload:nativePayload(key,payload),dirty:false})
    }
    return next
  }
  reconcile(entries) {
    check(!this.closed)
    const next=this.validated(entries)
    for(const [key,here] of this.rows) {
      if(here.revision>(next.get(key)?.revision??0))throw new Error('Remote record missing or stale')
    }
    for(const [key,remote] of next)this.compare(key,remote)
  }
  resolve(key,choice) {
    const other=this.conflicts.get(key)
    check(!this.closed && other && !this.rows.get(key)?.createOnly && ['device','remote'].includes(choice))
    this.conflicts.delete(key)
    this.remember(key,choice==='remote'?other:{...this.rows.get(key),revision:other.revision,dirty:true})
  }
  async send() {
    for(const [key,row] of this.rows) {
      if(this.closed || !row.dirty || this.conflicts.has(key))continue
      try {
        const result=await this.api.save(this.learner,key,row.revision,row.payload)
        if(this.closed)return
        check(result?.learner_id===this.learner && result.bucket===key && result.revision===row.revision+1)
        const current=this.rows.get(key)
        // A newer keystroke must remain queued even if the older request just succeeded.
        this.remember(key,{...current,revision:result.revision,dirty:current!==row,createOnly:false})
      } catch(e) {
        if(this.closed)return
        // 40001 is a retryable transaction abort, not an application-level decision.
        if(e.code!=='PT409' || e.status!==409)throw e
        // Read only the conflicting bucket while a course is open. Other snapshots
        // must not advance underneath an active course's in-memory view.
        const list=await this.api.read(this.learner)
        if(this.closed)return
        const remote=this.validated(list).get(key)
        check(remote && remote.revision>row.revision)
        this.compare(key,remote)
      }
    }
  }
  sync(pull=false) {
    if(!this.api || this.closed)return Promise.resolve()
    const next=async()=>{
      if(this.closed)return
      this.busy=true
      this.notify(this)
      try{
        if(pull) {
          const entries=await this.api.read(this.learner)
          if(this.closed)return
          this.reconcile(entries)
        }
        await this.send()
        this.failed=false
      }catch(e){
        this.failed=true
        throw e
      }finally{
        this.busy=false
        if(!this.closed)this.notify(this)
      }
    }
    this.queue=(this.queue||Promise.resolve()).then(next,next)
    return this.queue
  }
  close(discard=false) {
    this.closed=true
    this.rows.clear()
    this.conflicts.clear()
    this.skipped.clear()
    this.staleGuest.clear()
    this.savedGuest.clear()
    let cleared=true
    if(discard && this.api)for(const key of buckets) {
      try{this.storage.removeItem(this.prefix+key)}catch{cleared=false}
    }
    return cleared
  }
}
