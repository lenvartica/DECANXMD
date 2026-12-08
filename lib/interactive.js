/* (c) DECAN KONNECT - Lenny. All rights reserved. */
"use strict";var d=Object.defineProperty;var o=(e,t)=>d(e,"name",{value:t,configurable:!0});const MAX_ROWS=10;async function sendMenu(e,{body:t,title:s,buttonText:l,rows:n}){if(!Array.isArray(n)||!n.length)throw new Error("sendMenu needs at least one row.");if(n.length>10)throw new Error("sendMenu supports at most 10 rows.");const r=n.map((i,u)=>`*${u+1}.* ${i.title}${i.description?` — _${i.description}_`:""}`).join(`
`),c=`${t}

${r}

💡 _Tap an option below or reply with its number (1-${n.length})_`,a=n.map(i=>({name:"quick_reply",buttonParamsJson:JSON.stringify({display_text:String(i.title).slice(0,24),id:i.id})}));if(String(e.var?.("BUTTON_MENUS")??"on").toLowerCase()==="off")return sendFallback(e,{body:t,rows:n});if(typeof e.sendInteractive!="function")return e.logger?.warn?.({command:"music",event:"interactive_unavailable"},"ctx.sendInteractive is missing — falling back to a numbered menu."),sendFallback(e,{body:t,rows:n});try{if(!(await e.sendInteractive({body:c,title:s,buttons:a}))?.key?.id)throw new Error("Interactive menu was not accepted by this session.");return e.logger?.info?.({command:"music",event:"interactive_sent",sessionId:e.sid},"Native-flow interactive menu sent."),"interactive"}catch(i){return e.logger?.warn?.({command:"music",event:"interactive_fallback",sessionId:e.sid,error:i?.message},"Native-flow menu failed — falling back to a numbered menu."),sendFallback(e,{body:t,rows:n})}}o(sendMenu,"sendMenu");async function sendFallback(e,{body:t,rows:s}){const l=s.map((n,r)=>`*${r+1}.* ${n.title}${n.description?` — ${n.description}`:""}`).join(`
`);return await e.reply(`${t}

${l}

Reply with the number of your choice.`),"fallback"}o(sendFallback,"sendFallback");async function sendButtons(e,{body:t,title:s,buttons:l}){const n=(l||[]).slice(0,4),r=e.prefix||".",c=o(()=>e.reply(`${t}

${n.map(a=>`▫️ *${r}${a.cmd.split(" ")[0]}*${a.cmd.includes(" ")?" "+a.cmd.split(" ").slice(1).join(" "):""} — ${a.label}`).join(`
`)}`,{title:s}),"fallback");if(!n.length||String(e.var?.("BUTTON_MENUS")??"on").toLowerCase()==="off"||typeof e.sendInteractive!="function")return await c(),"fallback";try{if(!(await e.sendInteractive({body:e.frame?e.frame(t,s):t,buttons:n.map(i=>({name:"quick_reply",buttonParamsJson:JSON.stringify({display_text:String(i.label).slice(0,24),id:"cmd:"+i.cmd})}))}))?.key?.id)throw new Error("Buttons were not accepted by this session.");return"interactive"}catch(a){return e.logger?.warn?.({event:"buttons_fallback",error:a?.message},"Button message failed — sent plain text instead."),await c(),"fallback"}}o(sendButtons,"sendButtons"),module.exports={sendMenu,sendButtons,MAX_ROWS:10};
