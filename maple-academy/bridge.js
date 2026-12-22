'use strict'
// Keep the original course storage interface. Never fall back to the old shared keys.
const academyStorage=(()=>{
  const bridge=parent!==window && parent.mapleCourseStorage
  if(bridge)return bridge
  location.replace('../')
  return {getItem:()=>null,setItem:()=>{throw new Error('Open from Maple Academy')}}
})()
