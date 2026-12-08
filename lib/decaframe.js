/* (c) DECAN KONNECT - Lenny. All rights reserved. */
"use strict";var $=Object.defineProperty;var n=(e,o)=>$(e,"name",{value:o,configurable:!0});const BOT_NAME=process.env.BOT_NAME||"DECAN XMD",OWNER_NAME=process.env.OWNER_NAME||"Sir Lenny Muriuki",COMPANY=process.env.COMPANY_NAME||"DECAN KONNECT",VERSION="1.1.0",header=n(()=>"┏❒ 👑 ✦ 𝐃𝐄𝐂𝐀𝐍 𝐗𝐌𝐃 ✦ 👑 ❒","header"),footer=n(()=>`┗❒ ❤️ POWERED BY ${COMPANY}`,"footer"),section=n((e,o=[])=>`╭━━〔 ⚜️ ${e} 〕
${o.map(s=>`│ ${s}`).join(`
`)}
╰━━━━━━━━━━━━━━━━━━`,"section"),wrap=n((e="")=>`${header()}
${e}
${footer()}`,"wrap");function mainMenu({name:e="Unknown",host:o=process.platform,mode:s="PUBLIC",prefix:r=".",count:t=0,ram:i="0 MB",uptime:c="0s",time:a,date:E}){return wrap(`   "Building a smarter WhatsApp experience."
┃
┃ Usᴇʀ: ${e}
┃ Oᴡɴᴇʀ: ${OWNER_NAME}
┃ Mᴏᴅᴇ: ${s}
┃ Hᴏsᴛ: ${o}
┃ Pʀᴇғɪx: [ ${r} ]
┃ Cᴏᴍᴍᴀɴᴅs: ${t}
┃ Vᴇʀsɪᴏɴ: ${VERSION}
┃ Rᴀᴍ: ${i}
┃ Uᴘᴛɪᴍᴇ: ${c}
┃
${section("STATUS",[`👤 User      : ${e||"Unknown"}`,`👑 Owner     : ${OWNER_NAME}`,`⚡ Prefix    : ${r}`,`📜 Commands  : ${t}`,`⏱️ Uptime    : ${c}`,`🕰️ Time      : ${a}`,`📅 Date      : ${E}`])}`)}n(mainMenu,"mainMenu");function welcome({pushName:e="there",userNumber:o="",channelUrl:s=""}){return wrap(`   "Welcome to a smarter WhatsApp experience."
┃
┃ 👋 Hᴇʟʟᴏ: ${e}
┃ 🆔 Usᴇʀ: ${o||"Private"}
┃
┃ 👑 ${OWNER_NAME.toUpperCase()}
┃ WELCOMES YOU!
┃
┃ ❤️ Welcome to DECAN XMD.
┃ You are now connected to a
┃ smarter WhatsApp experience.
┃
┃ ⚡ Prefix: .
┃ 📌 Version: ${VERSION}
┃ 🤖 Mode: PUBLIC
┃
${channel}
┃
┃ Type .menu to explore commands.
┃
${section("❤️ A MESSAGE FROM THE FOUNDER",[`${OWNER_NAME} welcomes you`,"to the DECAN XMD community.","","Thank you for choosing our bot."])}`)}n(welcome,"welcome");function maintenance(){return wrap(`┃
┃ 🚧 SYSTEM UNDER MAINTENANCE
┃
┃ DECAN XMD is undergoing a
┃ complete system rebuild.
┃
┃ All previous commands have
┃ been removed.
┃
┃ 🔖 Version: ${VERSION}
┃ ⚙️ Status: UNDER UPDATE
┃
┃ Kindly wait as we prepare
┃ the new experience.
┃
┃ 📢 Follow our official channel
┃ for future announcements.
`)}n(maintenance,"maintenance");const success=n(e=>wrap(section("✅ SUCCESS",e)),"success"),error=n(e=>wrap(section("❌ ERROR",e)),"error"),denied=n(e=>wrap(section("🔒 ACCESS DENIED",["This command is restricted.",`Required permission: ${e}`])),"denied"),status=n(e=>wrap(section("⚜️ SYSTEM STATUS",e)),"status");module.exports={BOT_NAME,OWNER_NAME,COMPANY,VERSION,header,footer,section,wrap,mainMenu,welcome,maintenance,success,error,denied,status};
