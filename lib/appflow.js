/* (c) DECAN KONNECT - Lenny. All rights reserved. */
"use strict";var r=Object.defineProperty;var i=(e,a)=>r(e,"name",{value:a,configurable:!0});const U=require("./util"),apps=require("./apps"),bm=require("./bigmedia"),{UserError,bold}=U,PICK_TTL=900*1e3,key=i(e=>`${e.chat}|${e.senderNum}`,"key");function savePicks(e,a,s){const n=e.rt.picks||=new Map;n.set(key(e),{kind:a,items:s,at:Date.now()}),n.size>200&&n.delete(n.keys().next().value)}i(savePicks,"savePicks");function loadPick(e,a,s){const n=e.rt.picks?.get(key(e));if(!n||n.kind!==a||Date.now()-n.at>PICK_TTL)throw new UserError(`That list has expired. Search again first, e.g. *${e.var("PREFIX")}${a} <name>*.`);const t=n.items[s-1];if(!t)throw new UserError(`Pick a number from 1 to ${n.items.length}.`);return t}i(loadPick,"loadPick");const fileNameFor=i(e=>bm.safeName(e.fileName||`${e.name}${e.version?"-"+e.version:""}.apk`),"fileNameFor");async function sendApk(e,a){const s=bm.limits().apk*bm.MB,n=`📱 ${bold(a.name)}
${apps.SRC[a.src].icon} ${apps.SRC[a.src].name}${a.pkg?`
📦 ${a.pkg}`:""}${a.version?`
🔢 v${a.version}`:""}${a.size?`
💾 ${U.fmtBytes(a.size)}`:""}`;if(a.size&&a.size>s)return e.reply(`${n}

Too large to send here (limit ${U.fmtBytes(s)}).
⬇️ ${a.url}`,{title:"APK"});await e.reply(`${n}

⏳ Downloading…`,{title:"APK"});const t=await bm.downloadToFile(a.url,{maxBytes:s,ext:"apk"});try{await bm.sendDoc(e,t.path,fileNameFor(a),"application/vnd.android.package-archive",`📱 ${a.name}${a.version?` v${a.version}`:""} · ${U.fmtBytes(t.size)}`),await e.react?.("✅")}finally{t.cleanup()}}i(sendApk,"sendApk");async function showList(e,a){const{items:s,failed:n}=await apps.searchAll(a,10);if(!s.length)throw new UserError(n.length===3?"None of the app stores answered. Try again in a minute.":"No apps found for that name in any source.");savePicks(e,"apk",s);const t=e.var("PREFIX");await e.reply(`${s.map(apps.line).join(`

`)}

⬇️ Reply *${t}apk <number>* to download one${n.length?`
⚠️ Not reachable right now: ${n.join(", ")}`:""}`,{title:`📱 Apps: ${a}`})}i(showList,"showList");async function apkCommand(e){const a=e.input().trim();if(!a)throw new UserError(`Give an app name, e.g. *${e.var("PREFIX")}apk whatsapp*. See choices first with *${e.var("PREFIX")}apksearch <name>*.`);if(/^\d{1,2}$/.test(a))return sendApk(e,await apps.resolve(loadPick(e,"apk",Number(a))));const s=/^(?:list|search)\s+(.+)/i.exec(a);if(s)return showList(e,s[1]);await e.react?.("🔎");const n=await apps.findAndResolve(a);await sendApk(e,n)}i(apkCommand,"apkCommand");async function apksearchCommand(e){const a=e.input().trim();if(!a)throw new UserError(`Give an app name, e.g. *${e.var("PREFIX")}apksearch telegram*`);await showList(e,a)}i(apksearchCommand,"apksearchCommand");async function apkdlCommand(e){const a=e.argv[0]||"";if(!/^[a-z][a-z0-9_]*(\.[a-zA-Z0-9_]+)+$/.test(a))throw new UserError(`Give the package name, e.g. *${e.var("PREFIX")}apkdl org.telegram.messenger* (find it with *${e.var("PREFIX")}apksearch*).`);await sendApk(e,await apps.findAndResolve(a,{pkg:!0}))}i(apkdlCommand,"apkdlCommand"),module.exports={savePicks,loadPick,sendApk,apkCommand,apksearchCommand,apkdlCommand,PICK_TTL};
