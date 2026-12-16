"use strict";
self.addEventListener("notificationclick",event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const tabs=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    for(const tab of tabs){
      if(tab.url.startsWith(self.registration.scope)){
        await tab.focus();
        tab.postMessage({action:"openReminder"});
        return;
      }
    }
    return self.clients.openWindow(new URL("./#pengingat",self.registration.scope).href);
  })());
});
