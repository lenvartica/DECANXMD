/* (c) DECAN KONNECT - Lenny. All rights reserved. */
"use strict";var $=Object.defineProperty;var r=(o,p)=>$(o,"name",{value:p,configurable:!0});const{UserError,bold}=require("../lib/util"),random=r(o=>Math.floor(Math.random()*o),"random"),pick=r(o=>o[random(o.length)],"pick"),number=r((o,p=0)=>Number.isFinite(Number(o))?Number(o):p,"number"),money=r(o=>`${Math.max(0,Math.floor(o)).toLocaleString("en-US")} XP`,"money"),cleanName=r(o=>String(o||"Hunter").replace(/[\r\n*_~]/g,"").slice(0,32),"cleanName"),QUESTIONS=[{q:"Which planet is known as the Red Planet?",a:["Venus","Mars","Jupiter","Mercury"],correct:1},{q:"What is 12 × 8?",a:["84","92","96","108"],correct:2},{q:"Which language runs natively in a browser?",a:["Java","C++","JavaScript","Rust"],correct:2},{q:"What is the largest ocean on Earth?",a:["Atlantic","Indian","Arctic","Pacific"],correct:3},{q:"How many sides does a hexagon have?",a:["5","6","7","8"],correct:1},{q:"Which gas do plants absorb?",a:["Oxygen","Hydrogen","Carbon dioxide","Nitrogen"],correct:2},{q:"What is the square root of 144?",a:["10","11","12","14"],correct:2},{q:"Which data format uses key-value pairs?",a:["JSON","PNG","MP3","JPEG"],correct:0}];module.exports=({def:o,hooks:p,tickers:w})=>{const y=r(e=>`decanxmd_player_${e.senderNum||e.chat}`,"playerKey"),u=r(e=>e.get(y(e),{name:cleanName(e.name),level:1,xp:0,coins:100,wins:0,losses:0,lastDaily:0,lastHunt:0,inventory:["Starter Dagger"]}),"getPlayer"),l=r((e,n)=>(n.name=cleanName(e.name||n.name),n.level=Math.max(1,Math.floor(1+n.xp/250)),e.set(y(e),n),n),"savePlayer"),c=r((e,n)=>`🧬 *${n.name||"Hunter"}*
🏅 Level: *${n.level}*
✨ XP: *${n.xp}*
🪙 Coins: *${n.coins}*
⚔️ Wins: *${n.wins}*  •  💥 Losses: *${n.losses}*
🎒 Inventory: ${(n.inventory||[]).join(", ")}`,"playerCard");o("channel",{cat:"community",desc:"Get the official DECANXMD WhatsApp channel invitation."},async e=>{const n=process.env.CHANNEL_URL||e.CHANNEL_URL||"https://whatsapp.com/channel/0029VbDqBjyFnSzHeIHAzH3m";await e.reply(`📢 *DECANXMD OFFICIAL CHANNEL*

Follow for updates, new commands, releases and community announcements.

🔗 ${n}

Tap the invitation above to open WhatsApp Channel.`,{title:"View Channel"})}),o(["solo","hunter","profile"],{cat:"game",desc:"Show your Solo Leveling-inspired hunter profile."},async e=>{const n=u(e);l(e,n),await e.reply(`🌑 *HUNTER STATUS WINDOW*

${c(e,n)}

Use *.daily*, *.hunt*, *.dungeon*, *.raid*, *.shop* or *.inventory* to progress.`,{title:"Hunter System"})}),o("daily",{cat:"game",desc:"Claim daily coins and XP once every 20 hours."},async e=>{const n=u(e),a=1200*60*1e3-(Date.now()-number(n.lastDaily));if(a>0)throw new UserError(`Daily reward already claimed. Try again in ${Math.ceil(a/36e5)} hour(s).`);const t=100+random(151),s=25+random(36);n.lastDaily=Date.now(),n.coins+=t,n.xp+=s,l(e,n),await e.reply(`🎁 *DAILY REWARD CLAIMED*

🪙 +${t} coins
✨ +${s} XP

${c(e,n)}`,{title:"Daily Supply Drop"})}),o(["hunt","shadowhunt"],{cat:"game",desc:"Play a complete one-message shadow hunt. No setup or reply required."},async e=>{const n=u(e),a=Date.now(),t=30*1e3-(a-number(n.lastHunt));if(t>0)throw new UserError(`Your hunter needs to recover for ${Math.ceil(t/1e3)} seconds.`);n.lastHunt=a;const s=pick([{name:"Goblin Scout",power:1,xp:25,coins:15},{name:"Steel Fang Lycan",power:2,xp:40,coins:25},{name:"Dungeon Knight",power:3,xp:60,coins:40},{name:"Elite Orc",power:4,xp:85,coins:60},{name:"Shadow Beast",power:5,xp:120,coins:90}]),i=n.level+random(5)+(n.inventory.includes("Knight Blade")?2:0);if(i-s.power+random(4)-1>=0){const m=s.xp+random(20),g=s.coins+random(25);return n.xp+=m,n.coins+=g,n.wins++,l(e,n),e.reply(`🌌 *SHADOW HUNT — VICTORY*

👹 Target: *${s.name}*
⚔️ Combat rating: ${i}
🗡️ Result: Shadow extracted successfully

✨ +${m} XP
🪙 +${g} coins

${c(e,n)}`,{title:"Instant Dungeon Encounter"})}const d=Math.min(n.coins,10+random(16));n.coins-=d,n.losses++,l(e,n),await e.reply(`🌑 *SHADOW HUNT — RETREAT*

👹 Target: *${s.name}*
⚠️ The gate was above your current rank. You escaped, but dropped ${d} coins.

Train with *.daily* and try again.

${c(e,n)}`,{title:"Instant Dungeon Encounter"})}),o(["dungeon","gate"],{cat:"game",desc:"Run a complete random dungeon simulation in one message."},async e=>{const n=u(e),a=pick(["E-Rank Gate","D-Rank Gate","C-Rank Gate","B-Rank Gate","A-Rank Gate","S-Rank Gate"]),t=["E-Rank Gate","D-Rank Gate","C-Rank Gate","B-Rank Gate","A-Rank Gate","S-Rank Gate"].indexOf(a)+1,s=n.level+random(8)+(n.inventory.includes("Knight Blade")?3:0),i=t*2+random(7);if(s>=i){const d=45*t+random(50),m=30*t+random(40);return n.xp+=d,n.coins+=m,n.wins++,t>=4&&!n.inventory.includes("Knight Blade")&&random(3)===0&&n.inventory.push("Knight Blade"),l(e,n),e.reply(`🚪 *GATE CLEARED*

${a}
${pick(["🧟 Boss defeated.","⚔️ Elite monster eliminated.","🌑 Shadow extraction successful.","💎 Rare loot recovered."])}

✨ Reward: +${d} XP
🪙 Reward: +${m} coins
${n.inventory.includes("Knight Blade")?`🗡️ Knight Blade secured!
`:""}
${c(e,n)}`,{title:"Dungeon Instance"})}const h=Math.min(n.coins,t*8);n.coins-=h,n.losses++,l(e,n),await e.reply(`🚨 *DUNGEON RETREAT*

${a}
Your hunter power (${s}) was below the gate threat (${i}). You escaped with ${h} coins lost to repairs.

Upgrade your level and try another gate.

${c(e,n)}`,{title:"Dungeon Instance"})}),o("raid",{cat:"game",desc:"One-message boss raid simulation with rewards."},async e=>{const n=u(e),a=pick([{name:"Cerberus",hp:160,reward:100},{name:"Baruka",hp:230,reward:160},{name:"The Ice Elf Commander",hp:300,reward:220},{name:"Shadow Dragon",hp:420,reward:350}]);let t=a.hp,s=0,i=0;for(;t>0&&s<8;){s++;const h=12+n.level*4+random(28);t-=h,i+=h}if(t<=0){const h=70+s*12,d=a.reward+random(80);return n.xp+=h,n.coins+=d,n.wins++,l(e,n),e.reply(`🐉 *BOSS RAID CLEARED*

Target: *${a.name}*
Combat turns: ${s}
Total damage: ${i}
Status: *BOSS DEFEATED*

✨ +${h} XP  •  🪙 +${d} coins

${c(e,n)}`,{title:"Shadow Raid"})}n.losses++,l(e,n),await e.reply(`🐉 *BOSS RAID FAILED*

${a.name} survived with ${Math.max(0,t)} HP. Your damage: ${i}. Train your hunter and launch another raid.`,{title:"Shadow Raid"})}),o("inventory",{cat:"game",desc:"View your hunter inventory."},async e=>{const n=u(e);await e.reply(`🎒 *HUNTER INVENTORY*

${(n.inventory||[]).map((a,t)=>`${t+1}. ${a}`).join(`
`)}

Coins: ${n.coins}`,{title:"Inventory"})}),o("shop",{cat:"game",desc:"Buy hunter equipment using game coins."},async e=>{const n=u(e),a=(e.argv[0]||"").toLowerCase();if(!a||a==="list")return e.reply(`🛒 *HUNTER SHOP*

1. Knight Blade — 250 coins
   +2 combat power

Buy: *.shop blade*`,{title:"Hunter Supply Shop"});if(a!=="blade")throw new UserError("Available item: *.shop blade*");if(n.inventory.includes("Knight Blade"))throw new UserError("You already own the Knight Blade.");if(n.coins<250)throw new UserError(`You need 250 coins. Your balance: ${n.coins}.`);n.coins-=250,n.inventory.push("Knight Blade"),l(e,n),await e.reply(`🗡️ *KNIGHT BLADE ACQUIRED*

Your combat power has increased.

${c(e,n)}`,{title:"Purchase complete"})}),o(["coinflip","flip"],{cat:"game",desc:"Flip a coin instantly."},async e=>{const n=pick(["HEADS 🟡","TAILS ⚫"]);await e.reply(`🪙 *COIN FLIP*

${n}`,{title:"Quick Game"})}),o("dice",{cat:"game",desc:"Roll one or more dice, e.g. dice 3."},async e=>{const n=Math.min(6,Math.max(1,Math.floor(number(e.argv[0],1)))),a=Array.from({length:n},()=>1+random(6));await e.reply(`🎲 *DICE ROLL*

${a.map((t,s)=>`Die ${s+1}: ${["⚀","⚁","⚂","⚃","⚄","⚅"][t-1]} (${t})`).join(`
`)}

Total: *${a.reduce((t,s)=>t+s,0)}*`,{title:"Quick Game"})}),o(["slots","slot"],{cat:"game",desc:"Play a one-message slot machine for fun."},async e=>{const n=["🍒","🍋","🔔","💎","7️⃣","⭐"],a=[pick(n),pick(n),pick(n)],t=a.every(i=>i===a[0]),s=new Set(a).size===2;await e.reply(`🎰 *DECANXMD SLOTS*

┏━━━━━━━━━━┓
┃ ${a.join(" │ ")} ┃
┗━━━━━━━━━━┛

${t?"🏆 JACKPOT! Three matching symbols!":s?"✨ Pair match! Nice spin.":"🔁 No match — spin again."}

This is a free game; no real money or purchases.`,{title:"Arcade"})}),o(["trivia","quiz"],{cat:"game",desc:"Start a WhatsApp trivia question; answer 1-4 in chat."},async e=>{if(e.rt.games.get(e.chat)?.type==="decx-trivia")throw new UserError("A quiz is already active here. Answer 1-4 or send *.quiz stop*.");if(/^(stop|end)$/i.test(e.args))return e.rt.games.delete(e.chat),e.reply("Quiz stopped.");const a=pick(QUESTIONS);e.rt.games.set(e.chat,{type:"decx-trivia",question:a,player:e.senderNum,deadline:Date.now()+6e4}),await e.reply(`🧠 *DECANXMD TRIVIA*

${a.q}

${a.a.map((t,s)=>`${s+1}. ${t}`).join(`
`)}

Reply with *1, 2, 3 or 4*. You have 60 seconds.`,{title:"Quick Quiz"})}),p.push({name:"decanxmdTrivia",run:r(async e=>{const n=e.rt.games.get(e.chat);if(!n||n.type!=="decx-trivia"||!e.fresh||!e.text||e.text.startsWith(e.prefix||"."))return!1;if(/^(stop|cancel)$/i.test(e.text.trim()))return e.rt.games.delete(e.chat),await e.reply("Quiz cancelled."),!0;if(!/^[1-4]$/.test(e.text.trim()))return!1;if(e.rt.games.delete(e.chat),Number(e.text.trim())-1===n.question.correct){const t=u(e);t.xp+=20,t.coins+=10,t.wins++,l(e,t),await e.reply(`✅ *CORRECT!* +20 XP and +10 coins.

${c(e,t)}`,{title:"Quiz result"})}else await e.reply(`❌ Not quite! Correct answer: *${n.question.a[n.question.correct]}*. Try *.trivia* for another question.`,{title:"Quiz result"});return!0},"run")}),w.push({name:"decanxmdTriviaTimeout",run:r(async e=>{for(const[n,a]of[...e.rt.games.entries()])a.type==="decx-trivia"&&Date.now()>=a.deadline&&(e.rt.games.delete(n),await e.sendTo(n,{text:e.frame(`⌛ Quiz time is up. Correct answer: *${a.question.a[a.question.correct]}*`)}).catch(()=>{}))},"run")}),o("leaderboard",{cat:"game",desc:"Show your current hunter profile. Per-session leaderboard is not shared across users unless storage supports it."},async e=>{const n=u(e);await e.reply(`🏆 *HUNTER LEADERBOARD SNAPSHOT*

${c(e,n)}

Note: stats are stored per bot session and player; a global cross-session ranking requires shared database aggregation.`,{title:"Hunter Rankings"})})};
