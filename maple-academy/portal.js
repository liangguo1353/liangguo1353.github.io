import {googleLogin} from './google.js?v=g1'
import {config} from './config.js?v=g1'
import {supabaseAuth} from './backend.js?v=g1'
import {Replica,courseKeys} from './sync.js?v=g1'
import {readLegacy,parseLegacy,encodeLegacy} from './legacy.js?v=g1'

const $=sel=>document.querySelector(sel)
const sheet=$('#sheet'), home=$('#home'), topbar=$('#top'), room=$('#classroom')
const guestOnly=config.mode==='guest'
const esc=str=>String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
 star:'m12 2 3 6.4 7 1-5.1 5 1.3 7L12 18l-6.2 3.4 1.3-7L2 9.4l7-1Z',
 arrow:'M4 12h15m-6-6 6 6-6 6', exit:'M20 12H5m6-6-6 6 6 6',
 file:'M4 4h7l3 3h6v14H4zM8 11h8m-8 5h6',
 cloud:'M7 19a5 5 0 1 1 0-10 6 6 0 0 1 12 2 4 4 0 0 1-1 8h-2m-4 2V11l-3 3m3-3 3 3',
 sync:'M3 10a9 9 0 0 1 15-5l2 2m0-5v5h-5M21 14a9 9 0 0 1-15 5l-2-2m0 5v-5h5',
 close:'M5 5l14 14M5 19 19 5',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
}
const icon=name=>`<svg class="icon ${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
const button=(act,text,cls='',symbol='')=>`<button type="button" class="${cls}" data-act="${act}">${symbol?icon(symbol):''}${text}</button>`
const sub=text=>`<p class="sub">${text}</p>`
let google=null
let en=true, api=null, profiles=[], profile=null, replica, auth, guest, transfer=null
let queued, popTimer, busy=false, invalid=false, waitingEmail=''
const lang=(english,chinese)=>en?english:chinese
const who=()=>profile?.nickname || lang('Guest','访客')
const gradeName=n=>lang('Grade '+n,n+' 年级')
const sectionName=key=>key==='preferences'?lang('Math settings','数学偏好'):key==='senior'?gradeName(12):gradeName(key.slice(-1))
const stars=entry=>entry?.stars?.length??Object.values(entry?.records || {}).reduce((sum,r)=>sum+r.stars,0)
function details(key,row){
  if(key==='preferences')return gradeName(row.grade)
  if(key==='senior')return lang(`${row.stars.length} stars · ${row.wrong.length} to review · ${Object.keys(row.notes).length} notes`,`${row.stars.length} 颗星 · ${row.wrong.length} 道错题 · ${Object.keys(row.notes).length} 份笔记`)
  return lang(`${stars(row)} stars · ${Object.values(row.records).filter(r=>r.seen).length} activities opened`,`${stars(row)} 颗星 · 已打开 ${Object.values(row.records).filter(r=>r.seen).length} 项活动`)
}
function toast(text){
  const node=$('#toast')
  clearTimeout(popTimer)
  node.textContent=text
  node.hidden=false
  popTimer=setTimeout(()=>node.hidden=true,5000)
}
function report(text){
  if(sheet.open)$('#feedback').textContent=text
  else toast(text)
}
function modal(title,body){
  transfer=null
  $('#toast').hidden=true
  sheet.innerHTML=`<div class="line"><h2 id="sheetTitle">${title}</h2><button type="button" aria-label="${lang('Close','关闭')}" data-act="close">${icon('close')}</button></div>${body}<div id="feedback" role="alert"></div>`
  if(!sheet.open)sheet.showModal()
  sheet.scrollTop=0
  sheet.querySelector('input:not([type=file]),select,button:not([data-act=close])')?.focus()
}
function status(r){
  if(r.staleGuest.size)return lang('Guest copy changed · export before reloading','访客副本已变更 · 请先导出再刷新')
  if(invalid||r.unstored.size)return lang('Save failed · check storage','保存失败 · 检查存储')
  if(r.conflicts.size)return lang('Review versions','选择进度版本')
  if(r.busy)return lang('Syncing…','同步中…')
  if(r.failed)return lang('Sync paused · retry','同步暂停 · 重试')
  if(r.importing)return lang('Finishing import','正在完成迁移')
  if(r.pending)return lang('Waiting to sync','待同步')
  if(!api)return lang('Saved on this device','保存在本机')
  return lang('Up to date','同步完成')
}
function notify(r){
  if(r!==replica)return
  for(const node of document.querySelectorAll('[data-status]')){
    node.classList.toggle('warning',!!(r.failed||r.conflicts.size||r.unstored.size||invalid))
    node.textContent=status(r)
  }
}
function showSkipped(r){
  if(!r.skipped.size)return false
  const names=[...r.skipped].map(sectionName).join(' · ')
  toast(lang('Kept the existing synced records for ','已保留另一设备先保存的进度，跳过 ')+names)
  r.skipped.clear()
  return true
}
function render(){
  home.hidden=topbar.hidden=false
  room.hidden=true
  document.documentElement.lang=en?'en-CA':'zh-Hans'
  const data=replica.data, math=[6,7,8].reduce((s,n)=>s+stars(data['math'+n]),0), senior=stars(data.senior)
  const started=[6,7,8].some(n=>Object.values(data['math'+n]?.records||{}).some(r=>r.seen))
  const resume12=!!data.senior?.history.length
  topbar.innerHTML=`<div class="bar"><div class="hbox"><div class="brand"><img src="maple-math/art/maple.webp" alt="">Maple Academy</div></div><div class="hbox">${button('lang',lang('中文','English'),'','globe')}${api?button('profiles',lang('Profiles','档案'),'soft','user')+button('logout',lang('Sign out','退出')):guestOnly?button('transfer',lang('My saves','我的存档'),'soft','file'):button('login',config.login==='google'?lang('Sign in / Sign up','登录 / 注册'):lang('Sign in','登录'),'solid','user')}</div></div>`
  const course=(type,art,level,title,desc,tags,count,start)=>`
    <article class="card ${type}">
      <div class="art"><img src="${art}" alt=""><span>${level}</span></div>
      <div class="cardbody"><h2>${title}</h2><p>${desc}</p>
      <div class="tags">${tags.map(([k,v])=>button('open:'+k,v)).join('')}</div>
      <div class="line"><div class="hbox">${icon('star')} ${count} <span class="sub">${lang(count===1?'star':'stars','颗星')}</span></div>
      ${button('open:'+type,(start?lang('Continue','继续学习'):lang('Open map','打开地图'))+icon('arrow'),'solid')}</div></div>
    </article>`
  home.innerHTML=`<div class="hero"><div>
    <div class="eyebrow">${icon('book')} ${lang('My courses','我的课程')}</div>
    <h1 class="wrap">${api?lang('Welcome, ','欢迎，')+esc(who())+'!':lang('Where to today?','今天想去哪儿？')}</h1>
    <p>${api?lang('Pick up where you left off, or try a new subject.','从上次的进度继续，或者探索新学科。'):lang('Choose a course to start. Your guest progress stays on this device.','选择一门课开始吧。访客进度保存在本机。')}</p>
    </div><div class="score hbox">${icon('star')}<strong>${math+senior}</strong> ${lang('stars earned','颗星星')}</div></div>
    <section class="shelf">${course('math','maple-math/art/map.webp',lang('Grades 6–8','6 至 8 年级'),lang('Math Islands','数学群岛'),lang('Explore five islands with Maple. Try a hands-on lesson or listen to a math story.','跟着小枫探索五座岛，动手做实验，听数学故事。'),[6,7,8].map(n=>[n,gradeName(n)]),math,started)}
    ${course('senior','maple-12/art/islands.webp',gradeName(12),lang('Science & Mind','科学与心理'),lang('Study AP Psychology, Biology and Kinesiology with illustrated stories and quizzes.','通过图解、故事和练习，学习 AP 心理学、生物和运动机能学。'),[['p',lang('AP Psych','AP 心理学')],['b',lang('Biology','生物')],['k',lang('Kinesiology','运动机能学')]],senior,resume12)}</section>
    <section class="mast"><div class="hbox">${icon(api?'cloud':'file')}<div><strong class="wrap">${esc(who())}</strong><p data-status aria-live="polite"></p></div></div>
    <div class="actions">${api?button('sync',lang('Sync now','立即同步'),'outline','sync'):''}${button('transfer',lang('Import or export','导入或导出'),'outline','file')}</div></section>
    <p class="fine">${guestOnly?lang('This browser stores one guest profile. Export a copy before clearing your browser or moving to another device.','此浏览器共用一个访客档案。清除浏览数据或更换设备前，请先导出副本。'):lang('For families · Use a nickname for each learner.','家庭学习 · 请使用昵称建立档案。')}</p>
    <footer class="legal-links">${policies()}</footer>`
  notify(replica)
}
function mathRoute(data) {
  const preference=data.preferences?.grade
  const grade=[preference,6,7,8].find(n=>{
    const book=data['math'+n]
    return book?.records[book.last]?.seen
  })||preference||6
  const book=data['math'+grade],id=book?.last
  if(!book?.records[id]?.seen)return '#grade-'+grade
  const slug=id.startsWith('c')?'challenge-'+(Number(id[1])+1):grade===6 && id==='20'?'level-20-area':'level-'+(id==='t'?'20':id)
  return '#grade-'+grade+'/'+slug
}
function start(kind){
  if(replica.importing)return toast(lang('Finish the import with Sync now before opening a lesson.','请先点“立即同步”完成迁移，再进入课程。'))
  if(replica.conflicts.size)return conflictPanel()
  const current=replica
  const senior=['senior','p','b','k'].includes(kind)
  const data=current.data
  let lastLanguage=en
  const intro=senior?(kind==='senior'?(data.senior?.history.length?'#lesson/'+data.senior.last:''):'#course/'+kind):kind==='math'?mathRoute(data):'#grade-'+kind
  const allowed=key=>Object.hasOwn(courseKeys,key) && (senior===(courseKeys[key]==='senior'))
  const frame=document.createElement('iframe')
  window.mapleCourseStorage=Object.freeze({
    getItem(key) {
      if(!allowed(key)||current!==replica||!frame.isConnected)return null
      const value=current.data[courseKeys[key]]
      if((key==='maple.math.preferences'||senior) && (!value?.languageChosen || localStorage.getItem('maple.academy.lang')))
        return JSON.stringify({...value,en,languageChosen:true})
      return value?JSON.stringify(value):null
    },
    setItem(key,serialized){
      if(!allowed(key)||current!==replica||!frame.isConnected)throw new Error('Invalid course')
      try{
        const value=JSON.parse(serialized)
        current.write(courseKeys[key],value)
        if((senior || courseKeys[key]==='preferences') && value.languageChosen && value.en!==lastLanguage){
          lastLanguage=en=value.en
          localStorage.setItem('maple.academy.lang',en?'en':'zh')
        }
        invalid=false
      }catch(e){
        invalid=!current.unstored.has(courseKeys[key])
        if(!invalid)schedule(current)
        notify(current)
        throw e
      }
      schedule(current)
    }
  })
  home.hidden=topbar.hidden=true
  room.hidden=false
  $('#toolbar').innerHTML=button('back',lang('My courses','我的课程'),'','exit')+`<strong>${esc(who())}</strong><button type="button" data-act="sync">${icon('sync')}<span data-status aria-live="polite"></span></button>`
  notify(current)
  frame.title=senior?lang('Grade 12','十二年级'):lang('Math Islands','数学群岛')
  frame.src=(senior?'maple-12/':'maple-math/')+intro
  room.append(frame)
  window.scrollTo(0,0)
}
function schedule(current){
  if(!current.api||current.closed||!current.pending)return
  clearTimeout(queued)
  queued=setTimeout(()=>current.sync().catch(()=>notify(current)),650)
}
async function back(){
  clearTimeout(queued)
  room.querySelector('iframe')?.remove()
  delete window.mapleCourseStorage
  $('#toolbar').replaceChildren()
  render()
  home.focus()
  if(api)await refresh()
}
async function refresh(){
  clearTimeout(queued)
  const r=replica
  if(!r.api){notify(r);return}
  try{await r.sync(room.hidden)}
  finally{if(r===replica&&room.hidden)render()}
  if(r===replica && r.conflicts.size && room.hidden && !sheet.open)conflictPanel()
  return r===replica && showSkipped(r)
}
function conflictPanel(){
  const [key,remote]=replica.conflicts.entries().next().value||[]
  if(!key){sheet.close();return}
  const local=replica.rows.get(key)
  modal(lang('Choose a version','选择进度版本'),sub(esc(who())+' · '+sectionName(key))+
    sub(lang('Two devices changed this section. Review both versions. The one you choose replaces the other for this section only.','两台设备都改过这部分。核对两个版本后，选中的进度将替代另一份，仅影响这部分。'))+
    `<div class="block"><b>${lang('This device','本机')} · v${local.revision}</b>${sub(details(key,local.payload))}
    <b>${lang('Synced version','已同步版本')} · v${remote.revision}</b>${sub(details(key,remote.payload))}</div>
    ${exportOptions()}<div class="stack">${button('copyLocal',lang('Export a local copy','导出本机副本'),'outline')}${button('remote',lang('Use synced version','采用已同步版本'),'soft')}${button('device',lang('Keep this device’s version','保留本机版本'),'solid')}${button('leaveConflict',lang('Sign out without choosing','暂不选择，退出登录'))}</div>`)
}
function policies(){
  const suffix=en?'':'#zh'
  return `<a href="privacy/${suffix}" target="_blank" rel="noopener noreferrer">${lang('Privacy & deletion','隐私与删除')}</a><span aria-hidden="true"> · </span><a href="terms/${suffix}" target="_blank" rel="noopener noreferrer">${lang('Terms of use','使用条款')}</a>`
}
async function googlePanel(){
  const title=lang('Your family account','家庭账号')
  if(api||candidate)return
  if(!google?.supported)return modal(title,sub(lang('Open the official Maple Academy page in your browser to continue.','请在浏览器中打开枫叶学院正式首页。'))+button('close',lang('Continue as guest','继续访客学习'),'soft'))
  modal(title,sub(lang('Checking sign-in availability…','正在检查登录服务…')))
  const state=await auth.googleStatus().catch(()=>null)
  if(!sheet.open)return
  if(!state?.enabled||!state.signup){
    modal(title,sub(!state?lang('We could not reach the sign-in service. Check your connection and try again.','暂时无法连接登录服务，请检查网络后重试。'):lang('Google registration is not available yet. You can study now and save on this device. Later, import your guest work into your family account.','Google 注册尚未开放。现在可以先学习并保存在本机。之后可将访客记录导入家庭账号。'))+
      `<div class="stack">${button('close',lang('Continue as guest','继续访客学习'),'solid')}${button('login',lang('Check again','重新检查'),'outline')}</div><p class="legal-links">${policies()}</p>`)
    return
  }
  modal(title,
    sub(lang('New here? Your first Google sign-in creates a family account. Returning families can use the same Google account on any device.','第一次用 Google 登录将创建家庭账号。已有账号的家庭，请在其他设备使用同一个 Google 账号。'))+
    `<form id="google"><p class="account-note">${lang('Use nicknames for learners. Everyone sharing the account can see all profiles, progress and written answers. Guest work stays separate until you import it.','学生请用昵称。同一家庭账号可访问全部档案、进度和作答。访客记录仅在你手动导入后复制。')}</p>
    <label class="confirm-account"><input type="checkbox" name="adult" required autocomplete="off"><span>${lang('I am a parent, guardian or adult learner. I agree to the terms and understand how Maple Academy stores learning data.','我是家长、监护人或成年学习者。我同意使用条款，并了解枫叶学院如何保存学习数据。')}</span></label>
    <p class="legal-links">${policies()}</p>
    <button type="submit" class="google-button"><img src="g-logo.png" alt="" width="20" height="20">${lang('Continue with Google','使用 Google 继续')}</button>
    ${button('close',lang('Continue as guest','继续访客学习'),'guest-action')}</form>`)
}
function signIn(){return googlePanel()}
let candidate=null
async function chooseFamily(next){
  candidate=next
  try{
    profiles=await next.list()
    if(profiles.length===1)return await switchTo(profiles[0])
    chooseProfile()
  }catch(e){
    if(candidate===next){
      candidate=null
      profiles=[]
      await next.logout().catch(()=>{})
    }
    throw e
  }
}
function chooseProfile(){
  modal(lang('Who is learning?','谁在学习？'),sub(lang('Profiles in this family share one sign-in. Use nicknames only.','同一家庭共享登录账号。请仅使用昵称。'))+
    `<div class="stack">${profiles.map((p,i)=>button('profile:'+i,esc(p.nickname)+(p.id===profile?.id?' ✓':''),'soft wrap','user')).join('')}</div>
    <form id="create"><label>${lang('New learner nickname','新学生昵称')}<input name="nickname" maxlength="32" required autocomplete="off"></label><button class="solid">${lang('Add learner','添加档案')}</button></form>`)
}
async function switchTo(next){
  transfer=null
  const service=candidate||api
  if(!service || !profiles.some(p=>p===next))throw new Error('Select a current profile')
  const incoming=new Replica({api:service,learner:next.id,storage:sessionStorage,notify})
  try{await incoming.sync(true)}
  catch(e){incoming.close();throw e}
  if(replica!==guest)replica.close()
  api=service
  candidate=null
  replica=incoming
  profile=next
  invalid=false
  render()
  if(replica.conflicts.size)return conflictPanel()
  sheet.close()
  if(showSkipped(replica))return
  if(Object.keys(guest.data).length && !Object.keys(replica.data).length)
    toast(lang('Guest work is separate. Use Import or export to copy it.','访客记录单独保存，可通过“导入或导出”复制。'))
}
async function logout(){
  const old=api
  transfer=null
  waitingEmail=''
  $('#toolbar').replaceChildren()
  $('#toast').textContent=''
  $('#toast').hidden=true
  clearTimeout(queued)
  const cleared=replica.close(true)
  candidate=api=profile=null
  profiles=[]
  replica=guest
  invalid=false
  sheet.close()
  render()
  if(!cleared)toast(lang('Signed out. Close this tab to clear unsent local records.','已退出，请关闭此标签页以清除残留的未同步记录。'))
  try{await old.logout()}
  catch{toast(lang('Signed out here. The service could not confirm session revocation.','已退出本机，服务端尚未确认会话撤销。'))}
}
function noteChoice(data,name){
  if(!Object.keys(data.senior?.notes||{}).length)return ''
  return `<label class="row"><input type="checkbox" name="${name}" autocomplete="off"><span>${lang('Include private Grade 12 written answers','包含十二年级私人作答草稿')}</span></label>`
}
function exportOptions(){
  return noteChoice(replica.data,'exportNotes')
}
function transferPanel(){
  transfer=null
  modal(lang('Move progress','迁移学习进度'),sub(lang('Destination: ','导入到 ')+esc(who()))+
    sub(lang('Choose a source to preview. Originals stay on this device. Keep exported files private. Written answers are optional.','先选择来源预览。原记录保留在设备上。可选择是否包括作答草稿，请妥善保管导出文件。'))+
    `<div class="stack">${api?button('guest',lang('Copy guest progress','复制访客进度'),'soft'):''}
    ${button('old',lang('Look for old saves on this site','查找本站旧进度'),'outline')}
    <input type="file" id="file" accept="application/json,.json" hidden>
    ${button('file',lang('Choose a Maple JSON file','选择 Maple JSON 文件'),'outline','file')}</div>`+
    sub(lang('Moving from a different website? Export there first, in the original browser.','跨网站迁移时，请先在之前使用的浏览器和原网站导出。'))+
    `<div class="block">${exportOptions()}${button('copyLocal',lang('Export this profile','导出当前档案'),'soft','file')}</div>`)
}
function previewImport(data){
  if(!Object.keys(data).length)return report(lang('No records here. Try the original browser and site.','这里没有记录。请检查原浏览器和原网站。'))
  modal(lang('Check before importing','核对后导入'),sub(lang('Destination: ','导入到 ')+esc(who()))+
    sub(lang('A file cannot prove who earned this progress. Confirm the learner before copying.','文件无法证明进度归属。请先确认学生档案。'))+
    sub(lang('Only empty sections can be copied. Existing progress will be kept. Math rounds and most sliders will restart. Stars and review topics stay.','只复制空白分区。已有进度会保留。普通数学随机练习和大部分滑块会重置，星星和复习主题保留。'))+
    `<form id="import">${Object.entries(data).map(([key,value])=>{
      const taken=replica.rows.has(key)
      return `<label class="row"><input type="checkbox" name="part" value="${key}" ${taken?'disabled':'checked'}><span>${sectionName(key)}${taken?lang(' · Already in use',' · 已有记录'):''}<small>${details(key,value)}</small></span></label>`
    }).join('')}${replica.rows.has('senior')?'':noteChoice(data,'importNotes')}<label class="hbox"><input type="checkbox" name="consent" autocomplete="off" required>${lang('I have permission to copy these records to this profile.','我确认可以将这些记录复制到此档案。')}</label>
    <div class="actions"><button class="solid">${lang('Import selected','导入所选')}</button>${button('transfer',lang('Back','返回'))}</div></form>`)
  transfer={data,replica,owner:api?.owner,learner:replica.learner,form:sheet.querySelector('#import')}
}
function exportFile(){
  if(!Object.keys(replica.data).length)return report(lang('No progress to export yet.','暂无可导出的记录。'))
  const notes=sheet.querySelector('input[name="exportNotes"]')
  const include=notes?.checked===true
  if(notes)notes.checked=false
  const url=URL.createObjectURL(new Blob([encodeLegacy(replica.data,include)],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url
  a.download='Maple-progress.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
async function readyToLeave(){
  if(!replica.api)return true
  if(replica.pending)try{await replica.sync()}catch{}
  if(replica.conflicts.size){conflictPanel();return false}
  if(replica.pending||replica.unstored.size||invalid){
    modal(lang('You have unsaved work','还有未同步的记录'),sub(lang('Try syncing again before switching learners. Closing the tab can lose unsent changes. You can export a progress file first.','切换前请重试同步。关闭标签页可能丢失未发送的变更，可先导出进度。'))+
      `${exportOptions()}<div class="stack">${button('copyLocal',lang('Export this profile','导出当前档案'),'outline')}${button('retry',lang('Retry sync','重试同步'),'solid')}${button('discard',lang('Discard unsent changes and sign out','放弃未发送的变更并退出'))}</div>`)
    return false
  }
  return true
}
async function act(action){
  const [cmd,arg]=action.split(':')
  switch(cmd){
    case 'close':sheet.close();return
    case 'lang':
      en=!en
      localStorage.setItem('maple.academy.lang',en?'en':'zh')
      render()
      return
    case 'open':return start(arg)
    case 'login':return signIn()
    case 'profiles':
      if(!await readyToLeave())return
      profiles=await api.list()
      return chooseProfile()
    case 'profile':return switchTo(profiles[Number(arg)])
    case 'logout':if(await readyToLeave())return logout();return
    case 'leaveConflict':
      modal(lang('Sign out and discard local changes?', '退出并放弃未同步的改动？'),
        sub(lang('The synced copy will be kept. Export a local copy first if you need it.','已同步的版本会保留。若需要本机改动，请先导出副本。'))+
        exportOptions()+button('copyLocal',lang('Export first','先导出'),'outline')+
        button('discard',lang('Discard and sign out','放弃并退出'),'solid'))
      return
    case 'discard':return logout()
    case 'back':return back()
    case 'retry':sheet.close();return refresh()
    case 'sync':
      if(guestOnly)return toast(lang('Progress stays in this browser. Go to My courses to export a copy.','记录保存在此浏览器。可返回“我的课程”导出副本。'))
      if(!api)return toast(lang('Guest progress is local. Sign in from My courses to sync.','访客进度保存在本机，可返回“我的课程”登录同步。'))
      if(replica.conflicts.size&&!room.hidden)return back()
      await refresh()
      if(replica.conflicts.size&&!room.hidden)return back()
      return
    case 'device':case 'remote':
      replica.resolve(replica.conflicts.keys().next().value,cmd)
      sheet.close()
      return refresh()
    case 'transfer':return transferPanel()
    case 'guest':return previewImport(Object.keys(guest.data).length?parseLegacy(encodeLegacy(guest.data)):{})
    case 'old':return previewImport(readLegacy(localStorage))
    case 'file':$('#file').click();return
    case 'copyLocal':return exportFile()
  }
}
async function submit(form){
  const vals=new FormData(form)
  switch(form.id){
    case 'google':
      if(!google||api||candidate||!sheet.open||sheet.querySelector('#google')!==form||!vals.has('adult'))
        return report(lang('Please read and confirm the family account details.','请阅读并确认家庭账号说明。'))
      if(replica.unstored.size||replica.staleGuest.size||invalid)
        return report(lang('Export your unsaved guest work before leaving this page.','请先导出未保存的访客记录，再离开本页。'))
      return google.begin(true)
    case 'create':{
      const name=vals.get('nickname').trim()
      if(!name || profiles.some(p=>p.nickname===name))
        return report(lang('Choose a different nickname.','请换一个昵称。'))
      const p=await (candidate||api).create(name)
      profiles.push(p)
      chooseProfile()
      return switchTo(p)
    }
    case 'import':{
      const target=transfer
      if(!sheet.open||!target||target.form!==form||target.replica!==replica||replica.closed||
         target.owner!==api?.owner||target.learner!==replica.learner)
        return report(lang('Open a new preview for this learner.','请为当前学生重新预览。'))
      const selected=vals.getAll('part')
      if(!selected.length||!vals.has('consent')||new Set(selected).size!==selected.length||
         selected.some(k=>!Object.hasOwn(target.data,k)||replica.rows.has(k)))
        return report(lang('Confirm the learner and select empty sections only.','请确认学生并只勾选空白分区。'))
      const chosen=Object.fromEntries(selected.map(k=>[k,target.data[k]]))
      if(chosen.senior&&!vals.has('importNotes'))chosen.senior=parseLegacy(encodeLegacy(target.data,false)).senior
      // The final server check remains create-only even if another device
      // commits between this preview and the first save.
      replica.importEmpty(chosen)
      transfer=null
      sheet.close()
      render()
      const skipped=api && await refresh()
      if(!skipped&&!replica.conflicts.size&&!replica.importing)toast(lang('Copied. The originals are unchanged.','已复制，原记录保留。'))
    }
  }
}
async function run(fn){
  if(busy)return
  busy=true
  document.body.setAttribute('aria-busy','true')
  try{await fn()}
  catch(e){
    if(e instanceof SyntaxError || e.message==='Invalid or unsupported Maple progress')
      report(lang('This save is empty, damaged or unsupported. Check the original file.','存档为空、损坏或格式不兼容，请检查原文件。'))
    else if(e.code==='GOOGLE_WAIT')report(lang('Google sign-in is currently unavailable. Please try later.','Google 登录暂不可用，请稍后再试。'))
    else if(e.code==='PT422')report(lang('This family has reached its learner limit. Choose an existing learner.','该家庭的学生档案数量已达上限，请选择已有档案。'))
    else if(e.code==='23514')report(lang('This change exceeds the storage or profile limits. Export a copy and check your entry.','保存内容超过容量或档案限制，请先导出副本并核对。'))
    else if(e.code==='23505')report(lang('This family already has that nickname. Choose another.','这个家庭已有同名学生，请换一个昵称。'))
    else if(e.code==='IMPORT_STOPPED')report(lang('Import stopped. Check browser space and refresh the profile. No sections were added.','导入已停止，未新增分区。检查浏览器存储空间后刷新档案。'))
    else if(e.code==='IMPORT_PARTIAL')report(lang('Storage failed during import. Some sections may remain in this tab. Keep the original file and check before retrying.','导入时存储异常，部分分区可能残留在此标签页。保留原文件，核对后再试。'))
    else if(e.status===429)report(lang('Too many requests. Please wait before trying again.','请求过于频繁，请稍后再试。'))
    else if(e.status===401||e.status===403||$('#code')&&sheet.open)
      report(lang('Sign-in failed or expired. Please sign in again.','登录失败或已过期，请重新登录。'))
    else report(lang('Could not finish. Check the connection or browser storage, then retry.','未能完成，请检查网络或浏览器存储后重试。'))
  }finally{
    busy=false
    document.body.removeAttribute('aria-busy')
  }
}
document.addEventListener('click',event=>{
  const target=event.target.closest('[data-act]')
  if(target)run(()=>act(target.dataset.act))
})
sheet.addEventListener('cancel',event=>{if(busy)event.preventDefault()})
sheet.addEventListener('close',()=>{
  if(sheet.open)return
  transfer=null
  waitingEmail=''
  sheet.replaceChildren()
  if(candidate){candidate.logout().catch(()=>{});candidate=null;profiles=[]}
})
sheet.addEventListener('submit',event=>{event.preventDefault();run(()=>submit(event.target))})
sheet.addEventListener('change',event=>{
  if(event.target.id!=='file')return
  const input=event.target,file=input.files[0]
  input.value=''
  if(!file || !sheet.open || input!==sheet.querySelector('#file'))return
  const target=replica
  if(file.size>20972544)return report(lang('File too large.','文件太大。'))
  return run(async()=>{
    const data=parseLegacy(await file.text())
    if(sheet.open&&input===sheet.querySelector('#file')&&target===replica&&!target.closed)previewImport(data)
  })
})
function resume(){
  if(!busy&&api&&!sheet.open&&document.visibilityState==='visible')run(refresh)
}
addEventListener('online',resume)
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='hidden' && replica?.pending)replica.sync().catch(()=>{})
  else resume()
})
addEventListener('beforeunload',event=>{
  if(replica?.pending||replica?.unstored.size||invalid){event.preventDefault();event.returnValue=''}
})
try{
  auth=supabaseAuth(config)
  // Start Google integration
  if(auth&&config.login==='google'){
    google=googleLogin(auth,config)
    addEventListener('pageshow',e=>{
      if(e.persisted&&google){
        google.returned()
        if(sheet.open&&!api&&!candidate)sheet.close()
      }
    })
  }
  // End Google integration
  en=localStorage.getItem('maple.academy.lang')!=='zh'
  replica=guest=new Replica({storage:localStorage,notify})
  render()
  // Start Google result
  if(google?.callback){
    modal(lang('Opening your family account','正在打开家庭账号'),sub(lang('Checking your sign-in…','正在核对登录信息…')))
    run(async()=>{
      try{await chooseFamily(await google.finish())}
      catch(e){
        const message=e.code==='GOOGLE_CANCELLED'
          ?lang('Sign-in was cancelled or access was not granted. Your guest work is still here.','已取消登录或未获授权。访客进度仍保存在此浏览器。')
          :lang('We could not open your account. Please try again in this tab. Your guest work is safe.','暂时无法打开账号，请在当前标签页重试。访客记录已保留。')
        modal(lang('Family sign-in','家庭登录'),sub(message)+button('login',lang('Try again','重试'),'solid')+button('close',lang('Continue as guest','继续访客学习')))
      }
    })
  }
  // End Google result
}catch{
  home.innerHTML='<h1>Maple Academy</h1>'+sub(lang('Could not open this workspace. Check site configuration and browser storage. Existing saves have not been cleared.','无法打开，请核对站点配置和浏览器存储。原存档未清除。'))
}
