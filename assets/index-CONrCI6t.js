(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e={hp:100,speed:7.6,armor:0,power:1,regen:.3,magnet:3.2,dashDist:6,dashCd:2.4,spCd:9,spDmg:40,spRadius:4,spDur:3,ultCd:55,ultDmg:60,ultRadius:8,ultDur:5},s={fox:{...e,id:`fox`,name:`Fox`,title:`The quick ember`,role:`Fast melee`,weapon:`emberclaws`,blurb:`First to answer the flame. Fast enough to run down any thief.`,specialName:`Flame dash`,specialText:`Streak toward your aim, burning everything you pass and leaving fire behind.`,ultName:`Nine-tail firestorm`,ultText:`Nine tails of fire spiral out and hunt nearby enemies.`,speed:8.8,hp:110,armor:1,dashDist:7,dashCd:1.9,spCd:7,spDmg:45,spRadius:2,ultDmg:34},bear:{...e,id:`bear`,name:`Bear`,title:`The old mountain`,role:`Tank melee`,weapon:`groundslam`,blurb:`Slow, broad and very hard to move. Stands on the shrine and stays there.`,specialName:`Taunting roar`,specialText:`Stun enemies, turn them on you and harden your hide.`,ultName:`Mountain form`,ultText:`Grow to stone. Take far less damage and shake the ground with every step.`,hp:170,speed:6.6,armor:3,regen:.7,dashDist:4.5,dashCd:3,spCd:10,spDmg:20,spRadius:8,spDur:4,ultDmg:70,ultRadius:6,ultDur:8},hawk:{...e,id:`hawk`,name:`Hawk`,title:`The far eye`,role:`Ranged`,weapon:`feathervolley`,blurb:`Keeps the fight at a distance and drops on whoever gets away.`,specialName:`Dive strike`,specialText:`Leap to your aim point and strike the ground.`,ultName:`Storm of quills`,ultText:`Loose rings of feathers in every direction.`,hp:80,speed:8.2,spCd:8,spDmg:70,spRadius:4,ultDmg:26,ultDur:4},owl:{...e,id:`owl`,name:`Owl`,title:`The moon reader`,role:`Magic`,weapon:`moonorbs`,blurb:`Bends the night around the flame. Fragile, patient, enormous when it counts.`,specialName:`Slow hours`,specialText:`A field at your aim point where enemies barely move.`,ultName:`Falling moon`,ultText:`Call the moon down on your aim point.`,hp:78,speed:7.2,power:1.05,spCd:11,spDmg:12,spRadius:6,spDur:5,ultDmg:420,ultRadius:9,ultCd:60},wolf:{...e,id:`wolf`,name:`Wolf`,title:`The one who leads`,role:`Summoner`,weapon:`spiritbite`,blurb:`Never fights alone. Its pack guards one side while it guards the other.`,specialName:`Pack command`,specialText:`Call spirit wolves to fight beside you.`,ultName:`Great hunt`,ultText:`The whole pack answers.`,hp:105,speed:8,spCd:12,spDmg:16,spDur:9,ultDmg:24,ultDur:12,ultCd:60},monkey:{...e,id:`monkey`,name:`Monkey`,title:`The many`,role:`Melee and ranged`,weapon:`staffcombo`,blurb:`Long reach, quick hands and a spare self for emergencies.`,specialName:`Decoy`,specialText:`Leave a clone that enemies chase. It bursts at the end.`,ultName:`Army of clones`,ultText:`Clones leap in and fight.`,hp:95,speed:8.2,spCd:10,spDmg:70,spRadius:5,spDur:4,ultDmg:28,ultDur:10},frog:{...e,id:`frog`,name:`Frog`,title:`The rain caller`,role:`Poison magic`,weapon:`toxicbubbles`,blurb:`Everything it touches gets slowly, steadily worse.`,specialName:`Tongue pull`,specialText:`Yank enemies in front of you together and stun them.`,ultName:`Monsoon`,ultText:`A poison downpour for enemies, a kind one for you and the flame.`,hp:100,speed:7.4,dashDist:7.5,spCd:8,spDmg:35,spRadius:10,ultDmg:18,ultRadius:12,ultDur:7},deer:{...e,id:`deer`,name:`Deer`,title:`The quiet grove`,role:`Healer and summoner`,weapon:`spiritlight`,blurb:`Keeps friends standing and the flame bright.`,specialName:`Healing grove`,specialText:`Grow a grove that heals allies and feeds the flame.`,ultName:`Forest guardians`,ultText:`Three treants rise and hold the line.`,hp:100,speed:7.8,regen:.8,spCd:13,spDmg:7,spRadius:5,spDur:6,ultDmg:45,ultDur:14,ultCd:65},panther:{...e,id:`panther`,name:`Panther`,title:`The night between`,role:`Assassin`,weapon:`shadowdaggers`,blurb:`Waits, disappears, and ends the one that mattered.`,specialName:`Vanish`,specialText:`Enemies lose you. Your damage doubles until you reappear.`,ultName:`Night hunt`,ultText:`Blink from enemy to enemy, untouchable.`,hp:82,speed:8.6,power:1.05,spCd:11,spDur:3,spDmg:50,spRadius:4,ultDmg:60,ultDur:4,ultRadius:11},crane:{...e,id:`crane`,name:`Crane`,title:`The high wind`,role:`Wind magic`,weapon:`windblades`,blurb:`Moves enemies, moves allies, and can move the flame itself.`,specialName:`Carrying gust`,specialText:`Blow enemies back. If the flame is near, send it swiftly to its next shrine.`,ultName:`Hurricane`,ultText:`A moving storm that drags enemies in.`,hp:86,speed:8,spCd:9,spDmg:30,spRadius:8,ultDmg:30,ultRadius:7,ultDur:7}},i=[`fox`,`bear`,`hawk`,`owl`,`wolf`,`monkey`,`frog`,`deer`,`panther`,`crane`],t=(e,t,n,r,i,a,o,s,c)=>({id:e,name:t,shape:n,text:r,look:i,color:a,signature:c,dmg:10,cd:1,range:10,size:.5,count:1,speed:16,pierce:0,life:1.4,knock:1,homing:0,slow:0,poison:0,heal:0,countAt:[3,5],...o,evolve:{passive:s[0],name:s[1],text:s[2],dmg:s[3],count:s[4],size:s[5],cd:s[6]}}),n=[t(`emberclaws`,`Ember claws`,`slash`,`Burning swipes at the nearest enemy.`,`claw`,`#ff9a4a`,{dmg:15,cd:.62,range:3.6,size:1.25,countAt:[4]},[`swiftpaws`,`Sunfire claws`,`Wide, white-hot swipes on both sides.`,1.7,1,1.35,.85],`fox`),t(`groundslam`,`Ground slam`,`nova`,`Pound the earth around you.`,`quake`,`#d8a860`,{dmg:24,cd:1.35,range:4.2,knock:5,countAt:[]},[`stoneskin`,`Worldshaker`,`Each slam echoes a second time.`,1.6,1,1.35,.9],`bear`),t(`feathervolley`,`Feather volley`,`shot`,`A fan of sharp feathers.`,`feather`,`#ffe2a0`,{dmg:9,cd:.8,range:15,count:3,speed:24,pierce:1,life:.9,size:.35},[`keeneye`,`Gale quills`,`A dense volley that passes through everything.`,1.6,3,1.3,.9],`hawk`),t(`moonorbs`,`Moon orbs`,`shot`,`Slow orbs that seek enemies.`,`orb`,`#b8ccff`,{dmg:18,cd:1.15,range:16,count:2,speed:10,homing:5,pierce:1,life:2.4,size:.6},[`widesky`,`Eclipse orbs`,`Huge orbs that burn through crowds.`,1.7,1,1.6,.9],`owl`),t(`spiritbite`,`Spirit pups`,`summon`,`Spirit wolves run beside you and bite.`,`pup`,`#a8e8ff`,{dmg:11,cd:6,range:12,count:2,life:14,speed:10},[`longdusk`,`Moonpack`,`Full-grown spirits that never tire.`,1.8,2,1.3,.6],`wolf`),t(`staffcombo`,`Cloud staff`,`slash`,`Long sweeping staff strikes.`,`staff`,`#ffd860`,{dmg:17,cd:.85,range:5,size:1.6,knock:3,countAt:[5]},[`quickhands`,`Heaven-reaching staff`,`The staff grows as long as it needs to.`,1.6,1,1.5,.8],`monkey`),t(`toxicbubbles`,`Toxic bubbles`,`shot`,`Drifting bubbles that poison.`,`bubble`,`#a8f070`,{dmg:7,cd:.95,range:11,count:2,speed:8,pierce:2,life:1.8,size:.75,poison:7},[`wildheart`,`Plague bloom`,`Bubbles swell and spread far more poison.`,1.7,2,1.5,.9],`frog`),t(`spiritlight`,`Spirit light`,`shot`,`Bright bolts. Each hit mends you a little.`,`bolt`,`#c8ffd8`,{dmg:13,cd:.75,range:14,count:1,speed:20,homing:2,life:1.2,heal:.35,size:.4},[`evergreen`,`Dawn antlers`,`A spray of seeking light that mends you more.`,1.5,2,1.3,.85],`deer`),t(`shadowdaggers`,`Shadow daggers`,`shot`,`Very fast daggers at the nearest enemy.`,`dagger`,`#c8a0ff`,{dmg:12,cd:.42,range:11,speed:30,life:.5,pierce:0,size:.3},[`keeneye`,`Thousand cuts`,`A storm of daggers.`,1.5,2,1.1,.8],`panther`),t(`windblades`,`Wind blades`,`shot`,`Wide blades of air that push enemies back.`,`wind`,`#c0f4f0`,{dmg:12,cd:.95,range:13,speed:15,pierce:5,life:1,knock:4,size:1},[`widesky`,`Sky scythe`,`Enormous crescents that clear a path.`,1.7,1,1.7,.85],`crane`),t(`fireflies`,`Fireflies`,`orbit`,`Lights that circle you.`,`firefly`,`#ffe27a`,{dmg:9,cd:.4,range:3.2,size:.55,count:2,speed:2.6,countAt:[2,3,5]},[`longdusk`,`Lantern festival`,`A wheel of lanterns.`,1.7,3,1.4,.8]),t(`thornring`,`Thorn ring`,`nova`,`Thorns burst from the ground around you.`,`thorn`,`#9cd06a`,{dmg:14,cd:1.9,range:4.4,slow:.4,countAt:[]},[`wildheart`,`Bramble crown`,`Thorns burst twice, further out.`,1.6,1,1.35,.8]),t(`skyspark`,`Skyspark`,`chain`,`Lightning that leaps between enemies.`,`spark`,`#cfe4ff`,{dmg:13,cd:1.5,range:11,count:3,countAt:[2,3,4,5]},[`quickhands`,`Stormheart`,`The lightning keeps leaping.`,1.6,5,1,.75]),t(`sunlance`,`Sunlance`,`shot`,`A piercing ray of daylight.`,`lance`,`#fff0b0`,{dmg:26,cd:1.7,range:18,speed:32,pierce:99,life:.7,size:.5,countAt:[4]},[`strength`,`Noon`,`Rays in several directions.`,1.6,2,1.6,.85]),t(`rainofseeds`,`Rain of seeds`,`strike`,`Heavy seeds drop on random enemies.`,`seed`,`#e0c070`,{dmg:22,cd:1.6,range:13,count:2,size:1.7,countAt:[2,4,5]},[`widesky`,`Falling orchard`,`Whole fruits. Big ones.`,1.6,3,1.5,.85]),t(`mistpool`,`Mist pool`,`field`,`Cold mist that slows and wounds.`,`mist`,`#a0e0e8`,{dmg:6,cd:3.4,range:9,size:2.6,life:4,slow:.45,countAt:[3,5]},[`longdusk`,`Ghost lake`,`The mist hardly ever lifts.`,1.8,1,1.5,.8]),t(`stonetoss`,`River stones`,`shot`,`Stones that knock enemies back.`,`stone`,`#c0b8a8`,{dmg:19,cd:1.2,range:12,speed:17,knock:7,pierce:1,life:.9,size:.55},[`strength`,`Avalanche`,`Boulders.`,1.7,2,1.8,.9]),t(`petalstorm`,`Petal storm`,`orbit`,`A wide ring of cutting petals.`,`petal`,`#ffb0c8`,{dmg:7,cd:.45,range:5.2,size:.6,count:3,speed:-1.7,countAt:[2,4,5]},[`swiftpaws`,`Blossom cyclone`,`The whole tree joins in.`,1.7,4,1.3,.8]),t(`oldbell`,`Temple bell`,`nova`,`A deep note that staggers everything near.`,`bell`,`#e8c878`,{dmg:20,cd:3,range:6.5,knock:6,slow:.3,countAt:[]},[`stoneskin`,`Bell of the first temple`,`It rings twice.`,1.7,1,1.35,.8]),t(`kindling`,`Kindling`,`field`,`Fire that burns where it falls.`,`fire`,`#ff8a3c`,{dmg:9,cd:2.4,range:8,size:1.8,life:3,countAt:[2,4]},[`strength`,`Wildfire`,`More fire, much more often.`,1.6,2,1.4,.75]),t(`sprites`,`Shell sprites`,`summon`,`Small turtle spirits that ram enemies.`,`sprite`,`#8ff0c8`,{dmg:10,cd:7,range:11,count:1,life:15,speed:8,countAt:[2,4,5]},[`evergreen`,`Children of the shell`,`A small, determined army.`,1.8,3,1.2,.6]),t(`whirlstar`,`Whirl stars`,`shot`,`Stars thrown all around you.`,`star`,`#ffd0a0`,{dmg:9,cd:1.3,range:9,count:5,speed:17,life:.6,pierce:1,size:.35,countAt:[2,3,4,5]},[`quickhands`,`Constellation`,`Too many to count.`,1.5,6,1.2,.8])],a=Object.fromEntries(n.map(e=>[e.id,e])),o=new Set([`whirlstar`]),r=(e,t,n,r,i)=>({id:e,name:t,stat:n,per:r,text:i}),c=Object.fromEntries([r(`strength`,`Boar tusk`,`power`,.1,`More damage.`),r(`quickhands`,`Dragonfly wing`,`haste`,.07,`Weapons fire faster.`),r(`widesky`,`Open sky`,`area`,.1,`Attacks reach further.`),r(`wildheart`,`Wild heart`,`maxHp`,.12,`More health.`),r(`swiftpaws`,`Swift paws`,`speed`,.06,`Run faster.`),r(`stoneskin`,`River stone`,`armor`,1.5,`Take less damage from each hit.`),r(`evergreen`,`Evergreen sprig`,`regen`,.5,`Recover health over time.`),r(`oldmagnet`,`Lodestone`,`magnet`,.3,`Collect essence from further away.`),r(`keeneye`,`Keen eye`,`crit`,.07,`More critical hits.`),r(`longdusk`,`Long dusk`,`duration`,.12,`Fields and spirits last longer.`),r(`hearthstone`,`Hearthstone`,`flame`,.2,`You heal and shelter the flame better.`),r(`oldstories`,`Old stories`,`growth`,.09,`Essence is worth more.`)].map(e=>[e.id,e])),l=[{id:`might`,name:`Might`,text:`+5% damage`,stat:`power`,each:.05,max:5,cost:40},{id:`vitality`,name:`Vitality`,text:`+6% health`,stat:`maxHp`,each:.06,max:5,cost:40},{id:`swiftness`,name:`Swiftness`,text:`+2% speed`,stat:`speed`,each:.02,max:5,cost:50},{id:`haste`,name:`Haste`,text:`+3% attack rate`,stat:`haste`,each:.03,max:5,cost:60},{id:`warmth`,name:`Warmth`,text:`+10% flame health and healing`,stat:`flame`,each:.1,max:5,cost:50},{id:`reach`,name:`Reach`,text:`+15% pickup range`,stat:`magnet`,each:.15,max:5,cost:30},{id:`wisdom`,name:`Wisdom`,text:`+4% essence`,stat:`growth`,each:.04,max:5,cost:60},{id:`secondwind`,name:`Second wind`,text:`+1 revive`,stat:`revive`,each:1,max:1,cost:400}],u=(e,t)=>{let n=l.find(t=>t.id===e);return Math.round(n.cost*1.7**t)},d=(e,t,n,r,i,a,o,s,c,l,u,d,f)=>({id:e,name:t,faction:n,behavior:r,shape:i,hp:a,speed:o,dmg:s,size:c,xp:l,color:u,accent:d,split:f}),f=Object.fromEntries([d(`shade`,`Shade`,`ancient`,`chase`,`hood`,18,3.5,10,.55,1,`#2b3436`,`#ff5a5a`),d(`wisp`,`Grave wisp`,`ancient`,`chase`,`wisp`,10,5.4,8,.42,1,`#3d2b45`,`#e06aff`),d(`husk`,`Temple husk`,`ancient`,`chase`,`husk`,71,2.5,20,.85,4,`#33403a`,`#ffb050`),d(`masker`,`Mask thrower`,`ancient`,`ranged`,`mask`,25,3,14,.6,2,`#2c2a3c`,`#ff4d6a`),d(`brute`,`Tomb brute`,`ancient`,`charge`,`brute`,138,2.7,28,1.1,8,`#3a3230`,`#ff6a3a`),d(`chanter`,`Bone chanter`,`ancient`,`support`,`totem`,55,2.4,9,.7,5,`#3c3a2c`,`#a0ffb0`),d(`raider`,`Flame raider`,`thief`,`thief`,`raider`,58,4.6,10,.6,3,`#5a4030`,`#ff8a3c`),d(`torcher`,`Torchbearer`,`thief`,`thief`,`raider`,144,3.9,16,.75,6,`#6a3a2a`,`#ffb347`),d(`slinger`,`Slinger`,`thief`,`ranged`,`slinger`,44,3.6,12,.55,3,`#4c4630`,`#ff8a3c`),d(`saboteur`,`Saboteur`,`thief`,`bomber`,`bomber`,51,4.3,24,.6,4,`#48382c`,`#ff5a2a`),d(`vinehound`,`Vine hound`,`ancient`,`leaper`,`beast`,41,4.6,15,.65,3,`#2f4a2c`,`#d8ff6a`),d(`drowned`,`Drowned priest`,`ancient`,`ranged`,`mask`,51,2.6,18,.7,4,`#1f4048`,`#6affea`),d(`cinderling`,`Cinderling`,`ancient`,`bomber`,`crawler`,30,4.8,22,.55,3,`#3a2420`,`#ff6a2a`),d(`galewing`,`Gale wing`,`ancient`,`leaper`,`wisp`,34,5.6,16,.6,3,`#48586a`,`#d0f0ff`),d(`oathkeeper`,`Oathkeeper`,`ancient`,`charge`,`husk`,172,3.1,30,1,9,`#3a3444`,`#ffd86a`),d(`mudcrab`,`Mire crab`,`ancient`,`chase`,`crawler`,67,3.3,18,.75,4,`#4a4030`,`#ff9a6a`),d(`sporekin`,`Sporekin`,`ancient`,`chase`,`totem`,46,3,14,.7,3,`#5a3a58`,`#ff9af0`,`sporeling`),d(`sporeling`,`Sporeling`,`ancient`,`chase`,`crawler`,12,5,8,.38,1,`#7a4a70`,`#ffb8f4`),d(`shardling`,`Shard sentinel`,`ancient`,`ranged`,`totem`,69,2.4,20,.75,4,`#34406a`,`#8ab4ff`),d(`ossuary`,`Ossuary knight`,`ancient`,`chase`,`husk`,109,3,22,.9,6,`#6a6250`,`#ff5a5a`,`shade`),d(`bambooblade`,`Reed blade`,`ancient`,`leaper`,`hood`,37,4.8,18,.6,3,`#4a5a2a`,`#f0ff8a`),d(`thunderhorn`,`Thunderhorn`,`ancient`,`charge`,`beast`,101,3.4,27,.9,6,`#383c58`,`#a0c0ff`),d(`ambershell`,`Amber shell`,`ancient`,`chase`,`crawler`,126,2.4,21,.85,6,`#7a5020`,`#ffc24a`),d(`mistwalker`,`Mist walker`,`ancient`,`leaper`,`hood`,53,4.2,20,.65,4,`#4a6068`,`#e0ffff`)].map(e=>[e.id,e])),p=Object.keys(f),m=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)=>({tier:e,zone:t,id:n,name:r,title:i,shape:a,hp:o,speed:s,dmg:c,size:l,rate:u,patterns:d,enraged:f,color:p,accent:m,memory:h}),h=Object.fromEntries([m(`mini`,0,`mossguard`,`Moss Guard`,`Keeper of the first door`,`colossus`,4050,2.6,16,1.6,1,[`slam`,`fan`],[`summon`],`#33452f`,`#c8ff70`),m(`big`,0,`rootwarden`,`Orrun`,`The Root Warden`,`warden`,8400,2.7,20,2.2,1,[`slam`,`fan`,`summon`],[`ring`,`pools`],`#2f4030`,`#ff7a4a`,`I closed this gate myself. I was keeping something in. No... keeping it safe.`),m(`big`,0,`greatstag`,`Hollowhorn`,`The Hunt That Never Ended`,`beast`,10800,3.8,22,2.2,1.05,[`charge`,`slam`,`wave`],[`charge`,`summon`],`#3c3a2c`,`#ffd06a`,`We hunted thieves, once. They came for the fire. They were not foxes.`),m(`mini`,1,`tideacolyte`,`Tide Acolyte`,`Singer below the water`,`warden`,4500,2.6,17,1.6,1,[`wave`,`fan`],[`pools`],`#1f4048`,`#6affea`),m(`big`,1,`drownedking`,`Sael`,`The Drowned King`,`warden`,9600,2.6,22,2.3,1,[`wave`,`pools`,`fan`],[`pull`,`ring`],`#18384a`,`#7af0ff`,`The sea came in because the turtle dived. It was hurt. It was trying to hide.`),m(`big`,1,`templeeel`,`Mirrowen`,`The Long Coil`,`serpent`,11600,3.4,23,2.2,1.1,[`spiral`,`charge`,`pools`],[`wave`,`beam`],`#1c4a50`,`#a0ffd8`,`I carried prayers through flooded halls. Every prayer asked for the same thing. Keep it burning.`),m(`mini`,2,`slagbearer`,`Slag Bearer`,`Hauler of the old forge`,`colossus`,4950,2.4,19,1.7,1,[`slam`,`meteors`],[`pools`],`#3a2420`,`#ff6a2a`),m(`big`,2,`forgemother`,`Ishka`,`The Forge Mother`,`colossus`,10800,2.5,25,2.4,1,[`meteors`,`slam`,`pools`],[`ring`,`snuff`],`#44261e`,`#ff8a3c`,`We built no forge here. We built a hearth, around a heartbeat.`),m(`big`,2,`cinderwyrm`,`Vash`,`The Cinder Wyrm`,`serpent`,13200,3.5,25,2.3,1.1,[`spiral`,`beam`,`meteors`],[`charge`,`snuff`],`#4a1f18`,`#ffb04a`,`The heat below us is not a mountain. Listen. It beats.`),m(`mini`,3,`cliffpiper`,`Cliff Piper`,`Voice in the spray`,`raptor`,5175,3.6,18,1.5,1.1,[`fan`,`leap`],[`spiral`],`#48586a`,`#d0f0ff`),m(`big`,3,`stormroc`,`Aurel`,`The Storm Roc`,`raptor`,11600,3.8,24,2.3,1.1,[`leap`,`fan`,`spiral`],[`mines`,`ring`],`#4a5a70`,`#e8f8ff`,`From up here I saw all of it. The shell. The fins. The great slow eye, looking back at me.`),m(`big`,3,`fallswarden`,`Teneth`,`Who Holds the Water`,`colossus`,14400,2.6,27,2.5,1,[`wave`,`slam`,`beam`],[`pull`,`meteors`],`#34505a`,`#9ae8ff`,`These falls are its breath, small one. They were louder when I was young.`),m(`mini`,4,`crownsentinel`,`Crown Sentinel`,`Last of the sworn`,`warden`,6300,3,21,1.7,1.15,[`beam`,`fan`,`slam`],[`ring`],`#3a3444`,`#ffd86a`),m(`big`,4,`firstelder`,`Nuoma`,`The First Elder`,`warden`,15600,3,28,2.5,1.15,[`ring`,`beam`,`summon`,`pull`],[`spiral`,`meteors`],`#3c3450`,`#ffe9a0`,`I remember. The flame is not a treasure. It is a life. And you... you were never the thief.`),m(`big`,4,`emberking`,`Varric`,`The Ember King`,`king`,20800,3.5,30,2.3,1.25,[`fan`,`charge`,`snuff`,`mines`],[`meteors`,`ring`,`summon`],`#5a2a20`,`#ff8a3c`,`My city is cold. That is all it ever was. We were so cold.`),m(`mini`,5,`mireclaw`,`Mireclaw`,`Under the roots`,`beast`,4500,3.2,17,1.6,1,[`charge`,`pools`],[`summon`],`#4a4030`,`#ff9a6a`),m(`big`,5,`knotmother`,`Old Tangle`,`The Knot Mother`,`colossus`,9600,2.3,21,2.4,1,[`pools`,`summon`,`pull`],[`ring`,`slam`],`#3a4228`,`#e0ff8a`,`I tied every path into a knot, so no one could carry it out. I forgot why. Then I forgot what.`),m(`big`,5,`saltjaw`,`Saltjaw`,`The Patient Mouth`,`beast`,11600,3.7,24,2.4,1.05,[`charge`,`leap`,`wave`],[`pools`,`charge`],`#2f4438`,`#ffb08a`,`A boat came through my water. Orange scarves. I let it pass. I have been hungry ever since.`),m(`mini`,6,`capbearer`,`Cap Bearer`,`Tender of the dark garden`,`colossus`,4950,2.4,17,1.6,1,[`pools`,`ring`],[`summon`],`#5a3a58`,`#ff9af0`),m(`big`,6,`dreamcap`,`Lull`,`The Dreaming Cap`,`colossus`,10800,2.2,22,2.4,1,[`ring`,`pools`,`mines`],[`spiral`,`pull`],`#6a3a68`,`#ffc0f8`,`We sleep so that it may sleep. Someone must dream the turtle whole again.`),m(`big`,6,`rotqueen`,`Meravine`,`Queen of Soft Things`,`warden`,12800,2.9,24,2.3,1.1,[`summon`,`spiral`,`pools`],[`leap`,`mines`],`#4c2c4a`,`#ff7ae0`,`Nothing here dies. It only changes hands. That is what I told them when the light grew small.`),m(`mini`,7,`facet`,`Facet`,`A broken reflection`,`colossus`,5625,2.6,19,1.6,1.05,[`beam`,`fan`],[`mines`],`#34406a`,`#8ab4ff`),m(`big`,7,`prismarch`,`Kheled`,`The Prismarch`,`warden`,12400,2.7,25,2.3,1.1,[`beam`,`mines`,`fan`],[`spiral`,`ring`],`#2c3c70`,`#a8c8ff`,`Every crystal kept a picture of the day we lost it. I broke them, one by one. I could not look.`),m(`big`,7,`geodeon`,`Geodeon`,`The Sealed Heart`,`colossus`,14800,2.4,27,2.6,1.05,[`slam`,`meteors`,`mines`],[`beam`,`wave`],`#3c3468`,`#d0a8ff`,`I swallowed a spark of it, to keep it. Take it back. It was always too warm for me.`),m(`mini`,8,`gravetender`,`Grave Tender`,`Still counting`,`warden`,6075,2.8,20,1.6,1.1,[`summon`,`fan`],[`pull`],`#6a6250`,`#ff5a5a`),m(`big`,8,`marrow`,`Marrow`,`Many Who Became One`,`beast`,13600,3.6,26,2.4,1.1,[`charge`,`summon`,`ring`],[`leap`,`mines`],`#706850`,`#ff8a6a`,`We lay down here together, when the cold began. We thought it would only be one winter.`),m(`big`,8,`lastqueen`,`Ysolde`,`The Last Queen`,`warden`,16e3,3,27,2.4,1.15,[`spiral`,`pull`,`beam`],[`summon`,`ring`],`#5c5448`,`#ffe0b0`,`I gave the order to let the fire wander. A fire that rests can be stolen. Forgive me, it is so tired.`),m(`mini`,9,`reedduelist`,`Reed Duelist`,`Bows before striking`,`warden`,4275,3.5,17,1.4,1.15,[`leap`,`fan`],[`charge`],`#4a5a2a`,`#f0ff8a`),m(`big`,9,`swayingblade`,`Hisui`,`The Swaying Blade`,`warden`,9200,3.6,22,2,1.2,[`leap`,`beam`,`fan`],[`charge`,`spiral`],`#3c5230`,`#e8ff9a`,`A student asked me what we guard. I said honour. I should have said: look down.`),m(`big`,9,`jadetiger`,`Banrai`,`The Jade Tiger`,`beast`,11200,4.1,24,2.2,1.15,[`charge`,`leap`,`slam`],[`wave`,`leap`],`#2f5a40`,`#b0ffb0`,`You run like the little ones did. They used to race the flame, laughing. It let them win.`),m(`mini`,10,`stormcaller`,`Storm Caller`,`Arms still raised`,`warden`,5175,2.7,19,1.6,1.1,[`meteors`,`fan`],[`ring`],`#383c58`,`#a0c0ff`),m(`big`,10,`skydrummer`,`Dorje`,`The Sky Drummer`,`colossus`,11200,2.6,25,2.4,1.1,[`wave`,`meteors`,`slam`],[`ring`,`wave`],`#343a60`,`#c0d8ff`,`I drummed so it would know we were here. When I stopped, it slowed. I never dared start again.`),m(`big`,10,`ramhead`,`Voltarn`,`The Living Storm`,`beast`,13600,4,26,2.4,1.15,[`charge`,`meteors`,`spiral`],[`mines`,`charge`],`#30365a`,`#f0f4ff`,`The lightning is only the turtle shivering. It is shivering more, now.`),m(`mini`,11,`resinbound`,`Resinbound`,`Caught mid-step`,`colossus`,5625,2.2,20,1.7,1,[`slam`,`pools`],[`mines`],`#7a5020`,`#ffc24a`),m(`big`,11,`goldenscribe`,`Amaranth`,`The Golden Scribe`,`warden`,12e3,2.8,24,2.3,1.1,[`mines`,`fan`,`beam`],[`ring`,`summon`],`#6a4418`,`#ffd880`,`I wrote it all down. Page one: the island is alive. They told me to begin with something believable.`),m(`big`,11,`hivelord`,`Zeth`,`The Amber Hive`,`colossus`,14800,2.5,26,2.5,1.1,[`summon`,`meteors`,`pools`],[`spiral`,`slam`],`#805018`,`#ffe08a`,`Amber keeps a thing exactly as it was. I tried to keep us. It was not kind.`),m(`mini`,12,`ferryman`,`The Ferryman`,`Takes no coin`,`warden`,6075,2.9,20,1.6,1.1,[`wave`,`pull`],[`fan`],`#4a6068`,`#e0ffff`),m(`big`,12,`lakelight`,`Isme`,`The Light on the Lake`,`raptor`,13200,3.6,25,2.2,1.15,[`spiral`,`leap`,`mines`],[`pull`,`ring`],`#50707a`,`#f0ffff`,`I lit lamps so the lost could find shore. The raiders followed them. I put them out. All of them.`),m(`big`,12,`deepone`,`Oum`,`The Quiet Beneath`,`serpent`,16e3,3.2,28,2.6,1.1,[`wave`,`beam`,`pull`],[`spiral`,`pools`],`#2c4a58`,`#b0f0ff`,`I know its true name. It told me once, through the water. It said: thank you for staying.`)].map(e=>[e.id,e])),g=Object.keys(h),_=[{name:``,hp:1,speed:1,rate:1,extra:null},{name:`Swift`,hp:.9,speed:1.35,rate:1.1,extra:null},{name:`Armored`,hp:1.45,speed:.9,rate:1,extra:null},{name:`Furious`,hp:1,speed:1.05,rate:1.4,extra:null},{name:`Many-voiced`,hp:1,speed:1,rate:1,extra:`summon`},{name:`Starless`,hp:1.05,speed:1,rate:1,extra:`pull`},{name:`Burning`,hp:1.05,speed:1.05,rate:1,extra:`pools`},{name:`Ringing`,hp:1.1,speed:1,rate:1.05,extra:`wave`}],v=(e,t)=>e?`${e} ${t.replace(/^The /,``)}`:t,y=(e,t,n,r)=>({look:e,name:t,warn:n,every:70,duration:16,drain:1.2,strikes:0,strikeDmg:14,strikeSize:1.8,wind:0,slow:0,...r}),b=(e,t,n,r,i,a,o,s,c,l)=>({ground:e,ground2:t,path:n,cliff:r,leaf:i,leaf2:a,water:o,haze:s,light:c,sky:l}),x=[{id:`canopy`,name:`Canopy Gate`,scute:`V1`,tier:1,neighbors:[1,5,9],length:360,bossLength:480,difficulty:1,text:`Where the forest first closes overhead.`,intro:`The flame has woken, little one. So have they. Stay close to it.`,hazard:y(`rain`,`Canopy rain`,`Rain is coming. Stand by the flame to shelter it.`,{drain:1.1}),special:`vinehound`,props:[`fern`,`flower`,`rock`,`pillar`],landmark:`gate`,palette:b(`#2f4630`,`#46603a`,`#7d7152`,`#4a4c40`,`#33583a`,`#5d7f3c`,`#2c6a70`,`#2c4540`,`#ffd9a0`,`#d8743c`),gen:{river:1,lakes:0,cliffs:.25,ruins:3,trees:.42,pools:0,falls:1}},{id:`sunken`,name:`Sunken Temple`,scute:`V2`,tier:2,neighbors:[0,2,5,6,9,10],length:480,bossLength:660,difficulty:1.3,text:`Prayer halls under knee-deep water.`,intro:`They used to sing here. The water remembers the tune.`,hazard:y(`tide`,`Rising tide`,`The tide is rising. Everything slows.`,{slow:.25,drain:1.3}),special:`drowned`,props:[`pillar`,`fern`,`statue`,`lily`],landmark:`temple`,palette:b(`#2a4a48`,`#3b6058`,`#7c8478`,`#4c5a58`,`#2c5a50`,`#4f8468`,`#1f7a80`,`#23474a`,`#c8f0e0`,`#4a8a8a`),gen:{river:1,lakes:3,cliffs:.2,ruins:6,trees:.25,pools:0,falls:2}},{id:`caldera`,name:`Heart Caldera`,scute:`V3`,tier:3,neighbors:[1,3,6,7,10,11],length:600,bossLength:900,difficulty:1.65,text:`Black stone, red light, a slow beat below.`,intro:`It is warm here. Do you feel it? Put your paw to the ground.`,hazard:y(`embers`,`Ember fall`,`Burning stone is falling. Keep moving.`,{strikes:2.2,strikeDmg:18,drain:.4}),special:`cinderling`,props:[`rock`,`pillar`,`deadtree`,`vent`],landmark:`heart`,palette:b(`#3a2c2a`,`#523830`,`#75604e`,`#3c3030`,`#4a4430`,`#7a5a30`,`#ff5a1c`,`#472a24`,`#ffb070`,`#ff5a2a`),gen:{river:0,lakes:0,cliffs:.4,ruins:3,trees:.18,pools:7,falls:0}},{id:`skyfalls`,name:`Sky Falls`,scute:`V4`,tier:4,neighbors:[2,4,7,8,11,12],length:600,bossLength:900,difficulty:2.15,text:`Rivers that step off into the air.`,intro:`Mind the edge. I have dropped things here that I still miss.`,hazard:y(`wind`,`Cliff gale`,`A gale is rising. Brace against it.`,{wind:3.2,drain:1.6}),special:`galewing`,props:[`rock`,`fern`,`pillar`,`flower`],landmark:`falls`,palette:b(`#3b5650`,`#567468`,`#8a8a78`,`#5c6a6c`,`#3c6a58`,`#74a070`,`#3a8aa8`,`#54727a`,`#e8f4ff`,`#8ab8d0`),gen:{river:3,lakes:1,cliffs:.5,ruins:2,trees:.25,pools:0,falls:4}},{id:`crown`,name:`Elder's Crown`,scute:`V5`,tier:6,neighbors:[3,8,12],length:600,bossLength:900,difficulty:3,text:`The last temple, and the first.`,intro:`We are nearly at the end of me, little one. I am glad it is you.`,hazard:y(`souls`,`Procession`,`The old ones are walking. Do not stand in their path.`,{strikes:2.4,strikeDmg:24,drain:1.4}),special:`oathkeeper`,props:[`statue`,`pillar`,`flower`,`rock`],landmark:`crown`,palette:b(`#3a3848`,`#544c5c`,`#8c8070`,`#4e4a58`,`#3e4a50`,`#8a7a4a`,`#4a5a90`,`#3c3448`,`#ffe0a8`,`#c08a5a`),gen:{river:1,lakes:0,cliffs:.3,ruins:8,trees:.2,pools:0,falls:1}},{id:`mangrove`,name:`Mangrove Maze`,scute:`C1`,tier:2,neighbors:[0,1,6],length:480,bossLength:660,difficulty:1.25,text:`Roots, brine and wrong turns.`,intro:`Roots know every path but tell no one. Follow the flame, not the ground.`,hazard:y(`rain`,`Salt squall`,`A squall is blowing in off the sea.`,{drain:1.5,wind:1.2}),special:`mudcrab`,props:[`root`,`fern`,`lily`,`rock`],landmark:`roots`,palette:b(`#3a4430`,`#4e5838`,`#786a4a`,`#48463a`,`#3a5a34`,`#6a8040`,`#3a6a58`,`#35463a`,`#f0e0a0`,`#a0884a`),gen:{river:3,lakes:2,cliffs:.05,ruins:1,trees:.6,pools:0,falls:2}},{id:`mushroom`,name:`Mushroom Hollow`,scute:`C2`,tier:3,neighbors:[1,2,5,7],length:600,bossLength:900,difficulty:1.6,text:`Soft light and softer ground.`,intro:`Tread lightly. Some of these are sleeping, and some are listening.`,hazard:y(`spores`,`Spore drift`,`Spores are drifting. Your legs feel heavy.`,{slow:.3,strikes:.8,strikeDmg:12,strikeSize:2.4,drain:.7}),special:`sporekin`,props:[`mushroom`,`mushroom`,`fern`,`rock`],landmark:`bigcap`,palette:b(`#3c3448`,`#52445a`,`#7a6a70`,`#483e50`,`#5a3a68`,`#b05a90`,`#4a5aa0`,`#3a2c48`,`#ffc8f0`,`#a05a90`),gen:{river:1,lakes:1,cliffs:.25,ruins:2,trees:.45,pools:3,falls:1}},{id:`crystal`,name:`Crystal Caverns`,scute:`C3`,tier:4,neighbors:[2,3,6,8],length:600,bossLength:900,difficulty:2.05,text:`The shell, seen from within.`,intro:`This is the inside of my shell. Please do not tell the others it glitters.`,hazard:y(`crystal`,`Resonance`,`The crystals are ringing. Watch the ground.`,{strikes:2.6,strikeDmg:20,strikeSize:1.5,drain:.5}),special:`shardling`,props:[`crystal`,`crystal`,`rock`,`pillar`],landmark:`geode`,palette:b(`#2c3450`,`#3e4668`,`#6a7090`,`#363c5c`,`#3c5a90`,`#7a70c8`,`#4a7ae0`,`#262c4c`,`#c8d8ff`,`#6a80d0`),gen:{river:0,lakes:2,cliffs:.65,ruins:1,trees:.1,pools:2,falls:1}},{id:`bone`,name:`Bone Garden`,scute:`C4`,tier:5,neighbors:[3,4,7],length:600,bossLength:900,difficulty:2.6,text:`Where they lay down to wait out the cold.`,intro:`Be gentle here. Even when they are not.`,hazard:y(`souls`,`Restless hour`,`The garden is waking.`,{strikes:2,strikeDmg:22,drain:1.2}),special:`ossuary`,props:[`bone`,`bone`,`deadtree`,`statue`],landmark:`ribs`,palette:b(`#4a463c`,`#625a48`,`#8e8468`,`#585246`,`#5a5a3c`,`#8a8450`,`#4a6a60`,`#443e38`,`#ffe8c0`,`#b07a50`),gen:{river:1,lakes:0,cliffs:.3,ruins:4,trees:.2,pools:3,falls:1}},{id:`bamboo`,name:`Bamboo Heights`,scute:`C5`,tier:2,neighbors:[0,1,10],length:480,bossLength:660,difficulty:1.25,text:`Green lines and long shadows.`,intro:`It bends so that it does not break. I have found that good advice.`,hazard:y(`wind`,`Leaning wind`,`The bamboo is leaning. Wind is on its way.`,{wind:2.4,drain:1.3}),special:`bambooblade`,props:[`bamboo`,`bamboo`,`rock`,`flower`],landmark:`pagoda`,palette:b(`#3e5434`,`#5a7040`,`#8a7c54`,`#525644`,`#5a8a3c`,`#9ab84a`,`#3a7a78`,`#465a40`,`#fff0b0`,`#d0a850`),gen:{river:1,lakes:0,cliffs:.4,ruins:2,trees:.5,pools:0,falls:2}},{id:`thunder`,name:`Thunder Plateau`,scute:`C6`,tier:3,neighbors:[1,2,9,11],length:600,bossLength:900,difficulty:1.65,text:`High, bare and always about to storm.`,intro:`Count after the flash. If you cannot count at all, run.`,hazard:y(`lightning`,`Thunderhead`,`Lightning is close. Watch the ground.`,{strikes:2.4,strikeDmg:22,strikeSize:1.7,drain:1.2}),special:`thunderhorn`,props:[`rock`,`rock`,`pillar`,`deadtree`],landmark:`spire`,palette:b(`#3c4250`,`#525868`,`#7c7a78`,`#484c5c`,`#445a50`,`#6a7a5a`,`#3a5a90`,`#343a50`,`#d8e4ff`,`#6a78a8`),gen:{river:0,lakes:1,cliffs:.6,ruins:3,trees:.12,pools:0,falls:1}},{id:`amber`,name:`Amber Ruins`,scute:`C7`,tier:4,neighbors:[2,3,10,12],length:600,bossLength:900,difficulty:2.1,text:`A city held still in gold.`,intro:`They wanted to keep everything. It is hard to blame them.`,hazard:y(`amber`,`Slow gold`,`Resin is seeping up. Everything drags.`,{slow:.35,strikes:1,strikeDmg:16,strikeSize:2.2,drain:.8}),special:`ambershell`,props:[`pillar`,`statue`,`rock`,`amber`],landmark:`obelisk`,palette:b(`#54442c`,`#6e5834`,`#94805a`,`#5c4c38`,`#6a6a30`,`#b8902c`,`#c08020`,`#54402a`,`#ffdc90`,`#e0983c`),gen:{river:0,lakes:1,cliffs:.25,ruins:9,trees:.2,pools:3,falls:1}},{id:`mistwater`,name:`Mistwater Lakes`,scute:`C8`,tier:5,neighbors:[3,4,11],length:600,bossLength:900,difficulty:2.6,text:`Still water. Do not trust the far shore.`,intro:`Some lamps are lit again. I think that was you.`,hazard:y(`mist`,`White hour`,`Mist is closing in. Keep the flame in sight.`,{slow:.15,drain:1.9}),special:`mistwalker`,props:[`lily`,`fern`,`statue`,`rock`],landmark:`lanterns`,palette:b(`#40565a`,`#587074`,`#828c84`,`#546468`,`#3e6a64`,`#7a9a80`,`#4a8a9a`,`#688488`,`#e8fff8`,`#9ac0c0`),gen:{river:1,lakes:5,cliffs:.1,ruins:3,trees:.3,pools:0,falls:2}}],S={runLength:1,bossTime:.8,overtime:100,spawnRate:1,enemyHp:1,enemyDmg:1,enemySpeed:1,enemyCap:260,enemyGrowth:.42,coopHp:.55,runDifficulty:.045,dailyDifficulty:1.15,thiefRate:1,grabTime:1.8,carrySpeed:4.2,eliteChance:.014,bossHp:1,flameHp:100,flameRest:75,flameSpeed:3.4,flameDropped:6,warmthRadius:7,warmthPower:.15,flameHeal:.4,revives:1,reviveDelay:3,liftTime:4,choiceTime:14,xpFirst:6,xpStep:4.2,xpCurve:1.16,emberRate:1,openRun:10,pvpDamage:.3,matchLength:480,respawnTime:6,holdTarget:200,raidTarget:5,carryTarget:120,flameReturn:45},C=(e,t,n,r,i,a,o)=>({group:e,key:t,label:n,min:r,max:i,step:a,hint:o}),w={heroes:[C(`Body`,`hp`,`Health`,20,500,1),C(`Body`,`speed`,`Run speed`,3,16,.1),C(`Body`,`armor`,`Armor`,0,20,.5,`Removed from every hit`),C(`Body`,`regen`,`Health per second`,0,6,.1),C(`Body`,`power`,`Damage multiplier`,.2,4,.05),C(`Body`,`magnet`,`Pickup range`,1,12,.1),C(`Dash`,`dashDist`,`Distance`,2,16,.5),C(`Dash`,`dashCd`,`Cooldown (s)`,.4,8,.1),C(`Special`,`spCd`,`Cooldown (s)`,1,40,.5),C(`Special`,`spDmg`,`Damage`,0,400,1),C(`Special`,`spRadius`,`Radius`,1,20,.5),C(`Special`,`spDur`,`Duration (s)`,.5,20,.5),C(`Ultimate`,`ultCd`,`Cooldown (s)`,5,180,1),C(`Ultimate`,`ultDmg`,`Damage`,0,1500,1),C(`Ultimate`,`ultRadius`,`Radius`,1,25,.5),C(`Ultimate`,`ultDur`,`Duration (s)`,.5,30,.5)],weapons:[C(`Attack`,`dmg`,`Damage`,1,200,1),C(`Attack`,`cd`,`Cooldown (s)`,.1,15,.05),C(`Attack`,`count`,`Count`,1,12,1),C(`Attack`,`range`,`Range`,1,30,.2),C(`Attack`,`size`,`Size`,.1,6,.05),C(`Motion`,`speed`,`Speed`,-10,50,.1),C(`Motion`,`life`,`Lifetime (s)`,.1,40,.1),C(`Motion`,`pierce`,`Pierce`,0,99,1),C(`Motion`,`homing`,`Homing`,0,15,.5),C(`Effect`,`knock`,`Knockback`,0,20,.5),C(`Effect`,`slow`,`Slow`,0,.9,.05),C(`Effect`,`poison`,`Poison per second`,0,60,1),C(`Effect`,`heal`,`Heal per hit`,0,10,.05)],passives:[C(`Effect`,`per`,`Gain per level`,0,5,.01)],enemies:[C(`Body`,`hp`,`Health`,1,1e3,1),C(`Body`,`speed`,`Speed`,.5,14,.1),C(`Body`,`dmg`,`Damage`,0,100,1),C(`Body`,`size`,`Size`,.2,3,.05),C(`Reward`,`xp`,`Essence`,0,60,1)],bosses:[C(`Body`,`hp`,`Health`,100,4e4,50),C(`Body`,`speed`,`Speed`,.5,12,.1),C(`Body`,`dmg`,`Damage`,1,150,1),C(`Body`,`size`,`Size`,.8,5,.1),C(`Attack`,`rate`,`Attack rate`,.3,4,.05)],zones:[C(`Runs`,`length`,`Normal run (s)`,60,1200,10),C(`Runs`,`bossLength`,`Big boss run (s)`,60,1500,10),C(`Runs`,`difficulty`,`Difficulty`,.3,8,.05),C(`Weather`,`hazard.every`,`Time between (s)`,15,300,5),C(`Weather`,`hazard.duration`,`Duration (s)`,0,60,1),C(`Weather`,`hazard.drain`,`Flame drain per second`,0,8,.1),C(`Weather`,`hazard.strikes`,`Strikes per second`,0,10,.1),C(`Weather`,`hazard.strikeDmg`,`Strike damage`,0,100,1),C(`Weather`,`hazard.wind`,`Wind`,0,10,.1),C(`Weather`,`hazard.slow`,`Slow`,0,.8,.05),C(`Terrain`,`gen.river`,`Rivers`,0,5,1),C(`Terrain`,`gen.lakes`,`Lakes`,0,8,1),C(`Terrain`,`gen.cliffs`,`Cliffs`,0,1,.05),C(`Terrain`,`gen.ruins`,`Ruins`,0,14,1),C(`Terrain`,`gen.trees`,`Trees`,0,1,.05),C(`Terrain`,`gen.pools`,`Hazard pools`,0,12,1),C(`Terrain`,`gen.falls`,`Waterfalls`,0,8,1,`Needs rivers or lakes`)],rules:[C(`Run`,`runLength`,`Run length multiplier`,.1,2,.05,`1 = the length set on each zone`),C(`Run`,`bossTime`,`Boss arrives at`,.2,1,.05,`Share of the run length`),C(`Run`,`overtime`,`Time to beat the boss (s)`,20,400,10,`After this the flame gutters`),C(`Run`,`runDifficulty`,`Extra difficulty per run`,0,.3,.005),C(`Run`,`dailyDifficulty`,`Daily challenge difficulty`,.3,8,.05,`Same in every zone, because upgrades are off`),C(`Enemies`,`spawnRate`,`Spawn rate`,.1,4,.05),C(`Enemies`,`enemyHp`,`Health`,.1,5,.05),C(`Enemies`,`enemyDmg`,`Damage`,0,5,.05),C(`Enemies`,`enemySpeed`,`Speed`,.3,2.5,.05),C(`Enemies`,`enemyCap`,`Most at once`,20,400,10),C(`Enemies`,`enemyGrowth`,`Health growth per minute`,0,1.5,.01),C(`Enemies`,`eliteChance`,`Elite chance`,0,.2,.002),C(`Enemies`,`bossHp`,`Boss health`,.1,5,.05),C(`Enemies`,`coopHp`,`Extra health per extra player`,0,2,.05),C(`Thieves`,`thiefRate`,`Thief rate`,0,4,.05),C(`Thieves`,`grabTime`,`Time to grab the flame (s)`,.3,10,.1),C(`Thieves`,`carrySpeed`,`Speed while carrying`,1,10,.1),C(`Flame`,`flameHp`,`Flame health`,20,500,5),C(`Flame`,`flameRest`,`Rest at a shrine (s)`,10,240,5),C(`Flame`,`flameSpeed`,`Travel speed`,1,10,.1),C(`Flame`,`flameDropped`,`Time on the ground (s)`,1,30,1),C(`Flame`,`warmthRadius`,`Shelter radius`,2,20,.5),C(`Flame`,`warmthPower`,`Damage bonus near flame`,0,1,.05),C(`Flame`,`flameHeal`,`Healing near a hero`,0,5,.1),C(`Heroes`,`revives`,`Revives`,0,9,1),C(`Heroes`,`reviveDelay`,`Revive delay (s)`,.5,15,.5),C(`Heroes`,`liftTime`,`Time to lift an ally (s)`,1,15,.5),C(`Heroes`,`choiceTime`,`Online level-up timer (s)`,5,40,1),C(`Levels`,`xpFirst`,`First level cost`,1,50,1),C(`Levels`,`xpStep`,`Added per level`,0,30,.1),C(`Levels`,`xpCurve`,`Curve`,1,2,.01),C(`Progress`,`emberRate`,`Embers earned`,0,10,.1),C(`Progress`,`openRun`,`Run that opens neighbouring zones`,1,10,1),C(`Versus`,`pvpDamage`,`Damage between heroes`,0,2,.05),C(`Versus`,`matchLength`,`Match length (s)`,60,1200,30),C(`Versus`,`respawnTime`,`Return time (s)`,1,20,1),C(`Versus`,`holdTarget`,`Flame Hold target`,20,600,10),C(`Versus`,`raidTarget`,`Flame Raid target`,1,20,1),C(`Versus`,`carryTarget`,`Free-for-all target`,20,600,10),C(`Versus`,`flameReturn`,`Flame returns after (s)`,10,180,5)]};function T(){return structuredClone({heroes:s,weapons:a,passives:c,enemies:f,bosses:h,zones:x,rules:S})}function E(e,t){let n=t.split(`.`),r=n.shift(),i;if(!Object.hasOwn(w,r))return null;if(r===`rules`)i=e.rules;else{let t=n.shift()??``;i=r===`zones`?e.zones.find(e=>e.id===t):Object.hasOwn(e[r],t)?e[r][t]:void 0}let a=n.join(`.`),o=w[r].find(e=>e.key===a);if(!i||!o)return null;for(;n.length>1;)i=i[n.shift()];return{holder:i,key:n[0],field:o}}var D=T();function O(e){let t={},n=[];if(!e||typeof e!=`object`||Array.isArray(e))return{overrides:t,rejected:[`not an object`]};for(let[r,i]of Object.entries(e)){let e=E(D,r);if(!e||typeof i!=`number`||!Number.isFinite(i)){n.push(r.slice(0,80));continue}let a=Math.min(e.field.max,Math.max(e.field.min,i));a!==e.holder[e.key]&&(t[r]=a)}return{overrides:t,rejected:n}}function k(e={}){let t=T();for(let[n,r]of Object.entries(O(e).overrides)){let e=E(t,n);e.holder[e.key]=r}return t}var A=class{s;constructor(e){this.s=e>>>0||1}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(this.next()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}};function j(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function ee(e){let t=(t,n)=>{let r=Math.imul(t,374761393)^Math.imul(n,668265263)^e;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296};return(e,n)=>{let r=Math.floor(e),i=Math.floor(n),a=e-r,o=n-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=t(r,i),u=t(r+1,i),d=t(r,i+1),f=t(r+1,i+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}}var M=new Set([`#`,`T`,`R`,`W`]),N=e=>Math.min(63,Math.max(0,Math.floor((e+64)/2))),P=e=>e*2-64+1,te=class{block=new Uint8Array(4096);kind=[];fields=new Map;constructor(e){for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=e.tiles[t][n];this.kind.push(r),this.block[t*64+n]=+!!M.has(r)}}tile(e,t){return this.kind[N(t)*64+N(e)]}blocked(e,t){return e<-64||t<-64||e>=64||t>=64||this.block[N(t)*64+N(e)]===1}move(e,t,n,r){let i=Math.max(1,Math.ceil(Math.hypot(t,n)/.8));for(let a=0;a<i;a++)e.x+=t/i,e.z+=n/i,this.push(e,r)}push(e,t){let n=64-t;e.x=Math.max(-n,Math.min(n,e.x)),e.z=Math.max(-n,Math.min(n,e.z));let r=N(e.x-t),i=N(e.x+t),a=N(e.z-t),o=N(e.z+t);for(let n=a;n<=o;n++)for(let a=r;a<=i;a++){if(!this.block[n*64+a])continue;let r=a*2-64,i=n*2-64,o=Math.max(r,Math.min(r+2,e.x)),s=Math.max(i,Math.min(i+2,e.z)),c=e.x-o,l=e.z-s,u=Math.hypot(c,l);if(u>=t)continue;if(u>1e-4){e.x+=c/u*(t-u),e.z+=l/u*(t-u);continue}let d=1/0,f=0,p=0;for(let[o,s,c]of[[-1,0,e.x-r],[1,0,r+2-e.x],[0,-1,e.z-i],[0,1,i+2-e.z]]){let e=a+o,r=n+s,i=c+(e>=0&&r>=0&&e<64&&r<64&&!this.block[r*64+e]?0:50);i<d&&(d=i,f=o*(c+t),p=s*(c+t))}e.x+=f,e.z+=p}}clear(e,t,n,r){let i=Math.hypot(n-e,r-t),a=Math.ceil(i/.9);for(let i=1;i<a;i++)if(this.blocked(e+(n-e)*i/a,t+(r-t)*i/a))return!1;return!0}field(e,t){let n=N(t)*64+N(e),r=this.fields.get(n);if(r)return r;this.fields.size>40&&this.fields.delete(this.fields.keys().next().value);let i=new Uint16Array(4096).fill(65535),a=new Uint16Array(4096),o=0,s=0;for(i[n]=0,a[s++]=n;o<s;){let e=a[o++],t=e%64,n=i[e]+1;t>0&&!this.block[e-1]&&i[e-1]===65535&&(i[e-1]=n,a[s++]=e-1),t<63&&!this.block[e+1]&&i[e+1]===65535&&(i[e+1]=n,a[s++]=e+1),e>=64&&!this.block[e-64]&&i[e-64]===65535&&(i[e-64]=n,a[s++]=e-64),e<4032&&!this.block[e+64]&&i[e+64]===65535&&(i[e+64]=n,a[s++]=e+64)}return this.fields.set(n,i),i}dist(e,t,n,r){return this.field(n,r)[N(t)*64+N(e)]}dir(e,t,n,r,i){let a=n,o=r;if(Math.hypot(n-e,r-t)>2&&!this.clear(e,t,n,r)){let i=this.field(n,r),s=N(e),c=N(t),l=i[c*64+s];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=s+t,r=c+e;if(!t&&!e||n<0||r<0||n>=64||r>=64||t&&e&&(this.block[c*64+n]||this.block[r*64+s]))continue;let u=i[r*64+n];u<l&&(l=u,a=P(n),o=P(r))}}let s=a-e,c=o-t,l=Math.hypot(s,c)||1;return i.x=s/l,i.z=c/l,i}open(e,t){if(!this.blocked(e,t))return{x:e,z:t};let n=N(e),r=N(t);for(let e=1;e<64;e++)for(let t=-e;t<=e;t++)for(let i=-e;i<=e;i++){if(Math.max(Math.abs(i),Math.abs(t))!==e)continue;let a=n+i,o=r+t;if(a>0&&o>0&&a<63&&o<63&&!this.block[o*64+a])return{x:P(a),z:P(o)}}return{x:0,z:0}}},ne=(e,t,n,r)=>({id:e,name:t,text:n,versus:!1,teams:`coop`,maxHeroes:4,flames:`single`,scoring:`none`,target:0,canLose:!0,respawn:0,meta:!0,even:!1,thieves:!0,schedule:`run`,duration:0,startLevel:1,spawnScale:1,arenas:!1,...r}),re={versus:!0,canLose:!1,respawn:1,meta:!1,thieves:!1,schedule:`match`,startLevel:3,spawnScale:.5,arenas:!0},ie=Object.fromEntries([ne(`campaign`,`Campaign`,`Thirteen zones across the shell. Free the Ancients, one run at a time.`,{}),ne(`endless`,`Endless`,`The flame wanders on. See how long you can follow it.`,{schedule:`endless`}),ne(`daily`,`Daily challenge`,`One zone, two twists, the same for everyone today.`,{meta:!1,even:!0}),ne(`rush`,`Boss rush`,`One guardian from every zone, back to back.`,{schedule:`rush`,startLevel:12,spawnScale:.35}),ne(`practice`,`Practice`,`Try any hero anywhere. Nothing here can end the run.`,{canLose:!1,respawn:1,schedule:`none`,spawnScale:.5}),ne(`hold`,`Flame hold`,`Two teams, one flame. Bring it to your shrine and keep it there.`,{...re,teams:`two`,maxHeroes:6,scoring:`hold`}),ne(`raid`,`Flame raid`,`Each team guards a flame. Steal theirs, protect yours.`,{...re,teams:`two`,maxHeroes:6,flames:`perTeam`,scoring:`raid`}),ne(`ffa`,`Free-for-all`,`Everyone for themselves. Score while you carry the flame.`,{...re,teams:`solo`,maxHeroes:6,scoring:`carry`})].map(e=>[e.id,e])),ae={swift:{name:`Swift dead`,text:`Enemies move 25% faster.`},thieves:{name:`Orange night`,text:`Twice as many thieves.`},glass:{name:`Glass paws`,text:`You deal and take 50% more damage.`},storm:{name:`Bad weather`,text:`Weather comes twice as often.`},giants:{name:`Giants`,text:`Fewer enemies, each far tougher.`},hungry:{name:`Thin air`,text:`You do not recover health over time.`},restless:{name:`Restless flame`,text:`The flame rests half as long.`}},oe=e=>e===5||e===10,se=(e,t)=>`z${e+1}r${t}`,ce=[`arena1`,`arena2`,`arena3`];function le(e,t,n){let r=Object.values(e.bosses).filter(e=>e.zone===t);if(oe(n))return{id:r.filter(e=>e.tier===`big`)[n===5?0:1].id,twist:0};let i=n<5?n-1:n-2;return{id:r.find(e=>e.tier===`mini`).id,twist:i%_.length}}function ue(e,t,n){if(n===0)return!0;let r=n=>(t.cleared[n]??0)>=e.rules.openRun;return n===4?e.zones.every((e,t)=>t===4||r(t)):e.zones[n].neighbors.some(r)||(t.cleared[n]??0)>0}var de=(e,t,n,r)=>ue(e,t,n)&&r<=Math.min(10,(t.cleared[n]??0)+1),fe=e=>i.slice(0,1+new Set(e.bosses).size);function pe(e){let t=j(`turtle-sky-`+e),n=new A(t),r=n.shuffle(Object.keys(ae)).slice(0,2);return{zone:n.int(0,12),run:n.pick([3,5,7,10]),seed:t,mutators:r}}function me(e,t,n,r,i=!1){let a=e.zones[t],o=a.gen,s=new A(n^20907),c=ee(n),l=Array.from({length:64},()=>Array(64).fill(`.`)),u=(e,t)=>e>=2&&t>=2&&e<62&&t<62,d=(e,t,n)=>{u(e,t)&&(l[t][e]=n)},f=(e,t,n,r,i=0)=>{for(let a=Math.floor(t-n-1);a<=t+n+1;a++)for(let o=Math.floor(e-n-1);o<=e+n+1;o++)Math.hypot(o-e,a-t)<=n+(c(o*.5,a*.5)-.5)*i&&d(o,a,r)};for(let e=2;e<62;e++)for(let t=2;t<62;t++)c(t*.13+40,e*.13)>1.02-o.cliffs*.42?l[e][t]=`#`:c(t*.17,e*.17+90)>.86-o.trees*.42&&s.chance(.25+o.trees*.45)&&(l[e][t]=`T`);for(let e=0;e<o.lakes;e++){let e=s.int(9,54),t=s.int(9,54),n=s.range(2.5,5);f(e,t,n+1.4,`~`,2),f(e,t,n,`W`,2)}for(let e=0;e<o.pools;e++)f(s.int(8,55),s.int(8,55),s.range(1,2.2),`h`,1.4);for(let e=0;e<o.river;e++){let e=s.chance(.5),t=s.range(12,52),n=0;for(let r=0;r<64;r++){n=Math.max(-.7,Math.min(.7,n+s.range(-.25,.25))),t=Math.max(8,Math.min(55,t+n));let[i,a]=e?[r,t]:[t,r];f(i,a,1.9,`~`,1),f(i,a,1.05,`W`)}}for(let e=0;e<o.ruins;e++){let e=s.int(5,9),t=s.int(5,9),n=s.int(5,58-e),r=s.int(5,58-t);for(let i=0;i<t;i++)for(let a=0;a<e;a++){let o=a===0||i===0||a===e-1||i===t-1;d(n+a,r+i,o&&s.chance(.55)?`R`:`,`)}}let p=[];if(i)p.push([32,32]);else{p.push([32,32]);let e=s.range(0,Math.PI*2);for(let t=0;t<5;t++){let n=e+t/5*Math.PI*2+s.range(-.25,.25),r=s.range(14,20);p.push([Math.round(32+Math.cos(n)*r),Math.round(32+Math.sin(n)*r)])}}let m=i?[[32,11],[32,52]]:[],h=(e,t,n)=>{f(e,t,n+1.2,`.`,1.5),f(e,t,n,`,`)},g=(e,t)=>{let[n,r]=e,i=0,a=s.range(0,100);for(;Math.hypot(t[0]-n,t[1]-r)>1&&i++<400;){let e=Math.atan2(t[1]-r,t[0]-n)+(c(i*.12,a)-.5)*1.9*Math.min(1,Math.hypot(t[0]-n,t[1]-r)/8);n+=Math.cos(e)*.7,r+=Math.sin(e)*.7;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=Math.round(n)+t,a=Math.round(r)+e;if(u(i,a)&&(t===0||e===0||`T#RW`.includes(l[a][i]))){if(l[a][i]===`~`&&(t||e))continue;l[a][i]=`,`}}}};for(let e of p)h(e[0],e[1],3.4);for(let e of m)h(e[0],e[1],4.2);for(let e=1;e<p.length;e++)g(p[0],p[e]),g(p[e],p[e%5+1]);let _=i?[]:[[32,1],[62,32],[32,62],[1,32]].map(([e,t])=>e===32?[e+s.int(-12,12),t]:[e,t+s.int(-12,12)]);for(let e of _)g(e,[...p].sort((t,n)=>Math.hypot(t[0]-e[0],t[1]-e[1])-Math.hypot(n[0]-e[0],n[1]-e[1]))[0]);if(i)for(let e of m)g(e,p[0]),g(e,[10,32]),g(e,[53,32]);if(i)for(let e=0;e<32;e++)for(let t=0;t<64;t++)l[63-e][63-t]=l[e][t];for(let e=0;e<64;e++)for(let t=0;t<64;t++)u(t,e)||(l[e][t]=`#`);for(let[e,t]of _)for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)for(let i=0;i<3;i++){let a=e+r+(e<3?-i+1:e>60?i-1:0),o=t+n+(t<3?-i+1:t>60?i-1:0);a>=0&&o>=0&&a<64&&o<64&&(l[o][a]=`,`)}let v=([e,t])=>({x:P(e),z:P(t)}),y={id:r,name:`${a.name}`,zone:t,seed:n,tiles:l.map(e=>e.join(``)),start:{x:P(32),z:P(32)+5},shrines:p.map(v),exits:_.map(v),bases:i?[{x:P(m[0][0]),z:P(m[0][1])},{x:-P(m[0][0]),z:-P(m[0][1])}]:[]};return i&&(y.shrines=[{x:0,z:0}]),function(e){for(let t=0;t<12;t++){let t=new te(e),n=t.open(e.start.x,e.start.z),r=[...e.shrines,...e.exits,...e.bases].find(e=>t.dist(e.x,e.z,n.x,n.z)===65535);if(!r)return e;let i=e.tiles.map(e=>e.split(``));for(let e=0;e<=120;e++){let t=N(n.x+(r.x-n.x)*e/120),a=N(n.z+(r.z-n.z)*e/120);for(let[e,n]of[[0,0],[1,0],[0,1]])`T#RW`.includes(i[a+n]?.[t+e]??`.`)&&(i[a+n][t+e]=`,`)}e.tiles=i.map(e=>e.join(``))}return e}(y),i?y:function(e,t,n){let r=[],i=[e.start,...e.shrines,...e.exits],a=(t,n,r)=>t.includes(e.tiles[r][n]);for(let e=5;e<58;e++)for(let t=4;t<55;t++){let n=!0;for(let r=0;r<5&&n;r++)n=a(`W~`,t+r,e+1)&&a(`.T#~`,t+r,e)&&a(`.T#~`,t+r,e-1)&&(r<1||r>3||a(`W~`,t+r,e+2));n&&i.every(n=>Math.hypot(N(n.x)-t-2,N(n.z)-e)>6)&&r.push([t,e])}let o=[];for(let[a,s]of n.shuffle(r)){if(o.length>=t)break;if(o.some(e=>Math.hypot(e[0]-a,e[1]-s)<13))continue;let n=e.tiles,r=n.map(e=>e.split(``));for(let e=0;e<5;e++)r[s][a+e]=`#`,r[s-1][a+e]=`#`;e.tiles=r.map(e=>e.join(``));let c=new te(e);i.every(t=>c.dist(t.x,t.z,e.start.x,e.start.z)!==65535)?o.push([a,s]):e.tiles=n}return e}(y,o.falls,new A(n^31249))}var he=[1,9,7],ge=(e,t)=>me(e,he[Math.max(0,ce.indexOf(t))],j(t),t,!0);function _e(e){let t=e,n=[];if(!t||typeof t!=`object`)return[`The map is not readable.`];(typeof t.id!=`string`||typeof t.name!=`string`||t.name.length>60)&&n.push(`The map needs an id and a name of up to 60 characters.`),(!Number.isInteger(t.zone)||t.zone<0||t.zone>12)&&n.push(`The zone is not valid.`),Number.isFinite(t.seed)||n.push(`The seed is not a number.`),Array.isArray(t.tiles)&&t.tiles.length===64&&t.tiles.every(e=>typeof e==`string`&&e.length===64&&[...e].every(e=>`.,~W#TRh`.includes(e)))||n.push(`Terrain must be 64 by 64 known tiles.`);let r=(e,t)=>Array.isArray(e)&&e.length<=t&&e.every(e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.abs(e.x)<=64&&Math.abs(e.z)<=64);if(r(t.shrines,16)&&r(t.exits,12)&&r(t.bases,2)&&r([t.start],1)||n.push(`A marker is missing or outside the map.`),n.length)return n;let i=t.id.startsWith(`arena`);i&&t.bases.length!==2&&n.push(`An arena needs two home shrines.`),i&&t.shrines.length<1&&n.push(`An arena needs a centre shrine.`),!i&&t.shrines.length<2&&n.push(`Place at least two shrines so the flame can travel.`),!i&&t.exits.length<1&&n.push(`Place at least one exit for thieves.`);let a=new te(t);a.blocked(t.start.x,t.start.z)&&n.push(`The start is inside something solid.`);let o=(e,r)=>r.forEach((r,i)=>{a.blocked(r.x,r.z)?n.push(`${e} ${i+1} is inside something solid.`):a.dist(r.x,r.z,t.start.x,t.start.z)===65535&&n.push(`${e} ${i+1} cannot be reached from the start.`)});o(`Shrine`,t.shrines),o(`Exit`,t.exits),o(`Home shrine`,t.bases);let s=0;for(let e of t.tiles)for(let t of e)`#TRW`.includes(t)||s++;return s<500&&n.push(`There is too little open ground.`),n}var ve=[`Thank you, little one. It is still burning. So am I.`,`You ran so far for something so small. I noticed.`,`Rest a moment. I will keep swimming.`,`They were not always angry. Thank you for being patient with them.`,`I felt you up there. Light feet. Kind ones.`,`The flame likes you. It told me so, in its way.`,`Another night. I had stopped counting them. I may start again.`,`You are tired. I carry islands, and even I get tired. Sit.`,`I would shake your paw, but my flippers are very far away.`,`Every time you win, the water around me is a little warmer.`],ye={fallen:[`You fell. That is all it was. The flame hid itself until you woke.`,`Even I have been knocked over once. It took a century to turn back.`],stolen:[`They carried it as far as the edge. Then it slipped home to me. Go again?`,`They are fast. You are faster. Cut them off before the edge.`],quenched:[`It went dark for a breath. I held the last spark under my tongue.`,`Weather is only weather. Stand close to the flame and it will hold.`],left:[`Come back when you are ready. I am slow. I will still be here.`]},be=[`Nuoma remembered first. Then the others. They stood beside you at the end, did you see?`,`It was never a treasure. It is only my life, wandering about, looking at things.`,`The raiders were cold. We will find them a warmer sea. I know several.`,`Thank you for staying. My name is long, but you may call me what the frogs do. They call me Home.`],xe=`attached`,Se=1e3,Ce=1001,we=1002,F=1003,Te=1004,Ee=1005,et=1006,tt=1007,nt=1008,rt=1009,I=1010,it=1011,at=1012,L=1013,ot=1014,R=1015,st=1016,ct=1017,lt=1018,ut=1020,dt=35902,ft=35899,pt=1021,mt=1022,ht=1023,gt=1026,_t=1027,vt=1028,yt=1029,bt=1030,xt=1031,St=1033,Ct=33776,wt=33777,Tt=33778,Et=33779,en=35840,tn=35841,nn=35842,rn=35843,an=36196,on=37492,sn=37496,cn=37488,ln=37489,un=37490,dn=37491,fn=37808,pn=37809,mn=37810,hn=37811,gn=37812,_n=37813,vn=37814,yn=37815,bn=37816,xn=37817,Sn=37818,Cn=37819,wn=37820,Tn=37821,En=36492,er=36494,tr=36495,nr=36283,rr=36284,ir=36285,ar=36286,or=2300,sr=2301,cr=2302,lr=2303,ur=2400,dr=2401,fr=2402,pr=2500,mr=3200,hr=`srgb`,gr=`srgb-linear`,_r=`linear`,vr=`srgb`,yr=7680,br=35044,xr=35048,Sr=2e3;function Cr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wr={};function Tr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Er(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Er(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Er(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ei(...e){let t=e.join(` `);t in wr||(wr[t]=!0,z(...e))}var ti={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ri=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ii=1234567,ai=Math.PI/180,oi=180/Math.PI;function si(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ri[e&255]+ri[e>>8&255]+ri[e>>16&255]+ri[e>>24&255]+`-`+ri[t&255]+ri[t>>8&255]+`-`+ri[t>>16&15|64]+ri[t>>24&255]+`-`+ri[n&63|128]+ri[n>>8&255]+`-`+ri[n>>16&255]+ri[n>>24&255]+ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]).toLowerCase()}function ci(e,t,n){return Math.max(t,Math.min(n,e))}function li(e,t){return(e%t+t)%t}function ui(e,t,n){return(1-n)*e+n*t}function di(e){return 2**Math.floor(Math.log2(e))}function fi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var hi={DEG2RAD:ai,RAD2DEG:oi,generateUUID:si,clamp:ci,euclideanModulo:li,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ui,damp:function(e,t,n,r){return ui(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(li(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ii=e);let t=ii+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ai},radToDeg:function(e){return e*oi},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:di,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:mi,denormalize:pi},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ci(this.x,e.x,t.x),this.y=ci(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ci(this.x,e,t),this.y=ci(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ci(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ci(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ci(this.x,e.x,t.x),this.y=ci(this.y,e.y,t.y),this.z=ci(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ci(this.x,e,t),this.y=ci(this.y,e,t),this.z=ci(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _i.copy(this).projectOnVector(e),this.sub(_i)}reflect(e){return this.sub(_i.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ci(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_i=new H,vi=new gi,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ei(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yi.makeScale(e,t)),this}rotate(e){return ei(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yi.makeRotation(-e)),this}translate(e,t){return ei(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yi=new U,bi=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xi=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Si=function(){let e={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ci(e.r),e.g=Ci(e.g),e.b=Ci(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wi(e.r),e.g=wi(e.g),e.b=wi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_r:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gr]:{primaries:t,whitePoint:r,transfer:_r,toXYZ:bi,fromXYZ:xi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hr},outputColorSpaceConfig:{drawingBufferColorSpace:hr}},[hr]:{primaries:t,whitePoint:r,transfer:vr,toXYZ:bi,fromXYZ:xi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hr}}}),e}();function Ci(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ti,Ei=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ti===void 0&&(Ti=Cr(`canvas`)),Ti.width=e.width,Ti.height=e.height;let t=Ti.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Cr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ci(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ci(t[e]/255)*255):t[e]=Ci(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ea=0,ta=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ea++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(na(r[t].image)):e.push(na(r[t]))}else e=na(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function na(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ei.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var ra=0,ia=new H,aa=class e extends ni{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ce,i=Ce,a=et,o=nt,s=ht,c=rt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=si(),this.name=``,this.source=new ta(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Se:e.x-=Math.floor(e.x);break;case Ce:e.x=e.x<0?0:1;break;case we:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Se:e.y-=Math.floor(e.y);break;case Ce:e.y=e.y<0?0:1;break;case we:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};aa.DEFAULT_IMAGE=null,aa.DEFAULT_MAPPING=300,aa.DEFAULT_ANISOTROPY=1;var oa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ci(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ci(this.x,e.x,t.x),this.y=ci(this.y,e.y,t.y),this.z=ci(this.z,e.z,t.z),this.w=ci(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ci(this.x,e,t),this.y=ci(this.y,e,t),this.z=ci(this.z,e,t),this.w=ci(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new oa(0,0,e,t),this.scissorTest=!1,this.viewport=new oa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new aa({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ta(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ca=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends aa{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=Ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ua=class extends aa{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=F,this.minFilter=F,this.wrapR=Ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/da.setFromMatrixColumn(e,0).length(),i=1/da.setFromMatrixColumn(e,1).length(),a=1/da.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pa,e,ma)}lookAt(e,t,n){let r=this.elements;return _a.subVectors(e,t),_a.lengthSq()===0&&(_a.z=1),_a.normalize(),ha.crossVectors(n,_a),ha.lengthSq()===0&&(Math.abs(n.z)===1?_a.x+=1e-4:_a.z+=1e-4,_a.normalize(),ha.crossVectors(n,_a)),ha.normalize(),ga.crossVectors(_a,ha),r[0]=ha.x,r[4]=ga.x,r[8]=_a.x,r[1]=ha.y,r[5]=ga.y,r[9]=_a.y,r[2]=ha.z,r[6]=ga.z,r[10]=_a.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=da.set(r[0],r[1],r[2]).length(),o=da.set(r[4],r[5],r[6]).length(),s=da.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fa.copy(this);let c=1/a,l=1/o,u=1/s;return fa.elements[0]*=c,fa.elements[1]*=c,fa.elements[2]*=c,fa.elements[4]*=l,fa.elements[5]*=l,fa.elements[6]*=l,fa.elements[8]*=u,fa.elements[9]*=u,fa.elements[10]*=u,t.setFromRotationMatrix(fa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Sr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Sr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},da=new H,fa=new W,pa=new H(0,0,0),ma=new H(1,1,1),ha=new H,ga=new H,_a=new H,va=new W,ya=new gi,ba=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ci(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ci(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ci(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ci(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ci(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ci(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return va.makeRotationFromQuaternion(e),this.setFromRotationMatrix(va,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ya.setFromEuler(this),this.setFromQuaternion(ya,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ba.DEFAULT_ORDER=`XYZ`;var xa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sa=0,Ca=new H,wa=new gi,Ta=new W,Ea=new H,eo=new H,to=new H,no=new gi,ro=new H(1,0,0),io=new H(0,1,0),ao=new H(0,0,1),oo={type:`added`},so={type:`removed`},co={type:`childadded`,child:null},lo={type:`childremoved`,child:null},uo=!0,fo=!0,po=class e extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sa++}),this.uuid=si(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ba,r=new gi,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=uo,this.matrixWorldAutoUpdate=fo,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(ro,e)}rotateY(e){return this.rotateOnAxis(io,e)}rotateZ(e){return this.rotateOnAxis(ao,e)}translateOnAxis(e,t){return Ca.copy(e).applyQuaternion(this.quaternion),this.position.add(Ca.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ro,e)}translateY(e){return this.translateOnAxis(io,e)}translateZ(e){return this.translateOnAxis(ao,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ta.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ta.lookAt(eo,Ea,this.up):Ta.lookAt(Ea,eo,this.up),this.quaternion.setFromRotationMatrix(Ta),r&&(Ta.extractRotation(r.matrixWorld),wa.setFromRotationMatrix(Ta),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oo),co.child=e,this.dispatchEvent(co),co.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(so),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oo),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,to),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,no,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),uo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),uo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fo=e}};po.DEFAULT_UP=new H(0,1,0);var mo=class extends po{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ho={type:`move`},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ho)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_o={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vo={h:0,s:0,l:0},yo={h:0,s:0,l:0};function bo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Si.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Si.workingColorSpace){return this.r=e,this.g=t,this.b=n,Si.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Si.workingColorSpace){if(e=li(e,1),t=ci(t,0,1),n=ci(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bo(i,r,e+1/3),this.g=bo(i,r,e),this.b=bo(i,r,e-1/3)}return Si.colorSpaceToWorking(this,r),this}setStyle(e,t=hr){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hr){let n=_o[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hr){return Si.workingToColorSpace(xo.copy(this),e),Math.round(ci(xo.r*255,0,255))*65536+Math.round(ci(xo.g*255,0,255))*256+Math.round(ci(xo.b*255,0,255))}getHexString(e=hr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Si.workingColorSpace){Si.workingToColorSpace(xo.copy(this),t);let n=xo.r,r=xo.g,i=xo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Si.workingColorSpace){return Si.workingToColorSpace(xo.copy(this),t),e.r=xo.r,e.g=xo.g,e.b=xo.b,e}getStyle(e=hr){Si.workingToColorSpace(xo.copy(this),e);let t=xo.r,n=xo.g,r=xo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vo),this.setHSL(vo.h+e,vo.s+t,vo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vo),e.getHSL(yo),vo.s===0&&(vo.h=yo.h),yo.s===0&&(yo.h=vo.h);let n=ui(vo.h,yo.h,t),r=ui(vo.s,yo.s,t),i=ui(vo.l,yo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xo=new G;G.NAMES=_o;var So=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Co=class extends po{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ba,this.environmentIntensity=1,this.environmentRotation=new ba,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wo=new H,To=new H,Eo=new H,es=new H,ts=new H,ns=new H,rs=new H,is=new H,as=new H,os=new H,ss=new oa,cs=new oa,ls=new oa,us=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wo.subVectors(e,t),r.cross(wo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wo.subVectors(r,t),To.subVectors(n,t),Eo.subVectors(e,t);let a=wo.dot(wo),o=wo.dot(To),s=wo.dot(Eo),c=To.dot(To),l=To.dot(Eo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,es)!==null&&es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,es)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,es.x),s.addScaledVector(a,es.y),s.addScaledVector(o,es.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ss.setScalar(0),cs.setScalar(0),ls.setScalar(0),ss.fromBufferAttribute(e,t),cs.fromBufferAttribute(e,n),ls.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ss,i.x),a.addScaledVector(cs,i.y),a.addScaledVector(ls,i.z),a}static isFrontFacing(e,t,n,r){return wo.subVectors(n,t),To.subVectors(e,t),wo.cross(To).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wo.subVectors(this.c,this.b),To.subVectors(this.a,this.b),wo.cross(To).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ts.subVectors(r,n),ns.subVectors(i,n),is.subVectors(e,n);let s=ts.dot(is),c=ns.dot(is);if(s<=0&&c<=0)return t.copy(n);as.subVectors(e,r);let l=ts.dot(as),u=ns.dot(as);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ts,a);os.subVectors(e,i);let f=ts.dot(os),p=ns.dot(os);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ns,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ts,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ds=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ps.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ps.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ps.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ps):ps.fromBufferAttribute(r,t),ps.applyMatrix4(e.matrixWorld),this.expandByPoint(ps);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ms.copy(e.boundingBox)),ms.applyMatrix4(e.matrixWorld),this.union(ms)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ps),ps.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xs),Ss.subVectors(this.max,xs),hs.subVectors(e.a,xs),gs.subVectors(e.b,xs),_s.subVectors(e.c,xs),!Es(Ts,hs,gs,_s,Ss)))return!1;vs.subVectors(gs,hs),ys.subVectors(_s,gs),bs.subVectors(hs,_s);let t=[0,-vs.z,vs.y,0,-ys.z,ys.y,0,-bs.z,bs.y,vs.z,0,-vs.x,ys.z,0,-ys.x,bs.z,0,-bs.x,-vs.y,vs.x,0,-ys.y,ys.x,0,-bs.y,bs.x,0];return Es(t,hs,gs,_s,Ss)?(Cs.crossVectors(vs,ys),t=[Cs.x,Cs.y,Cs.z],Es(t,hs,gs,_s,Ss)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ps).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ps).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new H,new H,new H,new H,new H,new H,new H,new H],ps=new H,ms=new ds,hs=new H,gs=new H,_s=new H,vs=new H,ys=new H,bs=new H,xs=new H,Ss=new H,Cs=new H,ws=new H,Ts=[1,0,0,0,1,0,0,0,1];function Es(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ws.fromArray(e,a);let o=i.x*Math.abs(ws.x)+i.y*Math.abs(ws.y)+i.z*Math.abs(ws.z),s=t.dot(ws),c=n.dot(ws),l=r.dot(ws);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ec=new H,tc=new V,nc=0,rc=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=br,this.updateRanges=[],this.gpuType=R,this.version=0,this._normalizationScale=e===void 0?void 0:fi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix3(e),this.setXY(t,tc.x,tc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix4(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyNormalMatrix(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.transformDirection(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mi(e,this.array):Math.round(e*t)}},ic=class extends rc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ac=class extends rc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oc=class extends rc{constructor(e,t,n){super(new Float32Array(e),t,n)}},sc=new ds,cc=new H,lc=new H,uc=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cc.subVectors(e,this.center);let t=cc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cc.copy(e.center).add(lc)),this.expandByPoint(cc.copy(e.center).sub(lc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dc=0,fc=new W,pc=new po,mc=new H,hc=new ds,gc=new ds,_c=new H,vc=new H,yc=new H,bc=class e extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=si(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ac:ic)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fc.makeRotationFromQuaternion(e),this.applyMatrix4(fc),this}rotateX(e){return fc.makeRotationX(e),this.applyMatrix4(fc),this}rotateY(e){return fc.makeRotationY(e),this.applyMatrix4(fc),this}rotateZ(e){return fc.makeRotationZ(e),this.applyMatrix4(fc),this}translate(e,t,n){return fc.makeTranslation(e,t,n),this.applyMatrix4(fc),this}scale(e,t,n){return fc.makeScale(e,t,n),this.applyMatrix4(fc),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mc).negate(),this.translate(mc.x,mc.y,mc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hc.setFromBufferAttribute(n),this.morphTargetsRelative?(vc.addVectors(this.boundingBox.min,hc.min),yc.addVectors(this.boundingBox.max,hc.max),this.boundingBox.expandByPoint(vc),this.boundingBox.expandByPoint(yc)):(this.boundingBox.expandByPoint(hc.min),this.boundingBox.expandByPoint(hc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(hc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gc.setFromBufferAttribute(n),this.morphTargetsRelative?(vc.addVectors(hc.min,gc.min),yc.addVectors(hc.max,gc.max),hc.expandByPoint(vc),hc.expandByPoint(yc)):(hc.expandByPoint(gc.min),hc.expandByPoint(gc.max))}hc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_c.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_c));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_c.fromBufferAttribute(a,t),o&&(mc.fromBufferAttribute(e,t),_c.add(mc)),r=Math.max(r,n.distanceToSquared(_c))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_c.fromBufferAttribute(e,t),_c.normalize(),e.setXYZ(t,_c.x,_c.y,_c.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rc(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=br,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=si()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Cc=new H,wc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fi(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix4(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyNormalMatrix(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.transformDirection(e),this.setXYZ(t,Cc.x,Cc.y,Cc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Tr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new rc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pi(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mi(e,this.data.array):Math.round(e*t)}},Tc=new H,Ec=new H,el=new U,tl=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Tc.subVectors(n,t).cross(Ec.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Tc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||el.getNormalMatrix(e),r=this.coplanarPoint(Tc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nl=0,rl=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nl++}),this.uuid=si(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new tl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},il=new H,al=new H,ol=new H,sl=new H,cl=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,il)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=il.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(il.copy(this.origin).addScaledVector(this.direction,t),il.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){al.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),sl.copy(this.origin).sub(al);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ol),o=sl.dot(this.direction),s=-sl.dot(ol),c=sl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(al).addScaledVector(ol,d),f}intersectSphere(e,t){if(e.radius<0)return null;il.subVectors(e.center,this.origin);let n=il.dot(this.direction),r=il.dot(il)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,il)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,ne=T-N*D,re=E-P*D,ie=O-N*A,ae=k-P*A,oe=j-N*M,se=ee-P*M,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=te*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ll=class extends rl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ba,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ul=new W,dl=new cl,fl=new uc,pl=new H,ml=new H,hl=new H,gl=new H,_l=new H,vl=new H,yl=new H,bl=new V,xl=new V,Sl=new V,Cl=new oa,wl=new oa,Tl=new H,El=new H,eu=class extends po{constructor(e=new bc,t=new ll){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){wl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Cl.fromBufferAttribute(a[e],t),o?wl.addScaledVector(Cl,r):wl.addScaledVector(Cl.sub(n),r))}n.add(wl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(i),dl.copy(e.ray).recast(e.near),fl.containsPoint(dl.origin)===!1&&(dl.intersectSphere(fl,pl)===null||dl.origin.distanceToSquared(pl)>(e.far-e.near)**2)||(ul.copy(i).invert(),dl.copy(e.ray).applyMatrix4(ul),(n.boundingBox===null||dl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,dl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=tu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=tu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=tu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=tu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function tu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ml),e.getVertexAttribute(`position`,c,hl),e.getVertexAttribute(`position`,l,gl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;El.copy(s),El.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(El);return c<n.near||c>n.far?null:{distance:c,point:El.clone(),object:e}}(e,t,n,r,ml,hl,gl,Tl);if(u){let t=new H;us.getBarycoord(Tl,ml,hl,gl,t),i&&(e.getVertexAttribute(`uv`,s,bl),e.getVertexAttribute(`uv`,c,xl),e.getVertexAttribute(`uv`,l,Sl),u.uv=new V().addScaledVector(bl,t.x).addScaledVector(xl,t.y).addScaledVector(Sl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,bl),e.getVertexAttribute(`uv1`,c,xl),e.getVertexAttribute(`uv1`,l,Sl),u.uv1=new V().addScaledVector(bl,t.x).addScaledVector(xl,t.y).addScaledVector(Sl,t.z)),o&&(e.getVertexAttribute(`normal`,s,_l),e.getVertexAttribute(`normal`,c,vl),e.getVertexAttribute(`normal`,l,yl),u.normal=new H().addScaledVector(_l,t.x).addScaledVector(vl,t.y).addScaledVector(yl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};us.getNormal(ml,hl,gl,n.normal),u.face=n,u.barycoord=t}return u}var nu=new oa,ru=new oa,iu=new oa,au=new oa,ou=new oa,su=new H,cu=new uc,lu=new W,uu=new cl,du=class extends eu{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=xe,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ds),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,su),this.boundingBox.expandByPoint(su)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new uc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,su),this.boundingSphere.expandByPoint(su)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cu.copy(this.boundingSphere),cu.applyMatrix4(r),e.ray.intersectsSphere(cu)!==!1&&(lu.copy(r).invert(),uu.copy(e.ray).applyMatrix4(lu),this.boundingBox===null||uu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,uu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ou.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ou),n.x=ou.x,n.y=ou.y,n.z=ou.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new oa,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ru.fromBufferAttribute(r.attributes.skinIndex,e),iu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(nu.copy(t),t.set(0,0,0,0)):(nu.set(t.x,t.y,t.z,1),t.set(0,0,0)),nu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=iu.getComponent(e);if(r!==0){let i=ru.getComponent(e);au.copy(nu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(au,r)}}return t.isVector4&&(t.w=nu.w),t.applyMatrix4(this.bindMatrixInverse)}},fu=class extends po{constructor(){super(),this.isBone=!0,this.type=`Bone`}},pu=class extends aa{constructor(e=null,t=1,n=1,r,i,a,o,s,c=F,l=F,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mu=new W,hu=new W,gu=class e{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:hu;mu.multiplyMatrices(i,t[r]),mu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pu(t,e,e,ht,R);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new fu),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},_u=class extends rc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vu=new W,yu=new W,bu=[],xu=new ds,Su=new W,Cu=new eu,wu=new uc,Tu=class extends eu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _u(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Su)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vu),xu.copy(e.boundingBox).applyMatrix4(vu),this.boundingBox.union(xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vu),wu.copy(e.boundingSphere).applyMatrix4(vu),this.boundingSphere.union(wu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cu.geometry=this.geometry,Cu.material=this.material,Cu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(n),e.ray.intersectsSphere(wu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vu),yu.multiplyMatrices(n,vu),Cu.matrixWorld=yu,Cu.raycast(e,bu);for(let e=0,n=bu.length;e<n;e++){let n=bu[e];n.instanceId=i,n.object=this,t.push(n)}bu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _u(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pu(new Float32Array(r*this.count),r,this.count,vt,R));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Eu=new uc,ed=new V(.5,.5),td=new H,nd=class{constructor(e=new tl,t=new tl,n=new tl,r=new tl,i=new tl,a=new tl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Eu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Eu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Eu)}intersectsSprite(e){return Eu.center.set(0,0,0),Eu.radius=.7071067811865476+ed.distanceTo(e.center),Eu.applyMatrix4(e.matrixWorld),this.intersectsSphere(Eu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(td.x=r.normal.x>0?e.max.x:e.min.x,td.y=r.normal.y>0?e.max.y:e.min.y,td.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(td)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new W,id=class e{constructor(){this.coordinateSystem=Sr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nd),n[e].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ad=class extends rl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},od=new H,sd=new H,cd=new W,ld=new cl,ud=new uc,dd=new H,fd=new H,pd=class extends po{constructor(e=new bc,t=new ad){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)od.fromBufferAttribute(t,e-1),sd.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=od.distanceTo(sd);e.setAttribute(`lineDistance`,new oc(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ud.copy(n.boundingSphere),ud.applyMatrix4(r),ud.radius+=i,e.ray.intersectsSphere(ud)===!1)return;cd.copy(r).invert(),ld.copy(e.ray).applyMatrix4(cd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=md(this,e,ld,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=md(this,e,ld,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=md(this,e,ld,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=md(this,e,ld,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function md(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(od.fromBufferAttribute(s,i),sd.fromBufferAttribute(s,a),n.distanceSqToSegment(od,sd,dd,fd)>r)return;dd.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dd);if(!(c<t.near||c>t.far))return{distance:c,point:fd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var hd=new H,gd=new H,_d=class extends pd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hd.fromBufferAttribute(t,e),gd.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hd.distanceTo(gd);e.setAttribute(`lineDistance`,new oc(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vd=class extends pd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},yd=class extends rl{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new W,xd=new cl,Sd=new uc,Cd=new H,wd=class extends po{constructor(e=new bc,t=new yd){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sd.copy(n.boundingSphere),Sd.applyMatrix4(r),Sd.radius+=i,e.ray.intersectsSphere(Sd)===!1)return;bd.copy(r).invert(),xd.copy(e.ray).applyMatrix4(bd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Cd.fromBufferAttribute(l,n),Td(Cd,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Cd.fromBufferAttribute(l,a),Td(Cd,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Td(e,t,n,r,i,a,o){let s=xd.distanceSqToPoint(e);if(s<n){let n=new H;xd.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ed=class extends aa{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ef=class extends aa{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tf=class extends aa{constructor(e,t,n=ot,r,i,a,o=F,s=F,c,l=gt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nf=class extends tf{constructor(e,t=ot,n=301,r,i,a=F,o=F,s,c=gt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rf=class extends aa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},af=class e extends bc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oc(c,3)),this.setAttribute(`normal`,new oc(l,3)),this.setAttribute(`uv`,new oc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},of=class e extends bc{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new oc(o,3)),this.setAttribute(`normal`,new oc(s,3)),this.setAttribute(`uv`,new oc(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sf=class e extends bc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new oc(u,3)),this.setAttribute(`normal`,new oc(d,3)),this.setAttribute(`uv`,new oc(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cf=class e extends sf{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lf=class e extends bc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new oc(i,3)),this.setAttribute(`normal`,new oc(i.slice(),3)),this.setAttribute(`uv`,new oc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},uf=class e extends lf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},df=class e extends lf{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ff=class e extends bc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oc(p,3)),this.setAttribute(`normal`,new oc(m,3)),this.setAttribute(`uv`,new oc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pf=class e extends bc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oc(p,3)),this.setAttribute(`normal`,new oc(m,3)),this.setAttribute(`uv`,new oc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mf=class e extends bc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new oc(c,3)),this.setAttribute(`normal`,new oc(l,3)),this.setAttribute(`uv`,new oc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_f(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_f(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gf(e){let t={};for(let n=0;n<e.length;n++){let r=hf(e[n]);for(let e in r)t[e]=r[e]}return t}function _f(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Si.workingColorSpace}var yf={clone:hf,merge:gf},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sf=class extends rl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new oa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cf=class extends Sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wf=class extends rl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ba,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tf=class extends wf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ci(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ei(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ei(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ef=class extends rl{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new G(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ep=class extends rl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends rl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function np(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ip(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function ap(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var op=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sp=class extends op{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ur,endingEnd:ur}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dr:i=e,o=2*t-n;break;case fr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dr:a=e,s=2*n-t;break;case fr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},up=class extends op{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pp(n,t,g,y,r);i[p]=dp(x,o,_,b,m)}return i}};function dp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=np(t,this.TimeBufferType),this.values=np(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:np(e.times,Array),values:np(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Array),outTangents:np(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new up(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case cr:t=this.InterpolantFactoryMethodSmooth;break;case lr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return cr;case this.InterpolantFactoryMethodBezier:return lr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rp(this.settings)&&(hp(this.settings.inTangents,e),hp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rp(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mp.prototype.ValueTypeName=``,mp.prototype.TimeBufferType=Float32Array,mp.prototype.ValueBufferType=Float32Array,mp.prototype.DefaultInterpolation=sr;var _p=class extends mp{constructor(e,t,n){super(e,t,n)}};_p.prototype.ValueTypeName=`bool`,_p.prototype.ValueBufferType=Array,_p.prototype.DefaultInterpolation=or,_p.prototype.InterpolantFactoryMethodLinear=void 0,_p.prototype.InterpolantFactoryMethodSmooth=void 0;var vp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};vp.prototype.ValueTypeName=`color`;var yp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};yp.prototype.ValueTypeName=`number`;var bp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gi.slerpFlat(i,0,a,c-o,a,c,s);return i}},xp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bp(this.times,this.values,this.getValueSize(),e)}};xp.prototype.ValueTypeName=`quaternion`,xp.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends mp{constructor(e,t,n){super(e,t,n)}};Sp.prototype.ValueTypeName=`string`,Sp.prototype.ValueBufferType=Array,Sp.prototype.DefaultInterpolation=or,Sp.prototype.InterpolantFactoryMethodLinear=void 0,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};Cp.prototype.ValueTypeName=`vector`;var wp=class{constructor(e=``,t=-1,n=[],r=pr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Tp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(mp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ip(o);o=ap(o,1,c),s=ap(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new yp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Tp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return yp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Cp;case`color`:return vp;case`quaternion`:return xp;case`bool`:case`boolean`:return _p;case`string`:return Sp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Float32Array),outTangents:np(e.settings.outTangents,Float32Array)}),n}var Ep={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(em(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!em(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function em(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var tm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},nm=class{constructor(e){this.manager=e===void 0?tm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var rm={},im=class extends Error{constructor(e,t){super(e),this.response=t}},am=class extends nm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ep.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(rm[e]!==void 0){rm[e].push({onLoad:t,onProgress:n,onError:r});return}rm[e]=[],rm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=rm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new im(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ep.add(`file:${e}`,t);let n=rm[e];delete rm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=rm[e];if(n===void 0)throw this.manager.itemError(e),t;delete rm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},om=new WeakMap,sm=class extends nm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ep.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=om.get(a);e===void 0&&(e=[],om.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Cr(`img`);function s(){l(),t&&t(this);let n=om.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}om.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ep.remove(`image:${e}`);let n=om.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}om.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ep.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},cm=class extends nm{constructor(e){super(e)}load(e,t,n,r){let i=new aa,a=new sm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},lm=class extends po{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},um=class extends lm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(po.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dm=new W,fm=new H,pm=new H,mm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=rt,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nd,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new oa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(fm),pm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hm=new H,gm=new gi,_m=new H,vm=class extends po{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=Sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hm,gm,_m),_m.x===1&&_m.y===1&&_m.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hm,gm,_m.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hm,gm,_m),_m.x===1&&_m.y===1&&_m.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hm,gm,_m.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ym=new H,bm=new V,xm=new V,Sm=class extends vm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ai*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oi*2*Math.atan(Math.tan(ai*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ym.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ym.x,ym.y).multiplyScalar(-e/ym.z),ym.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ym.x,ym.y).multiplyScalar(-e/ym.z)}getViewSize(e,t){return this.getViewBounds(e,bm,xm),t.subVectors(xm,bm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ai*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cm=class extends mm{constructor(){super(new Sm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=oi*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wm=class extends lm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(po.DEFAULT_UP),this.updateMatrix(),this.target=new po,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Cm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tm=class extends mm{constructor(){super(new Sm(90,1,.5,500)),this.isPointLightShadow=!0}},Em=class extends lm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},eh=class extends vm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends mm{constructor(){super(new eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nh=class extends lm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(po.DEFAULT_UP),this.updateMatrix(),this.target=new po,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ih=class extends bc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ah=new WeakMap,oh=class extends nm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ep.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{ah.has(a)===!0?(r&&r(ah.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Ep.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),ah.set(s,t),Ep.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ep.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},sh=-90,ch=1,lh=class extends po{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sm(sh,ch,e,t);r.layers=this.layers,this.add(r);let i=new Sm(sh,ch,e,t);i.layers=this.layers,this.add(i);let a=new Sm(sh,ch,e,t);a.layers=this.layers,this.add(a);let o=new Sm(sh,ch,e,t);o.layers=this.layers,this.add(o);let s=new Sm(sh,ch,e,t);s.layers=this.layers,this.add(s);let c=new Sm(sh,ch,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uh=class extends Sm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dh=RegExp(`[\\[\\]\\.:\\/]`,`g`),fh=`[^\\[\\]\\.:\\/]`,ph=`((?:WC+[\\/:])*)`.replace(`WC`,fh),mh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fh),hh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fh),gh=RegExp(`^`+ph+`([^\\[\\]:\\/]+)?`+mh+hh+`$`),_h=[`material`,`materials`,`bones`,`map`],vh=[`__proto__`,`constructor`,`prototype`],yh=class{constructor(e,t,n){let r=n||bh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dh,``)}static parseTrackName(e){let t=gh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_h.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vh.includes(r)||vh.includes(n.objectIndex)||vh.includes(i)||vh.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bh.Composite=yh,bh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bh.prototype.GetterByBindingType=[bh.prototype._getValue_direct,bh.prototype._getValue_array,bh.prototype._getValue_arrayElement,bh.prototype._getValue_toArray],bh.prototype.SetterByBindingTypeAndVersioning=[[bh.prototype._setValue_direct,bh.prototype._setValue_direct_setNeedsUpdate,bh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bh.prototype._setValue_array,bh.prototype._setValue_array_setNeedsUpdate,bh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bh.prototype._setValue_arrayElement,bh.prototype._setValue_arrayElement_setNeedsUpdate,bh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bh.prototype._setValue_fromArray,bh.prototype._setValue_fromArray_setNeedsUpdate,bh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xh=new W,Sh=class{constructor(e,t,n=0,r=1/0){this.ray=new cl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(e,t=!0,n=[]){return wh(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)wh(e[r],this,n,t);return n.sort(Ch),n}};function Ch(e,t){return e.distance-t.distance}function wh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)wh(r[e],t,n,!0)}}function Th(e,t,n,r){let i=function(e){switch(e){case rt:case I:return{byteLength:1,components:1};case at:case it:case st:return{byteLength:2,components:1};case ct:case lt:return{byteLength:2,components:4};case ot:case L:case R:return{byteLength:4,components:1};case dt:case ft:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case pt:return e*t;case vt:case yt:return e*t/i.components*i.byteLength;case bt:case xt:return e*t*2/i.components*i.byteLength;case mt:return e*t*3/i.components*i.byteLength;case ht:case St:return e*t*4/i.components*i.byteLength;case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tn:case rn:return Math.max(e,16)*Math.max(t,8)/4;case en:case nn:return Math.max(e,8)*Math.max(t,8)/2;case an:case on:case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sn:case un:case dn:case fn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _n:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Sn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Cn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case En:case er:case tr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nr:case rr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ir:case ar:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Eh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function eg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},tg=class extends ca{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ed(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new af(5,5,5),i=new Sf({name:`CubemapFromEquirect`,uniforms:hf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new eu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=et),new lh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ng=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lh(1,10,null),this._boxMesh=new eu(new af(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=og(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=og(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rg(e,t,n){return new tg(e,{minFilter:nt,generateMipmaps:t,type:st,colorSpace:gr,depthBuffer:n})}function ig(e,t,n){return new Sf({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ag(e){return ig(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function og(e){return ig(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sg=256,cg=256,lg=512,ug=class{constructor(e){this._cubeMapGenerator=new ng(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(di(6/i),16),sg),o=Math.min(2*a,cg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rg(a,!1,!1),n.texture.minFilter=et);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ig(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(di(n),cg),lg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},dg={basic:{uniforms:gf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:gf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:gf([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:gf([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:gf([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:gf([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:gf([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:gf([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:gf([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:gf([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:gf([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:gf([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:gf([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};dg.physical={uniforms:gf([dg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var fg={r:0,b:0,g:0},pg=new W,mg=new U;mg.set(-1,0,0,0,1,0,0,0,1);function hg(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ug(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(fg,vf(e)),n.buffers.color.setClear(fg.r,fg.g,fg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new eu(new af(1,1,1),new Sf({name:`BackgroundCubeMaterial`,uniforms:hf(dg.backgroundCube.uniforms),vertexShader:dg.backgroundCube.vertexShader,fragmentShader:dg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mg),l.material.toneMapped=Si.getTransfer(i.colorSpace)!==vr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new eu(new ff(2,2),new Sf({name:`BackgroundMaterial`,uniforms:hf(dg.background.uniforms),vertexShader:dg.background.vertexShader,fragmentShader:dg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Si.getTransfer(i.colorSpace)!==vr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _g(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function yg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new tl,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bg=256,xg=3,Sg=20,Cg=256,wg=16,Tg=3,Eg=new H,e_=new G,t_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ng(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Eg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(e_));let h=new lh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bg,di(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rg(e,!1,!1),n=Math.log2(e)-xg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ig(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ig(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ig(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function n_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new t_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new t_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new tg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function r_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ei(`WebGLRenderer: `+e+` extension not supported.`),t}}}function i_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ac:ic)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function a_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function o_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function s_(e,t,n){let r=new WeakMap,i=new oa;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new la(h,p,m,u);g.type=R,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function c_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var l_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function u_(e,t,n,r,i,a){let o=new ca(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bc;u.setAttribute(`position`,new oc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oc([0,2,0,0,2,0],2));let d=new Cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new eu(u,d),p=new eh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ca(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}),c=new ca(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tf(t,n),a===!0&&(l.format=_t,l.type=ut)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Si.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=l_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var d_=new aa,f_=new tf(1,1),p_=new nf(1),m_=new la,h_=new ua,g_=new Ed,__=[],v_=[],y_=new Float32Array(16),b_=new Float32Array(9),x_=new Float32Array(4);function S_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=__[i];if(a===void 0&&(a=new Float32Array(i),__[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function C_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function w_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function T_(e,t){let n=v_[t];n===void 0&&(n=new Int32Array(t),v_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function E_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2fv(this.addr,t),w_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(C_(n,t))return;e.uniform3fv(this.addr,t),w_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4fv(this.addr,t),w_(n,t)}}function r1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;x_.set(r),e.uniformMatrix2fv(this.addr,!1,x_),w_(n,r)}}function i1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;b_.set(r),e.uniformMatrix3fv(this.addr,!1,b_),w_(n,r)}}function a1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;y_.set(r),e.uniformMatrix4fv(this.addr,!1,y_),w_(n,r)}}function o1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2iv(this.addr,t),w_(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C_(n,t))return;e.uniform3iv(this.addr,t),w_(n,t)}}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4iv(this.addr,t),w_(n,t)}}function u1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2uiv(this.addr,t),w_(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C_(n,t))return;e.uniform3uiv(this.addr,t),w_(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4uiv(this.addr,t),w_(n,t)}}function m1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function h1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?m1(f_):d_,n.setTexture2D(t||a,i)}function g1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||h_,i)}function _1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?m1(p_):g_,n.setTextureCube(t||a,i)}function v1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||m_,i)}function y1(e,t){e.uniform1fv(this.addr,t)}function b1(e,t){let n=S_(t,this.size,2);e.uniform2fv(this.addr,n)}function x1(e,t){let n=S_(t,this.size,3);e.uniform3fv(this.addr,n)}function S1(e,t){let n=S_(t,this.size,4);e.uniform4fv(this.addr,n)}function C1(e,t){let n=S_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function w1(e,t){let n=S_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function T1(e,t){let n=S_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function E1(e,t){e.uniform1iv(this.addr,t)}function e0(e,t){e.uniform2iv(this.addr,t)}function t0(e,t){e.uniform3iv(this.addr,t)}function n0(e,t){e.uniform4iv(this.addr,t)}function r0(e,t){e.uniform1uiv(this.addr,t)}function i0(e,t){e.uniform2uiv(this.addr,t)}function a0(e,t){e.uniform3uiv(this.addr,t)}function o0(e,t){e.uniform4uiv(this.addr,t)}function s0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i),o;C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?m1(f_):d_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function c0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i);C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||h_,a[e])}function l0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i),o;C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?m1(p_):g_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function u0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i);C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||m_,a[e])}var d0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return E_;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return r1;case 35675:return i1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return s1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return v1}}(t.type)}},f0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return y1;case 35664:return b1;case 35665:return x1;case 35666:return S1;case 35674:return C1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return E1;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return r0;case 36294:return i0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return u0}}(t.type)}},p0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m0=/(\w+)(\])?(\[|\.)?/g;function h0(e,t){e.seq.push(t),e.map[t.id]=t}function g0(e,t,n){let r=e.name,i=r.length;for(m0.lastIndex=0;;){let a=m0.exec(r),o=m0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h0(n,l===void 0?new d0(s,e,t):new f0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p0(s),h0(n,e)),n=e}}}var _0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y0=37297,b0=0,x0=new U;function S0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var C0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},w0=new H;function T0(e){return e!==``}function E0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ev(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nv(e){return e.replace(tv,rv)}function rv(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return nv(n)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function av(e){return e.replace(iv,ov)}function ov(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function sv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var cv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},lv={302:`ENVMAP_MODE_REFRACTION`},uv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function dv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return cv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:lv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:uv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T0).join(`
`)).length>0&&(g+=`
`)):(h=[sv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T0).join(`
`),g=[sv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=C0[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=function(e){Si._getMatrix(x0,Si.workingColorSpace,e);let t=`mat3( ${x0.elements.map(e=>e.toFixed(4))} )`;switch(Si.getTransfer(e)){case _r:return[t,`LinearTransferOETF`];case vr:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Si.getLuminanceCoefficients(w0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${w0.x.toFixed(4)}, ${w0.y.toFixed(4)}, ${w0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T0).join(`
`)),o=nv(o),o=E0(o,n),o=ev(o,n),s=nv(s),s=E0(s,n),s=ev(s,n),o=av(o),s=av(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v0(i,i.VERTEX_SHADER,v),x=v0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=S0(i,b,`vertex`),n=S0(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,y0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var fv=0,pv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mv(e),t.set(e,n)),n}},mv=class{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}};function hv(e,t,n,r,i,a){let o=new xa,s=new pv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,F=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,et=ve&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,I=ye&&!!i.transmissionMap,it=ye&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,R=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Si.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?lt.length-1:null,envMapSize:re?lt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:F,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ye,transmissionMap:I,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:R,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:I&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Si.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Si.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dg[t];n=yf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new dv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function gv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _v(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_v),r.length>1&&r.sort(t||vv),i.length>1&&i.sort(t||vv)}}}function bv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new yv,e.set(t,[i])):n>=r.length?(i=new yv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function xv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var Sv=0;function Cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wv(e){let t=new xv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Cv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Sv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Tv(e){let t=new wv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Ev(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Tv(e),t.set(n,[a])):r>=i.length?(a=new Tv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ny=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ry=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],iy=new W,ay=new H,oy=new H;function sy(e,t,n){let r=new nd,i=new V,a=new V,o=new oa,s=new ep,c=new tp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:ey,fragmentShader:ty}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new bc;m.setAttribute(`position`,new rc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new eu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ca(i.x,i.y,{format:bt,type:st,minFilter:et,magFilter:et,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new tf(i.x,i.y,R),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F}else l.isPointLight?(d.map=new tg(i.x),d.map.depthTexture=new nf(i.x,ot)):(d.map=new ca(i.x,i.y),d.map.depthTexture=new tf(i.x,i.y,ot)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=et,d.map.depthTexture.magFilter=et):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ay.setFromMatrixPosition(l.matrixWorld),e.position.copy(ay),oy.copy(e.position),oy.add(ny[t]),e.up.copy(ry[t]),e.lookAt(oy),e.updateMatrixWorld(),n.makeTranslation(-ay.x,-ay.y,-ay.z),iy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(iy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ca(i.x,i.y,{format:bt,type:st}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cy(e,t){let n=new function(){let t=!1,n=new oa,r=null,i=new oa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ti[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new oa().fromArray(P),re=new oa().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ly(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Cr(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_r:Si.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Si.getPrimaries(Si.workingColorSpace),r=o.colorSpace===``?null:Si.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===_t,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[Se]:e.REPEAT,[Ce]:e.CLAMP_TO_EDGE,[we]:e.MIRRORED_REPEAT},te={[F]:e.NEAREST,[Te]:e.NEAREST_MIPMAP_NEAREST,[Ee]:e.NEAREST_MIPMAP_LINEAR,[et]:e.LINEAR,[tt]:e.LINEAR_MIPMAP_NEAREST,[nt]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ei(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=F,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Te:F),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Si.getPrimaries(Si.workingColorSpace),r=o.colorSpace===``?null:Si.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===_t,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=Th(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=Th(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Si.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function uy(e,t){return{convert:function(n,r=``){let i,a=Si.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,py=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sf({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new eu(new ff(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},my=class extends ni{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new py,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new Sm;T.viewport=new oa;let E=new Sm;E.viewport=new oa;let D=[T,E],O=new uh,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new go,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new go,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new go,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_t:gt,a=_.stencil?ut:ot);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ca(d.textureWidth,d.textureHeight,{format:ht,type:rt,depthTexture:new tf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ca(f.framebufferWidth,f.framebufferHeight,{format:ht,type:rt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new Eh;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Sm,o.layers.enable(n),o.viewport=new oa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new rf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},hy=new W,gy=new U;gy.set(-1,0,0,0,1,0,0,0,1);function _y(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,vf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function vy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),by=null,xy=class{constructor(e={}){let{canvas:t=function(){let e=Cr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([St,xt,yt]),g=new Set([rt,ot,at,ut,ct,lt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hr;let j=0,ee=0,M=null,N=-1,P=null,te=new oa,ne=new oa,re=null,ie=new G(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,ue=null,de=new oa(0,0,oe,se),fe=new oa(0,0,oe,se),pe=!1,me=new nd,he=new id,ge=!1,_e=!1,ve=new W,ye=new H,be=new oa,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function we(){return M===null?ce:1}let F=n;function Te(e,n){return t.getContext(e,n)}let Ee,tt,I,it,L,R,dt,ft,pt,mt,ht,gt,_t,vt,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),F===null){let t=`webgl2`;if((F=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function on(){Ee=new r_(F),Ee.init(),nn=new uy(F,Ee),tt=new vg(F,Ee,e,nn),I=new cy(F,Ee),tt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),it=new o_(F),L=new gv,R=new ly(F,Ee,I,L,tt,nn,it),dt=new n_(T),ft=new eg(F),rn=new gg(F,ft),pt=new i_(F,ft,it,rn),mt=new c_(F,pt,ft,rn,it),Et=new s_(F,tt,R),Ct=new yg(L),ht=new hv(T,dt,Ee,tt,rn,Ct),gt=new _y(T,L),_t=new bv,vt=new Ev(Ee),Tt=new hg(T,dt,I,mt,p,s),wt=new sy(T,mt,tt),an=new vy(F,it,tt,I),en=new _g(F,Ee,it),tn=new a_(F,Ee,it),it.programs=ht.programs,T.capabilities=tt,T.extensions=Ee,T.properties=L,T.renderLists=_t,T.shadowMap=wt,T.state=I,T.info=it}m!==1009&&(w=new u_(m,t.width,t.height,o,r,i));let sn=new my(T,F);function cn(e){e.preventDefault(),Tr(`WebGLRenderer: Context Lost.`),E=!0}function ln(){Tr(`WebGLRenderer: Context Restored.`),E=!1;let e=it.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),it.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ht.releaseShaderCache(e)})(e),L.remove(e)}(t)}function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=sn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){sn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),I.viewport(te.copy(de).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(ne.copy(fe).multiplyScalar(we()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w!==null&&w.dispose(),Tt.dispose(),_t.dispose(),vt.dispose(),R.dispose(),L.dispose(),dt.dispose(),mt.dispose(),pt.dispose(),rn.dispose(),an.dispose(),ht.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Si.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==P)){let t=e===P&&r.id===N;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||P!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(by===null&&(by=new pu(yy,16,16,bt,st),by.name=`DFG_LUT`,by.minFilter=et,by.magFilter=et,by.wrapS=Ce,by.wrapT=Ce,by.generateMipmaps=!1,by.needsUpdate=!0),by)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&gt.refreshFogUniforms(j,a),gt.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}_0.upload(F,wn(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_0.upload(F,wn(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=ft.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*we()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*we()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ft.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=vt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=Ct.init(this.clippingPlanes,_e))===!0&&Ct.setGlobalState(this.clippingPlanes,t),D!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new Eh;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=mt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&Ct.setGlobalState(T.clippingPlanes,n),r&&I.viewport(te.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ca(1,1,{generateMipmaps:!0,type:e?st:rt,minFilter:nt,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Si.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&Tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&Ct.setGlobalState(T.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=ht.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=vt.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,Sr,t.reversedDepth),_e=this.localClippingEnabled,ge=Ct.init(this.clippingPlanes,_e),b=_t.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(Se=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),ge===!0&&Ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);Se&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),Se&&Tt.render(e),vn(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),N=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ge===!0&&Ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,I.viewport(te),I.scissor(ne),I.setScissorTest(re),N=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(de).multiplyScalar(ce).round(),ne.copy(fe).multiplyScalar(ce).round(),re=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(te),I.scissor(ne),I.setScissorTest(re),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}N=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Si._getDrawingBufferColorSpace(e),t.unpackColorSpace=Si._getUnpackColorSpace()}},J=1/30,Sy={mx:0,mz:0,ax:0,az:0,dash:!1,special:!1,ult:!1},Cy=.45,wy=new Set([`hawk`,`owl`,`crane`,`frog`]);function Ty(e,t,n,r,i,a){let o=Math.hypot(n,r);if(o<.05)return;let s=(o>1?1/o:1)*i*(!a&&e.tile(t.x,t.z)===`~`?.72:1)*J;e.move(t,n*s,r*s,Cy)}function Ey(e,t){let n=t.stats.speed;return t.carry>=0&&(n*=.84),t.slowT>0&&(n*=.6),e.director.slow>0&&!t.warm&&(n*=1-e.director.slow),t.buff.mountain>0&&(n*=.85),(t.buff.vanish>0||t.buff.frenzy>0)&&(n*=1.2),n}function e2(e,t){let n=t.input;if(t.state!==`up`){if(t.state===`gone`)t.timer-=J,t.timer<=0&&e.rise(t,.7);else{let n=e.heroes.some(e=>e!==t&&e.team===t.team&&e.state===`up`&&Math.hypot(e.x-t.x,e.z-t.z)<2.4);t.lift=Math.max(0,t.lift+(n?J:-J*.5)),t.lift>=e.rule(`liftTime`)&&e.rise(t,.4)}}else{for(let e in t.buff)t.buff[e]>0&&(t.buff[e]-=J);if(t.inv=Math.max(0,t.inv-J),t.slowT=Math.max(0,t.slowT-J),t.dashCd-=J,t.spCd-=J,t.ultCd-=J,t.hp=Math.min(t.maxHp,t.hp+t.stats.regen*J),t.warm=e.flames.some(n=>Math.hypot(n.x-t.x,n.z-t.z)<e.rule(`warmthRadius`)&&(!e.mode.versus||n.team===t.team)),t.moving=Math.hypot(n.mx,n.mz)>.05,t.moving){let e=Math.hypot(n.mx,n.mz);t.fx=n.mx/e,t.fz=n.mz/e}if(t.dashT>0){if(t.dashT-=J,e.nav.move(t,t.dx*J,t.dz*J,Cy),t.dashHit){e.near(t.x,t.z,t.def.spRadius,n=>{t.dashHit.has(n.id)||(t.dashHit.add(n.id),e.strike(t,n,t.def.spDmg,{knock:2}))});for(let n of e.foes(t.team))!t.dashHit.has(n.id)&&Math.hypot(n.x-t.x,n.z-t.z)<t.def.spRadius&&(t.dashHit.add(n.id),e.hurt(n,t.def.spDmg,t));e.tick%3==0&&e.area({x:t.x,z:t.z,r:1.2,life:2.2,every:.5,dmg:t.def.spDmg*.16,team:t.team,hero:t,look:`fire`}),t.dashT<=0&&(t.dashHit=null)}}else{Ty(e.nav,t,n.mx,n.mz,Ey(e,t),wy.has(t.def.id));let r=e.director.wind;(r.x||r.z)&&!t.warm&&e.nav.move(t,r.x*J,r.z*J,Cy),n.dash&&t.dashCd<=0&&(t.dashCd=t.def.dashCd,t.dashT=.2,t.inv=Math.max(t.inv,.28),t.dx=t.fx*t.def.dashDist/.2,t.dz=t.fz*t.def.dashDist/.2,e.emit(`dash`,t.slot))}e.nav.tile(t.x,t.z)===`h`&&(t.poolT-=.03333333333333333)<=0&&(t.poolT=.5,e.hurt(t,5*Math.sqrt(e.difficulty),null,!0)),n.special&&t.spCd<=0&&(t.spCd=t.def.spCd/Math.sqrt(t.stats.haste),e.emit(`special`,t.slot,t.def.id),function(e,t,n){let r=t.def,i=t.stats.area,a={team:t.team,hero:t},o=t2(t,n,11);switch(r.id){case`fox`:t.dashT=.3,t.dashHit=new Set,t.inv=Math.max(t.inv,.4),t.fx=o.ux,t.fz=o.uz,t.dx=o.ux*r.dashDist*1.4/.3,t.dz=o.uz*r.dashDist*1.4/.3;break;case`bear`:e.area({...a,x:t.x,z:t.z,r:r.spRadius*i,dmg:r.spDmg,stun:1.2,hit:new Set,look:`roar`}),e.near(t.x,t.z,r.spRadius*i+4,e=>{e.taunt=r.spDur,e.tauntX=t.x,e.tauntZ=t.z}),t.buff.guard=r.spDur;break;case`hawk`:{let n=e.nav.open(o.x,o.z);t.x=n.x,t.z=n.z,t.inv=Math.max(t.inv,.6),e.area({...a,x:n.x,z:n.z,r:r.spRadius*i,dmg:r.spDmg,knock:5,stun:.6,hit:new Set,look:`dive`});break}case`owl`:e.area({...a,x:o.x,z:o.z,r:r.spRadius*i,life:r.spDur*t.stats.duration,every:.5,dmg:r.spDmg*.5,slow:.78,look:`time`});break;case`wolf`:n2(e,t,`wolf`,3,r.spDmg,r.spDur),t.buff.frenzy=4;break;case`monkey`:e.minion({...a,x:t.x,z:t.z,look:`decoy`,life:r.spDur,taunt:!0,burst:r.spDmg,speed:0,dmg:0,size:r.spRadius*i}),t.buff.vanish=1.2;break;case`frog`:e.near(t.x,t.z,r.spRadius,(n,i)=>{let a=n.x-t.x,s=n.z-t.z;if(!(i>1&&(a*o.ux+s*o.uz)/i<.6)){if(!n.boss){let t=Math.max(0,i-2.2)/(i||1);e.nav.move(n,-a*t,-s*t,n.r*.6)}e.strike(t,n,r.spDmg,{stun:1.1,poison:8})}});for(let n of e.foes(t.team)){let i=Math.hypot(n.x-t.x,n.z-t.z);i<r.spRadius&&((n.x-t.x)*o.ux+(n.z-t.z)*o.uz)/i>.7&&(e.nav.move(n,(t.x-n.x)*.7,(t.z-n.z)*.7,Cy),e.hurt(n,r.spDmg,t))}e.emit(`tongue`,t.slot,o.x,o.z);break;case`deer`:e.area({...a,x:t.x,z:t.z,r:r.spRadius*i,life:r.spDur*t.stats.duration,every:.5,heal:r.spDmg*.5,flame:.9*t.stats.flame,look:`grove`});break;case`panther`:t.buff.vanish=r.spDur,e.area({...a,x:t.x,z:t.z,r:r.spRadius*i,dmg:r.spDmg,hit:new Set,look:`shadow`});break;case`crane`:e.near(t.x,t.z,r.spRadius*i,(n,i)=>{i>1.5&&((n.x-t.x)*o.ux+(n.z-t.z)*o.uz)/i<.25||e.strike(t,n,r.spDmg,{knock:11})});for(let n of e.foes(t.team)){let i=Math.hypot(n.x-t.x,n.z-t.z)||1;i<r.spRadius&&((n.x-t.x)*o.ux+(n.z-t.z)*o.uz)/i>.25&&(e.nav.move(n,o.ux*6,o.uz*6,Cy),e.hurt(n,r.spDmg,t))}for(let n of e.flames)!e.mode.versus&&Math.hypot(n.x-t.x,n.z-t.z)<r.spRadius&&(n.state===`travel`||n.state===`dropped`)&&(n.hurry=6,n.timer=0);e.emit(`gust`,t.x,t.z,o.ux,o.uz)}}(e,t,n)),n.ult&&t.ultCd<=0&&(t.ultCd=t.def.ultCd,e.emit(`ult`,t.slot,t.def.id),function(e,t,n){let r=t.def,i={team:t.team,hero:t},a=t2(t,n,12);switch(r.id){case`fox`:t.buff.tails=r.ultDur;break;case`bear`:t.buff.mountain=r.ultDur,e.heal(t,t.maxHp*.25);break;case`hawk`:t.buff.quills=r.ultDur;break;case`owl`:e.area({...i,x:a.x,z:a.z,r:r.ultRadius*t.stats.area,delay:1.1,dmg:r.ultDmg,stun:1.5,hit:new Set,look:`moon`});break;case`wolf`:n2(e,t,`wolf`,8,r.ultDmg,r.ultDur),t.buff.frenzy=r.ultDur;break;case`monkey`:n2(e,t,`clone`,5,r.ultDmg,r.ultDur,{speed:11});break;case`frog`:t.buff.monsoon=r.ultDur;break;case`deer`:n2(e,t,`treant`,3,r.ultDmg,r.ultDur,{speed:5,size:1.9,taunt:!0});break;case`panther`:t.buff.hunt=r.ultDur,t.inv=r.ultDur;break;case`crane`:e.area({...i,x:t.x+a.ux*3,z:t.z+a.uz*3,r:r.ultRadius*t.stats.area,life:r.ultDur*t.stats.duration,every:.35,dmg:r.ultDmg*.45,pull:5,vx:a.ux*2.2,vz:a.uz*2.2,look:`hurricane`})}}(e,t,n)),function(e,t){let n=t.def,r=e=>t.buff[e]>0;if(t.tick++,r(`tails`)&&t.tick%5==0){let r=t.tick*.35;for(let i=0;i<2;i++)e.shot({x:t.x,z:t.z,vx:Math.cos(r+i*Math.PI)*12,vz:Math.sin(r+i*Math.PI)*12,r:.7,dmg:n.ultDmg,life:1.8,pierce:2,homing:6,team:t.team,hero:t,look:`tail`})}if(r(`mountain`)&&t.tick%20==0&&e.area({x:t.x,z:t.z,r:n.ultRadius*t.stats.area,dmg:n.ultDmg,knock:4,hit:new Set,team:t.team,hero:t,look:`quake`}),r(`quills`)&&t.tick%8==0)for(let r=0;r<14;r++){let i=r/14*Math.PI*2+t.tick*.05;e.shot({x:t.x,z:t.z,vx:Math.cos(i)*22,vz:Math.sin(i)*22,r:.4,dmg:n.ultDmg,life:.8,pierce:3,team:t.team,hero:t,look:`feather`})}if(r(`monsoon`)&&t.tick%12==0&&e.area({x:t.x,z:t.z,r:n.ultRadius*t.stats.area,dmg:n.ultDmg,poison:n.ultDmg,slow:.35,hit:new Set,team:t.team,hero:t,heal:2,flame:.8,look:`monsoon`}),r(`hunt`)&&t.tick%7==0){let r=[...e.foes(t.team).filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<n.ultRadius)];if(e.near(t.x,t.z,n.ultRadius,e=>{r.push(e),e.boss&&r.push(e,e,e)}),r.length){let i=e.rng.pick(r),a=e.nav.open(i.x+e.rng.range(-1,1),i.z+e.rng.range(-1,1));t.x=a.x,t.z=a.z,e.area({x:a.x,z:a.z,r:2.4,dmg:n.ultDmg,hit:new Set,team:t.team,hero:t,look:`shadow`})}}}(e,t);for(let n of t.weapons)r2(e,t,n)}}function t2(e,t,n){let r=t.ax-e.x,i=t.az-e.z,a=Math.hypot(r,i);a<.3&&(r=e.fx,i=e.fz,a=1);let o=Math.min(a,n);return{ux:r/a,uz:i/a,x:e.x+r/a*o,z:e.z+i/a*o}}var n2=(e,t,n,r,i,a,o={})=>{for(let s=0;s<r;s++){let c=s/r*Math.PI*2;e.minion({x:t.x+Math.cos(c)*1.8,z:t.z+Math.sin(c)*1.8,look:n,hero:t,team:t.team,dmg:i,life:a*t.stats.duration,...o})}};function r2(e,t,n){let r=e.content.weapons[n.id],i=n.level,a=n.evolved?r.evolve:null,s=r.dmg*(1+.24*(i-1))*(a?.dmg??1),c=r.size*t.stats.area*(a?.size??1),l=r.range,u=r.count+r.countAt.filter(e=>i>=e).length+(a?.count??0),d=r.cd*.95**(i-1)*(a?.cd??1)/t.stats.haste,f={team:t.team,hero:t};if(n.spin+=J,n.cd-=J,r.shape===`orbit`){if(n.cd>0)return;n.cd=d;let i=l*(.8+.2*t.stats.area)*(a?1.15:1);for(let n=0;n<u;n++){let a=i2(e.t,r.speed,n,u),o=t.x+Math.cos(a)*i,l=t.z+Math.sin(a)*i;e.near(o,l,c+.3,n=>e.strike(t,n,s,{knock:1.4}));for(let n of e.foes(t.team))Math.hypot(n.x-o,n.z-l)<c+.7&&e.hurt(n,s,t)}}else if(!(n.cd>0))switch(r.shape){case`summon`:n.cd=.5,e.minions.filter(e=>e.hero===t&&e.weapon===n.id).length<u&&(n.cd=d*.3,e.minion({...f,x:t.x,z:t.z,look:r.look,weapon:n.id,dmg:s,life:r.life*t.stats.duration,speed:r.speed,size:a?1.4:1}));return;case`slash`:{let i=l*t.stats.area*(a?.size??1),o=e.target(t,i+.6);if(!o){n.cd=.08;return}n.cd=d;let c=Math.atan2(o.z-t.z,o.x-t.x),f=Math.min(Math.PI,.7+r.size*.35);for(let n=0;n<u;n++){let a=c+n*Math.PI;e.near(t.x,t.z,i,(n,i)=>{let o=Math.abs((Math.atan2(n.z-t.z,n.x-t.x)-a+Math.PI*3)%(Math.PI*2)-Math.PI);(i<1.2||o<f)&&e.strike(t,n,s,{knock:r.knock})});for(let n of e.foes(t.team))Math.hypot(n.x-t.x,n.z-t.z)<i&&e.hurt(n,s,t);e.emit(`slash`,t.slot,a,i,r.look)}return}case`nova`:if(!e.target(t,l*1.1)){n.cd=.15;return}n.cd=d;for(let n=0;n<1+(a?.count??0);n++)e.area({...f,x:t.x,z:t.z,delay:n*.28,r:l*t.stats.area*(a?.size??1),dmg:s,knock:r.knock,slow:r.slow,hit:new Set,look:r.look});return;case`shot`:{let p=e.target(t,l);if(!p){n.cd=.1;return}n.cd=d;let m=Math.atan2(p.z-t.z,p.x-t.x),h=o.has(r.id);for(let n=0;n<u;n++){let o=h?m+n/u*Math.PI*2:m+(n-(u-1)/2)*(r.id===`sunlance`?.45:.17);e.shot({...f,x:t.x,z:t.z,vx:Math.cos(o)*r.speed,vz:Math.sin(o)*r.speed,r:c,dmg:s,life:r.life,pierce:r.pierce+ +(i>3),homing:r.homing,slow:r.slow,poison:r.poison*(1+.2*(i-1))*(a?.dmg??1),heal:r.heal*(a?1.8:1),knock:r.knock,look:r.look})}e.emit(`fire`,t.slot,r.look);return}case`field`:case`strike`:{if(!e.target(t,l)){n.cd=.15;return}n.cd=d;let i=[...e.foes(t.team).filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<l)];e.near(t.x,t.z,l,e=>{i.push(e)});for(let n=0;n<u;n++){let a=e.rng.pick(i),o=a.x+e.rng.range(-.6,.6),l=a.z+e.rng.range(-.6,.6);r.shape===`field`?e.area({...f,x:o,z:l,r:c,life:r.life*t.stats.duration,every:.5,dmg:s*.6,slow:r.slow,look:r.look}):e.area({...f,x:o,z:l,delay:.35+n*.08,r:c,dmg:s,knock:2,hit:new Set,look:r.look})}return}case`chain`:{let r=t,i=new Set,a=e.foes(t.team).find(e=>Math.hypot(e.x-t.x,e.z-t.z)<l);a&&(e.hurt(a,s,t),e.emit(`chain`,t.x,t.z,a.x,a.z));for(let n=0;n<u;n++){let a=e.nearest(r.x,r.z,n?5.5:l,i);if(!a)break;i.add(a.id),e.emit(`chain`,r.x,r.z,a.x,a.z),r={x:a.x,z:a.z},e.strike(t,a,s)}n.cd=i.size||a?d:.15}}}var i2=(e,t,n,r)=>e*t+n/r*Math.PI*2,a2={x:0,z:0},o2=[...new Set([...Object.values(a).map(e=>e.look),`fire`,`tail`,`roar`,`dive`,`time`,`moon`,`grove`,`shadow`,`hurricane`,`monsoon`,`spirit`,`danger`,`aim`,`blast`,`meteor`,`pool`,`wave`,`pull`,`strike`,`hex`,`rock`,`wolf`,`decoy`,`clone`,`treant`,`freed`])],s2=new Map(o2.map((e,t)=>[e,t])),c2={elite:1,carry:2,stun:4,slow:8,boss:16,poison:32,charge:64,thief:128},l2=e=>Math.round(e*50),u2=e=>Math.round(e*100)/100;function d2(e,t=-1){let n=e.heroes[t],r=(e,t)=>!n||Math.abs(e-n.x)<32&&Math.abs(t-n.z)<27.2,i={t:u2(e.t),tick:e.tick,paused:e.paused,h:[],e:[],s:[],a:[],m:[],g:[],f:[],scores:e.scores.map(e=>Math.round(e*10)/10),boss:null,wx:e.director.hazardOn>0?{look:e.zone.hazard.look,x:u2(e.director.wind.x),z:u2(e.director.wind.z)}:null,bossAt:Number.isFinite(e.director.bossAt)?Math.round(e.director.bossAt):-1,late:Math.round(e.director.late),bosses:e.director.bossIndex,embers:e.director.embers,over:e.over};for(let t of e.heroes){let r=!n||t===n;i.h.push({id:t.id,slot:t.slot,name:t.name,hero:t.def.id,team:t.team,bot:t.bot,x:u2(t.x),z:u2(t.z),fx:u2(t.fx),fz:u2(t.fz),mv:+!!t.moving,hp:Math.round(t.hp),max:Math.round(t.maxHp),lv:t.level,xp:u2(Math.min(1,t.xp/t.xpNext)),st:t.state===`up`?0:t.state===`down`?1:2,timer:u2(t.timer),lift:u2(t.lift/e.rule(`liftTime`)),dash:+(t.dashT>0),buffs:Object.keys(t.buff).filter(e=>t.buff[e]>0),cd:r?[u2(Math.max(0,t.dashCd)),u2(Math.max(0,t.spCd)),u2(Math.max(0,t.ultCd))]:[0,0,0],cdMax:[t.def.dashCd,t.def.spCd,t.def.ultCd],carry:t.carry,warm:+!!t.warm,inv:+(t.inv>0),kills:t.kills,score:u2(t.score),rev:t.revives,spd:r?u2(Ey(e,t)):0,dealt:Math.round(t.dealt),w:t.weapons.map(e=>[e.id,e.level,+!!e.evolved]),p:r?t.passives.map(e=>[e.id,e.level]):[],ch:r?t.choices:null,cht:u2(t.choiceT),rr:t.rerolls})}for(let t of e.enemies)!t.dead&&(t.boss||t.carry>=0||r(t.x,t.z))&&(i.e.push(t.id,t.kind,l2(t.x),l2(t.z),Math.max(0,Math.round(t.hp/t.maxHp*100)),+!!t.elite|(t.carry>=0?2:0)|(t.stun>0?4:0)|(t.slow>0?8:0)|(t.boss?16:0)|(t.poison>0?32:0)|(t.charge>0||t.boss&&(t.boss.charging>0||t.boss.cast>0)?64:0)|(t.def.faction===`thief`?128:0),Math.round(t.r*100)),t.boss&&(i.boss={name:v(t.boss.twist,t.boss.def.name),title:t.boss.def.title,hp:u2(t.hp/t.maxHp),phase:t.boss.phase,x:u2(t.x),z:u2(t.z),r:u2(t.r)}));for(let t of e.shots)r(t.x,t.z)&&i.s.push(t.id,s2.get(t.look)??0,l2(t.x),l2(t.z),Math.round(t.r*100),Math.round(Math.atan2(t.vz,t.vx)*100),t.team);for(let t of e.areas)r(t.x,t.z)&&i.a.push(t.id,s2.get(t.look)??0,t.kind===`disc`?0:t.kind===`line`?1:2,l2(t.x),l2(t.z),Math.round(t.r*100),l2(t.len),Math.round(t.ang*100),t.delay0>0?Math.round((1-Math.max(0,t.delay)/t.delay0)*100):100,Math.round(Math.max(0,t.life)*100),t.team,+(t.delay>0));for(let t of e.minions)r(t.x,t.z)&&i.m.push(t.id,s2.get(t.look)??0,l2(t.x),l2(t.z),Math.round(t.size*100),Math.round(Math.atan2(t.fz,t.fx)*100),t.team,t.hero?.slot??-1);for(let t of e.gems)r(t.x,t.z)&&i.g.push(t.id,t.kind,l2(t.x),l2(t.z));for(let t of e.flames){let n=t.state===`travel`||t.state===`rest`&&t.warned?e.mode.versus?null:e.map.shrines[t.next]:null;i.f.push({x:u2(t.x),z:u2(t.z),hp:u2(t.hp),max:t.max,st:t.state,grab:u2(Math.min(1,t.grab/e.rule(`grabTime`))),timer:Math.round(t.timer),next:n?[n.x,n.z]:null,team:t.team,by:t.enemy?`enemy`:t.hero?`hero`:``})}return i}var f2=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,p2=(e,t)=>new Sf({vertexShader:f2,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),m2=class{scene=new Co;cam=new vm;quad;main;paint;b1;b2;kuw=p2(`
uniform sampler2D tMap; uniform vec2 px; uniform float radius; varying vec2 vUv;
vec3 fetch(vec2 o){ return min(texture2D(tMap, vUv + o * px).rgb, vec3(6.0)); }
void sector(vec2 sx, vec2 sy, inout vec3 best, inout float low){
  vec3 m = vec3(0.0), q = vec3(0.0);
  for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) {
    vec3 c = fetch((sx * float(i) + sy * float(j)) * radius / 3.0); m += c; q += c * c;
  }
  m /= 16.0; q = abs(q / 16.0 - m * m);
  float v = (q.r + q.g + q.b) / (0.02 + dot(m, m));      // relative, so glows keep their edges
  if (v < low) { low = v; best = m; }
}
void main(){
  // Turn the sampling window along the local edge so strokes follow form.
  float l = dot(fetch(vec2(-1.5,0.0)), vec3(.33)), r = dot(fetch(vec2(1.5,0.0)), vec3(.33)), u = dot(fetch(vec2(0.0,1.5)), vec3(.33)), d = dot(fetch(vec2(0.0,-1.5)), vec3(.33));
  float a = atan(u - d, r - l); vec2 X = vec2(cos(a), sin(a)), Y = vec2(-X.y, X.x) * 1.5;
  vec3 best = vec3(0.0); float low = 1e9;
  sector(X, Y, best, low); sector(-X, Y, best, low); sector(X, -Y, best, low); sector(-X, -Y, best, low);
  gl_FragColor = vec4(best, 1.0);
}`,{tMap:{value:null},px:{value:new V},radius:{value:3}});bright=p2(`uniform sampler2D tMap; varying vec2 vUv; void main(){ vec3 c = min(texture2D(tMap, vUv).rgb, vec3(4.0)); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.85, 1.9, l), 1.0); }`,{tMap:{value:null}});blur=p2(`uniform sampler2D tMap; uniform vec2 dir; varying vec2 vUv;
void main(){ vec3 c = texture2D(tMap, vUv).rgb * 0.227; 
  c += (texture2D(tMap, vUv + dir * 1.385).rgb + texture2D(tMap, vUv - dir * 1.385).rgb) * 0.316;
  c += (texture2D(tMap, vUv + dir * 3.231).rgb + texture2D(tMap, vUv - dir * 3.231).rgb) * 0.0703; gl_FragColor = vec4(c, 1.0); }`,{tMap:{value:null},dir:{value:new V}});final=p2(`
uniform sampler2D tMap, tBloom, tBrush; uniform vec2 res; uniform float hurt, fade, bloom, gray, bright; uniform vec3 fadeColor, shadow; varying vec2 vUv;
vec3 film(vec3 x){ return clamp((x * (2.35 * x + 0.08)) / (x * (2.25 * x + 0.62) + 0.13), 0.0, 1.0); }
void main(){
  vec3 b = texture2D(tBrush, vUv * res / 420.0).rgb - 0.5;
  vec3 c = texture2D(tMap, vUv + b.xy * 2.2 / res).rgb + texture2D(tBloom, vUv).rgb * bloom;
  c = film(c * bright);
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, c * 0.86 + shadow * 0.2, (1.0 - smoothstep(0.0, 0.45, l)) * 0.6);     // shadows lean to the zone's colour
  c = mix(vec3(l), c, 1.14 * (1.0 - gray));
  vec2 p = (vUv - 0.5) * vec2(1.0, 0.92); float vig = smoothstep(0.32, 0.78, length(p));
  c *= 1.0 - vig * 0.55;
  c = mix(c, vec3(0.55, 0.05, 0.12), smoothstep(0.3, 0.75, length(p)) * hurt);
  c *= 1.0 + b.z * 0.1;                                                             // canvas tooth
  c = mix(c, fadeColor, fade);
  gl_FragColor = vec4(pow(max(c, 0.0), vec3(1.0 / 2.2)), 1.0);
}`,{tMap:{value:null},tBloom:{value:null},tBrush:{value:null},res:{value:new V},hurt:{value:0},fade:{value:0},bloom:{value:.5},gray:{value:0},bright:{value:1},fadeColor:{value:new G(`#0d1a1c`)},shadow:{value:new G(`#1c3a40`)}});quality=`high`;renderer;constructor(e,t){this.renderer=e;let n=(e=0)=>new ca(4,4,{type:st,samples:e,depthBuffer:e>0});this.main=n(matchMedia(`(pointer: coarse)`).matches?2:4),this.paint=n(),this.b1=n(),this.b2=n(),this.quad=new eu(new ff(2,2),this.final),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.final.uniforms.tBrush.value=t}resize(e,t,n,r,i,a=1){this.quality=i,this.main.setSize(e,t),this.paint.setSize(e,t),this.b1.setSize(e>>2,t>>2),this.b2.setSize(e>>2,t>>2),this.kuw.uniforms.px.value.set(1/e,1/t),this.kuw.uniforms.radius.value=Math.max(1.8,Math.sqrt(e*t)/1440*2.7*a),this.final.uniforms.res.value.set(n,r)}run(e,t,n){e.uniforms.tMap.value=t,this.quad.material=e,this.renderer.setRenderTarget(n),this.renderer.render(this.scene,this.cam)}render(e,t){this.renderer.setRenderTarget(this.main),this.renderer.render(e,t);let n=this.main;this.quality!==`low`&&(this.run(this.kuw,this.main.texture,this.paint),n=this.paint),this.run(this.bright,n.texture,this.b1);for(let e=1;e<=2;e++)this.blur.uniforms.dir.value.set(e*1.3/this.b1.width,0),this.run(this.blur,this.b1.texture,this.b2),this.blur.uniforms.dir.value.set(0,e*1.3/this.b1.height),this.run(this.blur,this.b2.texture,this.b1);this.final.uniforms.tBloom.value=this.b1.texture,this.run(this.final,n.texture,null)}};function h2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?R:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new rc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function _2(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var v2={uTime:{value:0},uBrush:{value:null},uRim:{value:new G(`#ffb070`)},uFocus:{value:new H(0,0,-1e3)}},y2=null;function b2(e={}){let t=new Ef({vertexColors:!0,gradientMap:function(){if(y2)return y2;let e=[48,60,150,172,255,255],t=new Uint8Array(e.length*4);return e.forEach((e,n)=>t.set([e,e,e,255],n*4)),y2=new pu(t,e.length,1),y2.minFilter=y2.magFilter=et,y2.needsUpdate=!0,y2}(),transparent:(e.opacity??1)<1,opacity:e.opacity??1,map:e.map??null,side:e.side??0}),n=(1/(e.stroke??3.2)).toFixed(4);return t.onBeforeCompile=t=>{Object.assign(t.uniforms,v2),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 aFx; ${e.units?`attribute vec4 aInst;`:``}
        uniform float uTime; varying vec3 vPaint; varying vec2 vFx; varying float vFlash; varying vec3 vRest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vFx = aFx; vFlash = 0.0; vRest = position;
        ${e.units?`
        float ph = uTime * (7.0 + aInst.y * 2.0) + aInst.y * 40.0;
        float mv = aInst.z;
        transformed.z += sin(ph) * aFx.y * 0.45 * mv * max(0.0, 1.0 - position.y);
        transformed.y += abs(sin(ph)) * 0.07 * mv + sin(uTime * 2.0 + aInst.y * 20.0) * 0.03 * position.y;
        transformed.x += sin(ph) * 0.05 * position.y * mv;
        transformed.z += position.y * (0.16 * mv - 0.35 * aInst.w);
        vFlash = aInst.x;`:``}
        ${e.sway?`
        #ifdef USE_INSTANCING
          float sp = instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.27;
        #else
          float sp = 0.0;
        #endif
        float sw = position.y * position.y * ${e.sway.toFixed(4)};
        transformed.x += sin(uTime * 1.3 + sp) * sw; transformed.z += cos(uTime * 1.05 + sp * 1.4) * sw * 0.7;`:``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vPaint = (modelMatrix * wp).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uBrush; uniform vec3 uRim; uniform vec3 uFocus; uniform float uTime;
        varying vec3 vPaint; varying vec2 vFx; varying float vFlash; varying vec3 vRest; vec3 brushAt;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        ${e.dissolve?`
        vec3 toCam = -vViewPosition;                       // view-space position
        if (toCam.z > uFocus.z + 0.6) {
          vec2 sp = toCam.xy / -toCam.z - uFocus.xy / -uFocus.z;
          float open = 1.0 - smoothstep(0.045, 0.105, length(sp * vec2(0.9, 1.0)));
          float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (open * 0.93 > dither) discard;
        }`:``}
        vec3 brushP = ${e.units?`vRest * 1.6 + vFlash * 0.0`:`vPaint`};
        brushAt = texture2D(uBrush, brushP.xz * ${n} + brushP.y * 0.13).rgb * 0.5 + texture2D(uBrush, vec2(brushP.x + brushP.z, brushP.y) * ${n}).rgb * 0.5;
        diffuseColor.rgb *= 0.72 + brushAt.b * 0.56;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = normalize(normal + (brushAt - 0.5) * vec3(1.25, 1.25, 0.6));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vFx.x * ${(e.glow??1.6).toFixed(2)};`).replace(`#include <opaque_fragment>`,`
        float rim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
        outgoingLight += uRim * rim * ${(e.rim??.22).toFixed(2)} * (0.4 + diffuseColor.rgb);
        outgoingLight = mix(outgoingLight, vec3(1.6, 1.35, 1.1), clamp(vFlash, 0.0, 1.0) * 0.75);
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>JSON.stringify({...e,map:!!e.map}),t}var x2=class{parts=[];seed=1;rnd(){return(this.seed=(this.seed*16807+11)%0x7fffffff)/0x7fffffff}constructor(e=1){this.seed=e*7919+13}add(e,t,n={}){let r=e.index?e.toNonIndexed():e;if(n.rough){let e=r.getAttribute(`position`),t=new Map;for(let r=0;r<e.count;r++){let i=`${e.getX(r).toFixed(3)},${e.getY(r).toFixed(3)},${e.getZ(r).toFixed(3)}`;t.has(i)||t.set(i,[(this.rnd()-.5)*n.rough,(this.rnd()-.5)*n.rough,(this.rnd()-.5)*n.rough]);let a=t.get(i);e.setXYZ(r,e.getX(r)+a[0],e.getY(r)+a[1],e.getZ(r)+a[2])}r.computeVertexNormals()}let i=n.s??1,a=new W().compose(new H(...n.p??[0,0,0]),new gi().setFromEuler(new ba(...n.r??[0,0,0])),typeof i==`number`?new H(i,i,i):new H(...i));r.applyMatrix4(a),r.computeBoundingBox();let o=r.getAttribute(`position`),s=r.boundingBox,c=Math.max(.01,s.max.y-s.min.y),l=new G(t),u=new Float32Array(o.count*3),d=new Float32Array(o.count*2),f=n.shade??.45;for(let e=0;e<o.count;e++){let t=1-f*.6+f*((o.getY(e)-s.min.y)/c);u.set([l.r*t,l.g*t,l.b*t],e*3),d.set([n.glow??0,n.swing??0],e*2)}let p=new bc;return p.setAttribute(`position`,o),p.setAttribute(`normal`,r.getAttribute(`normal`)),p.setAttribute(`color`,new rc(u,3)),p.setAttribute(`aFx`,new rc(d,2)),this.parts.push(p),this}ball(e,t,n,r=12){return this.add(new pf(t,r,Math.max(5,Math.round(r*.7))),e,n)}cone(e,t,n,r,i=9){return this.add(new cf(t,n,i,2),e,r)}tube(e,t,n,r,i,a=9){return this.add(new sf(t,n,r,a,2),e,i)}box(e,t,n,r,i){return this.add(new af(t,n,r,2,2,2),e,i)}rock(e,t,n,r=1){return this.add(new uf(t,r),e,{rough:t*.3,...n})}pill(e,t,n,r){return this.add(new of(t,n,4,10),e,r)}ring(e,t,n,r,i=Math.PI*2){return this.add(new mf(t,n,6,18,i),e,r)}pair(e){return e(1),e(-1),this}build(){let e=h2(this.parts);return e.computeBoundingSphere(),e}},Y={danger:0,line:1,ring:2,field:3,comet:4,orb:5,slash:6,glow:7,shadow:8,glyph:9,crescent:10,burst:11,bolt:12,vortex:13,moon:14,bar:15,rain:16},S2=1400,C2=class{mesh;a=new Float32Array(S2*4);b=new Float32Array(S2*4);c=new Float32Array(S2*4);d=new Float32Array(S2*2);geo=new ih;n=0;col=new G;cache=new Map;constructor(){let e=new ff(1,1);e.rotateX(-Math.PI/2),this.geo.index=e.index,this.geo.setAttribute(`position`,e.getAttribute(`position`)),this.geo.setAttribute(`uv`,e.getAttribute(`uv`));let t=(e,t,n)=>{let r=new _u(t,n);r.setUsage(xr),this.geo.setAttribute(e,r)};t(`iA`,this.a,4),t(`iB`,this.b,4),t(`iC`,this.c,4),t(`iD`,this.d,2);let n=new Sf({uniforms:{uTime:v2.uTime,uBrush:v2.uBrush},transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,blendEquation:100,vertexShader:`
        attribute vec4 iA, iB, iC; attribute vec2 iD; varying vec2 vP; varying vec4 vC; varying vec2 vD; varying vec2 vS;
        void main(){
          vP = position.xz * 2.0; vC = iC; vD = iD; vS = iB.xy;
          vec2 q = position.xz * iB.xy; float s = sin(iB.z), c = cos(iB.z);
          vec3 w = vec3(iA.x + q.x * c - q.y * s, iA.y, iA.z + q.x * s + q.y * c);
          vec4 mv = viewMatrix * vec4(w, 1.0);
          if (iB.w > 0.5) { mv = viewMatrix * vec4(iA.xyz, 1.0); mv.xy += vec2(q.x * c - q.y * s, -(q.x * s + q.y * c)); }   // facing the camera
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uTime; uniform sampler2D uBrush; varying vec2 vP; varying vec4 vC; varying vec2 vD; varying vec2 vS;
        const float PI = 3.14159265;
        vec4 lit(vec3 c, float a){ return vec4(c * a, 0.0); }        // additive
        vec4 body(vec3 c, float a){ return vec4(c * a, a); }         // opaque paint
        void main(){
          int k = int(vD.x + 0.5); float p = vD.y, r = length(vP), an = atan(vP.y, vP.x); vec3 C = vC.rgb; float A = vC.a;
          vec3 br = texture2D(uBrush, vP * 0.28 + vS * 0.13).rgb; float n = br.b - 0.5; vec4 o = vec4(0.0);
          if (k == 0) {                                              // telegraph: dark core, filling disc, bright rim
            float R = r + n * 0.1; if (R > 1.0) discard;
            float fill = step(R, p) , edge = smoothstep(0.86, 0.95, R);
            o = body(mix(C * 0.22, C, fill * 0.55 + edge), 0.3 + fill * 0.24 + edge * 0.55) + lit(C, edge * 0.7 + fill * 0.15 * (0.6 + 0.4 * sin(uTime * 14.0)));
          } else if (k == 1) {
            vec2 e = abs(vP + n * 0.05); if (max(e.x, e.y) > 1.0) discard;
            float along = vP.x * 0.5 + 0.5, fill = step(along, p), edge = smoothstep(0.8, 0.95, e.y);
            o = body(mix(C * 0.25, C, fill * 0.6 + edge), 0.28 + fill * 0.28 + edge * 0.4) + lit(C, edge * 0.5 + fill * 0.12);
          } else if (k == 2) {
            float w = abs(r - 0.93 + n * 0.05); o = body(C, smoothstep(0.075, 0.02, w)) + lit(C, smoothstep(0.17, 0.0, w) * 0.9);
          } else if (k == 3) {                                       // lingering field
            if (r > 1.0) discard;
            float sw = texture2D(uBrush, vP * 0.5 + vec2(uTime * 0.05, -uTime * 0.03)).b;
            float m = smoothstep(1.0, 0.72, r + n * 0.35); o = body(C * (0.35 + sw * 0.7), m * 0.26) + lit(C, m * pow(sw, 3.0) * 0.55 + smoothstep(0.1, 0.0, abs(r - 0.92 + n * 0.1)) * 0.5);
          } else if (k == 4) {                                       // comet, head toward +x
            float t = vP.x * 0.5 + 0.5, w = 0.75 * t * sqrt(max(0.0, 1.0 - pow(t, 6.0))), d = abs(vP.y) / max(w, 0.001);
            float m = smoothstep(1.0, 0.3, d + n * 0.8) * smoothstep(0.0, 0.3, t); float core = smoothstep(0.42, 0.1, length((vP - vec2(0.62, 0.0)) * vec2(1.3, 1.6)));
            o = body(C, m * t * 0.7) + lit(C, m * t * 0.38) + (p > 0.5 ? body(vec3(0.06, 0.0, 0.03), core) : lit(vec3(1.0, 0.95, 0.85), core * 0.7));
          } else if (k == 5) {
            float R = r + n * 0.16; float m = smoothstep(0.56, 0.44, R), h = smoothstep(1.0, 0.45, r), c = smoothstep(0.26, 0.12, R);
            o = body(C * 0.72, m) + lit(C, h * 0.2) + (p > 0.5 ? body(vec3(0.07, 0.0, 0.04), c) : lit(vec3(1.0, 0.96, 0.86), c * 0.35));
          } else if (k == 6) {                                       // sweeping arc toward +x
            float w = 1.15, f = abs(an) / w; if (f > 1.0 || r > 1.0) discard;
            float sweep = (an / w) * 0.5 + 0.5, head = smoothstep(p * 1.6, p * 1.6 - 0.25, sweep) * smoothstep(p * 1.6 - 0.95, p * 1.6 - 0.3, sweep);
            float band = smoothstep(0.42 + f * 0.36, 0.88, r + n * 0.22) * smoothstep(1.0, 0.93, r); o = body(C, band * head * 0.75) + lit(C * 1.4, band * head);
          } else if (k == 7) o = lit(C, pow(max(0.0, 1.0 - r), 2.0));
          else if (k == 8) o = vec4(0.0, 0.0, 0.0, smoothstep(1.0, 0.25, r) * 0.5);
          else if (k == 9) {                                         // shrine glyph: turtle-shell rings
            float s6 = abs(cos(an * 3.0 + uTime * 0.12)), hex = r / (0.86 + 0.14 * s6);
            float l = smoothstep(0.03, 0.0, abs(hex - 0.93)) + smoothstep(0.02, 0.0, abs(hex - 0.52)) + smoothstep(0.03, 0.0, abs(sin(an * 3.0 + 0.5)) * r) * step(0.52, hex) * step(hex, 0.93);
            o = lit(C, l * (0.7 + n) + smoothstep(1.0, 0.2, r) * 0.12);
          } else if (k == 10) {
            float R = length(vP - vec2(-0.55, 0.0)), c1 = smoothstep(1.3, 1.22, R + n * 0.1) * smoothstep(0.85, 1.25, R + abs(vP.y) * 0.18); o = body(C, c1 * 0.65) + lit(C * 1.2, c1);
          } else if (k == 11) {                                      // expanding burst
            float R = r + n * 0.24, q = 1.0 - pow(1.0 - p, 3.0); float w = smoothstep(q, q - 0.05, R) * smoothstep(q - 0.55 * (1.0 - p) - 0.05, q, R); o = body(C, w * (1.0 - p) * 0.7) + lit(C * 1.5, w * (1.0 - p));
          } else if (k == 12) {                                      // jagged lightning along x
            float j = (texture2D(uBrush, vec2(vP.x * 0.4 * vS.x * 0.2, floor(uTime * 24.0) * 0.137)).r - 0.5) * 1.6 * (1.0 - vP.x * vP.x); float d = abs(vP.y - j);
            o = lit(vec3(1.0), smoothstep(0.12, 0.0, d) * (1.0 - p)) + lit(C, smoothstep(0.6, 0.0, d) * (1.0 - p) * 0.9);
          } else if (k == 13) {
            if (r > 1.0) discard; float s = sin(an * 4.0 + r * 9.0 + uTime * p + n * 3.0); float m = smoothstep(1.0, 0.75, r) * smoothstep(0.03, 0.3, r); o = body(C * 0.7, m * smoothstep(0.1, 0.9, s) * 0.5) + lit(C, m * smoothstep(0.55, 1.0, s) * 0.8);
          } else if (k == 14) {                                      // moon
            float R = r + n * 0.03; if (R > 1.0) discard; float crater = texture2D(uBrush, vP * 0.21 + 0.3).b; o = body(C * (0.55 + crater * 0.8), smoothstep(1.0, 0.95, R)) + lit(C, 0.12);
          } else if (k == 15) {                                      // small bar
            vec2 e = abs(vP); if (max(e.x, e.y) > 1.0) discard; float on = step(vP.x * 0.5 + 0.5, p); o = body(mix(vec3(0.03, 0.04, 0.05), C, on), 0.9);
          } else { float d = abs(vP.y); o = lit(C, smoothstep(1.0, 0.0, d) * (1.0 - abs(vP.x))); }
          o *= A; if (o.a + o.r + o.g + o.b < 0.004) discard; gl_FragColor = o;
        }`});this.mesh=new eu(this.geo,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}begin(){this.n=0}rgb(e){let t=this.cache.get(e);return t||(this.col.set(e),this.cache.set(e,t=[this.col.r,this.col.g,this.col.b])),t}add(e,t,n,r,i,a,o,s,c=1,l=0,u=!1){if(this.n>=S2)return;let d=this.n++,f=this.rgb(s);this.a.set([t,n,r,0],d*4),this.b.set([i,a,o,+!!u],d*4),this.c.set([f[0],f[1],f[2],c],d*4),this.d.set([e,l],d*2)}end(){this.geo.instanceCount=this.n;for(let e of[`iA`,`iB`,`iC`,`iD`]){let t=this.geo.getAttribute(e);t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}},w2=3200,T2=class{points;geo=new bc;i=0;dirty=!1;pos=new Float32Array(w2*3);vel=new Float32Array(w2*4);life=new Float32Array(w2*4);col=new Float32Array(w2*4);c=new G;scale={value:900};density=1;constructor(){let e=(e,t,n)=>{let r=new rc(t,n);r.setUsage(xr),this.geo.setAttribute(e,r)};e(`position`,this.pos,3),e(`aVel`,this.vel,4),e(`aLife`,this.life,4),e(`aCol`,this.col,4),this.points=new wd(this.geo,new Sf({uniforms:{uTime:v2.uTime,uScale:this.scale,uBrush:v2.uBrush},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,vertexShader:`attribute vec4 aVel, aLife, aCol; uniform float uTime, uScale; varying vec4 vC; varying float vT; varying float vR;
        void main(){ float t = uTime - aLife.x, k = t / aLife.y; vT = k; vC = aCol; vR = aLife.x * 7.0 + position.x;
          float drag = (1.0 - exp(-2.2 * t)) / 2.2; vec3 p = position + aVel.xyz * drag; p.y += aVel.w * t * t; p.y = max(p.y, 0.05);
          p.xz += vec2(sin(t * 3.0 + vR), cos(t * 2.6 + vR)) * 0.12 * t;
          vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = (k < 0.0 || k > 1.0) ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
          gl_PointSize = aLife.z * uScale / -mv.z * (1.0 - k * aLife.w); }`,fragmentShader:`uniform sampler2D uBrush; varying vec4 vC; varying float vT; varying float vR;
        void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float s = sin(vR), c = cos(vR); p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * vec2(1.0, 1.7);
          float m = smoothstep(1.0, 0.45, length(p) + (texture2D(uBrush, gl_PointCoord * 0.3 + vR).b - 0.5) * 0.9) * (1.0 - vT * vT); if (m < 0.01) discard;
          gl_FragColor = vec4(vC.rgb * m, vC.a * m); }`})),this.points.frustumCulled=!1,this.points.renderOrder=6,this.life.fill(-1e3)}emit(e,t,n,r,i,a,o,s,c,l=0,u=0,d=1){if(this.density<1&&Math.random()>this.density)return;let f=this.i=(this.i+1)%w2;this.pos.set([e,t,n],f*3),this.vel.set([r,i,a,u],f*4),this.life.set([v2.uTime.value,o,s,l?-.6:.6],f*4),this.c.set(c),this.col.set([this.c.r*d,this.c.g*d,this.c.b*d,l],f*4),this.dirty=!0}burst(e,t,n,r,i,a,o=.25,s=.6,c=0){for(let l=0;l<r;l++){let r=Math.random()*6.283,l=i*(.3+Math.random()*.7);this.emit(e,t,n,Math.cos(r)*l,Math.random()*i*.7,Math.sin(r)*l,s*(.6+Math.random()*.6),o*(.6+Math.random()*.8),a,c,-2.5,c?1:1.5)}}flush(){if(this.dirty){this.dirty=!1;for(let e of[`position`,`aVel`,`aLife`,`aCol`])this.geo.getAttribute(e).needsUpdate=!0}}},E2=b2({stroke:1.1,rim:.2,glow:1.1}),e4=b2({stroke:1.6,rim:.6,glow:.7,opacity:.8});function t4(e,t,n,r,i,a=E2){let o=new mo;if(o.position.set(t,n,r),i){let e=new eu(i.build(),a);e.castShadow=!0,o.add(e)}return e.add(o),o}var n4={fox:{coat:`#f0772c`,belly:`#fff0d8`,sock:`#4a2a22`,ear:`#4a2a22`,eye:`#2a1510`,glow:`#ffb050`,len:.95,girth:.3,leg:.5,legW:.085,neck:.3,head:.29,snout:.34,ears:`point`,tail:`bush`,extra:(e,t)=>{e.ball(`#ffd070`,.05,{p:[0,.25,.14],glow:1.4}),t.ball(`#fff0d8`,.24,{p:[0,-.02,.4],s:[.8,1,.8]})}},bear:{coat:`#8a5a3a`,belly:`#c89a6a`,sock:`#5a3826`,ear:`#6a4430`,eye:`#20120c`,glow:`#ffd08a`,len:1.2,girth:.56,leg:.5,legW:.19,neck:.2,head:.4,snout:.24,ears:`round`,tail:`nub`,extra:(e,t)=>{t.ball(`#6e8a4a`,.3,{p:[.12,.42,-.1],s:[1.2,.45,1.3]}).ball(`#8ab05a`,.16,{p:[-.2,.44,.2],s:[1.2,.5,1.2]}).ball(`#ffe08a`,.05,{p:[.15,.58,0],glow:1.5})}},wolf:{coat:`#8fa6b8`,belly:`#eef4f8`,sock:`#5c7080`,ear:`#5c7080`,eye:`#8ff0ff`,glow:`#a8e8ff`,len:1.1,girth:.34,leg:.64,legW:.1,neck:.34,head:.3,snout:.36,ears:`point`,tail:`bush`,extra:(e,t)=>{t.ball(`#dfeaf2`,.37,{p:[0,.08,.36],s:[1,1.1,.75]}),e.cone(`#a8e8ff`,.05,.2,{p:[0,.26,.12],glow:1.2})}},deer:{coat:`#d8a468`,belly:`#fff2d8`,sock:`#8a5a38`,ear:`#c08a54`,eye:`#2a1810`,glow:`#b8ffd0`,len:1,girth:.3,leg:.82,legW:.065,neck:.55,head:.24,snout:.28,ears:`long`,tail:`flag`,extra:(e,t)=>{e.pair(t=>{e.tube(`#e8ffe8`,.02,.035,.5,{p:[t*.17,.42,-.04],r:[-.25,0,-t*.45],glow:.9}).tube(`#e8ffe8`,.012,.025,.3,{p:[t*.32,.62,.05],r:[.5,0,-t*.1],glow:1.1}).tube(`#e8ffe8`,.012,.025,.28,{p:[t*.36,.55,-.12],r:[-.6,0,-t*.8],glow:1.1}).ball(`#b8ffd0`,.045,{p:[t*.32,.78,.13],glow:2})});for(let e=0;e<6;e++)t.ball(`#fff6e0`,.045,{p:[(e%2?1:-1)*.2,.18,-.35+e*.12]})}},panther:{coat:`#4a3e6a`,belly:`#6c5c92`,sock:`#352c50`,ear:`#352c50`,eye:`#ffe070`,glow:`#c8a0ff`,len:1.2,girth:.3,leg:.52,legW:.1,neck:.24,head:.29,snout:.2,ears:`round`,tail:`thin`,extra:(e,t)=>{e.ball(`#c8a0ff`,.04,{p:[0,.24,.16],glow:1.8});for(let e=0;e<5;e++)t.ring(`#c8a0ff`,.055,.014,{p:[(e%2?1:-1)*.22,.16,-.4+e*.2],r:[Math.PI/2,(e%2?1:-1)*.8,0],glow:.9})}}};function r4(e,t=E2){let n=new mo,r=e.leg+e.girth*.55,i=new x2().pill(e.coat,e.girth,e.len*.62,{r:[Math.PI/2,0,0],s:[.92,1,1.06]}).ball(e.coat,e.girth*1.06,{p:[0,.03,e.len*.3]}).ball(e.coat,e.girth*1.02,{p:[0,.02,-e.len*.32]}).pill(e.belly,e.girth*.78,e.len*.5,{p:[0,-e.girth*.34,.04],r:[Math.PI/2,0,0]}),a=new x2().ball(e.coat,e.head,{s:[1.05,.94,1]},14).cone(e.coat,e.head*.62,e.snout*1.5,{p:[0,-e.head*.18,e.head*.72+e.snout*.3],r:[Math.PI/2,0,0],s:[1,1,.8]},10).cone(e.belly,e.head*.56,e.snout*1.25,{p:[0,-e.head*.36,e.head*.62+e.snout*.3],r:[Math.PI/2,0,0],s:[1.05,1,.6]},10).ball(e.eye,e.head*.17,{p:[0,-e.head*.12,e.head*.85+e.snout*.95]},8);a.pair(t=>{a.ball(e.belly,e.head*.42,{p:[t*e.head*.55,-e.head*.3,e.head*.38]}),a.ball(e.eye,e.head*.18,{p:[t*e.head*.5,e.head*.18,e.head*.78],glow:e.eye>`#7`?1.5:0},8),a.ball(`#ffffff`,e.head*.065,{p:[t*e.head*.46,e.head*.27,e.head*.92],glow:1},6),e.ears===`point`?a.cone(e.coat,e.head*.4,e.head*1.15,{p:[t*e.head*.58,e.head*1.05,-e.head*.08],r:[-.12,0,-t*.22],s:[1,1,.55]},7).cone(e.ear,e.head*.27,e.head*.6,{p:[t*e.head*.66,e.head*1.36,-e.head*.08],r:[-.12,0,-t*.22],s:[1,1,.6]},7):e.ears===`round`?a.ball(e.coat,e.head*.34,{p:[t*e.head*.72,e.head*.74,-e.head*.1],s:[1,1,.55]},9).ball(e.belly,e.head*.2,{p:[t*e.head*.72,e.head*.74,e.head*.05],s:[1,1,.5]},8):a.ball(e.ear,e.head*.5,{p:[t*e.head*1.05,e.head*.5,-e.head*.15],r:[0,0,-t*.9],s:[.42,1,.3]},8)}),e.extra?.(a,i);let o=t4(n,0,r,0,i,t),s=t4(o,0,e.girth*.3,e.len*.42,new x2().tube(e.coat,e.head*.62,e.girth*.82,e.neck+.2,{p:[0,e.neck*.42,e.neck*.22],r:[.5,0,0]}),t),c=t4(s,0,e.neck*.9+e.head*.35,e.neck*.52+e.head*.25,a,t),l=[];for(let[n,r]of[[1,1],[-1,1],[1,-1],[-1,-1]])l.push(t4(o,n*e.girth*.62,-e.girth*.3,r*e.len*.34,new x2().tube(e.coat,e.legW*1.5,e.legW,e.leg*.62,{p:[0,-e.leg*.22,0]}).tube(e.sock,e.legW,e.legW*.9,e.leg*.5,{p:[0,-e.leg*.68,0]}).ball(e.sock,e.legW*1.35,{p:[0,-e.leg*.92,e.legW*.5],s:[1,.65,1.3]},8),t));let u=[],d=o,f=-e.len*.5,p=e.girth*.25,m=(e,n)=>{let r=t4(d,0,p,f,e,t);u.push(r),d=r,f=-n,p=0};if(e.tail===`bush`)m(new x2().ball(e.coat,.15,{p:[0,0,-.14],s:[1,1,1.5]}),.27),m(new x2().ball(e.coat,.215,{p:[0,0,-.16],s:[1,1,1.35]}),.32),m(new x2().ball(e.coat,.2,{p:[0,0,-.1],s:[1,1,1.2]}).cone(e.belly,.165,.46,{p:[0,0,-.32],r:[-Math.PI/2,0,0],glow:.25}),.3);else if(e.tail===`thin`)for(let t=0;t<5;t++)m(new x2().tube(t===4?e.glow:e.coat,.055-t*.005,.05-t*.005,.27,{p:[0,0,-.12],r:[Math.PI/2,0,0],glow:t===4?1.2:0}),.24);else m(new x2().ball(e.tail===`flag`?e.belly:e.coat,e.tail===`flag`?.13:.15,{p:[0,.03,-.06],s:[.8,1.2,.9]}),.1);let h=0;return{root:n,height:r+e.neck+e.head*2,animate(t,n,i,a){h+=a*(4+n*13);let d=e.girth>.45?.55:.85,f=Math.sin(t*2.2);o.position.y=r+(n?Math.abs(Math.sin(h))*.12:f*.015),o.rotation.x=n*Math.sin(h)*.09-i*.05,l.forEach((e,t)=>{e.rotation.x=i?t<2?-1.15:1.15:n*Math.sin(h+(t<2?0:Math.PI*.85)+t%2*.5)*d}),s.rotation.x=n*.25+i*.35-Math.sin(h+.6)*.07*n+f*.03,c.rotation.x=-s.rotation.x*.8+(n?0:Math.sin(t*.7)*.06),c.rotation.y=n?0:Math.sin(t*.5)*.3,u.forEach((r,a)=>{r.rotation.x=(e.tail===`bush`?.42-a*.12:e.tail===`thin`?.1+a*.12:0)*(1-n*.6-i*.4)+Math.sin(h-a*.7)*.12*n,r.rotation.y=Math.sin(t*2.4-a*.8)*.2*(1-n*.4)})}}}var i4={hawk:{coat:`#b8783a`,belly:`#fff0cc`,tip:`#5c3520`,beak:`#ffc040`,eye:`#ffd840`,glow:`#ffe2a0`,body:.34,neck:.12,leg:.26,span:1.05,head:.25},owl:{coat:`#8f92c8`,belly:`#eceaff`,tip:`#565a98`,beak:`#ffd080`,eye:`#ffe890`,glow:`#b8ccff`,body:.42,neck:.02,leg:.16,span:.95,head:.36,owl:!0},crane:{coat:`#f4f4f0`,belly:`#ffffff`,tip:`#39505c`,beak:`#ffb060`,eye:`#1c2024`,glow:`#c0f4f0`,body:.34,neck:.72,leg:.72,span:1.25,head:.17}};function a4(e,t=E2){let n=new mo,r=e.leg+e.body,i=new x2().ball(e.coat,e.body,{s:[.95,.95,1.35],r:[-.3,0,0]}).ball(e.belly,e.body*.88,{p:[0,-.05,.12],s:[.9,.95,1.1]});for(let t=-1;t<=1;t++)i.box(t?e.coat:e.tip,.15,.03,.5,{p:[t*.12,.02,-e.body*1.5],r:[.15,-t*.25,0]});let a=t4(n,0,r,0,i,t),o=t4(a,0,e.body*.5,e.body*.75,e.neck>.3?new x2().tube(e.coat,.06,.11,e.neck,{p:[0,e.neck*.45,.04],r:[.12,0,0]}).tube(e.tip,.062,.075,e.neck*.35,{p:[0,e.neck*.68,.075],r:[.12,0,0]}):void 0,t),s=e.head,c=new x2().ball(e.coat,s,{s:[1.05,.95,1]},14);e.owl?(c.pair(t=>{c.ball(e.belly,s*.55,{p:[t*s*.42,0,s*.62],s:[1,1,.45]}).ball(e.eye,s*.3,{p:[t*s*.42,.02,s*.82],glow:1},10).ball(`#1a1830`,s*.15,{p:[t*s*.42,.02,s*1.06]},8).cone(e.tip,s*.24,s*.8,{p:[t*s*.68,s*.95,0],r:[0,0,-t*.35]},6)}),c.ball(e.glow,s*.12,{p:[0,s*.72,s*.66],glow:2.4})):(c.pair(t=>{c.ball(e.eye,s*.2,{p:[t*s*.62,s*.2,s*.62],glow:e.eye>`#7`?.8:0},8)}),e.neck>.3?c.ball(`#ff6a50`,s*.62,{p:[0,s*.6,-.01],s:[.85,.6,1.1],glow:.7}):c.box(e.tip,s*1.5,s*.14,s*.6,{p:[0,s*.5,s*.45],r:[.3,0,0]})),c.cone(e.beak,s*.3,e.neck>.3?.42:s*.95,{p:[0,-s*.08,s*.95+(e.neck>.3?.16:.06)],r:[Math.PI/2+.25,0,0]},7);let l=t4(o,0,e.neck+s*.5,e.neck>.3?.1:s*.3,c,t),u=[1,-1].map(n=>{let r=new x2().box(e.coat,e.span*.52,.07,.52,{p:[n*e.span*.26,0,-.04]}).box(e.belly,e.span*.5,.035,.3,{p:[n*e.span*.26,-.03,-.26]}),i=new x2().box(e.coat,e.span*.3,.05,.42,{p:[n*e.span*.13,0,0]});for(let t=0;t<5;t++)i.box(e.tip,e.span*.42,.025,.1,{p:[n*e.span*.4,0,.14-t*.11],r:[0,n*(t*.16-.08),0]});let o=t4(a,n*e.body*.75,e.body*.35,.02,r,t);return[o,t4(o,n*e.span*.5,0,0,i,t)]}),d=[1,-1].map(n=>t4(a,n*.12,-e.body*.7,0,new x2().tube(e.beak,.03,.03,e.leg+.1,{p:[0,-e.leg*.5,0]}).box(e.beak,.1,.03,.2,{p:[0,-e.leg-e.body*.24,.05]}),t)),f=0,p=0;return{root:n,height:r+e.neck+s*2.2,animate(t,n,i,s){f+=s*(3+n*9+i*8),p+=((n?.42:0)-p)*Math.min(1,s*6);let c=Math.min(1,p/.42),m=Math.sin(f*1.5);a.position.y=r+p+m*.07*c+Math.sin(t*2)*.012,a.rotation.x=c*.35+i*.3,u.forEach(([e,t],n)=>{let r=n?-1:1;e.rotation.z=r*(c*(i?.1:m*.65+.1)-(1-c)*1.25),t.rotation.z=r*(c*m*.45-(1-c)*.35),e.rotation.y=r*(i?.7:(1-c)*.95),t.rotation.y=r*(1-c)*.9}),d.forEach((e,t)=>{e.rotation.x=c*1.1+(1-c)*Math.sin(f+t*Math.PI)*.3*n}),o.rotation.x=c*(e.neck>.3?.75:-.1),l.rotation.x=-a.rotation.x-o.rotation.x*.9,l.rotation.y=n?0:Math.sin(t*.8)*(e.owl?.8:.35)}}}function o4(e=E2){let t=new mo,n=`#c98840`,r=`#ffd8b0`,i=`#e04a38`,a=`#ffd860`,o=t4(t,0,.62,0,new x2().ball(n,.27,{s:[.95,1.2,.85]}).ball(r,.21,{p:[0,-.02,.09],s:[.9,1.1,.8]}).ring(i,.24,.05,{p:[0,-.12,.01],r:[Math.PI/2,0,0]}).box(i,.09,.3,.03,{p:[.17,-.28,.18],r:[.2,0,.2]}),e),s=new x2().ball(n,.27,{},14).ball(r,.215,{p:[0,-.03,.09],s:[1.05,.9,.9]}).ball(r,.13,{p:[0,-.11,.2],s:[1.2,.8,.8]}).ring(a,.262,.026,{p:[0,.1,.01],r:[Math.PI/2-.15,0,0],glow:1}).cone(n,.09,.2,{p:[0,.3,0],r:[-.3,0,0]});s.pair(e=>{s.ball(r,.1,{p:[e*.27,0,0],s:[.5,1,1]}).ball(`#24140c`,.038,{p:[e*.09,.02,.275]},8)});let c=t4(o,0,.5,.03,s,e),l=(t,r,i,a)=>t4(o,t,r,0,new x2().tube(n,.075,.06,i,{p:[0,-i/2,0]}).ball(a,.085,{p:[0,-i,.02]},8),e),u=[l(.24,.2,.42,r),l(-.24,.2,.42,r)],d=[l(.13,-.22,.36,r),l(-.13,-.22,.36,r)];u[0].add(new eu(new x2().tube(`#a03a2a`,.032,.032,1.5,{r:[Math.PI/2,0,0],p:[0,-.42,.1]}).tube(a,.045,.045,.2,{r:[Math.PI/2,0,0],p:[0,-.42,.85],glow:.9}).tube(a,.045,.045,.2,{r:[Math.PI/2,0,0],p:[0,-.42,-.65],glow:.9}).build(),e));let f=[],p=o;for(let t=0;t<5;t++){let r=t4(p,0,t?0:-.15,t?-.18:-.2,new x2().tube(n,.04,.045,.22,{p:[0,0,-.09],r:[Math.PI/2,0,0]}),e);f.push(r),p=r}let m=0;return{root:t,height:1.5,animate(e,t,n,r){m+=r*(4+t*9);let i=Math.sin(m);o.position.y=.62+Math.abs(i)*.12*t+Math.sin(e*2.4)*.012,o.rotation.x=t*.3+n*.4,o.rotation.y=i*.12*t,c.rotation.x=-o.rotation.x*.8,c.rotation.y=t?0:Math.sin(e*.9)*.35,d[0].rotation.x=i*.95*t,d[1].rotation.x=-i*.95*t,u[0].rotation.x=-i*.5*t-.35,u[1].rotation.x=i*.9*t,u[0].rotation.z=.25,u[1].rotation.z=-.25,f.forEach((t,n)=>{t.rotation.x=.35+Math.sin(e*2-n*.6)*.1,t.rotation.y=Math.sin(e*1.7-n*.7)*.2})}}}function s4(e=E2){let t=new mo,n=`#5cb84a`,r=`#2f7a48`,i=new x2().ball(n,.42,{s:[1.12,.8,1.12],r:[-.2,0,0]},16).ball(`#f4f6b8`,.38,{p:[0,-.08,.1],s:[1.05,.72,1.05]},14);i.pair(e=>{i.ball(n,.15,{p:[e*.23,.32,.22]}).ball(`#ffd040`,.105,{p:[e*.25,.34,.3],glow:.5},10).ball(`#182018`,.055,{p:[e*.26,.35,.385],s:[1.5,.8,.6]},8)});for(let[e,t,n]of[[.2,.28,-.12],[-.16,.3,-.2],[0,.34,.02],[-.3,.16,-.05]])i.ball(r,.08,{p:[e,t,n],s:[1,.4,1]},8);i.tube(`#7ac25a`,.34,.3,.035,{p:[0,.47,-.04],r:[-.12,0,0]},12).tube(`#3f7a3a`,.015,.015,.2,{p:[0,.55,-.05]}).ball(`#ffb0d0`,.055,{p:[0,.66,-.05],glow:1});let a=t4(t,0,.36,0,i,e),o=[1,-1].map(t=>t4(a,t*.38,-.12,-.14,new x2().ball(n,.17,{p:[t*.03,.02,0],s:[.8,.8,1.4]}).tube(n,.06,.07,.36,{p:[t*.08,-.12,.08],r:[1.2,0,0]}).box(r,.2,.04,.26,{p:[t*.1,-.2,.22]}),e)),s=[1,-1].map(t=>t4(a,t*.3,-.12,.26,new x2().tube(n,.055,.05,.24,{p:[0,-.08,0]}).ball(r,.075,{p:[0,-.2,.03],s:[1.2,.5,1.3]},8),e)),c=0;return{root:t,height:1,animate(e,t,n,r){c+=r*(t?9:2);let i=t?Math.max(0,Math.sin(c)):0;a.position.y=.36+i*.42+n*.35,a.scale.set(1-i*.08,1+i*.14+Math.sin(e*3)*.018,1+i*.08),a.rotation.x=-i*.28,o.forEach(e=>{e.rotation.x=i*1.5+n*1.4}),s.forEach(e=>{e.rotation.x=-i*.9-n})}}}var c4={fox:`#ffb050`,bear:`#ffd08a`,hawk:`#ffe2a0`,owl:`#b8ccff`,wolf:`#a8e8ff`,monkey:`#ffd860`,frog:`#c8f890`,deer:`#b8ffd0`,panther:`#c8a0ff`,crane:`#c0f4f0`};function l4(e,t=!1){let n=t?e4:E2,r=n4[e]?r4(n4[e],n):i4[e]?a4(i4[e],n):e===`monkey`?o4(n):s4(n);return r.root.scale.setScalar(1.18),r}function u4(e){let t=new mo,n=e?`#8ff0c8`:`#5d7a5c`,r=e?`#4ac098`:`#3e5a46`,i=e?`#c8ffe4`:`#3c4434`,a=e?.55:0,o=e?e4:b2({stroke:2.2,rim:.35}),s=new x2(3).ball(i,1,{p:[0,.1,0],s:[1,.55,1.22],glow:a},26).ball(r,.98,{p:[0,.02,0],s:[1.08,.24,1.3],glow:a},24);if(e)for(let e=0;e<13;e++){let t=e*2.4,n=Math.sqrt(e/13)*.72;s.ring(`#ffffff`,.17,.018,{p:[Math.cos(t)*n,.1+.55*Math.sqrt(Math.max(0,1-n*n)),Math.sin(t)*n*1.2],r:[Math.PI/2-Math.sin(t)*n*.7,0,0],glow:1.4})}let c=t4(t,0,.3,0,s,o),l=new x2().ball(n,e?.33:.29,{s:[.95,.85,1.35],glow:a},14).tube(n,e?.22:.17,.3,.6,{p:[0,-.06,-.36],r:[Math.PI/2,0,0],glow:a}).cone(r,.17,.2,{p:[0,-.06,.3],r:[Math.PI/2,0,0],glow:a});l.pair(t=>{l.ball(e?`#ffffff`:`#ffe9a0`,e?.05:.06,{p:[t*(e?.2:.23),.06,.16],glow:e?2:1.2},8)}),e||l.pair(e=>{l.ball(r,.075,{p:[e*.225,.135,.14],s:[.8,.35,1.7],r:[.25,0,0]},9).ball(`#2a1a10`,.036,{p:[e*.27,.055,.2]},7).tube(`#2f4436`,.012,.012,.42,{p:[e*.2,-.1,.22],r:[Math.PI/2,0,e*.55]});for(let t=0;t<5;t++)l.ball(t%2?`#7a9468`:`#4c6a50`,.075,{p:[e*(.08+t%3*.07),.23-t%3*.035,.08-t*.12],s:[1.2,.4,1.2]},7);l.rock(`#6f9a4c`,.09,{p:[e*.1,.2,-.5],rough:.3})});let u=t4(c,0,e?.04:.24,1.36,l,o),d=[[1,.72,1],[-1,.72,1],[1,-.78,.62],[-1,-.78,.62]].map(([e,t,r])=>t4(c,e*.78,-.06,t,new x2().ball(n,.5*r,{p:[e*.42*r,0,-.14],r:[0,e*.5,0],s:[1.45,.16,.6],glow:a}),o));return t4(c,0,0,-1.25,new x2().cone(n,.13,.4,{r:[-Math.PI/2,0,0],glow:a}),o),{root:t,height:1,animate(t){let n=Math.sin(t*(e?2.2:.7));d.forEach((r,i)=>{let a=i%2?-1:1;r.rotation.z=a*(i<2?n:-n)*.42,r.rotation.y=a*Math.cos(t*(e?2.2:.7))*.22}),c.position.y=.3+Math.sin(t*1.1)*.05,c.rotation.x=Math.sin(t*.6)*.03,u.rotation.y=Math.sin(t*.5)*.2,u.rotation.x=Math.sin(t*.8)*.1-(e?0:.12)}}}var d4=`#e9dcc0`,f4=(e,t,n,r,i=.09,a=.05)=>e.pair(o=>{e.ball(t,a,{p:[o*i,n,r],glow:2.6,s:[1.25,.7,.8]},7)}),p4=(e,t,n,r=.2)=>e.ball(d4,r,{p:[0,t,n],s:[.9,1.2,.5]},10),m4=(e,t,n,r,i=.08)=>e.pair(a=>{e.tube(t,i,i*.9,r,{p:[a*n,r/2,0],swing:a}).ball(t,i*1.4,{p:[a*n,i*.6,i*.9],s:[1,.6,1.5],swing:a},7)}),h4=(e,t,n,r,i=7,a=.4)=>{for(let o=0;o<i;o++){let s=o/i*Math.PI*2;e.cone(t,.13,a,{p:[Math.cos(s)*n,r,Math.sin(s)*n],r:[Math.PI,0,0]},5)}},g4={hood:(e,t,n)=>{e.cone(t,.48,1.25,{p:[0,.78,0]},9),h4(e,t,.36,.17),e.ball(t,.29,{p:[0,1.28,.02],s:[1,1.12,1]}).cone(t,.23,.42,{p:[0,1.58,-.13],r:[-.55,0,0]}),e.ball(`#0c0f12`,.22,{p:[0,1.25,.11],s:[.95,1.05,.95]}),f4(e,n,1.29,.3),e.pair(n=>{e.tube(t,.06,.13,.55,{p:[n*.36,.95,.2],r:[-.9,0,n*.35],swing:n*.4}).ball(d4,.075,{p:[n*.44,.76,.42],swing:n*.4},6)})},wisp:(e,t,n)=>{e.ball(d4,.33,{p:[0,1.02,.05],s:[.95,1,.95]},11).box(d4,.3,.13,.2,{p:[0,.74,.17]}).pair(t=>{e.ball(`#120c18`,.105,{p:[t*.13,1.03,.29]},8).ball(n,.06,{p:[t*.13,1.03,.355],glow:2.8},7)});for(let r=0;r<6;r++){let i=r*1.05;e.cone(r%2?t:n,.16,.75,{p:[Math.sin(i)*.17,.72+r*.07,-.3-r%3*.12],r:[-1.9+r%3*.25,i*.2,0],glow:r%2?.15:.9},6)}},husk:(e,t,n)=>{m4(e,t,.2,.42,.12),e.rock(t,.48,{p:[0,.88,0],s:[1.08,.98,.8],rough:.08}).ball(`#0c0f12`,.2,{p:[0,1.42,.08]}),p4(e,1.42,.17,.21),f4(e,n,1.45,.29,.08),e.pair(n=>{e.rock(`#6c7064`,.25,{p:[n*.5,1.2,0],s:[1.1,.8,1.1]}).tube(t,.11,.14,.62,{p:[n*.56,.84,.12],r:[-.35,0,n*.12],swing:-n*.5}).cone(`#6c7064`,.08,.3,{p:[n*.17,1.72,0],r:[0,0,-n*.4]},5)}),e.box(`#6c7064`,.13,1.15,.07,{p:[.66,.9,.5],r:[.9,0,0],swing:-.5}).box(n,.2,.05,.03,{p:[0,.98,.42],glow:1.4})},mask:(e,t,n)=>{e.cone(t,.42,1.1,{p:[0,.66,0]},8),h4(e,t,.32,.14,6),e.box(d4,.56,.76,.1,{p:[0,1.36,.16],r:[-.12,0,0]}).cone(d4,.29,.34,{p:[0,1.88,.11],r:[-.12,0,0],s:[1,1,.3]},4),f4(e,n,1.44,.25,.14,.075),e.box(n,.3,.05,.03,{p:[0,1.13,.255],glow:1.8}).box(`#8a3040`,.07,.42,.02,{p:[.2,1.3,.225]}).box(`#8a3040`,.07,.42,.02,{p:[-.2,1.3,.225]}),e.pair(n=>{e.tube(t,.05,.1,.5,{p:[n*.4,.92,.12],r:[-.5,0,n*.9],swing:n*.4})}).ball(n,.1,{p:[.6,1.08,.22],glow:2.2},8)},brute:(e,t,n)=>{m4(e,t,.24,.36,.15),e.rock(t,.6,{p:[0,.95,-.03],s:[1.12,.95,.88],rough:.12}).rock(`#5c5650`,.4,{p:[0,1.28,-.2],s:[1.4,.7,.8]}),p4(e,1.18,.5,.2),f4(e,n,1.21,.61,.085),e.pair(n=>{e.tube(t,.15,.2,.78,{p:[n*.72,.8,.16],r:[-.25,0,n*.15],swing:-n*.6}).rock(`#5c5650`,.25,{p:[n*.78,.4,.3],swing:-n*.6}).cone(d4,.09,.44,{p:[n*.3,1.52,.3],r:[.5,0,-n*.75]},6)}),e.box(n,.07,.4,.03,{p:[.18,.86,.5],r:[0,0,.5],glow:1.8}).box(n,.05,.3,.03,{p:[-.14,.78,.5],r:[0,0,-.4],glow:1.8})},totem:(e,t,n)=>{e.tube(t,.26,.34,.6,{p:[0,.34,0]},7).tube(`#6a6450`,.33,.29,.4,{p:[0,.8,0]},7).tube(t,.27,.35,.44,{p:[0,1.2,0]},7).cone(`#6a6450`,.42,.34,{p:[0,1.58,0]},7),f4(e,n,1.24,.31,.13,.075),f4(e,n,.8,.31,.11,.05),e.box(d4,.3,.09,.05,{p:[0,1.06,.33]}).ball(n,.12,{p:[0,1.84,0],glow:2.4},8),e.pair(t=>{e.box(`#6a6450`,.4,.1,.16,{p:[t*.46,1,.03],r:[0,0,t*.4],swing:t*.3})}),m4(e,t,.16,.2,.1)},raider:(e,t,n)=>{m4(e,`#3a2c26`,.13,.42,.085),e.ball(t,.32,{p:[0,.76,0],s:[1,1.15,.8]}).ball(`#d8a884`,.19,{p:[0,1.24,.04]}).ball(`#33261f`,.22,{p:[0,1.31,-.035],s:[1,.85,1]}),e.ring(n,.19,.075,{p:[0,1.06,.02],r:[Math.PI/2,0,0],glow:.45}).box(n,.17,.05,.6,{p:[.09,1,-.38],r:[-.45,.2,0],glow:.45}).box(`#7a5a3a`,.4,.44,.24,{p:[0,.86,-.32]}),f4(e,`#20140e`,1.25,.2,.07,.03),e.pair(n=>{e.tube(t,.06,.08,.46,{p:[n*.34,.8,.13],r:[-.8,0,n*.2],swing:-n*.7})}).tube(`#5a4030`,.03,.035,.5,{p:[.39,.86,.4],r:[.5,0,0],swing:-.7}).ball(`#ffb040`,.11,{p:[.39,1.14,.54],s:[1,1.5,1],glow:2.6,swing:-.7},7)},slinger:(e,t,n)=>{m4(e,`#3a2c26`,.12,.44,.075),e.ball(t,.28,{p:[0,.76,0],s:[1,1.2,.8]}).ball(`#d8a884`,.18,{p:[0,1.22,.04]}).cone(t,.42,.24,{p:[0,1.42,0]},10),f4(e,`#20140e`,1.23,.2,.07,.03),e.ring(n,.17,.065,{p:[0,1.05,.02],r:[Math.PI/2,0,0],glow:.45}).pair(n=>{e.tube(t,.05,.07,.48,{p:[n*.34,.92,.08],r:[-.4,0,n*.8],swing:-n*.5})}).ring(`#4a3828`,.24,.02,{p:[.62,1.1,.1],r:[0,.5,0]}).rock(`#8a8074`,.09,{p:[.62,.86,.12]})},bomber:(e,t,n)=>{m4(e,`#3a2c26`,.13,.36,.085),e.ball(t,.3,{p:[0,.7,0],s:[1,1.05,.85]}).ball(`#d8a884`,.18,{p:[0,1.13,.05]}).ball(`#4c3a30`,.21,{p:[0,1.2,-.02],s:[1,.8,1]}),f4(e,`#ffe0a0`,1.15,.22,.08,.05),e.ring(n,.18,.06,{p:[0,.98,.02],r:[Math.PI/2,0,0],glow:.45}).ball(`#2a2422`,.34,{p:[0,1,-.42]}).tube(`#8a7050`,.03,.03,.2,{p:[0,1.38,-.42]}).ball(n,.1,{p:[0,1.52,-.42],glow:3},7),e.pair(n=>{e.tube(t,.06,.07,.4,{p:[n*.3,.8,.1],r:[-.9,0,n*.2],swing:-n*.7})})},beast:(e,t,n)=>{e.rock(t,.42,{p:[0,.72,-.05],s:[.85,.8,1.45],rough:.09}).rock(t,.3,{p:[0,.95,.52],s:[.9,.85,1.15],rough:.06}),p4(e,.96,.8,.17),f4(e,n,1,.89,.075),e.pair(n=>{for(let r of[.36,-.42])e.tube(t,.11,.07,.62,{p:[n*.26,.31,r],swing:n*(r>0?1:-1)},6);e.cone(d4,.06,.42,{p:[n*.2,1.3,.5],r:[-.5,0,-n*.5]},5)});for(let t=0;t<4;t++)e.cone(n,.08,.28,{p:[0,1.1-t*.05,.2-t*.25],r:[-.5,0,0],glow:1},5);e.cone(t,.1,.7,{p:[0,.8,-.85],r:[-1.9,0,0]},6)},crawler:(e,t,n)=>{e.rock(t,.5,{p:[0,.48,0],s:[1.1,.7,1],rough:.09}).ball(`#14100e`,.2,{p:[0,.4,.4]}),f4(e,n,.46,.56,.1,.065),e.pair(n=>{for(let r=0;r<3;r++)e.tube(t,.045,.065,.55,{p:[n*.55,.26,.3-r*.3],r:[0,0,n*.85],swing:r%2?n:-n},5);e.cone(d4,.1,.34,{p:[n*.3,.28,.62],r:[1.6,0,n*.4]},5)});for(let t=0;t<5;t++)e.ball(n,.065,{p:[Math.cos(t*1.3)*.28,.76,Math.sin(t*1.3)*.25],glow:1.3},6)},warden:(e,t,n)=>{e.cone(t,.62,1.5,{p:[0,.85,0]},11),h4(e,t,.5,.18,11,.5),e.cone(`#16181c`,.4,1,{p:[0,.75,.2],s:[.6,1,.8]},8),e.rock(`#6c6a64`,.3,{p:[.44,1.34,0],s:[1.2,.7,1.1]}).rock(`#6c6a64`,.3,{p:[-.44,1.34,0],s:[1.2,.7,1.1]}).ball(t,.27,{p:[0,1.6,0]}),p4(e,1.58,.17,.22),f4(e,n,1.62,.29,.085,.05);for(let t=-3;t<=3;t++)e.cone(t%2?`#8c7a50`:n,.055,.5-Math.abs(t)*.06,{p:[t*.085,1.98-Math.abs(t)*.04,-.02],r:[0,0,-t*.17],glow:t%2?0:1.1},5);e.pair(n=>{e.tube(t,.09,.2,.8,{p:[n*.6,1.02,.2],r:[-.6,0,n*.4],swing:n*.3}).ball(d4,.11,{p:[n*.76,.72,.45],swing:n*.3},8)}),e.tube(`#5a4a34`,.035,.045,2.1,{p:[.8,1.08,.46],swing:.3}).ring(n,.22,.045,{p:[.8,2.26,.46],glow:1.8,swing:.3}).ball(n,.09,{p:[.8,2.26,.46],glow:2.8,swing:.3},8),e.ball(n,.09,{p:[0,1.12,.36],glow:1.8},8)},colossus:(e,t,n)=>{m4(e,t,.3,.42,.2),e.rock(t,.72,{p:[0,1.08,0],s:[1.12,.98,.86],rough:.16},1).rock(`#6a6a60`,.44,{p:[.05,1.62,-.12],s:[1.5,.62,.95]}).rock(t,.28,{p:[0,1.68,.3],rough:.06}),f4(e,n,1.72,.55,.11,.07),e.ball(n,.21,{p:[0,1.12,.52],glow:2.2,s:[1,1.2,.6]},9).pair(r=>{e.rock(t,.35,{p:[r*.86,1.4,0],rough:.09}).tube(t,.19,.25,.75,{p:[r*.98,.95,.12],r:[-.2,0,r*.08],swing:-r*.5},7).rock(`#6a6a60`,.34,{p:[+r,.48,.22],rough:.09,swing:-r*.5}),e.box(n,.04,.4,.03,{p:[r*.38,1,.57],r:[0,0,r*.4],glow:1.7})});for(let t=0;t<6;t++)e.cone(`#6a6a60`,.14,.5-t%3*.1,{p:[-.5+t*.2,1.95-Math.abs(t-2.5)*.06,-.25],r:[-.35,0,(2.5-t)*.22]},5);e.ball(`#6c8a48`,.3,{p:[.36,1.85,-.05],s:[1.2,.4,1]}).ball(`#6c8a48`,.24,{p:[-.6,1.66,0],s:[1.2,.4,1]})},serpent:(e,t,n)=>{for(let r=0;r<9;r++){let i=r*.62;e.rock(t,.42-r*.032,{p:[Math.sin(i)*.62,.36+Math.max(0,3-r)*.32,-r*.36+.45],rough:.05,swing:Math.sin(i)}),r>1&&e.cone(n,.09,.34,{p:[Math.sin(i)*.62,.78+Math.max(0,3-r)*.32,-r*.36+.45],r:[-.4,0,0],glow:1,swing:Math.sin(i)},5)}e.rock(t,.42,{p:[0,1.62,.78],s:[.95,.72,1.35],rough:.05}).ball(d4,.3,{p:[0,1.58,1.06],s:[.95,.6,1.2]}),f4(e,n,1.8,1.08,.2,.08),e.pair(n=>{e.cone(d4,.09,.7,{p:[n*.3,1.98,.42],r:[-1,0,-n*.35]},6).cone(d4,.04,.24,{p:[n*.14,1.36,1.34],r:[Math.PI,0,0]},5).box(t,.5,.03,.42,{p:[n*.52,1.6,.5],r:[0,n*.4,n*.5]})})},raptor:(e,t,n)=>{e.ball(t,.5,{p:[0,1.15,0],s:[.85,.88,1.3]}).ball(d4,.3,{p:[0,1.02,.34],s:[.9,1,.8]}).tube(t,.2,.3,.5,{p:[0,1.52,.52],r:[.6,0,0]}).ball(t,.27,{p:[0,1.8,.72]}),p4(e,1.8,.86,.2),e.cone(`#d0a050`,.12,.5,{p:[0,1.72,1.12],r:[1.85,0,0]},6),f4(e,n,1.85,.98,.1,.055),e.pair(r=>{e.box(t,1.1,.09,.62,{p:[r*.85,1.4,-.05],r:[.1,r*.25,r*.35],swing:r*.2});for(let i=0;i<6;i++)e.box(i%2?n:t,.95-i*.07,.035,.16,{p:[r*(1.65-i*.1),1.62-i*.05,.16-i*.18],r:[0,r*(.1+i*.16),r*.3],glow:i%2?.7:0,swing:r*.2});e.tube(`#d0a050`,.05,.06,.75,{p:[r*.22,.42,.05],swing:r}).box(`#d0a050`,.26,.05,.42,{p:[r*.22,.05,.16],swing:r})});for(let r=-2;r<=2;r++)e.box(r%2?t:n,.15,.03,.95,{p:[r*.17,1.05,-1],r:[.12,-r*.18,0],glow:r%2?0:.6}).cone(n,.05,.34,{p:[r*.07,2.12,.56],r:[-.5,0,-r*.25],glow:1},5)},king:(e,t,n)=>{m4(e,`#2e221e`,.2,.55,.14),e.ball(t,.46,{p:[0,1.02,0],s:[1.08,1.15,.85]}).box(`#3a3432`,.7,.5,.2,{p:[0,1.14,.3]}).ball(n,.12,{p:[0,1.18,.42],glow:2.6},9).ball(`#d8a884`,.22,{p:[0,1.72,.05]}).ball(`#8a4020`,.21,{p:[0,1.6,.13],s:[.95,1,.8]}),f4(e,n,1.77,.25,.08,.04);for(let t=0;t<7;t++){let n=t/7*Math.PI*2;e.cone(`#d09a40`,.05,.3,{p:[Math.cos(n)*.2,2.02,.02+Math.sin(n)*.2],glow:.5},4)}e.ring(`#d09a40`,.21,.04,{p:[0,1.88,.02],r:[Math.PI/2,0,0],glow:.4}).ring(n,.33,.12,{p:[0,1.44,0],r:[Math.PI/2,0,0],glow:.35}).box(t,.95,1.35,.08,{p:[0,.86,-.42],r:[.18,0,0]}).box(n,.95,.09,.09,{p:[0,.22,-.54],glow:.9}),e.pair(n=>{e.rock(`#4a4442`,.26,{p:[n*.52,1.4,0],s:[1.2,.8,1.1]}).tube(t,.11,.14,.66,{p:[n*.6,1.02,.16],r:[-.5,0,n*.12],swing:-n*.5})}),e.box(`#4a4442`,.2,1.7,.07,{p:[.68,1.2,.72],r:[.75,0,0],swing:-.5}).box(n,.07,1.5,.1,{p:[.68,1.24,.74],r:[.75,0,0],glow:2.2,swing:-.5})},pup:(e,t,n)=>{e.ball(t,.24,{p:[0,.5,0],s:[.8,.85,1.5],glow:.7}).ball(t,.19,{p:[0,.68,.36],glow:.7}).cone(t,.11,.26,{p:[0,.63,.55],r:[1.57,0,0],glow:.7}),f4(e,n,.73,.5,.08,.035),e.pair(n=>{e.cone(t,.075,.22,{p:[n*.1,.9,.32],glow:.9},5);for(let r of[.22,-.24])e.tube(t,.055,.04,.36,{p:[n*.12,.2,r],glow:.5,swing:n*(r>0?1:-1)},6)}).cone(n,.11,.55,{p:[0,.62,-.5],r:[-1.9,0,0],glow:1},7)},sprite:(e,t,n)=>{e.ball(t,.3,{p:[0,.42,0],s:[1,.65,1.15],glow:.8}).ball(n,.14,{p:[0,.4,.42],glow:1}),f4(e,`#ffffff`,.45,.53,.07,.03),e.pair(t=>{e.ball(n,.14,{p:[t*.32,.34,.16],s:[1.4,.3,.7],glow:.8,swing:t}).ball(n,.1,{p:[t*.28,.34,-.24],s:[1.3,.3,.7],glow:.8,swing:-t})})},clone:(e,t,n)=>{m4(e,t,.12,.36,.07),e.ball(t,.24,{p:[0,.62,0],s:[1,1.2,.85],glow:.5}).ball(t,.24,{p:[0,1.1,.03],glow:.5}).ball(`#ffe8c8`,.18,{p:[0,1.06,.12],glow:.4}).ring(n,.23,.03,{p:[0,1.18,.02],r:[1.5,0,0],glow:1.6}),f4(e,`#30180c`,1.1,.28,.07,.03),e.tube(n,.03,.03,1.4,{p:[.36,.76,.15],r:[1.3,0,0],glow:1,swing:.6})},treant:(e,t,n)=>{m4(e,`#6a5234`,.2,.4,.13),e.tube(`#7a6240`,.26,.36,.95,{p:[0,.8,0]},7).ball(t,.5,{p:[0,1.5,0],glow:.35}).ball(t,.34,{p:[.36,1.3,.1],glow:.35}).ball(t,.34,{p:[-.34,1.36,-.1],glow:.35}),f4(e,n,1,.32,.11,.06),e.pair(n=>{e.tube(`#7a6240`,.08,.11,.75,{p:[n*.45,.85,.14],r:[-.5,0,n*.4],swing:-n*.6}).ball(t,.2,{p:[n*.6,.55,.36],glow:.35,swing:-n*.6})})}};function _4(e,t,n,r=1){let i=new x2(r);return(g4[e]??g4.hood)(i,function(e){let t=parseInt(e.slice(1),16),n=e=>Math.min(255,Math.round(e*.95+4)).toString(16).padStart(2,`0`);return`#`+n(t>>16)+n(t>>8&255)+n(t&255)}(t),n),i.build()}var v4={pup:[`pup`,`#a8e8ff`,`#ffffff`],wolf:[`pup`,`#c8f0ff`,`#8fe8ff`],sprite:[`sprite`,`#8ff0c8`,`#c8ffe8`],clone:[`clone`,`#e0a050`,`#ffe070`],decoy:[`clone`,`#ffd070`,`#fff0a0`],treant:[`treant`,`#8ae070`,`#e0ffb0`],freed:[`hood`,`#4a9a88`,`#d8fff0`]},y4={caldera:`#ff5a1c`,mushroom:`#c04ab8`,crystal:`#5a80ff`,bone:`#8ab04a`,amber:`#f0a020`},b4={bamboo:`bamboo`,mushroom:`mushroom`,crystal:`crystal`,bone:`dead`,caldera:`dead`,thunder:`pine`,mangrove:`mangrove`,amber:`golden`,mistwater:`willow`,crown:`golden`,skyfalls:`pine`},x4=(e,t,n)=>`#`+new G(e).lerp(new G(t),n).getHexString();function S4(e,t,n){let r=new x2(n),i=new A(n+3),a=t.palette,o=x4(a.path,a.cliff,.4);switch(e){case`fern`:for(let e=0;e<8;e++){let t=e*.785;r.cone(e%2?a.leaf:a.leaf2,.13,.85,{p:[Math.cos(t)*.3,.24,Math.sin(t)*.3],r:[Math.sin(t)*1.05,0,-Math.cos(t)*1.05],s:[1,1,.35]},4)}return r;case`flower`:for(let e=0;e<5;e++){let e=i.range(-.45,.45),t=i.range(-.45,.45),n=i.range(.2,.42),o=i.pick([`#ffd070`,`#ff9ab0`,`#f4f0ff`,`#9adcff`]);r.tube(a.leaf,.015,.02,n,{p:[e,n/2,t]},4).ball(o,.09,{p:[e,n,t],s:[1.3,.6,1.3],glow:.4},6)}return r;case`rock`:return r.rock(a.cliff,.34,{p:[0,.14,0],s:[1.2,.75,1]}).rock(a.cliff,.2,{p:[.36,.08,.14]}).ball(a.leaf2,.2,{p:[0,.33,0],s:[1.2,.3,1]},7);case`lily`:for(let e=0;e<4;e++)r.tube(a.leaf2,.3,.28,.03,{p:[i.range(-.6,.6),-.16,i.range(-.6,.6)]},9);return r.ball(`#ffd0e8`,.12,{p:[.1,-.06,0],s:[1,.7,1],glow:.7},7);case`mushroom`:for(let e=0;e<4;e++){let t=i.range(-.4,.4),n=i.range(-.4,.4),a=i.range(.15,.4);r.tube(`#e0d0c8`,.035,.05,a,{p:[t,a/2,n]},5).ball(e%2?`#ff9ae0`:`#8ae0ff`,a*.42,{p:[t,a,n],s:[1,.55,1],glow:1},8)}return r;case`crystal`:case`amber`:for(let t=0;t<4;t++){let n=i.range(.35,.9),a=t*1.6;r.add(new sf(.01,.12,n,5),e===`amber`?`#ffb840`:t%2?`#8ab4ff`:`#c8a8ff`,{p:[Math.cos(a)*.15,n*.42,Math.sin(a)*.15],r:[Math.sin(a)*.4,0,-Math.cos(a)*.4],glow:.7})}return r;case`bone`:for(let e=0;e<3;e++)r.ring(`#d8ccb0`,.42-e*.06,.035,{p:[0,0,e*.24-.24],r:[0,0,0]},Math.PI);return r.ball(`#e4d8bc`,.15,{p:[.1,.1,.42]},8);case`bamboo`:for(let e=0;e<4;e++){let e=i.range(.4,.9);r.tube(a.leaf2,.03,.04,e,{p:[i.range(-.3,.3),e/2,i.range(-.3,.3)]},5)}return r;case`root`:for(let e=0;e<3;e++)r.ring(`#5c4432`,.3+e*.08,.06,{p:[e*.2-.2,0,0],r:[0,e*.8,0]},Math.PI);return r;case`vent`:return r.rock(a.cliff,.3,{p:[0,.06,0],s:[1.3,.6,1.3]}).ball(`#ff6a20`,.13,{p:[0,.2,0],glow:2.2},7);case`statue`:return r.box(o,1.3,.5,1.3,{p:[0,.25,0],rough:.06}).cone(o,.55,1.5,{p:[0,1.2,0]},7).ball(o,.32,{p:[0,2.05,0]}).ball(`#e0d4b8`,.2,{p:[0,2.05,.2],s:[.9,1.15,.5]}).ball(a.leaf2,.3,{p:[.3,1.5,.1],s:[1,.5,1]},7);case`pillar`:return r.box(o,1.2,.35,1.2,{p:[0,.17,0],rough:.05}).tube(o,.4,.45,2.1+i.next(),{p:[0,1.3,0],rough:.06},8).box(o,1.05,.3,1.05,{p:[0,2.6,0],r:[.08,.2,.05],rough:.05}).ball(a.leaf,.42,{p:[.15,2.75,0],s:[1.2,.4,1]},7);default:return null}}function C4(e,t,n){let r=new mo,i=t.palette,a=new A(e.seed^77),o=ee(e.seed),s=(t,n)=>e.tiles[Math.min(63,Math.max(0,n))][Math.min(63,Math.max(0,t))],c=[],l=e=>(c.push(e),e),u=y4[t.id]??`#8a50c0`,d=n===`high`?3072:2048,f=d/64,p=document.createElement(`canvas`);p.width=p.height=d;let m=p.getContext(`2d`),h=x4(i.water,`#0c1a20`,.45),g=x4(i.path,i.water,.35),_=x4(i.cliff,`#101418`,.25),v=(e,t,n)=>{let r=o(t*.22,n*.22)*.75+a.next()*.25;switch(e){case`,`:return x4(i.path,r>.5?`#e0d0a8`:i.ground,r>.5?r*.18:.12+(.5-r)*.55);case`~`:return x4(g,i.water,.25+r*.4);case`W`:return x4(h,i.water,r*.45);case`h`:return x4(u,`#1a0c10`,.35+r*.3);case`#`:return x4(_,i.cliff,r);default:return x4(x4(i.ground,i.ground2,Math.min(1,r*1.25)),i.leaf2,r>.62?(r-.62)*.9:0)}};m.fillStyle=i.ground,m.fillRect(0,0,d,d);let y=n===`low`?5:n===`high`?12:9;for(let e=0;e<2;e++)for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=s(n,t),i=r===`.`||r===`T`;for(let s=0;s<y;s++){let s=n+a.next(),c=t+a.next(),l=i?-1.1+o(s*.15,c*.15)*1.6:o(s*.2,c*.2)*3;m.fillStyle=v(r,s,c),m.globalAlpha=e?.55:.9;let u=f*(e?a.range(.28,.6):a.range(.7,1.15)),d=u*a.range(.22,.42);m.save(),m.translate(s*f,c*f),m.rotate(l),m.beginPath(),m.ellipse(0,0,u/2,d/2+(e?0:f*.14),0,0,7),m.fill(),m.restore()}}m.globalAlpha=.28,m.strokeStyle=x4(i.path,`#1a1612`,.7),m.lineWidth=f*.06;for(let e=2;e<62;e++)for(let t=2;t<62;t++)s(t,e)===`,`&&o(t*.3+9,e*.3)>.45&&(m.beginPath(),m.moveTo((t+a.next()*.3)*f,e*f),m.lineTo((t+.5+a.range(-.2,.2))*f,(e+.55)*f),m.lineTo((t+1)*f,(e+a.range(.4,.8))*f),m.moveTo((t+.5)*f,(e+.55)*f),m.lineTo((t+a.range(.3,.7))*f,(e+1)*f),m.stroke());m.globalAlpha=1;let b=l(new ef(p));b.colorSpace=hr,b.anisotropy=8;let x=l(new ff(128,128,128,128));x.rotateX(-Math.PI/2);let S=e=>e===`W`?-1.25:e===`~`?-.42:e===`h`?-.24:0,C=(e,t)=>{let n=(e+64)/2-.5,r=(t+64)/2-.5,i=Math.floor(n),a=Math.floor(r),o=n-i,c=r-a;return(S(s(i,a))*(1-o)+S(s(i+1,a))*o)*(1-c)+(S(s(i,a+1))*(1-o)+S(s(i+1,a+1))*o)*c},w=x.getAttribute(`position`);for(let e=0;e<w.count;e++)w.setY(e,C(w.getX(e),w.getZ(e))+(o(w.getX(e)*.4,w.getZ(e)*.4)-.5)*.16);x.computeVertexNormals(),x.setAttribute(`color`,new rc(new Float32Array(w.count*3).fill(1),3)),x.setAttribute(`aFx`,new rc(new Float32Array(w.count*2),2));let T=new eu(x,l(b2({stroke:5,map:b,rim:0})));T.receiveShadow=!0,r.add(T);let E=new Uint8Array(16384);for(let e=0;e<64;e++)for(let t=0;t<64;t++){let n=s(t,e),r=(e*64+t)*4;E[r]=n===`h`?255:0,E[r+1]=n===`W`?255:n===`~`?130:n===`h`?200:0,E[r+3]=255}let D=l(new pu(E,64,64));D.magFilter=D.minFilter=et,D.needsUpdate=!0;let O=new eu(l(new ff(128,128).rotateX(-Math.PI/2)),l(new Sf({transparent:!0,depthWrite:!1,uniforms:{uTime:v2.uTime,uBrush:v2.uBrush,uKind:{value:D},uWater:{value:new G(i.water)},uPool:{value:new G(u)},uLight:{value:new G(i.light)},uFlame:w4},vertexShader:`varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`uniform float uTime; uniform sampler2D uBrush, uKind; uniform vec3 uWater, uPool, uLight; uniform vec4 uFlame; varying vec3 vW;
      void main(){ vec3 k = texture2D(uKind, vW.xz / ${128 .toFixed(1)} + 0.5).rgb; if (k.g < 0.12) discard;
        vec2 p = vW.xz * 0.09; vec3 a = texture2D(uBrush, p + vec2(uTime * 0.016, uTime * 0.03)).rgb, b = texture2D(uBrush, p * 1.7 - vec2(uTime * 0.022, uTime * 0.011)).rgb;
        float w = (a.b + b.g) * 0.5, streak = smoothstep(0.53, 0.6, w), foam = smoothstep(0.42, 0.18, k.g + (w - 0.5) * 0.5);
        vec3 c = uWater * (0.32 + w * 0.85) + uLight * streak * 0.16 + vec3(0.85, 0.95, 0.95) * foam * 0.4;
        float d = length(vW.xz - uFlame.xy); c += vec3(1.0, 0.45, 0.14) * uFlame.z * (0.25 + streak * 1.4) * exp(-d * 0.22);
        vec3 h = uPool * (0.55 + smoothstep(0.42, 0.62, w) * 2.0);
        gl_FragColor = vec4(mix(c, h, smoothstep(0.25, 0.7, k.r)), smoothstep(0.12, 0.4, k.g) * mix(0.8, 0.95, k.r)); }`})));O.position.y=-.16,O.renderOrder=1,r.add(O);let k=e=>{let t=[];for(let n=0;n<64;n++)for(let r=0;r<64;r++)s(r,n)===e&&t.push([r,n]);return t},j=new W,M=new gi,N=new H(0,1,0),te=new H,ne=new H,re=new G,ie=(e,t,n,i=!0)=>{e.forEach((o,s)=>{l(o);let c=n.filter((t,n)=>n%e.length===s);if(!c.length)return;let u=new Tu(o,t,c.length);c.forEach((e,t)=>{M.setFromAxisAngle(N,e.r??a.range(0,6.28)),j.compose(te.set(e.x,e.y,e.z),M,ne.set(e.s,e.s*(e.sy??1),e.s)),u.setMatrixAt(t,j),u.setColorAt(t,re.setScalar(e.t??a.range(.78,1.15)))}),u.castShadow=i,u.receiveShadow=!0,u.frustumCulled=!1,l(u),r.add(u)})},ae=l(b2({stroke:3.4,dissolve:!0,rim:.3})),oe=l(b2({stroke:2.6,dissolve:!0,sway:.007,rim:.4})),se=l(b2({stroke:2,sway:.06,rim:.3})),ce=(e,t)=>e<2||t<2||e>61||t>61,le=[1,2,3].map(e=>new x2(e).rock(i.cliff,1.35,{p:[0,.75,0],s:[1.05,1.15,1.05],rough:.5,shade:.9}).rock(x4(i.cliff,`#ffffff`,.08),.8,{p:[.55,1.35,.2],rough:.3}).rock(x4(i.leaf,i.leaf2,.4),.95,{p:[-.1,1.95,-.05],s:[1.15,.38,1.1],rough:.2}).build()),ue=[],de=new Set;for(let e=3;e<61;e++)for(let t=2;t<62;t++){let n=0;for(;t+n<62&&s(t+n,e)===`#`&&`W~`.includes(s(t+n,e+1));)n++;if(n>=3){let r=+(n>4);for(let i=0;i<n;i++)de.add(t+i+`,`+e),s(t+i,e-1)===`#`&&de.add(t+i+`,`+(e-1)),i>=r&&i<n-r&&ue.push([t+i,e,P(t+r)-1,P(t+n-r-1)+1])}t+=n}ie(le,ae,k(`#`).map(([e,t])=>{let n=ce(e,t);return de.has(e+`,`+t)?{x:P(e),y:-.2,z:P(t)-.2,s:1.2,sy:1.75+o(e*.4,t*.4)*.25}:{x:P(e)+a.range(-.25,.25),y:n?-.3:-.2,z:P(t)+a.range(-.25,.25),s:a.range(.95,1.2),sy:(n?1.35:.85)+o(e*.4,t*.4)*.9}}));let fe=[];for(let e=-1;e<=64;e+=2)for(let[t,n]of[[e,-1],[e,64],[-1,e],[64,e]])s(t,n)===`#`&&fe.push({x:P(t),y:-2.4,z:P(n),s:a.range(2.1,2.9),sy:a.range(.9,1.7)});ie(le.map(e=>e.clone()),ae,fe,!1);let pe=b4[t.id]??`jungle`;ie([1,2,3,4].map(e=>function(e,t,n,r){let i=new x2(r),a=new A(r*31+5),o=`#5c4432`;if(e===`bamboo`)for(let e=0;e<6;e++){let e=a.range(-.8,.8),r=a.range(-.8,.8),o=a.range(3.6,6),s=a.range(-.12,.12);i.tube(x4(t,n,a.next()),.07,.1,o,{p:[e,o/2,r],r:[s,0,s]},6);for(let t=0;t<4;t++)i.cone(n,.34,.9,{p:[e+a.range(-.4,.4),o*a.range(.6,1),r+a.range(-.4,.4)],r:[a.range(1.2,2),a.range(0,6),0],s:[1,1,.2]},4)}else if(e===`mushroom`)for(let[e,t,r,o]of[[0,0,a.range(2.2,3.4),1.25],[.8,.5,1.2,.6],[-.7,.6,.8,.45]]){i.tube(`#d8c8c0`,o*.16,o*.26,r,{p:[e,r/2,t]},7).ball(n,o,{p:[e,r,t],s:[1,.5,1],glow:.12},12).tube(`#ffc8f0`,o*.86,o*.5,.12,{p:[e,r-.08,t],glow:.6},10);for(let n=0;n<5;n++)i.ball(`#ffe0f8`,o*.1,{p:[e+Math.cos(n*1.4)*o*.55,r+o*.39,t+Math.sin(n*1.4)*o*.55],glow:.7},6)}else if(e===`crystal`)for(let e=0;e<6;e++){let r=a.range(1.2,3.8),o=e?a.range(.2,.55):.08,s=e*1.1;i.add(new sf(.02,.36,r,5,1),e%2?t:n,{p:[Math.cos(s)*o*1.6,r*.45,Math.sin(s)*o*1.6],r:[Math.sin(s)*o,s,-Math.cos(s)*o],glow:.35})}else if(e===`dead`){i.tube(`#6a5a4c`,.12,.34,2.8,{p:[0,1.4,0],r:[.08,0,.06]},6);for(let e=0;e<6;e++){let t=e*1.1;i.tube(`#6a5a4c`,.025,.1,1.6,{p:[Math.cos(t)*.55,2+e*.18,Math.sin(t)*.55],r:[Math.sin(t)*.9,0,-Math.cos(t)*.9]},5)}r%2&&i.ball(n,.5,{p:[.5,2.7,0],s:[1.3,.6,1]})}else if(e===`pine`){i.tube(o,.14,.24,1.4,{p:[0,.7,0]},6);for(let e=0;e<4;e++)i.cone(x4(t,n,e/4),1.25-e*.26,1.5,{p:[a.range(-.1,.1),1.6+e*.85,a.range(-.1,.1)],rough:.16},8)}else{let r=e===`mangrove`,s=r?2.6:a.range(2,2.8);if(r)for(let e=0;e<6;e++){let t=e*1.05;i.tube(o,.05,.09,1.7,{p:[Math.cos(t)*.5,.65,Math.sin(t)*.5],r:[Math.sin(t)*.62,0,-Math.cos(t)*-.62]},5)}i.tube(o,.17,.32,s,{p:[0,s/2+(r?.8:0),0],r:[a.range(-.1,.1),0,a.range(-.1,.1)]},7);let c=s+(r?1:.35);for(let e=0;e<6;e++){let r=e*1.26,o=e?.75:0;i.rock(x4(t,n,e?a.next()*.8:1),a.range(.72,1.05),{p:[Math.cos(r)*o,c+(e?a.range(-.3,.25):.55),Math.sin(r)*o],s:[1.1,.78,1.1],rough:.2,shade:.8})}if(e===`willow`)for(let e=0;e<9;e++){let t=e*.7;i.tube(n,.03,.1,1.9,{p:[Math.cos(t)*1.15,c-.75,Math.sin(t)*1.15]},4)}else for(let e=0;e<3;e++)i.tube(t,.02,.04,1.3,{p:[+Math.cos(e*2),c-.7,+Math.sin(e*2)]},4)}return i}(pe,i.leaf,i.leaf2,e).build()),oe,[...k(`T`).map(([e,t])=>({x:P(e)+a.range(-.4,.4),y:0,z:P(t)+a.range(-.4,.4),s:a.range(.85,1.25)})),...k(`#`).filter(([e,t])=>ce(e,t)&&a.chance(.42)).map(([e,t])=>({x:P(e),y:1.6,z:P(t),s:a.range(.9,1.5)}))]);let me=k(`R`),he=t.props.filter(e=>e===`statue`||e===`pillar`),ge=x4(i.path,i.cliff,.35),_e=me.filter(()=>he.length>0&&a.chance(.16)),ve=me.filter(e=>!_e.includes(e));ie([1,2,3].map(e=>{let t=new x2(e+20),n=new A(e);for(let r=0;r<3+e%2;r++)t.box(x4(ge,r%2?`#1c1c1c`:`#f0e8d0`,.1),1.98-r*.06*e,.52,1.5,{p:[n.range(-.08,.08),.26+r*.5,n.range(-.06,.06)],r:[0,n.range(-.06,.06),0],rough:.09});return t.rock(i.leaf2,.5,{p:[.2*e-.4,.55+(3+e%2)*.48,0],s:[1.5,.35,1.1],rough:.1}).build()}),ae,ve.map(([e,t])=>({x:P(e),y:0,z:P(t),s:1,sy:a.range(.7,1.15),r:s(e-1,t)===`R`||s(e+1,t)===`R`?0:Math.PI/2}))),he.length&&ie(he.map((e,n)=>S4(e,t,n+1).build()),ae,_e.map(([e,t])=>({x:P(e),y:0,z:P(t),s:a.range(.9,1.1),r:a.range(-.3,.3)})));let ye=[],be=[],xe=t.props.filter(e=>!he.includes(e)&&e!==`lily`&&e!==`deadtree`);for(let[e,t]of k(`.`))if(a.chance(n===`low`?.12:n===`high`?.34:.24)){let n=P(e)+a.range(-1,1),r=P(t)+a.range(-1,1);ye.push({x:n,y:C(n,r),z:r,s:a.range(.7,1.25)})}for(let[e,t]of k(`~`))a.chance(.12)&&be.push({x:P(e)+a.range(-.7,.7),y:.02,z:P(t)+a.range(-.7,.7),s:a.range(.7,1.2)});a.shuffle(ye),xe.length&&ie(xe.flatMap((e,n)=>[S4(e,t,n+5),S4(e,t,n+15)]).filter(e=>e!==null).map(e=>e.build()),se,ye),be.length&&ie([S4(`lily`,t,2).build(),S4(`lily`,t,3).build()],se,be,!1);let Se=new x2(2);for(let e=0;e<6;e++)Se.cone(e%2?i.leaf2:x4(i.ground2,i.leaf2,.5),.06,.5+e%3*.12,{p:[Math.cos(e*1.05)*.16,.2,Math.sin(e*1.05)*.16],r:[Math.sin(e*1.05)*.4,0,-Math.cos(e*1.05)*.4],shade:.9},3);let Ce=[];for(let[e,t]of[...k(`.`),...k(`T`)])for(let r=0;r<(n===`low`?1:n===`high`?4:2);r++)if(o(e*.3,t*.3+50)>.32){let n=P(e)+a.range(-1,1),r=P(t)+a.range(-1,1);Ce.push({x:n,y:C(n,r)-.03,z:r,s:a.range(.7,1.4)})}ie([Se.build()],se,Ce,!1);let we=l(function(e){let t=new x2(4),n=x4(e.palette.path,`#b0a890`,.35);t.tube(n,3,3.25,.16,{p:[0,.03,0],rough:.05},13).tube(x4(n,`#ffffff`,.1),1.25,1.45,.24,{p:[0,.16,0]},6);for(let e=0;e<6;e++){let r=e/6*Math.PI*2+.5,i=e%3==1?.5:1.1;t.tube(n,.17,.23,i,{p:[Math.cos(r)*2.9,i/2,Math.sin(r)*2.9],rough:.05},6),i>1&&t.ball(`#ffb060`,.12,{p:[Math.cos(r)*2.9,i+.1,Math.sin(r)*2.9],glow:1.8},7)}return t.build()}(t)),F=l(b2({stroke:2.6,rim:.3}));for(let t of[...e.shrines,...e.bases]){let e=new eu(we,F);e.position.set(t.x,0,t.z),e.castShadow=e.receiveShadow=!0,r.add(e)}let Te=[];for(let e=2;e<62;e++)`W~`.includes(s(e,2))&&Te.push([P(e),-60.4,0]),`W~`.includes(s(2,e))&&Te.push([-60.4,P(e),Math.PI/2]),`W~`.includes(s(61,e))&&Te.push([60.4,P(e),-Math.PI/2]);if(Te.length||ue.length){let e=l(new Sf({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:v2.uTime,uBrush:v2.uBrush,uWater:{value:new G(i.water)}},vertexShader:`varying vec2 vU; varying float vX; void main(){ vU = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vX = w.x + w.z; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; uniform sampler2D uBrush; uniform vec3 uWater; varying vec2 vU; varying float vX; void main(){ float s = texture2D(uBrush, vec2(vX * 0.16, vU.y * 0.35 + uTime * 0.55)).b; float f = smoothstep(0.25, 0.0, vU.y); gl_FragColor = vec4(mix(uWater * 1.1, vec3(0.9, 1.0, 1.0), smoothstep(0.42, 0.62, s) * 0.75 + f * 0.5), 0.88); }`})),t=new Tu(l(new ff(2.2,5.6)),e,Te.length);Te.forEach(([e,n,r],i)=>{M.setFromAxisAngle(N,r),t.setMatrixAt(i,j.compose(te.set(e,2.5,n),M,ne.set(1,1,1)))}),t.frustumCulled=!1,l(t),r.add(t);let n=l(new ff(2.12,1,1,14)),a=n.attributes.position;for(let e=0;e<a.count;e++){let t=a.getY(e)+.5;t>.72?a.setXYZ(e,a.getX(e),4.9,-(t-.72)*9):a.setXYZ(e,a.getX(e),4.9*Math.sqrt(t/.72),.75*(1-t/.72))}n.setAttribute(`aSpan`,new _u(new Float32Array(ue.flatMap(e=>[e[2],e[3]])),2));let o=new Tu(n,l(new Sf({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:v2.uTime,uBrush:v2.uBrush,uWater:{value:new G(i.water)}},vertexShader:`attribute vec2 aSpan; varying vec2 vU; varying float vX; varying vec2 vE; void main(){ vU = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vX = w.x; vE = vec2(w.x - aSpan.x, aSpan.y - w.x); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; uniform sampler2D uBrush; uniform vec3 uWater; varying vec2 vU; varying float vX; varying vec2 vE;
        void main(){
          float s = texture2D(uBrush, vec2(vX * 0.34, vU.y * 0.16 + uTime * 0.3)).b, k = texture2D(uBrush, vec2(vX * 0.13 + 0.4, vU.y * 0.1 + uTime * 0.21)).g;
          float edge = min(vE.x, vE.y) - (1.0 - vU.y) * 0.1, a = smoothstep(0.05, 0.3, edge + (s - 0.5) * 0.9);
          a *= smoothstep(0.0, 0.1, vU.y + (k - 0.5) * 0.16) * smoothstep(1.0, 0.86, vU.y);
          vec3 c = mix(uWater * 0.8, uWater * 1.25, smoothstep(0.35, 0.6, k)); c = mix(c, vec3(0.92, 1.0, 1.0), smoothstep(0.5, 0.62, s) * 0.8 + smoothstep(0.3, 0.0, vU.y) * 0.35);
          gl_FragColor = vec4(c, a * 0.95); }`})),ue.length);ue.forEach(([e,t],n)=>o.setMatrixAt(n,j.makeTranslation(P(e),0,P(t)+1.25))),o.frustumCulled=!1,o.renderOrder=2,l(o),r.add(o);let s=l(new Sf({transparent:!0,depthWrite:!1,uniforms:{uTime:v2.uTime,uBrush:v2.uBrush},vertexShader:`varying vec2 vU; varying vec2 vW; void main(){ vU = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; uniform sampler2D uBrush; varying vec2 vU; varying vec2 vW; void main(){ float d = length(vU - 0.5) * 2.0; float s = texture2D(uBrush, vW * 0.12 + vec2(0.0, -uTime * 0.12)).b; gl_FragColor = vec4(vec3(0.88, 0.98, 1.0), smoothstep(1.0, 0.25, d + (s - 0.5) * 0.9) * 0.8); }`})),c=new Tu(l(new ff(3.8,3.4).rotateX(-Math.PI/2)),s,ue.length);ue.forEach(([e,t],n)=>c.setMatrixAt(n,j.makeTranslation(P(e),.16+n*.002,P(t)+2.5))),c.frustumCulled=!1,c.renderOrder=1,l(c),r.add(c)}let Ee=new eu(l(function(e){let t=new x2(9),n=e.palette,r=x4(n.path,n.cliff,.45),i=n.leaf2;switch(e.landmark){case`gate`:t.pair(e=>{t.box(r,5,15,5,{p:[e*9,7,0],rough:.7}).box(r,6,2,6,{p:[e*9,14.6,0],rough:.4}).rock(i,3.4,{p:[e*9.5,16,0],s:[1.4,.6,1.2]})}).box(r,25,3,4.6,{p:[0,16.4,0],rough:.6}).ring(n.light,2.6,.35,{p:[0,12.4,0],glow:1.2});break;case`temple`:for(let e=0;e<5;e++)t.box(r,24-e*4.4,3,15-e*2.4,{p:[0,1.5+e*3,-e*.6],rough:.4});t.box(`#102024`,3.4,4,1,{p:[0,14.5,1.8]}).ball(`#7af0ff`,1,{p:[0,14.5,2.4],glow:2.4});break;case`heart`:t.cone(n.cliff,19,17,{p:[0,7,-5],rough:1.6},11).tube(`#ff6a20`,5,6,1.4,{p:[0,14,-5],glow:2.4},11);for(let e=0;e<4;e++)t.box(`#ff6a20`,.7,13,.7,{p:[-6+e*4,6.5,5-Math.abs(e-1.5)],r:[-.8,0,(e-1.5)*.25],glow:2});break;case`falls`:for(let e=0;e<6;e++)t.rock(n.cliff,6.5,{p:[e*7-17,7+e%2*3,-5],s:[.9,1.9,.8]});for(let e=0;e<5;e++)t.box(`#d8f4ff`,2.6,19,.6,{p:[e*7-13.5,8,0],glow:.55});break;case`crown`:for(let e=0;e<4;e++)t.tube(r,12-e*2.4,13-e*2.4,4,{p:[0,2+e*4,0],rough:.4},13);for(let e=0;e<9;e++){let n=e/9*6.283;t.cone(`#e0b860`,1,7,{p:[Math.cos(n)*6,18,Math.sin(n)*6],glow:.35},5)}t.ball(`#ffd890`,2.2,{p:[0,19,0],glow:1.8});break;case`roots`:for(let e=0;e<7;e++)t.ring(`#5a4632`,7+e,1.1,{p:[e*4-12,0,-e%3*2],r:[0,e*.6,0]},Math.PI);t.tube(`#5a4632`,3,5,20,{p:[0,12,-5],rough:.8}).rock(i,10,{p:[0,23,-5],s:[1.5,.55,1.2]});break;case`bigcap`:t.tube(`#d8c8c8`,2.6,4,16,{p:[0,8,0]}).ball(i,13,{p:[0,15,0],s:[1,.45,1],glow:.12},22).tube(`#ffb8f0`,11.5,5,1,{p:[0,14.6,0],glow:.7},20);for(let e=0;e<9;e++)t.ball(`#ffe8fa`,1.1,{p:[Math.cos(e*.7)*8,19.4,Math.sin(e*.7)*8],glow:.8});break;case`geode`:t.rock(n.cliff,13,{p:[0,6,-5],rough:2});for(let e=0;e<11;e++)t.add(new sf(.05,1.5,12,5),e%2?`#8ab4ff`:`#c8a0ff`,{p:[e*2.2-11,8+e%3*2,3],r:[.5,0,(5-e)*.13],glow:.6});break;case`ribs`:for(let e=0;e<8;e++)t.ring(`#d8ccb0`,10-Math.abs(e-3)*.9,.7,{p:[0,0,6-e*2.8]},Math.PI);t.ball(`#e4d8bc`,5,{p:[0,5,10],s:[1,.9,1.3]}).pair(e=>{t.ball(`#1a1614`,1.3,{p:[e*2,5.6,15]})});break;case`pagoda`:for(let e=0;e<5;e++)t.box(`#8a4a34`,11-e*1.7,3,11-e*1.7,{p:[0,2+e*4.2,0]}).cone(`#3c5a4a`,10.5-e*1.5,2,{p:[0,4.4+e*4.2,0],r:[0,Math.PI/4,0]},4).box(n.light,2,1.2,.2,{p:[0,2+e*4.2,5.6-e*.85],glow:1.5});break;case`spire`:for(let e=0;e<7;e++)t.rock(n.cliff,4.4,{p:[e*5-15,5+(e===3?7:e%2*3),-3],s:[.8,e===3?3.4:1.8,.8]});t.ball(`#e0f0ff`,1.3,{p:[0,27,-3],glow:2.8});break;case`obelisk`:for(let e=-1;e<=1;e++)t.tube(`#c08a30`,1.2,2.8,20-Math.abs(e)*6,{p:[e*9,10-Math.abs(e)*3,0],rough:.3},4).cone(`#ffd060`,1.9,3,{p:[e*9,21.4-Math.abs(e)*6,0],glow:1},4);break;default:for(let e=0;e<8;e++)t.tube(`#5a5248`,.35,.5,9,{p:[e*4-14,4.5,e%2*5]},6).ball(`#ffe0a0`,1.25,{p:[e*4-14,9.6,e%2*5],glow:2},10).cone(`#5a5248`,1.7,1,{p:[e*4-14,11,e%2*5]},6)}return t.build()}(t)),l(b2({stroke:9,rim:.4})));Ee.position.set(0,-1,-77),r.add(Ee);let tt=new eu(l(new ff(500,500).rotateX(-Math.PI/2)),l(new Sf({uniforms:{uTime:v2.uTime,uBrush:v2.uBrush,a:{value:new G(i.sky)},b:{value:new G(i.haze)}},vertexShader:`varying vec2 vW; void main(){ vW = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform sampler2D uBrush; uniform vec3 a, b; varying vec2 vW; void main(){ float n = texture2D(uBrush, vW * 0.008 + uTime * 0.003).b * 0.6 + texture2D(uBrush, vW * 0.021 - uTime * 0.004).g * 0.4; gl_FragColor = vec4(mix(b, a, smoothstep(0.38, 0.62, n)) * 0.75, 1.0); }`})));return tt.position.y=-9,r.add(tt),{group:r,ground:C,dispose(){r.removeFromParent();for(let e of c)e.dispose()}}}var w4={value:new oa(0,0,0,0)},T4=[[0,.82],[0,.42],[0,0],[0,-.42],[0,-.82],[-.5,.62],[-.6,.2],[-.6,-.24],[-.48,-.66],[.5,.62],[.6,.2],[.6,-.24],[.48,-.66]],E4=class{scene=new Co;camera=new Sm(38,1,1,3e3);turtle;clouds;spots=[];constructor(){let e=this.scene;e.fog=new So(`#5a4038`,330,1500),e.add(new um(`#8a9aa0`,`#1c343c`,1));let t=new nh(`#ff9a58`,2.6);t.position.set(-160,80,-60),e.add(t);let n={uTime:v2.uTime,uBrush:v2.uBrush},r=new eu(new pf(1400,32,20),new Sf({side:1,depthWrite:!1,uniforms:n,vertexShader:`varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform sampler2D uBrush; varying vec3 vD; void main(){ float h = clamp(vD.y, 0.0, 1.0); vec2 p = vD.xz / (0.16 + h);
        float n = texture2D(uBrush, p * 0.075 + uTime * 0.0012).b * 0.6 + texture2D(uBrush, p * 0.19 - uTime * 0.0009).g * 0.4;
        vec3 low = vec3(0.62, 0.2, 0.065), mid = vec3(0.17, 0.1, 0.085), top = vec3(0.03, 0.055, 0.065); float sun = max(0.0, dot(normalize(vD * vec3(1.0, 0.6, 1.0)), normalize(vec3(-0.6, 0.06, -0.8))));
        vec3 c = mix(low, mid, smoothstep(0.0, 0.2, h)); c = mix(c, top, smoothstep(0.12, 0.62, h)); c = mix(c, vec3(0.09, 0.09, 0.095), smoothstep(0.47, 0.58, n) * 0.8 * smoothstep(0.0, 0.14, h)); c += vec3(1.1, 0.42, 0.12) * pow(sun, 14.0) * (0.4 + n); gl_FragColor = vec4(c, 1.0); }`}));e.add(r);let i=new eu(new ff(2800,2800).rotateX(-Math.PI/2),new Sf({uniforms:n,vertexShader:`varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform sampler2D uBrush; varying vec3 vW; void main(){ vec2 p = vW.xz + vec2(0.0, uTime * 5.0);
        float a = texture2D(uBrush, p * vec2(0.006, 0.0095)).b, b = texture2D(uBrush, p * vec2(0.021, 0.034) + uTime * 0.006).g, w = a * 0.55 + b * 0.45;
        float dist = length(vW.xz); vec3 c = mix(vec3(0.006, 0.026, 0.034), vec3(0.02, 0.085, 0.092), smoothstep(0.38, 0.62, w));
        float sunny = pow(max(0.0, dot(normalize(vW.xz + vec2(0.0, 1.0)), normalize(vec2(-0.6, -0.8)))), 6.0); c += vec3(1.0, 0.38, 0.12) * smoothstep(0.52, 0.62, b) * (0.12 + sunny * 0.9) * smoothstep(20.0, 260.0, dist);
        float e = length(vW.xz / vec2(56.0, 68.0)); float foam = smoothstep(1.32, 0.98, e + (w - 0.5) * 0.9) * smoothstep(0.8, 1.0, e);
        float wake = smoothstep(0.3, 0.0, abs(abs(vW.x) - 34.0 - (-vW.z - 30.0) * 0.3) / (12.0 + max(0.0, -vW.z) * 0.12) + (w - 0.5)) * step(30.0, -vW.z) * smoothstep(420.0, 60.0, -vW.z);
        c = mix(c, vec3(0.4, 0.46, 0.45), clamp(foam * 0.8 + wake * 0.4, 0.0, 1.0)); c = mix(c, vec3(0.4, 0.14, 0.055), smoothstep(380.0, 1350.0, dist)); gl_FragColor = vec4(c, 1.0); }`}));i.position.y=-5,e.add(i);let a=this.turtle=u4(!1);a.root.scale.setScalar(50),a.root.position.y=-20,e.add(a.root);let o=a.root.children[0],s=new A(5),c=(e,t)=>.09+.55*Math.sqrt(Math.max(0,1-e*e-(t/1.22)**2)),l=new Tu(new x2(3).rock(`#ffffff`,1,{s:[1,.85,1],rough:.35,shade:.9}).build(),b2({stroke:14,rim:.5}),2600),u=new W,d=new gi,f=new G,p=new G,m=0;for(;m<2600;){let e=s.range(-1,1),t=s.range(-1.22,1.22);if(e*e+(t/1.22)**2>.93)continue;let n=T4.map(([n,r],i)=>({i,d:Math.hypot((e-n)*1.05,t-r)})).sort((e,t)=>e.d-t.d);if(n[1].d-n[0].d<.035)continue;let r=x[n[0].i].palette,i=s.range(.016,.036);l.setMatrixAt(m,u.compose(new H(e,c(e,t)+i*.4,t),d.setFromAxisAngle(new H(0,1,0),s.range(0,6)),new H(i,i*s.range(.7,1.5),i))),l.setColorAt(m++,f.set(r.leaf).lerp(p.set(r.leaf2),s.next()).multiplyScalar(.95))}l.frustumCulled=!1,o.add(l);let h=new x2(6);T4.forEach(([e,t],n)=>{let r=x[n].palette,i=c(e,t);for(let n=0;n<3;n++)h.box(r.path,.13-n*.035,.03,.13-n*.035,{p:[e,i+.015+n*.03,t]});h.cone(r.cliff,.05,.17,{p:[e+.12,i+.04,t-.07],rough:.012},6).ball(r.light,.012,{p:[e,i+.12,t],glow:3},6)});for(let e=0;e<18;e++){let t=e/18*6.283,n=Math.cos(t)*.985,r=Math.sin(t)*1.2;e%3==0&&h.box(`#d8f4ff`,.035,.2,.012,{p:[n,.05,r],r:[0,-t+Math.PI/2,0],glow:.6})}o.add(new eu(h.build(),b2({stroke:10,rim:.5})));let g=new eu(new x2().ball(`#ff9a40`,.024,{p:[0,c(0,.42)+.15,.42],s:[1,1.7,1],glow:6}).build(),b2({}));o.add(g);let _=new Em(`#ff8a3c`,900,60,1.6);_.position.set(0,c(0,.42)+.22,.42),o.add(_);let v=new Sf({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`varying vec2 vU; varying float vS; void main(){ vU = uv * 2.0 - 1.0; vS = instanceMatrix[3].x; vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); mv.xy += position.xy * vec2(instanceMatrix[0].x, instanceMatrix[1].y); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uBrush; uniform float uTime; varying vec2 vU; varying float vS; void main(){ float n = texture2D(uBrush, vU * 0.22 + vS * 0.37).b; float a = smoothstep(1.0, 0.35, length(vU * vec2(1.0, 1.25)) + (n - 0.5) * 1.2); vec3 c = mix(vec3(0.09, 0.075, 0.08), vec3(0.62, 0.28, 0.14), smoothstep(-0.5, 0.8, vU.y + (n - 0.5) * 1.5)); gl_FragColor = vec4(c, a * 0.55); }`});this.clouds=new Tu(new ff(1,1),v,60);for(let e=0;e<60;e++){let t=s.range(0,6.283),n=s.range(e<14?60:250,e<14?110:700);this.spots.push(new H(Math.cos(t)*n,e<14?s.range(130,260):s.range(18,120),Math.sin(t)*n)),this.clouds.setMatrixAt(e,u.makeScale(s.range(50,130),s.range(20,44),1).setPosition(this.spots[e]))}this.clouds.frustumCulled=!1,e.add(this.clouds)}update(e,t,n,r){this.turtle.animate(e,1,0,0);let i=this.camera;i.aspect=t;let a=.72+Math.sin(e*.03)*.35,o=new H(Math.cos(a)*262,104+Math.sin(e*.1)*6,Math.sin(a)*262),s=new H(-Math.sin(a),0,Math.cos(a)).multiplyScalar(58),[c,l]=T4[r]??[0,0],u=new H(c*50,6+Math.max(0,8-Math.hypot(c,l)*8),l*50);if(n<=0)i.position.copy(o),i.lookAt(s.x,14,s.z),i.fov=36;else{let e=n*n*(3-2*n),t=new H(20,330,-40),r=u.clone().add(new H(0,24,9)),a=Math.min(1,e*1.9),c=Math.max(0,(e-.4)/.6);i.position.copy(o).lerp(t,a*a*(3-2*a)).lerp(r,c*c),i.fov=36+c*12,i.lookAt(s.setY(14).lerp(u,Math.min(1,e*2)))}i.updateProjectionMatrix()}};function e3(e){let t=new Map,n=new Map,r=e.clone();return t3(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function t3(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)t3(e.children[r],t.children[r],n)}var n3=class extends nm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new l3(e)}),this.register(function(e){return new u3(e)}),this.register(function(e){return new d3(e)}),this.register(function(e){return new b3(e)}),this.register(function(e){return new x3(e)}),this.register(function(e){return new S3(e)}),this.register(function(e){return new p3(e)}),this.register(function(e){return new m3(e)}),this.register(function(e){return new h3(e)}),this.register(function(e){return new g3(e)}),this.register(function(e){return new c3(e)}),this.register(function(e){return new _3(e)}),this.register(function(e){return new f3(e)}),this.register(function(e){return new y3(e)}),this.register(function(e){return new v3(e)}),this.register(function(e){return new o3(e)}),this.register(function(e){return new C3(e,a3.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new C3(e,a3.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new w3(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=rh.extractUrlBase(e);a=rh.resolveURL(t,this.path)}else a=rh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new am(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===T3){try{a[a3.KHR_BINARY_GLTF]=new t6(e)}catch(e){r&&r(e);return}i=JSON.parse(a[a3.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new T6(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case a3.KHR_MATERIALS_UNLIT:a[t]=new s3;break;case a3.KHR_DRACO_MESH_COMPRESSION:a[t]=new n6(i,this.dracoLoader);break;case a3.KHR_TEXTURE_TRANSFORM:a[t]=new r6;break;case a3.KHR_MESH_QUANTIZATION:a[t]=new i6;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function r3(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function i3(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var a3={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},o3=class{constructor(e){this.parser=e,this.name=a3.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gr);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new nh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Em(s),o.distance=c;break;case`spot`:o=new wm(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),y6(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},s3=class{constructor(){this.name=a3.KHR_MATERIALS_UNLIT}getMaterialType(){return ll}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gr),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,hr))}return Promise.all(r)}},c3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},l3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(r)}},u3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},d3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_DISPERSION}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},f3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},p3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_SHEEN}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gr)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,hr)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},m3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},h3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_VOLUME}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],gr),Promise.all(r)}},g3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_IOR}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},_3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_SPECULAR}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],gr),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,hr)),Promise.all(r)}},v3=class{constructor(e){this.parser=e,this.name=a3.EXT_MATERIALS_BUMP}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},y3=class{constructor(e){this.parser=e,this.name=a3.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return i3(this.parser,e,this.name)===null?null:Tf}extendMaterialParams(e,t){let n=i3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},b3=class{constructor(e){this.parser=e,this.name=a3.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},x3=class{constructor(e){this.parser=e,this.name=a3.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},S3=class{constructor(e){this.parser=e,this.name=a3.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},C3=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},w3=class{constructor(e){this.name=a3.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==c6.TRIANGLES&&e.mode!==c6.TRIANGLE_STRIP&&e.mode!==c6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new W,n=new H,a=new gi,s=new H(1,1,1),c=new Tu(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new _u(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new bc,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new _u(t.array,t.itemSize,t.normalized))}po.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},T3=`glTF`,E3=12,e6={JSON:0x4e4f534a,BIN:5130562},t6=class{constructor(e){this.name=a3.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,E3),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==T3)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-E3,i=new DataView(e,E3),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===e6.JSON){let r=new Uint8Array(e,E3+a,t);this.content=n.decode(r)}else if(r===e6.BIN){let n=E3+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},n6=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=a3.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=p6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=p6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=l6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gr,n)})})}},r6=class{constructor(){this.name=a3.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},i6=class{constructor(){this.name=a3.KHR_MESH_QUANTIZATION}},a6=class extends op{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},o6=new gi,s6=class extends a6{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return o6.fromArray(i).normalize().toArray(i),i}},c6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},l6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},u6={9728:F,9729:et,9984:Te,9985:tt,9986:Ee,9987:nt},d6={33071:Ce,33648:we,10497:Se},f6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},p6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},m6={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},h6={CUBICSPLINE:void 0,LINEAR:sr,STEP:or},g6={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function _6(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new wf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function v6(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function y6(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function b6(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function x6(e){let t,n=e.extensions&&e.extensions[a3.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+S6(n.attributes):e.indices+`:`+S6(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+S6(e.targets[n]);return t}function S6(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function C6(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var w6=new W,T6=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new r3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new cm(this.options.manager):new oh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new am(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return v6(i,a,r),y6(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[a3.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(rh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=f6[r.type],t=l6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new rc(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=f6[r.type],o=l6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new xc(f,u/s),t.cache.add(n,c)),p=new wc(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new rc(f,a,d);if(r.sparse!==void 0){let t=f6.SCALAR,n=l6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new rc(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=u6[n.magFilter]||1006,t.minFilter=u6[n.minFilter]||1008,t.wrapS=d6[n.wrapS]||1e3,t.wrapT=d6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new aa(e);t.needsUpdate=!0,n(t)}),t.load(rh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),y6(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[a3.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[a3.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[a3.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new yd,rl.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ad,rl.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return wf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[a3.KHR_MATERIALS_UNLIT]){let e=r[a3.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gr),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,hr)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||g6.OPAQUE;if(l===g6.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===g6.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ll&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new V(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ll&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ll){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],gr)}return i.emissiveTexture!==void 0&&a!==ll&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,hr)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),y6(n,i),t.associations.set(n,{materials:e}),i.extensions&&v6(r,n,i),n})}createUniqueName(e){let t=bh.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[a3.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return E6(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=x6(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[a3.KHR_DRACO_MESH_COMPRESSION]?i(o):E6(new bc,o,t),o.mode===c6.TRIANGLE_STRIP?e=e.then(e=>_2(e,1)):o.mode===c6.TRIANGLE_FAN&&(e=e.then(e=>_2(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?_6(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===c6.TRIANGLES||u.mode===c6.TRIANGLE_STRIP||u.mode===c6.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new du(l,f):new eu(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===c6.LINES)d=new _d(l,f);else if(u.mode===c6.LINE_STRIP)d=new pd(l,f);else if(u.mode===c6.LINE_LOOP)d=new vd(l,f);else if(u.mode===c6.POINTS)d=new wd(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&b6(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),y6(d,i),u.extensions&&v6(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&v6(r,c[0],i),c[0];let l=new mo;i.extensions&&v6(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Sm(hi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new eh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),y6(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new W;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new gu(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new wp(i,void 0,l);return y6(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,w6)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new H().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new fu:t.length>1?new mo:t.length===1?t[0]:new po)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),y6(o,i),i.extensions&&v6(n,o,i),i.matrix!==void 0){let e=new W;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new mo;n.name&&(i.name=r.createUniqueName(n.name)),y6(i,n),n.extensions&&v6(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(e3(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof rl||e instanceof aa)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(m6[i.path]===m6.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),m6[i.path]){case m6.weights:c=yp;break;case m6.rotation:c=xp;break;case m6.translation:case m6.scale:c=Cp;break;default:c=n.itemSize===1?yp:Cp}let u=r.interpolation===void 0?sr:h6[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+m6[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=C6(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof xp?s6:a6)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E6(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=p6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Si.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Si.workingColorSpace}" not supported.`),y6(e,t),function(e,t,n){let r=t.attributes,i=new ds;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new H(t[0],t[1],t[2]),new H(a[0],a[1],a[2])),e.normalized){let t=C6(l6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new H,t=new H;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=C6(l6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new uc;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var eb=e=>`./`+e.replace(/^\//,``),tb=eb(`content/config.json`),nb=e=>eb(`content/maps/${e}.json`),rb=new Map;async function ib(){let e;try{let t=await fetch(eb(`art/manifest.json`));if(!t.ok)return;e=await t.json()}catch{return}await Promise.all(Object.entries(e).map(async([e,t])=>{try{if(t.type===`glb`){let{scene:n}=await new n3().loadAsync(eb(t.url));n.scale.setScalar(t.scale??1),n.updateMatrixWorld(!0);let r;if(n.traverse(e=>{!r&&e.isMesh&&(r=e)}),!r)throw Error(`no mesh inside`);rb.set(e,{geometry:r.geometry.clone().applyMatrix4(r.matrixWorld),material:r.material,object:n,billboard:!1})}else{let n=await new cm().loadAsync(eb(t.url));n.colorSpace=hr;let r=t.height??2,i=n.image,a=new ff(r*i.width/i.height,r).translate(0,r/2,0).rotateX(-.5),o=new ll({map:n,alphaTest:.4,side:2}),s=new mo;s.add(new eu(a,o)),rb.set(e,{geometry:a,material:o,object:s,billboard:!0})}}catch(t){console.warn(`Art slot "${e}" could not be loaded; using the built-in model.`,t)}}))}var ab=[`#8ff0c8`,`#ff9a5c`,`#a8c0ff`,`#ffe07a`,`#ff9ad0`,`#c8a0ff`],ob=`#e02a58`,sb=Object.fromEntries(Object.values(a).map(e=>[e.look,e.color]));Object.assign(sb,{fire:`#ff8a3c`,tail:`#ffa040`,roar:`#ffd08a`,dive:`#ffe2a0`,time:`#a0b4ff`,moon:`#e0e8ff`,grove:`#8ff0a0`,shadow:`#b080ff`,hurricane:`#c0f4f0`,monsoon:`#90e080`,spirit:`#8ff0c8`,wolf:`#a8e8ff`});var cb=(e,t,n)=>e+((t-e+Math.PI*3)%(Math.PI*2)-Math.PI)*n,lb=class{renderer;post;scene=new Co;camera=new Sm(31,1,1,420);ocean;quads=new C2;dust=new T2;world=null;zone=null;me=0;quality=`high`;shakeOn=!0;calm=!1;local=null;onFlyDone=null;snap=null;span=1/30;since=0;gen=0;foes=new Map;allies=new Map;shots=new Map;heroes=new Map;flames=[];batches=new Map;gems;unitMat=b2({units:!0,rim:.6,glow:1.5});allyMat=b2({units:!0,rim:.5,glow:.8,opacity:.86});hemi=new um(`#ffffff`,`#000000`,1);sun=new nh(`#ffffff`,2);lamps=[0,1,2,3].map(()=>new Em(`#ff8a3c`,0,26,1.25));flashes=[];shake=0;hurt=0;flare=0;cam={x:0,z:0,zoom:1};fly=-1;oceanOn=!0;flyZone=0;spiritRig=null;spiritT=-1;fade=0;ray=new Sh;floor=new tl(new H(0,1,0),0);w=1;h=1;map=null;constructor(e){this.renderer=new xy({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1;let t=function(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`rgb(128,128,128)`,t.fillRect(0,0,256,256);let n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<1500;e++){let e=r()*256,n=r()*256,i=-.6+r()*1.1,a=14+r()*38,o=3+r()*8,s=()=>70+Math.floor(r()*116);t.fillStyle=`rgba(${s()},${s()},${s()},0.5)`;for(let r of[-256,0,256])for(let s of[-256,0,256])e+r<-60||e+r>316||n+s<-60||n+s>316||(t.save(),t.translate(e+r,n+s),t.rotate(i),t.beginPath(),t.ellipse(0,0,a/2,o/2,0,0,7),t.fill(),t.restore())}let i=new ef(e);return i.wrapS=i.wrapT=Se,i.anisotropy=4,i}();v2.uBrush.value=t,this.post=new m2(this.renderer,t),this.ocean=new E4,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05;let n=this.sun.shadow.camera;n.left=-30,n.right=30,n.top=26,n.bottom=-26,n.near=1,n.far=110,this.scene.add(this.hemi,this.sun,this.sun.target,...this.lamps,this.quads.mesh,this.dust.points),this.gems=new Tu(new x2().add(new df(.2),`#ffffff`,{glow:.6,s:[1,1.5,1]}).build(),b2({glow:1.2}),400),this.gems.setColorAt(0,new G),this.gems.frustumCulled=!1,this.gems.count=0,this.scene.add(this.gems)}resize(e,t,n=this.quality){this.w=e,this.h=t,this.quality=n;let r=matchMedia(`(pointer: coarse)`).matches,i=window.devicePixelRatio,[a,o]=r?{high:[3,26e5],medium:[2,12e5],low:[1.3,6e5]}[n]:{high:[2,83e5],medium:[1,83e5],low:[1,83e5]}[n],s=Math.min(i,a,Math.sqrt(o/(e*t)))*(r||n===`high`?1:n===`medium`?.8:.62),c=Math.max(s,Math.min(i,r?2:1)),l=Math.max(4,Math.round(e*s)),u=Math.max(4,Math.round(t*s));this.renderer.setPixelRatio(c),this.renderer.setSize(e,t,!1),this.post.resize(l,u,e*c,t*c,n,r&&n===`high`?.7:1),this.camera.aspect=e/t,this.dust.scale.value=u*1.8,this.dust.density=n===`low`?.4:1;let d=n===`low`?1024:n===`high`&&!r?4096:2048;this.sun.shadow.mapSize.x!==d&&(this.sun.shadow.mapSize.set(d,d),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)}load(e,t){this.clear();let n=this.zone=t.zones[e.zone],r=n.palette;this.map=e,this.world=C4(e,n,this.quality),this.scene.add(this.world.group),this.scene.fog=new So(r.haze,38,105),this.scene.background=new G(r.haze),this.hemi.color.set(r.light).lerp(new G(`#6f9fb4`),.72),this.hemi.groundColor.set(r.haze),this.hemi.intensity=.85,this.sun.color.set(r.light).lerp(new G(`#c4d2e4`),.35),this.sun.intensity=1.05,v2.uRim.value.set(r.sky).lerp(new G(`#ffd0a0`),.4),this.post.final.uniforms.shadow.value.set(r.haze),this.cam.x=e.start.x,this.cam.z=e.start.z}repaint(){this.world&&this.map&&this.zone&&(this.world.dispose(),this.world=C4(this.map,this.zone,this.quality),this.scene.add(this.world.group))}clear(){this.world?.dispose(),this.world=null,this.snap=null,this.local=null;for(let e of this.heroes.values())e.rig.root.removeFromParent();for(let e of this.batches.values())e.mesh.removeFromParent(),e.mesh.dispose();this.heroes.clear(),this.batches.clear(),this.foes.clear(),this.allies.clear(),this.shots.clear(),this.flames=[],this.flashes=[],this.spiritRig?.root.removeFromParent(),this.spiritRig=null,this.spiritT=-1,this.hurt=this.shake=0,this.post.final.uniforms.gray.value=0}showOcean(){this.oceanOn=!0,this.fly=-1,this.fade=0}flyIn(e,t){this.flyZone=e,this.oceanOn=!t,this.fly=t?99:0,this.fade=0}get flying(){return this.fly>=0&&this.fly<7.2}skipFly(){this.flying&&(this.fly=7.2)}showSpirit(){this.spiritRig||(this.spiritRig=u4(!0),this.spiritRig.root.scale.setScalar(.85),this.spiritT=0,this.scene.add(this.spiritRig.root))}set defeat(e){this.post.final.uniforms.gray.value=e?.7:0}track(e,t,n,r){let i=e.get(t);return i?(i.ax=i.x,i.az=i.z,Math.hypot(n-i.x,r-i.z)>7&&(i.ax=i.x=n,i.az=i.z=r),i.speed=Math.hypot(n-i.bx,r-i.bz)/this.span):e.set(t,i={x:n,z:r,ax:n,az:r,bx:n,bz:r,face:0,seen:0,flash:0,phase:t*.618%1,speed:0,hp:100}),i.bx=n,i.bz=r,i.seen=this.gen,i}push(e,t){this.snap=e,this.span=Math.max(1/60,t),this.since=0,this.gen++;for(let t of e.h){let e=this.heroes.get(t.slot);if(!e||e.id!==t.hero){e?.rig.root.removeFromParent();let n=rb.get(t.hero),r=n?{root:new mo().add(n.object.clone()),height:1.6,animate(){}}:l4(t.hero);e={rig:r,id:t.hero,move:0,m:{x:t.x,z:t.z,ax:t.x,az:t.z,bx:t.x,bz:t.z,face:0,seen:0,flash:0,phase:0,speed:0,hp:0}},this.heroes.set(t.slot,e),this.scene.add(r.root)}let n=e.m;n.ax=n.x,n.az=n.z,n.bx=t.x,n.bz=t.z,Math.hypot(t.x-n.x,t.z-n.z)>8&&(n.ax=n.x=t.x,n.az=n.z=t.z)}for(let t=0;t<e.e.length;t+=7){let n=this.track(this.foes,e.e[t],e.e[t+2]/50,e.e[t+3]/50);e.e[t+4]<n.hp&&(n.flash=1),n.hp=e.e[t+4]}for(let t=0;t<e.m.length;t+=8)this.track(this.allies,e.m[t],e.m[t+2]/50,e.m[t+3]/50).face=Math.PI/2-e.m[t+5]/100;for(let t=0;t<e.s.length;t+=7)this.track(this.shots,e.s[t],e.s[t+2]/50,e.s[t+3]/50);e.f.forEach((e,t)=>{let n=this.flames[t]??={x:e.x,z:e.z,ax:e.x,az:e.z,bx:0,bz:0,face:0,seen:0,flash:0,phase:t,speed:0,hp:0};n.ax=n.x,n.az=n.z,n.bx=e.x,n.bz=e.z});for(let e of[this.foes,this.allies,this.shots])for(let[t,n]of e)n.seen!==this.gen&&e.delete(t)}heroPos(e){let t=this.heroes.get(e);return t?{x:t.m.x,z:t.m.z}:null}events(e){let t=(e,t,n,r,i=.4)=>this.flashes.push({kind:Y.burst,x:e,y:.25,z:t,w:n*2.2,h:n*2.2,ang:Math.random()*6,color:r,t:0,life:i,alpha:Math.min(.6,1.5/n)});for(let n of e){let e=n;switch(n[0]){case`hit`:Math.random()<.5&&this.dust.burst(e[1],.9,e[2],e[4]?5:2,4,e[4]?`#fff0b0`:`#ffd8a0`,.2,.3);break;case`kill`:{let t=e[3]>=100?null:f[p[e[3]]];this.dust.burst(e[1],.7,e[2],7,3.4,t?.color??`#403040`,.55,.7,1),this.dust.burst(e[1],.8,e[2],4,3,t?.accent??`#ffffff`,.22,.7);break}case`slash`:{let t=this.heroPos(e[1]);if(t){let r=n[4],i=e[3];this.flashes.push({kind:Y.slash,x:t.x,y:.75,z:t.z,w:i*2.1,h:i*2.1,ang:e[2],color:sb[r]??`#ffffff`,t:0,life:.24,follow:e[1],alpha:1})}break}case`chain`:{let t=e[3]-e[1],n=e[4]-e[2],r=Math.hypot(t,n);this.flashes.push({kind:Y.bolt,x:e[1]+t/2,y:.9,z:e[2]+n/2,w:r,h:1.1,ang:Math.atan2(n,t),color:`#a8c8ff`,t:0,life:.2,alpha:1});break}case`burst`:{let r=n[4],i=[`danger`,`blast`,`meteor`,`strike`,`aim`].includes(r),a=i?`#ff4a50`:sb[r]??`#8ff0c8`;if(r===`aim`)break;let o=Number(n[5]??0),s=e[3];if(o){this.flashes.push({kind:Y.line,x:e[1]+Math.cos(o)*s,y:.2,z:e[2]+Math.sin(o)*s,w:s*2,h:2,ang:o,color:a,t:0,life:.25,alpha:1}),this.shake=Math.max(this.shake,.25);break}t(e[1],e[2],e[3],a),this.dust.burst(e[1],.3,e[2],Math.min(22,5+e[3]*3),e[3]*2.4,a,.34,.6),(i||r===`moon`)&&this.dust.burst(e[1],.2,e[2],6,e[3]*1.5,`#4a4038`,.7,.9,1),e[3]>3&&(this.shake=Math.max(this.shake,r===`moon`?1:.3));break}case`dash`:{let n=this.heroPos(e[1]),r=this.snap?.h[e[1]];n&&r&&(this.dust.burst(n.x,.5,n.z,10,2.5,c4[r.hero],.4,.5),t(n.x,n.z,1.3,c4[r.hero],.3));break}case`special`:case`ult`:{let r=this.heroPos(e[1]),i=c4[n[2]];r&&(t(r.x,r.z,n[0]===`ult`?6:3,i,.5),this.dust.burst(r.x,.8,r.z,n[0]===`ult`?40:14,n[0]===`ult`?9:5,i,.38,.9),n[0]===`ult`&&(this.flare=1,this.shake=Math.max(this.shake,.45)));break}case`gust`:for(let t=-1;t<=1;t++)this.flashes.push({kind:Y.crescent,x:e[1]+e[3]*4,y:.7,z:e[2]+e[4]*4,w:7,h:9,ang:Math.atan2(e[4],e[3])+t*.5,color:`#c0f4f0`,t:0,life:.45,alpha:.8});break;case`tongue`:{let t=this.heroPos(e[1]);if(t){let n=e[2]-t.x,r=e[3]-t.z,i=Math.hypot(n,r);this.flashes.push({kind:Y.comet,x:t.x+n/2,y:.6,z:t.z+r/2,w:i*1.2,h:1.5,ang:Math.atan2(r,n),color:`#ff80a0`,t:0,life:.25,alpha:1})}break}case`hurt`:e[1]===this.me&&(this.hurt=Math.min(1,this.hurt+.25+e[2]/60),this.shake=Math.max(this.shake,Math.min(.7,e[2]/40)));break;case`level`:case`rise`:case`relic`:case`evolve`:{let n=this.heroPos(e[1]);n&&(t(n.x,n.z,4,`#ffe9a0`,.7),this.dust.burst(n.x,.5,n.z,26,6,`#ffe9a0`,.34,1));break}case`bossdown`:t(e[2],e[3],12,`#fff0c0`,1.1),this.dust.burst(e[2],1.5,e[3],90,13,`#ffe0a0`,.5,1.8),this.dust.burst(e[2],1.5,e[3],40,8,`#8ff0c8`,.5,2.2),this.shake=1.1,this.flare=1.4;break;case`enrage`:t(e[1],e[2],8,ob,.8),this.shake=.8;break;case`chant`:t(e[1],e[2],5,`#a0ffb0`,.6);break;case`flamehurt`:this.shake=Math.max(this.shake,.5)}}this.flashes.length>160&&this.flashes.splice(0,this.flashes.length-160)}batch(e,t,n){let r=this.batches.get(e);if(!r){let i=rb.get(e),a=i?i.geometry.clone():t(),o=e.startsWith(`boss:`)?4:300,s=new _u(new Float32Array(o*4),4);s.setUsage(xr),a.setAttribute(`aInst`,s);let c=new Tu(a,i?.material??(n?this.allyMat:this.unitMat),o);c.frustumCulled=!1,c.castShadow=!n,c.setColorAt(0,new G),this.scene.add(c),this.batches.set(e,r={mesh:c,inst:s,n:0,billboard:i?.billboard??!1})}return r}m4=new W;qt=new gi;up=new H(0,1,0);v=new H;s3=new H;c=new G;put(e,t,n,r,i,a,o,s,c,l,u){e.n>=e.inst.count||(this.qt.setFromAxisAngle(this.up,e.billboard?0:i),e.mesh.setMatrixAt(e.n,this.m4.compose(this.v.set(t,n,r),this.qt,this.s3.setScalar(a))),e.mesh.setColorAt(e.n,u),e.inst.setXYZW(e.n++,o,s,c,l))}frame(e){v2.uTime.value+=e;let t=v2.uTime.value,n=this.w/this.h;this.fly>=0&&(this.fly+=e);let r=this.fly>=0&&this.fly<4;if(this.oceanOn&&(this.fly<0||r)){this.ocean.update(t,n,this.fly<0?0:this.fly/4,this.flyZone),this.post.final.uniforms.fade.value=r?Math.max(0,(this.fly-3.5)/.5):this.fade,this.post.final.uniforms.fadeColor.value.set(`#d8b8a0`),this.post.final.uniforms.hurt.value=0,this.post.final.uniforms.bright.value=.95,this.post.render(this.ocean.scene,this.ocean.camera);return}if(this.oceanOn&&this.fly>=4&&(this.oceanOn=!1),this.fly>=7.2&&this.onFlyDone){let e=this.onFlyDone;this.onFlyDone=null,e()}let i=this.snap;if(!i||!this.world){this.renderer.setRenderTarget(null),this.renderer.setClearColor(`#0d1a1c`),this.renderer.clear();return}!i.paused&&!i.over&&(this.since+=e);let a=Math.min(1.15,this.since/this.span),o=e=>{e.x=e.ax+(e.bx-e.ax)*a,e.z=e.az+(e.bz-e.az)*a},s=this.quads;s.begin();for(let e of this.batches.values())e.n=0;let c=i.h[this.me];for(let n of i.h)this.drawHero(n,o,e,t,i);for(let n=0;n<i.e.length;n+=7){let r=this.foes.get(i.e[n]);if(!r)continue;o(r);let a=i.e[n+1],c=i.e[n+5],l=i.e[n+6]/100,u=a>=100,d=u?g[a-100]:p[a],m=u?h[d]:f[d],_=r.bx-r.ax,v=r.bz-r.az;Math.hypot(_,v)>.02&&(r.face=cb(r.face,Math.atan2(_,v),Math.min(1,e*9))),r.flash=Math.max(0,r.flash-e*8);let y=this.batch(u?`boss:`+d:d,()=>_4(m.shape,m.color,m.accent,a+1),!1),b=this.c.setRGB(1,1,1);c&c2.slow&&b.setRGB(.6,.85,1.3),c&c2.poison&&b.setRGB(.75,1.25,.6),c&c2.stun&&b.multiplyScalar(.7),c&c2.elite&&b.multiplyScalar(1.25);let x=m.shape===`wisp`?.1:this.world.ground(r.x,r.z)*.6,S=l/.55;this.put(y,r.x,x,r.z,r.face,S,r.flash*(u?.14:.8),r.phase,c&c2.stun?0:Math.min(1,r.speed/3),c&c2.charge?1:0,b),c&c2.elite&&(s.add(Y.glow,r.x,.15,r.z,l*5,l*5,0,`#ffb030`,.7),s.add(Y.ring,r.x,.12,r.z,l*3.4,l*3.4,t,`#ffc040`,.6)),c&c2.thief&&s.add(Y.glow,r.x,.12,r.z,3,3,0,`#ff7a20`,.3),u&&s.add(Y.glow,r.x,.15,r.z,l*7,l*7,0,m.accent,.3),!u&&i.e[n+4]<100&&(c&c2.elite||l>.8)&&s.add(Y.bar,r.x,S*1.9+.3,r.z,1.5,.16,0,`#ff5a50`,.9,i.e[n+4]/100,!0),s.add(Y.shadow,r.x,.07,r.z,l*2.7,l*2.2,0,`#000000`,.8)}for(let e=0;e<i.m.length;e+=8){let t=this.allies.get(i.m[e]);if(!t)continue;o(t);let n=o2[i.m[e+1]],[r,a,c]=v4[n]??v4.pup,l=n===`decoy`?1.1:i.m[e+4]/100,u=this.batch(`ally:`+n,()=>_4(r,a,c,7),!0);this.put(u,t.x,.02,t.z,t.face,l,0,t.phase,Math.min(1,t.speed/3),0,this.c.setRGB(1,1,1)),s.add(Y.glow,t.x,.12,t.z,l*2.4,l*2.4,0,c,.3)}for(let e of this.batches.values())e.mesh.count=e.n,e.n&&(e.mesh.instanceMatrix.needsUpdate=!0,e.mesh.instanceColor.needsUpdate=!0,e.inst.needsUpdate=!0);let l=0;for(let e=0;e<i.g.length&&l<400;e+=4){let n=i.g[e+2]/50,r=i.g[e+3]/50,a=i.g[e+1],o=[`#8ff0c8`,`#ff6a80`,`#ffe070`,`#ff9a40`][a],c=a?1.9:1;this.qt.setFromAxisAngle(this.up,t*2+e),this.gems.setMatrixAt(l,this.m4.compose(this.v.set(n,.42+Math.sin(t*3+e)*.08,r),this.qt,this.s3.setScalar(c))),this.gems.setColorAt(l++,this.c.set(o)),s.add(Y.glow,n,.1,r,1.1*c,1.1*c,0,o,a?.5:.22)}this.gems.count=l,this.gems.instanceMatrix.needsUpdate=!0,this.gems.instanceColor.needsUpdate=!0,this.drawAreas(i,t),this.drawShots(i,o,t,e),this.drawFlames(i,o,t,e),this.weather(i,e);for(let t of this.flashes){t.t+=e;let n=t.t/t.life,r=t.follow===void 0?null:this.heroPos(t.follow);n<1&&s.add(t.kind,r?.x??t.x,t.y,r?.z??t.z,t.w,t.h,t.ang,t.color,t.alpha*(t.kind===Y.slash||t.kind===Y.burst?1:1-n),n)}this.flashes=this.flashes.filter(e=>e.t<e.life),this.spiritRig&&c&&this.drawSpirit(c,e,t),s.end(),this.dust.flush(),this.moveCamera(i,c,e,t);let u=this.post.final.uniforms;this.hurt=Math.max(0,this.hurt-e*1.8),this.flare=Math.max(0,this.flare-e*1.6),u.hurt.value=this.calm?this.hurt*.4:Math.max(this.hurt,c&&c.st===0&&c.hp<c.max*.3?.3+Math.sin(t*5)*.12:0),u.bright.value=1.12+(this.calm?0:this.flare*.4),u.fade.value=this.fly>=4&&this.fly<5?5-this.fly:0,this.post.render(this.scene,this.camera)}drawHero(e,t,n,r,i){let o=this.heroes.get(e.slot);if(!o)return;let s=o.m,c=e.slot===this.me,l=c4[e.hero];c&&this.local&&e.st===0?(s.x=this.local.x,s.z=this.local.z):t(s);let u=this.spiritT>=0&&c?1.1:Math.atan2(e.fx,e.fz);s.face=cb(s.face,u,Math.min(1,n*14)),o.move+=((e.mv&&e.st===0?1:0)-o.move)*Math.min(1,n*10);let d=o.rig.root,f=e.buffs.includes(`mountain`)?1.7:1;d.visible=e.st!==2,d.position.set(s.x,Math.max(-.22,this.world.ground(s.x,s.z)*.55),s.z),d.rotation.y=s.face,d.rotation.z=e.st===1?1.4:0;let p=1.18*f;if(d.scale.setScalar(d.scale.x+(p-d.scale.x)*Math.min(1,n*8)),e.st!==1&&o.rig.animate(r,o.move,e.dash,n),e.st===2)return;let m=e.buffs.includes(`vanish`),h=this.quads;if(h.add(Y.shadow,s.x,.07,s.z,1.9,1.7,0,`#000000`,.9),h.add(Y.glow,s.x,.14,s.z,4.6,4.6,0,l,m?.08:.2),(c||i.scores.length||i.h.length>1)&&h.add(Y.ring,s.x,.11,s.z,1.9,1.9,0,c?`#fff4d8`:ab[e.team%6],c?.75:.65),e.st===1?(h.add(Y.ring,s.x,.15,s.z,4.8,4.8,r,`#8ff0c8`,.6+Math.sin(r*4)*.3),h.add(Y.bar,s.x,1.7,s.z,1.8,.2,0,`#8ff0c8`,1,e.lift,!0)):!c&&e.hp<e.max&&h.add(Y.bar,s.x,o.rig.height*1.3+.35,s.z,1.5,.15,0,ab[e.team%6],1,e.hp/e.max,!0),m&&this.dust.emit(s.x,.8,s.z,0,1,0,.6,.7,`#3a2a5a`,1),e.inv&&e.st===0&&h.add(Y.ring,s.x,.6,s.z,2.1,2.1,r*3,l,.6),(o.move>.5||e.dash)&&Math.random()<n*(e.dash?90:22)&&this.dust.emit(s.x+(Math.random()-.5)*.5,.3+Math.random()*.6,s.z+(Math.random()-.5)*.5,-e.fx,.6,-e.fz,.7,.22,l,0,0,1.3),e.buffs.includes(`monsoon`))for(let e=0;e<3;e++)this.dust.emit(s.x+(Math.random()-.5)*22,8,s.z+(Math.random()-.5)*22,0,-16,0,.5,.2,`#a0f090`);for(let[t,r,o]of e.w){let e=a[t];if(e.shape!==`orbit`)continue;let c=e.count+e.countAt.filter(e=>r>=e).length+(o?e.evolve.count:0),l=e.range*(o?1.15:1);for(let t=0;t<c;t++){let r=i2(i.t+Math.min(this.since,this.span),e.speed,t,c),a=s.x+Math.cos(r)*l,o=s.z+Math.sin(r)*l;e.look===`petal`?h.add(Y.crescent,a,.8,o,e.size*2,e.size*2.4,r+Math.PI/2,e.color,.9):h.add(Y.orb,a,.8,o,e.size*1.7,e.size*1.7,r,e.color),Math.random()<n*12&&this.dust.emit(a,.8,o,0,.4,0,.5,.18,e.color)}}}drawAreas(e,t){let n=this.quads;for(let r=0;r<e.a.length;r+=12){let i=o2[e.a[r+1]],a=e.a[r+2],o=e.a[r+3]/50,s=e.a[r+4]/50,c=e.a[r+5]/100,l=e.a[r+6]/50,u=e.a[r+7]/100,d=e.a[r+8]/100,f=e.a[r+9]/100,p=e.a[r+10],m=e.a[r+11],h=p<0||e.scores.length>0&&e.h[this.me]&&this.isVersus&&p!==e.h[this.me].team,g=h?ob:sb[i]??`#8ff0c8`;if(a===1){n.add(Y.line,o+Math.cos(u)*l/2,.16,s+Math.sin(u)*l/2,l,c*2,u,g,i===`aim`?.55:1,m?d:1),m||n.add(Y.comet,o+Math.cos(u)*l/2,.7,s+Math.sin(u)*l/2,l*1.1,c*5,u,g,1,1);continue}if(a===2){n.add(Y.ring,o,.3,s,c*2.14,c*2.14,t*.4,g,1),n.add(Y.glow,o,.2,s,c*2.6,c*2.6,0,g,.2);continue}if(m){if(i===`moon`)n.add(Y.danger,o,.14,s,c*2,c*2,0,g,.6,d),n.add(Y.moon,o,14*(1-d)**1.5+1.5,s,c*.85,c*.85,.4,`#a8b4e0`,Math.min(1,d*4),0,!0);else{if(n.add(Y.danger,o,.15,s,c*2,c*2,r,g,h?1:.4,d),i===`meteor`||i===`strike`){let e=(1-d)*15;d>.35&&(n.add(Y.orb,o,e+.6,s,c*1.3,c*1.3,t*5,this.zone?.hazard.look===`lightning`?`#b8d0ff`:`#ff8040`,1,0,!0),this.dust.emit(o,e+.6,s,0,2,0,.5,.5,`#ff7a30`))}i===`seed`&&n.add(Y.orb,o,(1-d)*8+.4,s,c*.9,c*.9,t*6,g,1,0,!0)}continue}if(f<=.02&&!h)continue;let _=Math.min(1,f*2.5);if(i===`hurricane`||i===`pull`){if(n.add(Y.vortex,o,.3,s,c*2,c*2,0,g,_,i===`pull`?-9:7),i===`hurricane`)for(let e=1;e<5;e++)n.add(Y.vortex,o,e*1.05,s,c*(.55+e*.12),c*(.55+e*.12),e,g,_*.6,9)}else n.add(Y.field,o,.17,s,c*2,c*2,r,g,_*.6),i===`time`&&(n.add(Y.glyph,o,.22,s,c*2,c*2,-t*.6,g,_),n.add(Y.ring,o,.24,s,c*1.2,c*1.2,t,g,_*.5)),i===`grove`&&(n.add(Y.glyph,o,.22,s,c*1.9,c*1.9,t*.3,g,_),Math.random()<.3&&this.dust.emit(o+(Math.random()-.5)*c*1.6,.2,s+(Math.random()-.5)*c*1.6,0,1.4,0,1.3,.22,`#b0ffb8`)),i===`fire`&&Math.random()<.35&&this.dust.emit(o+(Math.random()-.5)*c,.2,s+(Math.random()-.5)*c,0,2,0,.6,.45,Math.random()<.5?`#ff7a28`:`#ffc050`,0,1),i===`mist`&&Math.random()<.12&&this.dust.emit(o+(Math.random()-.5)*c,.3,s+(Math.random()-.5)*c,0,.3,0,1.6,1.3,`#5a8a90`,.3)}}isVersus=!1;drawShots(e,t,n,r){let i=this.quads,a=e.h[this.me]?.team??0;for(let o=0;o<e.s.length;o+=7){let s=this.shots.get(e.s[o]);if(!s)continue;t(s);let c=o2[e.s[o+1]],l=e.s[o+4]/100,u=e.s[o+5]/100,d=e.s[o+6],f=d<0||this.isVersus&&d!==a,p=f?ob:sb[c]??`#ffffff`;if(f)i.add(Y.orb,s.x,.8,s.z,l*3.4,l*3.4,n*4,p,1,1),i.add(Y.comet,s.x-Math.cos(u)*l*1.4,.75,s.z-Math.sin(u)*l*1.4,l*6,l*3,u,p,.55,1);else if(c===`orb`||c===`bubble`)i.add(Y.orb,s.x,.8,s.z,l*2.6,l*2.6,n,p,.75),c===`orb`&&Math.random()<r*20&&this.dust.emit(s.x,.8,s.z,0,0,0,.5,.25,p);else if(c===`wind`)i.add(Y.crescent,s.x,.8,s.z,l*2.6,l*3.6,u,p);else if(c===`star`||c===`stone`)i.add(Y.orb,s.x,.8,s.z,l*3,l*3,n*9,p);else{let e=c===`lance`?5:c===`tail`?3:1.9;i.add(Y.comet,s.x,.8,s.z,e,Math.max(.55,l*2.2),u,p),c===`tail`&&Math.random()<r*30&&this.dust.emit(s.x,.8,s.z,0,1,0,.5,.35,`#ff8a30`)}i.add(Y.glow,s.x,.12,s.z,l*5,l*5,0,p,.28)}}drawFlames(e,t,n,r){let i=this.quads;e.f.forEach((e,a)=>{let o=this.flames[a];t(o);let s=e.hp/e.max,c=(e.st===`carried`?2.3:e.st===`dropped`?.6:e.st===`rest`?1.15:1)+Math.sin(n*2)*.08,l=.75+s*.5,u=this.isVersus&&e.team>=0?ab[e.team]:`#ff8a3c`,d=.9+Math.sin(n*13)*.05+Math.sin(n*7.3)*.06;i.add(Y.glow,o.x,.2,o.z,13*d,13*d,0,u,.13+s*.07),i.add(Y.glow,o.x,c+.5,o.z,3.6*l*d,4.4*l*d,0,u,.42,0,!0);for(let e=0;e<5;e++){let t=n*(3+e)+e*1.7,r=e/5;i.add(Y.comet,o.x+Math.sin(t)*.11*(1+r),c+.42+r*.4,o.z+Math.cos(t)*.1,1.9*l*(1.25-r*.6)*d,1.25*l*(1-r*.45),Math.PI/2+Math.sin(t*.8)*.16,[`#ff5a18`,`#ff7a24`,`#ff9a34`,`#ffc050`,`#ffe8a0`][e],.9,0,!0)}if(i.add(Y.glow,o.x,6.5,o.z,1.4,15,0,u,.2,0,!0),e.st===`rest`&&!this.isVersus&&i.add(Y.glyph,o.x,.28,o.z,6,6,n*.1,`#ffb060`,.4),e.grab>0&&(i.add(Y.ring,o.x,.3,o.z,4-e.grab*1.5,4-e.grab*1.5,n*3,ob,1),i.add(Y.bar,o.x,c+2.1,o.z,2.2,.24,0,ob,1,e.grab,!0)),e.next)for(let t=0;t<3;t++)i.add(Y.ring,e.next[0],.3,e.next[1],(n*.7+t/3)%1*7,(n*.7+t/3)%1*7,0,`#ffb060`,1-(n*.7+t/3)%1);Math.random()<r*26&&this.dust.emit(o.x+(Math.random()-.5)*.5,c+.5,o.z+(Math.random()-.5)*.5,(Math.random()-.5)*1.4,2.4,(Math.random()-.5)*1.4,1.5,.17,Math.random()<.5?`#ff8a30`:`#ffd070`,0,.5,1.6);let f=this.lamps[a];f&&(f.position.set(o.x,c+1.3,o.z),f.color.set(u),f.intensity=(7+s*9)*d),a===0&&w4.value.set(o.x,o.z,s*d,0)}),e.f.length<2&&(this.lamps[1].intensity=0);let a=this.heroes.get(this.me),o=e.h[this.me],s=this.lamps[2];a&&o&&o.st!==2?(s.position.set(a.m.x,2.6,a.m.z),s.color.set(c4[o.hero]),s.intensity=3.2+this.flare*14):s.intensity=0;let c=this.lamps[3];e.boss?(c.position.set(e.boss.x,3.5,e.boss.z),c.color.set(`#ff4060`),c.intensity=7):c.intensity=0}weather(e,t){let{x:n,z:r}=this.cam,i=(e,n)=>{let r=e*t*60;for(let e=0;e<Math.floor(r)+ +(Math.random()<r%1);e++)n()},a=()=>Math.random()-.5;if(i(.5,()=>this.dust.emit(n+a()*34,Math.random()*4,r+a()*24,a(),.3,a(),4,.1,this.zone.palette.light,0,0,.8)),!e.wx)return;let o=e.wx;switch(o.look){case`rain`:case`tide`:i(9,()=>this.dust.emit(n+a()*40,11,r+a()*28,o.x-2,-24,o.z,.62,.16,`#8ab8c8`,.1));break;case`spores`:i(2.4,()=>this.dust.emit(n+a()*36,Math.random()*5,r+a()*26,a()*2,.4,a()*2,3.4,.24,Math.random()<.5?`#ffa0f0`:`#c080ff`));break;case`embers`:i(3,()=>this.dust.emit(n+a()*36,9,r+a()*26,2+a(),-4,a(),2,.2,`#ff7a30`));break;case`mist`:i(1.8,()=>this.dust.emit(n+a()*40,1+Math.random()*2,r+a()*28,1.6,0,a(),3.6,5,`#7a9498`,.35));break;case`wind`:i(5,()=>this.dust.emit(n+a()*40,.5+Math.random()*4,r+a()*28,o.x*6,.2,o.z*6,1,.22,`#d8f0e0`,0));break;case`lightning`:i(7,()=>this.dust.emit(n+a()*40,11,r+a()*28,-3,-24,0,.62,.14,`#8a9ac0`,.1)),!this.calm&&Math.random()<t*.35&&(this.flare=1.1);break;case`crystal`:i(1.6,()=>this.dust.emit(n+a()*36,Math.random()*3,r+a()*26,0,2,0,1.6,.26,Math.random()<.5?`#8ab4ff`:`#d0a8ff`));break;case`souls`:i(2,()=>this.dust.emit(n+a()*38,.4+Math.random()*2,r+a()*26,3,.3,.6,2.6,.6,`#a0e8c8`,0,0,.7));break;case`amber`:i(1.8,()=>this.dust.emit(n+a()*36,.1,r+a()*26,0,1,0,2.6,.32,`#ffb840`))}}drawSpirit(e,t,n){this.spiritT+=t;let r=1-(1-Math.min(1,this.spiritT/1.6))**3,i=this.heroPos(e.slot),a=this.spiritRig.root;a.position.set(i.x+2.4*r,5-3.2*r+Math.sin(n*1.6)*.15,i.z+.6),a.rotation.y=-1+Math.sin(n*.6)*.2,this.spiritRig.animate(n,1,0,t),this.quads.add(Y.glow,a.position.x,a.position.y,a.position.z,5,5,0,`#8ff0c8`,.22*r,0,!0),this.quads.add(Y.glyph,i.x,.2,i.z,8*r,8*r,n*.2,`#8ff0c8`,r*.55),Math.random()<t*18&&this.dust.emit(a.position.x+(Math.random()-.5)*2,a.position.y-.4,a.position.z+(Math.random()-.5),0,.5,0,1.6,.2,`#8ff0c8`)}moveCamera(e,t,n,r){let i=this.heroPos(this.me)??{x:0,z:0},a=this.cam,o=this.spiritT>=0,s=i.x,c=i.z,l=e.boss?1.12:1;if(t?.st===2&&e.f[0]&&(s=e.f[0].x,c=e.f[0].z),e.boss&&t?.st===0){let t=Math.hypot(e.boss.x-i.x,e.boss.z-i.z)<20?.16:0;s+=(e.boss.x-i.x)*t,c+=(e.boss.z-i.z)*t}o&&(l=.5,s+=5.2);let u=1-Math.exp(-n*7);a.x+=(s-a.x)*u,a.z+=(c-a.z)*u,a.zoom+=(l-a.zoom)*(1-Math.exp(-n*2.2));let d=Math.min(1.5,Math.max(1,(this.h/this.w)**.55)),f=27*a.zoom*d,p=18.6*a.zoom*d;if(this.fly>=4&&this.fly<7.2){let e=1-(1-Math.min(1,(this.fly-4)/3.1))**3;f=27*d+(1-e)*130,p=18.6*d+(1-e)*26}this.shake=Math.max(0,this.shake-n*2.4);let m=this.shakeOn&&!this.calm?this.shake*this.shake*.7:0;this.camera.position.set(a.x+Math.sin(r*61)*m,f+Math.sin(r*53)*m,a.z+p),this.camera.lookAt(a.x,.6,a.z),this.camera.far=f>60?420:200,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld();let h=this.scene.fog,g=Math.max(0,f-34*d);h.near=40*d+g*1.3,h.far=105*d+g*2.6,v2.uFocus.value.set(i.x,1,i.z).applyMatrix4(this.camera.matrixWorldInverse),this.sun.target.position.set(a.x,0,a.z),this.sun.position.set(a.x-22,42,a.z-17),this.sun.target.updateMatrixWorld()}target(e=13){let t=this.snap,n=this.heroPos(this.me),r=t?.h[this.me];if(!t||!n||!r)return null;let i=e,a=null,o=(t,r,o=1)=>{let s=Math.hypot(t-n.x,r-n.z);s<e&&s*o<i&&(i=s*o,a={x:t,z:r})};for(let e=0;e<t.e.length;e+=7)o(t.e[e+2]/50,t.e[e+3]/50,t.e[e+5]&c2.thief?.5:1);if(this.isVersus)for(let e of t.h)e.team!==r.team&&e.st===0&&o(e.x,e.z);return a}pick(e,t){this.ray.setFromCamera(new V(e/this.w*2-1,1-t/this.h*2),this.camera);let n=this.ray.ray.intersectPlane(this.floor,this.v);return n?{x:n.x,z:n.z}:{x:0,z:0}}project(e,t,n){let r=this.v.set(e,t,n).project(this.camera);return{x:(r.x+1)/2*this.w,y:(1-r.y)/2*this.h,front:r.z<1}}},ub={up:`Move up`,down:`Move down`,left:`Move left`,right:`Move right`,dash:`Dash`,special:`Special`,ult:`Ultimate`,pause:`Pause`},db={up:[`KeyW`,`ArrowUp`],down:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],dash:[`Space`],special:[`KeyQ`,`Mouse0`],ult:[`KeyE`,`Mouse2`],pause:[`Escape`,`KeyP`]},fb=`turtle-sky-save-1`,pb=()=>({cleared:Array(13).fill(0),bosses:[],embers:0,meta:{},hero:`fox`,name:`Keeper`,best:{},seen:[],settings:{picture:`auto`,music:.6,sfx:.8,shake:!0,calm:matchMedia(`(prefers-reduced-motion: reduce)`).matches,numbers:!0,text:1,keys:structuredClone(db)}}),X=function(){let e=pb();try{let t=JSON.parse(localStorage.getItem(fb)??`null`);if(t&&typeof t==`object`)return{...e,...t,settings:{...e.settings,...t.settings,keys:{...e.settings.keys,...t.settings?.keys}}}}catch{}return e}();function mb(){try{localStorage.setItem(fb,JSON.stringify(X))}catch{}}var hb=[0,3,5,7,10],gb=e=>(e=>110*2**(e/12))(hb[(e%5+5)%5]+12*Math.floor(e/5)),_b=new class{ctx=null;master;music;sfx;echo;noise;mood=`off`;next=0;beat=0;danger=0;last=new Map;tracks={};tag=null;constructor(){fetch(eb(`audio/manifest.json`)).then(e=>e.ok?e.json():{}).then(e=>{this.tracks=e}).catch(()=>{})}wake(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();this.master=e.createGain(),this.music=e.createGain(),this.sfx=e.createGain(),this.echo=e.createDelay(1),this.echo.delayTime.value=.38;let n=e.createGain();n.gain.value=.42;let r=e.createBiquadFilter();r.frequency.value=1800,this.echo.connect(r).connect(n).connect(this.echo),r.connect(this.music),this.music.connect(this.master),this.sfx.connect(this.master),this.master.connect(t).connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let i=this.noise.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;this.volumes(),this.next=e.currentTime+.1,setInterval(()=>this.compose(),120)}volumes(){this.ctx&&(this.music.gain.value=X.settings.music*.55,this.sfx.gain.value=X.settings.sfx*.6,this.tag&&(this.tag.volume=X.settings.music))}setMood(e){if(e===this.mood)return;this.mood=e,this.beat=0,this.tag?.pause(),this.tag=null;let t=this.tracks[`music.`+e];t&&(this.tag=new Audio(t),this.tag.loop=!0,this.tag.volume=X.settings.music,this.tag.play().catch(()=>{}))}tone(e,t,n,r,i,a,o=1,s=.005){let c=this.ctx,l=c.createOscillator(),u=c.createGain();l.type=i,l.frequency.setValueAtTime(e,t),o!==1&&l.frequency.exponentialRampToValueAtTime(Math.max(20,e*o),t+n),u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(r,t+s),u.gain.exponentialRampToValueAtTime(1e-4,t+n),l.connect(u).connect(a),l.start(t),l.stop(t+n+.05)}hiss(e,t,n,r,i,a=1,o=1){let s=this.ctx,c=s.createBufferSource(),l=s.createBiquadFilter(),u=s.createGain();c.buffer=this.noise,l.type=`bandpass`,l.frequency.setValueAtTime(r,e),l.Q.value=a,o!==1&&l.frequency.exponentialRampToValueAtTime(r*o,e+t),u.gain.setValueAtTime(n,e),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(l).connect(u).connect(i),c.start(e,Math.random()*.5),c.stop(e+t)}compose(){let e=this.ctx;if(this.mood===`off`||this.tag||e.state!==`running`){this.next=e.currentTime+.1;return}this.next<e.currentTime&&(this.next=e.currentTime+.05);let t=this.mood===`boss`?.2:this.mood===`run`?.26:.42;for(;this.next<e.currentTime+.35;){let e=this.beat++,n=this.next;this.next+=t;let r=[0,0,3,-2][Math.floor(e/32)%4];if(e%16==0){for(let e of[0,2,4])this.tone(gb(r+e),n,t*17,.055,`triangle`,this.music,1,1.2);this.tone(gb(r-5),n,t*16,.13,`sine`,this.music,1,.5)}if(Math.random()<(this.mood===`menu`?.32:.4)&&e%2==0){let e=gb(r+5+Math.floor(Math.random()*8));this.tone(e,n,.9,.06,`sine`,this.music),this.tone(e,n,.9,.035,`triangle`,this.echo)}if(this.mood!==`menu`){let t=this.mood===`boss`?1:this.danger;(e%8==0||t>.5&&e%8==5)&&this.tone(82,n,.3,.3+t*.15,`sine`,this.music,.45),t>.25&&e%4==2&&this.hiss(n,.09,.09*t,1900,this.music,2),t>.6&&e%2==1&&this.hiss(n,.04,.05,6200,this.music,3),this.mood===`boss`&&e%4==0&&this.tone(gb(r-5+ +(e%16==12)),n,.35,.11,`sawtooth`,this.echo)}}}play(e){let t=this.ctx;if(!t||t.state!==`running`)return;let n=t.currentTime,r={hit:.045,kill:.05,fire:.07,slash:.09,pickup:.04,chain:.08,bite:.12}[e]??.03;if(n-(this.last.get(e)??-9)<r)return;this.last.set(e,n);let i=this.sfx,a=.92+Math.random()*.16;switch(e){case`hit`:this.hiss(n,.05,.12,1500*a,i,1.4);break;case`kill`:this.hiss(n,.16,.2,700*a,i,1,.4),this.tone(190*a,n,.12,.09,`triangle`,i,.5);break;case`slash`:this.hiss(n,.13,.2,2600*a,i,1.2,.35);break;case`fire`:this.tone(620*a,n,.09,.04,`triangle`,i,.6);break;case`chain`:this.hiss(n,.12,.17,4200,i,4,.5);break;case`bite`:this.hiss(n,.06,.1,900*a,i,2);break;case`pickup`:this.tone(gb(12+Math.floor(Math.random()*4)),n,.14,.07,`sine`,i);break;case`dash`:this.hiss(n,.22,.28,900,i,.9,2.6);break;case`special`:this.hiss(n,.3,.3,500,i,.8,3),this.tone(gb(10),n,.4,.13,`triangle`,i,1.5);break;case`ult`:[0,2,4,7].forEach((e,t)=>this.tone(gb(8+e),n+t*.05,1,.13,`triangle`,i)),this.hiss(n,.9,.4,260,i,.6,5),this.tone(70,n,.8,.5,`sine`,i,.5);break;case`burst`:this.tone(110*a,n,.24,.3,`sine`,i,.4),this.hiss(n,.2,.16,420,i,.7,.5);break;case`hurt`:this.tone(210,n,.2,.26,`sawtooth`,i,.45),this.hiss(n,.12,.2,500,i);break;case`level`:[0,2,4,5].forEach((e,t)=>this.tone(gb(10+e),n+t*.075,.5,.13,`sine`,i));break;case`evolve`:[0,2,4,5,7,9].forEach((e,t)=>this.tone(gb(10+e),n+t*.07,.8,.14,`triangle`,i));break;case`alarm`:for(let e=0;e<2;e++)this.tone(520,n+e*.2,.16,.16,`square`,i,.8);break;case`warn`:this.tone(gb(4),n,.9,.15,`triangle`,i,.97);break;case`good`:[5,7,9].forEach((e,t)=>this.tone(gb(5+e),n+t*.09,.6,.12,`sine`,i));break;case`boss`:this.tone(55,n,2.2,.55,`sawtooth`,i,.7,.15),this.tone(82,n,2,.3,`sine`,i,.7),this.hiss(n,1.8,.25,180,i,.6);break;case`win`:[0,2,4,5,7,9,10].forEach((e,t)=>this.tone(gb(5+e),n+t*.13,1.4,.15,`sine`,i));break;case`lose`:[5,4,2,0].forEach((e,t)=>this.tone(gb(5+e),n+t*.3,1.3,.16,`triangle`,i));break;case`spirit`:[9,12,14].forEach((e,t)=>{this.tone(gb(e),n+t*.14,1.3,.08,`sine`,i),this.tone(gb(e)*2.01,n+t*.14,.7,.025,`sine`,i)});break;case`click`:this.tone(gb(9),n,.09,.09,`triangle`,i,1.2);break;case`hover`:this.tone(gb(12),n,.04,.025,`sine`,i);break;case`deny`:this.tone(160,n,.16,.13,`triangle`,i,.8)}}},vb=new Set,yb={x:0,y:0,used:0},bb={active:!1},xb=new Set,Sb={0:`dash`,2:`special`,7:`special`,3:`ult`,6:`ult`,9:`pause`},Cb=new Set,Z={on:!1,id:-1,ox:0,oy:0,x:0,y:0},wb=new Map,Tb={x:0,z:1};function Eb(e){Z.on=e,e?bb.active=!1:(Z.id=-1,wb.clear()),document.body.dataset.touch=e?`1`:``}var e8=e=>X.settings.keys[e].some(e=>vb.has(e)),t8=()=>{xb.clear(),vb.clear()},n8=null,r8=e=>{n8=e};function i8(e,t,n=0,r=1){let i=e.content.bosses[t],a=_[n],o=e.content.rules,s=e.director.spot(e,15)??e.nav.open(0,0),c=1+o.runDifficulty*(e.setup.run-1),l=1+(e.heroes.length-1)*o.coopHp,u=e.addEnemy({id:t,name:i.name,faction:i.shape===`king`?`thief`:`ancient`,behavior:`chase`,hp:i.hp,speed:i.speed,dmg:i.dmg,size:i.size,xp:0,shape:i.shape,color:i.color,accent:i.accent},100+g.indexOf(t),s.x,s.z,i.hp*a.hp*c*o.bossHp*l*r*e.baseDifficulty**.6*Math.max(.8,Math.min(720,e.t)/260),i.dmg*o.enemyDmg*c,i.speed*a.speed*o.enemySpeed,i.size*.6,!1);return u.boss={def:i,twist:a.name,patterns:a.extra?[...i.patterns,a.extra]:[...i.patterns],rate:i.rate*a.rate,wait:2.5,cast:0,phase:1,last:``,charging:0},e.emit(`boss`,v(a.name,i.name),i.title,i.tier),u}function a8(e,t){let n=t.boss,r=o8(e,t);if(n.phase===1&&t.hp<t.maxHp*.5&&(n.phase=2,n.rate*=1.25,t.speed*=1.12,n.patterns.push(...n.def.enraged),n.wait=.6,e.emit(`enrage`,t.x,t.z),e.area({x:t.x,z:t.z,r:t.r+3,delay:.8,dmg:t.dmg*.6,hit:new Set,look:`danger`})),!r)return;let i=r.at.x-t.x,a=r.at.z-t.z,o=Math.hypot(i,a)||1;if(t.tx=r.at.x,t.tz=r.at.z,n.charging>0)n.charging-=J,n.charging<.6&&e.nav.move(t,t.cx*J,t.cz*J,.95);else if(n.cast>0)n.cast-=J;else{if(o>t.r+1){--t.think<=0&&(t.think=5,e.nav.dir(t.x,t.z,r.at.x,r.at.z,t.dir));let n=t.speed*(1-t.slow)*(o>18?2.2:1);e.nav.move(t,t.dir.x*n*J,t.dir.z*n*J,.95)}if(n.wait-=J*n.rate,n.wait<=0){let r=n.patterns.filter(e=>e!==n.last),o=e.rng.pick(r.length?r:n.patterns);n.last=o,n.wait=e.rng.range(2,3.2),function(e,t,n,r){let i=t.boss,a=t.dmg,o=+(i.phase===2),s=()=>!t.dead&&!e.over,c=(n,r,i=2.6,o=.45)=>e.shot({x:t.x+Math.cos(n)*t.r,z:t.z+Math.sin(n)*t.r,vx:Math.cos(n)*r,vz:Math.sin(n)*r,r:o,dmg:a*.6,life:i,look:`hex`}),l=(t,n,r,i,o=1,s={})=>e.area({x:t,z:n,r,delay:i,dmg:a*o,hit:new Set,look:`danger`,...s});switch(e.emit(`cast`,t.x,t.z,n),n){case`slam`:i.cast=1.1,l(t.x,t.z,4.6+t.r,.95,1.3),o&&e.later(1.1,()=>s()&&l(t.x,t.z,7.5+t.r,.8,1));break;case`ring`:i.cast=.6;for(let t=0;t<=o;t++)e.later(.4+t*.6,()=>{if(s())for(let e=0;e<18;e++)c((e+t*.5)/18*Math.PI*2,7)});break;case`spiral`:i.cast=2.2;for(let t=0;t<30;t++)e.later(.3+t*.065,()=>{if(s())for(let e=0;e<2+o;e++)c(r+t*.27+e*Math.PI*2/(2+o),7.5)});break;case`fan`:i.cast=.7;for(let n=0;n<2+o;n++)e.later(.35+n*.4,()=>{if(s()){let e=Math.atan2(t.tz-t.z,t.tx-t.x);for(let t=-3;t<=3;t++)c(e+t*.17,10,2)}});break;case`charge`:{let n=n=>{i.charging=1.35,t.cx=Math.cos(n)*24,t.cz=Math.sin(n)*24,e.area({x:t.x,z:t.z,kind:`line`,ang:n,len:15,r:t.r+.3,delay:.75,dmg:a*.8,hit:new Set,look:`danger`})};n(r),o&&e.later(1.6,()=>s()&&n(Math.atan2(t.tz-t.z,t.tx-t.x)));break}case`meteors`:i.cast=.8;for(let t=0;t<9+o*5;t++)e.later(t*.16,()=>{if(s()){let n=e.rng.pick(e.heroes),r=t%3?5:.8;l(n.x+e.rng.range(-r,r),n.z+e.rng.range(-r,r),1.9,1,.9,{look:`meteor`})}});break;case`summon`:i.cast=.9;for(let n=0;n<5+o*3;n++){let r=n/(5+o*3)*Math.PI*2,a=e.nav.open(t.x+Math.cos(r)*3.5,t.z+Math.sin(r)*3.5);e.spawn(n%4==0?e.zone.special:i.def.shape===`king`?`raider`:`shade`,a.x,a.z)}break;case`beam`:i.cast=1.5;for(let n=-o;n<=o;n++)e.area({x:t.x,z:t.z,kind:`line`,ang:r+n*.5,len:19,r:.95,delay:1.05,life:.35,dmg:a*1.2,hit:new Set,look:`danger`});break;case`pools`:i.cast=.6;for(let n=0;n<4+o*2;n++){let r=n?t.tx+e.rng.range(-6,6):t.tx,i=n?t.tz+e.rng.range(-6,6):t.tz;e.area({x:r,z:i,r:2.1,delay:.9,life:6,every:.6,dmg:a*.4,slow:.4,look:`pool`})}break;case`leap`:{let n=t.tx,r=t.tz;i.cast=1.2,l(n,r,4.2,.95,1.2),e.later(.9,()=>{if(s()){let i=e.nav.open(n,r);t.x=i.x,t.z=i.z}});break}case`wave`:i.cast=.8;for(let n=0;n<1+o;n++)e.later(.5+n*.8,()=>s()&&e.area({x:t.x,z:t.z,kind:`ring`,r:t.r,grow:8.5,life:1.9,dmg:a*.8,hit:new Set,look:`wave`}));break;case`snuff`:{let t=e.flames[0];i.cast=.8,e.emit(`say`,`snuff`),l(t.x,t.z,3.4,1.6,1,{flame:t.state===`travel`||t.state===`rest`?-9:0});break}case`pull`:i.cast=1.9,e.area({x:t.x,z:t.z,r:11,life:1.5,pull:4.6,look:`pull`}),l(t.x,t.z,3.8+t.r,1.7,1.3);break;case`mines`:i.cast=.6;for(let n=0;n<8+o*4;n++){let n=e.rng.range(0,Math.PI*2),r=e.rng.range(2,9);l(t.x+Math.cos(n)*r,t.z+Math.sin(n)*r,1.7,e.rng.range(1.2,3),.9)}}}(e,t,o,Math.atan2(a,i))}}if(t.atk<=0){for(let n of e.heroes)if(n.state===`up`&&n.inv<=0&&Math.hypot(n.x-t.x,n.z-t.z)<t.r+.7){e.hurt(n,t.dmg),t.atk=.8;break}}}function o8(e,t){if(t.taunt>0&&!t.boss)return{at:{x:t.tauntX,z:t.tauntZ},hero:null};let n=null,r=1/0;for(let i of e.heroes){if(i.state!==`up`||i.buff.vanish>0)continue;let e=Math.hypot(i.x-t.x,i.z-t.z)-(i.carry>=0?6:0);e<r&&(r=e,n=i)}let i=n;if(!t.boss){for(let a of e.minions)if(a.taunt){let e=Math.hypot(a.x-t.x,a.z-t.z);e<11&&e<r+4&&(r=e-4,i=a,n=null)}}return i?{at:i,hero:n}:null}function s8(e,t,n,r){let i=Math.atan2(t.tz-t.z,t.tx-t.x);t.charge=n,t.cx=Math.cos(i)*r,t.cz=Math.sin(i)*r,t.atk=n+e.rng.range(2.2,3.4),e.area({x:t.x,z:t.z,kind:`line`,ang:i,len:r*.5,r:t.r*.8,delay:n-.55,look:`aim`})}function c8(e,t,n){let r=0,i=0;if((e.tick+t.id)%2==0){let n=0;e.near(t.x,t.z,t.r*.7,(e,a)=>{if(e===t||n>5)return;n++;let o=(e.r+t.r)*.85-a;if(o>0){let n=o/(a||1);r+=(t.x-e.x)*n,i+=(t.z-e.z)*n}})}e.nav.move(t,t.dir.x*n*J+r*.3,t.dir.z*n*J+i*.3,Math.min(.9,t.r*.6))}function l8(e,t,n){if(!(t.atk>0&&t.charge<=0&&t.def.behavior===`chase`)){for(let r of e.heroes)if(r.state===`up`&&r.inv<=0&&Math.hypot(r.x-t.x,r.z-t.z)<t.r+.6){e.hurt(r,t.dmg*n),(t.def.behavior===`chase`||t.def.behavior===`thief`)&&(t.atk=.85);return}}}function u8(e,t,n){if(t.taunt>0)return!1;let r=e.flames[0],i=t.def.behavior;if(i===`ranged`||r.state===`carried`)return!1;--t.think<=0&&(t.think=6+t.id%5,e.nav.dir(t.x,t.z,r.x,r.z,t.dir),t.tx=r.x,t.tz=r.z);let a=Math.hypot(r.x-t.x,r.z-t.z);if(i===`bomber`){if(a<1.8)return e.area({x:t.x,z:t.z,r:2.4,delay:.6,dmg:t.dmg,hit:new Set,flame:-5*Math.sqrt(e.difficulty),look:`blast`}),e.kill(t,null),!0}else if(a<1.5+t.r)return r.grabber===e.tick?r.grab+=J*.35:(r.grabber=e.tick,r.grab+=J,r.grab<.05&&e.emit(`say`,`grabbing`)),r.grab>=e.rule(`grabTime`)&&(r.grab=0,r.state=`carried`,r.enemy=t,t.carry=0,t.think=0,e.emit(`say`,`stolen`)),l8(e,t,1),!0;return c8(e,t,n),l8(e,t,1),!0}function d8(e,t){let n=e.flames[t.carry];if(--t.think<=0){t.think=8;let n=e.map.exits[0]??{x:0,z:0},r=1/0;for(let i of e.map.exits){let a=e.nav.dist(t.x,t.z,i.x,i.z);a<r&&(r=a,n=i)}t.tx=n.x,t.tz=n.z,e.nav.dir(t.x,t.z,n.x,n.z,t.dir)}let r=e.rule(`carrySpeed`)*(1-t.slow*.6);if(e.nav.move(t,t.dir.x*r*J,t.dir.z*r*J,.4),n.x=t.x,n.z=t.z,l8(e,t,1),Math.hypot(t.tx-t.x,t.tz-t.z)<1.8){if(t.dead=!0,n.enemy=null,n.state=`dropped`,n.timer=0,e.mode.canLose)e.finish(!1,`stolen`);else{let t=e.map.shrines[0];n.x=t.x,n.z=t.z,e.emit(`say`,`returned`)}}}var f8=e=>e.rule(`flameRest`)*e.rng.range(.8,1.2)*(e.mut.has(`restless`)?.5:1),p8={x:0,z:0};function m8(e,t,n,r){return Math.hypot(n.x-t.x,n.z-t.z)<.6||(e.nav.dir(t.x,t.z,n.x,n.z,p8),t.x+=p8.x*r*J,t.z+=p8.z*r*J,!1)}function h8(e,t,n,r){e.scores[t]+=n,e.scores[t]>=e.rule(r)&&e.finish(!0,`target`,t)}var g8=class{budget=4;thiefAt=38;wave=0;hazardAt=0;hazardOn=0;warned=!1;weather=0;slow=0;wind={x:0,z:0};bossAt;length;boss=null;bossIndex=0;late=0;bossSince=0;embers=0;allyAt=0;constructor(e){let t=oe(e.setup.run);this.length=(t?e.zone.bossLength:e.zone.length)*e.rule(`runLength`);let n=e.mode.schedule;this.bossAt=n===`run`?this.length*e.rule(`bossTime`):n===`endless`?180:n===`rush`?12:1/0,this.hazardAt=e.zone.hazard.every*.6,(n===`endless`||n===`rush`)&&(this.thiefAt=60)}spot(e,t=19){let n=e.heroes.filter(e=>e.state!==`gone`),r=n.length?e.rng.pick(n):e.heroes[0],i=e.nav.field(r.x,r.z);for(let n=0;n<14;n++){let n=e.rng.range(0,Math.PI*2),a=e.rng.range(t,t+6),o=r.x+Math.cos(n)*a,s=r.z+Math.sin(n)*a;if(!e.nav.blocked(o,s)&&i[N(s)*64+N(o)]<60&&e.heroes.every(e=>e.state!==`up`||Math.hypot(e.x-o,e.z-s)>t-4))return{x:o,z:s}}return null}step(e){let t=e.mode,n=e.t/60,r=e.heroes.length;{let i=this.boss?.45:1,a=Math.min(1,.55+e.t/60);this.budget+=J*e.rule(`spawnRate`)*t.spawnScale*i*a*(1.5+n*.72)*e.difficulty**.3*(1+(r-1)*.45)/(e.mut.has(`giants`)?2.2:1),this.budget>3&&e.enemies.length<e.rule(`enemyCap`)&&this.group(e,n),this.budget=Math.min(this.budget,30)}if(t.thieves&&e.t>this.thiefAt&&e.map.exits.length&&this.raid(e,n),this.weatherStep(e),e.t>this.bossAt&&!this.boss){if(this.bossSince=e.t,t.schedule===`run`){let t=le(e.content,e.setup.zone,e.setup.run);this.boss=i8(e,t.id,t.twist)}else if(t.schedule===`endless`){let t=this.bossIndex%3==2,n=e.rng.int(0,12),r=Object.values(e.content.bosses).filter(r=>r.tier===(t?`big`:`mini`)&&r.zone===(t?n:e.setup.zone));this.boss=i8(e,e.rng.pick(r).id,t?0:e.rng.int(0,7),1+this.bossIndex*.35)}else if(t.schedule===`rush`){let t=_8[this.bossIndex];this.boss=i8(e,le(e.content,t,this.bossIndex%2?10:5).id,0,.34+this.bossIndex*.05)}}if(this.boss){let n=e.rule(`overtime`)*(t.schedule===`run`?1:1.6),r=e.t-this.bossSince-n;if(r>0&&this.late<=0&&e.emit(`say`,`late`),this.late=Math.max(0,r),e.setup.zone===4&&e.setup.run===10&&t.id===`campaign`&&e.t>this.allyAt){this.allyAt||e.emit(`say`,`allies`),this.allyAt=e.t+7;let t=this.spot(e,9);if(t)for(let n=0;n<2;n++)e.minion({x:t.x+n,z:t.z,look:`freed`,team:0,dmg:45,life:16,speed:6,size:1.3})}}if(t.schedule===`endless`&&e.tick%30==0&&(e.difficulty+=.0022),t.schedule===`match`&&e.t>=e.rule(`matchLength`)){let t=Math.max(...e.scores),n=e.scores.filter(e=>e===t).length;e.finish(!0,`time`,n>1?-1:e.scores.indexOf(t))}}group(e,t){let n=this.spot(e);if(!n)return;let r=e.mode.schedule===`run`?e.t/this.length:Math.min(1,t/8),i=[[`shade`,10,1],[`wisp`,r>.1?5:0,.8],[`masker`,r>.18?2.5:0,2],[e.zone.special,r>.25?3.5:0,2.6],[`husk`,r>.3?2.5:0,3.6],[`chanter`,r>.45?.7:0,3],[`brute`,+(r>.5),6]],a=e.rng.range(0,i.reduce((e,t)=>e+t[1],0)),o=0;for(;o<i.length-1&&(a-=i[o][1])>0;)o++;let[s,,c]=i[o],l=Math.max(1,Math.min(7,Math.floor(Math.min(this.budget,3+t*1.4)/c)));this.budget-=l*c;for(let r=0;r<l;r++){let r=e.nav.open(n.x+e.rng.range(-2,2),n.z+e.rng.range(-2,2));e.spawn(s,r.x,r.z,!e.mode.versus&&t>1&&e.rng.chance(e.rule(`eliteChance`)))}}raid(e,t){let n=e.rule(`thiefRate`)*(e.mut.has(`thieves`)?2:1);if(this.thiefAt=e.t+e.rng.range(26,38)/Math.max(.05,n),n<=0)return;this.wave++;let r=e.flames[0],i=[...e.map.exits].sort((e,t)=>Math.hypot(e.x-r.x,e.z-r.z)-Math.hypot(t.x-r.x,t.z-r.z))[Math.min(e.map.exits.length-1,e.rng.int(0,1))],a=Math.min(7,1+Math.floor(t*.55+e.zone.tier*.3)+ +(e.heroes.length>2));for(let t=0;t<a;t++){let n=t===0?this.wave>3&&this.wave%2==0?`torcher`:`raider`:e.rng.pick([`raider`,`slinger`,`saboteur`,`raider`]),r=e.nav.open(i.x*.94+e.rng.range(-2,2),i.z*.94+e.rng.range(-2,2));e.spawn(n,r.x,r.z)}e.emit(`say`,`thieves`)}weatherStep(e){let t=e.zone.hazard;if(!(e.mode.schedule===`none`&&!this.practiceWeather&&this.hazardOn<=0||e.mode.versus)){if(this.hazardOn>0){if(this.hazardOn-=J,e.rng.chance(t.strikes*.03333333333333333)){let n=e.rng.pick(e.heroes);e.area({x:n.x+e.rng.range(-8,8),z:n.z+e.rng.range(-8,8),r:t.strikeSize,delay:1.1,dmg:t.strikeDmg*Math.sqrt(e.rule(`enemyDmg`)),hit:new Set,look:`strike`})}this.hazardOn<=0&&(this.weather=this.slow=this.wind.x=this.wind.z=0,e.emit(`weather`,0,t.look,t.name),this.hazardAt=e.t+t.every/(e.mut.has(`storm`)?2:1),this.warned=!1)}else if(!this.warned&&e.t>this.hazardAt-5&&(this.warned=!0,e.emit(`warn`,t.warn)),e.t>this.hazardAt&&t.duration>0){this.practiceWeather=!1,this.hazardOn=t.duration,this.weather=t.drain,this.slow=t.slow;let n=e.rng.range(0,Math.PI*2);this.wind={x:Math.cos(n)*t.wind,z:Math.sin(n)*t.wind},e.emit(`weather`,1,t.look,t.name)}}}practiceBoss(e){let t=Object.values(e.content.bosses).filter(t=>t.zone===e.setup.zone);this.bossSince=e.t,this.bossAt=1/0,this.boss=i8(e,t[this.bossIndex%t.length].id)}forceWeather(e){this.hazardAt=e.t,this.warned=!0,this.practiceWeather=!0}practiceWeather=!1;bossDown(e,t,n){let r=t.boss.def.id;e.emit(`bossdown`,r,t.x,t.z),this.boss=e.enemies.find(e=>e!==t&&e.boss&&!e.dead)??null,this.late=0,(t.boss.def.tier===`big`||e.mode.schedule===`rush`)&&e.bossesBeaten.push(r);for(let n=0;n<6;n++)e.gem(t.x+e.rng.range(-2,2),t.z+e.rng.range(-2,2),0,12+e.t/20);if(e.gem(t.x,t.z,3,t.boss.def.tier===`big`?30:12),e.mode.schedule===`run`&&!this.boss)this.embers+=t.boss.def.tier===`big`?30:12,e.finish(!0,`boss`);else if(e.gem(t.x+1,t.z,2,1),this.bossIndex++,e.mode.schedule===`endless`&&(this.bossAt=Math.max(this.bossAt+180,e.t+40)),e.mode.schedule===`rush`){if(this.bossIndex>=_8.length)e.finish(!0,`boss`);else{this.bossAt=e.t+9;for(let t of e.heroes)e.heal(t,t.maxHp*.4)}}}},_8=x.map((e,t)=>t).sort((e,t)=>x[e].tier-x[t].tier),v8={x:0,z:0},y8=new Set([`fox`,`bear`,`monkey`]);function b8(e,t){let n={mx:0,mz:0,ax:t.x+t.fx*5,az:t.z+t.fz*5,dash:!1,special:!1,ult:!1};if(t.state!==`up`)return n;let r=0,i=0,a=0,o=0,s=null,c=1/0,l=null,u=y8.has(t.def.id),d=t.hp/t.maxHp,f=(u?2.2:4.6)+(d<.4?2.5:0);e.near(t.x,t.z,10,(e,n)=>{a++,n<2.2+e.r&&o++,e.boss&&(l=e),n<c&&(c=n,s=e);let u=f+e.r+(e.boss?2:0);if(n<u){let a=(u-n)/u*(e.boss?3:1)/(n||.1);r+=(t.x-e.x)*a,i+=(t.z-e.z)*a}});for(let r of e.foes(t.team)){let e=Math.hypot(r.x-t.x,r.z-t.z);e<9&&(a+=4,e<c&&(c=e,n.ax=r.x,n.az=r.z))}let p=!1;for(let a of e.areas)if(!(a.team===t.team||a.team>=0&&!e.mode.versus||!a.dmg&&!a.pull||a.delay>1.3)){if(a.kind===`ring`){let e=Math.hypot(t.x-a.x,t.z-a.z);e>a.r&&e-a.r<1.6&&t.dashCd<=0&&(n.dash=!0,p=!0,r+=(a.x-t.x)*.5,i+=(a.z-t.z)*.5)}else if(e.touches(a,t.x,t.z,.9)){if(p=!0,a.kind===`line`){let e=-Math.sin(a.ang),n=Math.cos(a.ang),o=(t.x-a.x)*e+(t.z-a.z)*n>=0?1:-1;r+=e*o*4,i+=n*o*4}else{let e=Math.hypot(t.x-a.x,t.z-a.z)||.1;r+=(t.x-a.x)/e*4,i+=(t.z-a.z)/e*4}a.delay<.35&&t.dashCd<=0&&(n.dash=!0)}}for(let n of e.shots){if(n.team===t.team||n.team>=0&&!e.mode.versus)continue;let a=t.x-n.x,o=t.z-n.z;if(Math.hypot(a,o)>4.5||a*n.vx+o*n.vz<0)continue;let s=Math.hypot(n.vx,n.vz)||1,c=a*-n.vz+o*n.vx>=0?1:-1;r+=-n.vz/s*c*1.1,i+=n.vx/s*c*1.1}let m=e.mode.versus?function(e,t){if(t.carry>=0){if(e.mode.scoring===`carry`){let n={x:0,z:0},r=-1/0;for(let i=0;i<8;i++){let a=i/8*Math.PI*2,o={x:Math.cos(a)*30,z:Math.sin(a)*30},s=Math.min(...e.foes(t.team).map(e=>Math.hypot(e.x-o.x,e.z-o.z)),60)-Math.hypot(o.x-t.x,o.z-t.z)*.4;s>r&&!e.nav.blocked(o.x,o.z)&&(r=s,n=o)}return{at:n,within:2,urgent:!0}}return{at:e.map.bases[t.team],within:.5,urgent:!0}}if(e.mode.scoring===`raid`){let n=e.flames[t.team],r=e.flames[1-t.team];return n.state===`carried`||n.state===`dropped`?{at:n,within:.6,urgent:!0}:t.slot%3==2?{at:n,within:4,urgent:!1}:{at:r,within:r.state===`carried`?3:.6,urgent:!0}}let n=e.flames[0],r=n.hero?n.hero.team===t.team:n.state===`rest`&&n.team===t.team&&e.mode.scoring===`hold`;return{at:n,within:r?3.5:.6,urgent:!r}}(e,t):function(e,t,n){let r=e.flames[0];if(r.state===`carried`)return{at:r,within:1,urgent:!0};if(r.grab>0)return{at:r,within:2,urgent:!0};let i=e.heroes.find(e=>e!==t&&e.state===`down`&&e.team===t.team);if(i&&Math.hypot(i.x-t.x,i.z-t.z)<18&&t.hp>t.maxHp*.4)return{at:i,within:1.4,urgent:!0};let a=Math.hypot(r.x-t.x,r.z-t.z);if(a<13){let n=null,i=9;for(let a of e.gems){let o=Math.hypot(a.x-t.x,a.z-t.z)-(a.kind?4:0)-(a.kind===1&&t.hp<t.maxHp*.6?6:0);o<i&&Math.hypot(a.x-r.x,a.z-r.z)<13&&!e.nav.blocked(a.x,a.z)&&(i=o,n=a)}if(n)return{at:n,within:.4,urgent:!1}}return n?{at:n,within:y8.has(t.def.id)?3+n.r:8,urgent:!1}:{at:r,within:3.2+t.slot,urgent:a>20}}(e,t,l),h=0,g=0,_=Math.hypot(m.at.x-t.x,m.at.z-t.z);if(_>m.within){e.nav.dir(t.x,t.z,m.at.x,m.at.z,v8);let r=m.urgent?2.6:Math.min(1.5,.35+(_-m.within)/6);h=v8.x*r,g=v8.z*r,m.urgent&&_>8&&t.dashCd<=0&&e.nav.clear(t.x,t.z,t.x+v8.x*t.def.dashDist,t.z+v8.z*t.def.dashDist)&&(n.dash=!0)}let v=m.urgent&&!p?.5:1,y=r*v+h,b=i*v+g,x=Math.hypot(y,b);if(x>.12){if(y/=Math.max(1,x),b/=Math.max(1,x),e.nav.blocked(t.x+y*1.3,t.z+b*1.3))for(let n of[.8,-.8,1.6,-1.6,2.4,-2.4]){let r=Math.cos(n),i=Math.sin(n),a=y*r-b*i,o=y*i+b*r;if(!e.nav.blocked(t.x+a*1.3,t.z+o*1.3)){y=a,b=o;break}}n.mx=y,n.mz=b}o>3&&t.dashCd<=0&&(n.dash=!0),s&&(n.ax=s.x,n.az=s.z);let S=e.flames.find(e=>e.enemy);S&&Math.hypot(S.x-t.x,S.z-t.z)<11&&(n.ax=S.x,n.az=S.z,n.special=!0);let C=t.def.id;return C===`deer`?n.special=d<.7||e.flames.some(e=>e.hp<e.max*.8&&Math.hypot(e.x-t.x,e.z-t.z)<5)||e.heroes.some(e=>e.team===t.team&&e.hp<e.maxHp*.6&&Math.hypot(e.x-t.x,e.z-t.z)<5):(a>=4||l)&&(n.special=!0),(C===`hawk`||C===`fox`)&&d<.35&&!m.urgent&&(n.ax=2*t.x-n.ax,n.az=2*t.z-n.az),n.ult=a>=13||l!==null||d<.35&&a>4||e.mode.versus&&a>=4,n}var x8=4,S8=Math.ceil(128/x8),C8=e=>Math.max(0,Math.min(S8-1,Math.floor((e+64)/x8))),w8=class{content;setup;mode;zone;map;nav;rng;t=0;tick=0;nextId=1;heroes=[];enemies=[];shots=[];areas=[];minions=[];gems=[];flames=[];scores=[];events=[];over=null;difficulty=1;baseDifficulty;director;mut;bossesBeaten=[];timers=[];hash=Array.from({length:S8*S8},()=>[]);constructor(e,t){this.content=e,this.setup=t,this.mode=ie[t.mode],this.zone=e.zones[t.zone],this.rng=new A(t.seed),this.map=t.map??((e,t,n)=>me(e,t,j(`shell-${t}-${n}`),`z${t+1}r${n}`))(e,t.zone,t.run),this.nav=new te(this.map),this.mut=new Set(t.mutators??[]),this.baseDifficulty=this.mode.versus?1:this.mode.even?e.rules.dailyDifficulty:this.zone.difficulty,this.difficulty=this.baseDifficulty*(1+e.rules.runDifficulty*(t.run-1)),t.players.forEach((e,t)=>this.heroes.push(this.makeHero(e,t))),this.scores=Array(this.mode.teams===`solo`?this.heroes.length:2).fill(0),function(e){let t=(t,n,r)=>{let i=e.rule(`flameHp`);return e.mode.versus||(i*=1+.1*Math.max(0,...e.heroes.map(e=>e.meta.warmth??0))),{x:t.x,z:t.z,hp:i,max:i,state:`rest`,shrine:r,last:-1,next:r,timer:f8(e),warned:!1,enemy:null,hero:null,grab:0,grabber:-1,hurry:0,team:n,lowWarned:!1}};if(e.mode.flames===`perTeam`)e.flames=e.map.bases.map((e,n)=>t(e,n,-1));else{let n=0,r=1/0;e.mode.versus||e.map.shrines.forEach((t,i)=>{let a=Math.hypot(t.x-e.map.start.x,t.z-e.map.start.z);a<r&&(r=a,n=i)}),e.flames=[t(e.map.shrines[n],-1,n)]}}(this),this.director=(e=>new g8(e))(this);for(let e of this.heroes){let t=this.spawnPoint(e);e.x=t.x,e.z=t.z,this.mode.startLevel>1&&(e.level=this.mode.startLevel,e.xpNext=this.need(e.level),e.pending=this.mode.startLevel-1,this.offer(e))}}rule(e){return this.content.rules[e]}id(){return this.nextId++}emit(...e){this.events.length<400&&this.events.push(e)}later(e,t){this.timers.push({at:this.t+e,fn:t})}need(e){return Math.round(this.rule(`xpFirst`)+this.rule(`xpStep`)*(e-1)**this.rule(`xpCurve`))}get paused(){return this.setup.solo&&this.heroes.some(e=>!e.bot&&e.choices)}makeHero(e,t){let n=this.content.heroes[e.hero],r={id:this.id(),slot:t,name:e.name,def:n,team:e.team,bot:e.bot,x:0,z:0,fx:0,fz:1,moving:!1,hp:n.hp,maxHp:n.hp,stats:{},meta:this.mode.meta?{...e.meta}:{},level:1,xp:0,xpNext:this.need(1),weapons:[{id:n.weapon,level:1,cd:.5,evolved:!1,spin:0}],passives:[],choices:null,pending:0,choiceT:0,rerolls:2,dashCd:0,dashT:0,dx:0,dz:0,dashHit:null,spCd:2,ultCd:n.ultCd*.6,inv:1.5,revives:0,state:`up`,timer:0,lift:0,buff:{},tick:0,carry:-1,warm:!1,slowT:0,poolT:0,kills:0,dealt:0,taken:0,score:0,input:{...Sy}};return r.revives=this.rule(`revives`)+(r.meta.secondwind??0),this.refresh(r),r.hp=r.maxHp,r}refresh(e){let t={power:1,haste:1,area:1,maxHp:1,speed:1,armor:0,regen:0,magnet:1,crit:.05,duration:1,flame:1,growth:1};for(let n of e.passives){let e=this.content.passives[n.id];t[e.stat]+=e.per*n.level}for(let n of l)n.stat!==`revive`&&(t[n.stat]+=n.each*(e.meta[n.id]??0));let n=e.def,r=this.mut.has(`glass`)?1.5:1;e.stats={...t,power:t.power*n.power*r,speed:t.speed*n.speed,armor:t.armor+n.armor,regen:this.mut.has(`hungry`)?0:t.regen+n.regen,magnet:t.magnet*n.magnet};let i=n.hp*t.maxHp,a=i-e.maxHp;e.maxHp=i,a>0&&(e.hp+=a),e.hp=Math.min(e.hp,i)}spawnPoint(e){if(this.mode.teams===`two`){let t=this.map.bases[e.team]??this.map.start;return this.nav.open(t.x+(e.slot%3-1)*2,t.z+(e.team?-3:3))}if(this.mode.teams===`solo`){let t=e.slot/this.heroes.length*Math.PI*2+this.t;return this.nav.open(Math.cos(t)*26,Math.sin(t)*26)}let t=this.t>1?this.flames[0]:this.map.start;return this.nav.open(t.x+(e.slot-1)*1.8,t.z+2)}rehash(){for(let e of this.hash)e.length=0;for(let e of this.enemies)this.hash[C8(e.z)*S8+C8(e.x)].push(e)}near(e,t,n,r){let i=n+2.6,a=C8(e-i),o=C8(e+i),s=C8(t-i),c=C8(t+i);for(let i=s;i<=c;i++)for(let s=a;s<=o;s++){let a=this.hash[i*S8+s];for(let i=0;i<a.length;i++){let o=a[i];if(o.dead)continue;let s=Math.hypot(o.x-e,o.z-t);s<=n+o.r&&r(o,s)}}}nearest(e,t,n,r){let i=null,a=1/0;return this.near(e,t,n,(e,t)=>{t<a&&!r?.has(e.id)&&(a=t,i=e)}),i}foes(e){return this.mode.versus?this.heroes.filter(t=>t.team!==e&&t.state===`up`):[]}target(e,t,n=e){let r=this.nearest(n.x,n.z,t),i=r,a=r?Math.hypot(r.x-n.x,r.z-n.z):1/0;for(let r of this.foes(e.team)){let e=Math.hypot(r.x-n.x,r.z-n.z);e<t&&e<a&&!(r.buff.vanish>0)&&(a=e,i=r)}return i}shot(e){if(this.shots.length>420)return null;let t={id:this.id(),look:`bolt`,vx:0,vz:0,r:.4,dmg:10,life:1,pierce:0,team:-1,hero:null,homing:0,slow:0,poison:0,heal:0,knock:0,hit:new Set,...e};return this.shots.push(t),t}area(e){let t={id:this.id(),look:`danger`,kind:`disc`,r:2,len:0,ang:0,grow:0,delay:0,delay0:0,life:0,every:0,tick:0,dmg:0,team:-1,hero:null,slow:0,stun:0,poison:0,heal:0,flame:0,knock:0,pull:0,vx:0,vz:0,hit:null,...e};return t.delay0=t.delay,this.areas.length<160&&this.areas.push(t),t}minion(e){let t={id:this.id(),look:`pup`,hero:null,team:0,dmg:10,life:8,speed:9,cd:0,size:1,taunt:!1,burst:0,weapon:``,fx:0,fz:1,...e};return this.minions.length<70&&this.minions.push(t),t}gem(e,t,n,r){if(n===0&&this.gems.length>220){let e=this.gems[this.rng.int(0,this.gems.length-1)];if(e.kind===0){e.value+=r;return}}this.gems.push({id:this.id(),x:e,z:t,kind:n,value:r,pull:0})}spawn(e,t,n,r=!1){let i=this.content.enemies[e],a=this.content.rules,o=this.t/60,s=this.mut.has(`giants`)?1.8:1,c=1+(this.heroes.length-1)*a.coopHp,l=i.hp*a.enemyHp*this.difficulty*(1+a.enemyGrowth*o)*s*c*(r?5:1);return this.addEnemy(i,p.indexOf(e),t,n,l,i.dmg*a.enemyDmg*this.difficulty**.55*(1+o*.03)*(r?1.3:1),i.speed*a.enemySpeed*(this.mut.has(`swift`)?1.25:1),i.size*(r?1.4:1)*(s>1?1.25:1),r)}addEnemy(e,t,n,r,i,a,o,s,c){let l={id:this.id(),kind:t,def:e,r:s,x:n,z:r,vx:0,vz:0,kx:0,kz:0,hp:i,maxHp:i,dmg:a,speed:o,atk:this.rng.range(.3,1),think:0,tx:n,tz:r,dir:{x:0,z:0},slow:0,slowT:0,stun:0,poison:0,poisonT:0,poisonBy:null,taunt:0,tauntX:0,tauntZ:0,charge:0,cx:0,cz:0,elite:c,carry:-1,dead:!1,boss:null};return this.enemies.push(l),l}strike(e,t,n,r={}){if(t.dead)return;let i=e!==null&&this.rng.chance(e.stats.crit);if(e&&(n*=this.might(e)*(i?2:1)),t.hp-=n,e&&(e.dealt+=n,r.heal&&this.heal(e,r.heal)),r.slow&&r.slow>=t.slow&&(t.slow=r.slow*(t.boss?.4:1),t.slowT=1.6),r.stun&&!t.boss&&(t.stun=Math.max(t.stun,r.stun)),r.poison&&(t.poison=Math.max(t.poison,r.poison),t.poisonT=3,t.poisonBy=e),r.knock&&!t.boss){let n=t.x-(r.fromX??e?.x??t.x),i=t.z-(r.fromZ??e?.z??t.z),a=Math.hypot(n,i)||1,o=r.knock*2.4/Math.max(.6,t.r*1.4)*(t.elite?.4:1);t.kx+=n/a*o,t.kz+=i/a*o}this.events.length<120&&this.emit(`hit`,t.x,t.z,Math.round(n),+!!i),t.hp<=0&&this.kill(t,e)}might(e){return e.stats.power*(e.warm?1+this.rule(`warmthPower`):1)*(e.buff.vanish>0?2:1)*(e.buff.frenzy>0?1.25:1)}kill(e,t){if(!e.dead){if(e.dead=!0,t&&t.kills++,this.emit(`kill`,e.x,e.z,e.kind,e.r),e.carry>=0){let t=this.flames[e.carry];t.state=`dropped`,t.enemy=null,t.timer=this.rule(`flameDropped`),t.x=e.x,t.z=e.z,this.emit(`say`,`saved`)}if(e.boss)this.director.bossDown(this,e,t);else{if(e.def.split)for(let t=0;t<2;t++)this.spawn(e.def.split,e.x+this.rng.range(-1,1),e.z+this.rng.range(-1,1));e.def.xp>0&&this.gem(e.x,e.z,0,e.def.xp*(this.mut.has(`giants`)?2:1)),e.elite?(this.gem(e.x+.8,e.z,2,1),this.gem(e.x-.8,e.z,3,4)):this.rng.chance(.012)&&this.gem(e.x+.5,e.z,1,25)}}}heal(e,t){e.state===`up`&&(e.hp=Math.min(e.maxHp,e.hp+t))}hurt(e,t,n=null,r=!1){e.state!==`up`||e.inv>0&&!r||this.over||(n&&(t*=this.might(n)*this.rule(`pvpDamage`)),this.mut.has(`glass`)&&(t*=1.5),e.buff.mountain>0?t*=.3:e.buff.guard>0&&(t*=.55),t=Math.max(t*.25,t-e.stats.armor),e.hp-=t,e.taken+=t,n&&(n.dealt+=t),r||(e.inv=n?.12:.3),this.emit(`hurt`,e.slot,Math.round(t)),e.hp<=0&&this.fell(e,n))}fell(e,t){if(e.hp=0,e.buff={},e.dashT=0,e.inv=0,this.emit(`fell`,e.slot),t&&t.kills++,e.carry>=0){let t=this.flames[e.carry];t.state=`dropped`,t.hero=null,t.timer=this.rule(`flameDropped`)*1.5,e.carry=-1}this.mode.respawn?(e.state=`gone`,e.timer=this.mode.versus?this.rule(`respawnTime`):2):e.revives>0?(e.revives--,e.state=`gone`,e.timer=this.rule(`reviveDelay`)):(e.state=`down`,e.lift=0,this.heroes.every(e=>e.state===`down`)?this.finish(!1,`fallen`):this.emit(`say`,`down`,e.name))}rise(e,t){let n=e.state===`down`?e:this.spawnPoint(e);e.x=n.x,e.z=n.z,e.state=`up`,e.hp=e.maxHp*t,e.inv=2.5,e.lift=0,this.area({x:e.x,z:e.z,r:5,team:e.team,hero:e,dmg:30,knock:6,look:`spirit`}),this.emit(`rise`,e.slot)}gainXp(e,t){for(e.xp+=t*e.stats.growth;e.xp>=e.xpNext;)e.xp-=e.xpNext,e.level++,e.xpNext=this.need(e.level),e.pending++,this.emit(`level`,e.slot,e.level);e.pending>0&&!e.choices&&this.offer(e)}offer(e){let t=[];for(let n of e.weapons){let r=this.content.weapons[n.id];n.level<5?t.push({c:{kind:`weapon`,id:n.id,level:n.level+1},w:3}):!n.evolved&&e.passives.some(e=>e.id===r.evolve.passive)&&t.push({c:{kind:`evolve`,id:n.id,level:6},w:1e3})}if(e.weapons.length<5)for(let n of Object.values(this.content.weapons))!n.signature&&!e.weapons.some(e=>e.id===n.id)&&t.push({c:{kind:`weapon`,id:n.id,level:1},w:1});for(let n of e.passives)n.level<5&&t.push({c:{kind:`passive`,id:n.id,level:n.level+1},w:2});if(e.passives.length<5){for(let n of Object.values(this.content.passives))if(!e.passives.some(e=>e.id===n.id)){let r=e.weapons.some(e=>this.content.weapons[e.id].evolve.passive===n.id);t.push({c:{kind:`passive`,id:n.id,level:1},w:r?1.8:.8})}}let n=[];for(;n.length<3&&t.length;){let e=this.rng.range(0,t.reduce((e,t)=>e+t.w,0)),r=0;for(;r<t.length-1&&(e-=t[r].w)>0;)r++;n.push(t.splice(r,1)[0].c)}n.length<3&&n.push({kind:`heal`,id:`heal`,level:0}),n.length<3&&n.push({kind:`embers`,id:`embers`,level:0}),e.choices=n,e.choiceT=this.rule(`choiceTime`)}pick(e,t){let n=this.heroes[e],r=n?.choices?.[t];if(n&&r){if(n.choices=null,n.pending=Math.max(0,n.pending-1),r.kind===`weapon`){let e=n.weapons.find(e=>e.id===r.id);e?e.level++:n.weapons.push({id:r.id,level:1,cd:.2,evolved:!1,spin:0})}else if(r.kind===`evolve`)n.weapons.find(e=>e.id===r.id).evolved=!0,this.emit(`evolve`,n.slot,r.id);else if(r.kind===`passive`){let e=n.passives.find(e=>e.id===r.id);e?e.level++:n.passives.push({id:r.id,level:1}),this.refresh(n)}else r.kind===`heal`?this.heal(n,n.maxHp*.3):this.director.embers+=5;n.pending>0&&this.offer(n)}}reroll(e){let t=this.heroes[e];t?.choices&&t.rerolls>0&&(t.rerolls--,this.offer(t))}finish(e,t,n=0){if(this.over||!e&&!this.mode.canLose&&!this.mode.versus)return;let r=this.t/60,i=this.heroes.reduce((e,t)=>e+t.kills,0),a=this.mode.id===`practice`?0:this.mode.versus?10+(e?10:0):(this.director.embers+r*4+i/110+this.bossesBeaten.length*18)*(.8+this.zone.tier*.2)*(e?1.4:1),o=Math.round(a*this.rule(`emberRate`));this.over={won:e,team:n,reason:t,embers:this.heroes.map(()=>o),score:Math.round(i*10+this.t*5+this.bossesBeaten.length*1e3)},this.emit(`over`,+!!e,t)}setInput(e,t){let n=this.heroes[e];n&&!n.bot&&(n.input=t)}step(){if(!(this.over||this.paused)){this.t+=J,this.tick++;for(let e=this.timers.length-1;e>=0;e--)this.timers[e].at<=this.t&&this.timers.splice(e,1)[0].fn();this.rehash(),(e=>e.director.step(e))(this);for(let e of this.heroes)e.bot?((this.tick+e.slot)%3==0&&(e.input=b8(this,e)),e.choices&&(this.tick+e.slot)%9==0&&this.botPick(e)):e.choices&&!this.setup.solo&&(e.choiceT-=.03333333333333333)<=0&&this.pick(e.slot,0),e2(this,e);(function(e){for(let t of e.minions){if(t.life-=J,t.cd-=J,t.life<=0){t.burst&&e.area({x:t.x,z:t.z,r:t.size,dmg:t.burst,knock:5,hit:new Set,team:t.team,hero:t.hero,look:`dive`});continue}if(!t.speed)continue;let n=t.hero??e.flames[0],r=Math.hypot(n.x-t.x,n.z-t.z)>16?null:t.hero?e.target(t.hero,9,t):e.nearest(t.x,t.z,14),i=r??n,a=Math.hypot(i.x-t.x,i.z-t.z);if(a>(r?1+t.size*.4:2.4))e.nav.dir(t.x,t.z,i.x,i.z,a2),t.fx=a2.x,t.fz=a2.z,e.nav.move(t,a2.x*t.speed*J,a2.z*t.speed*J,.35),!r&&a>22&&(t.x=n.x,t.z=n.z);else if(r&&t.cd<=0){t.cd=.65;let n=e.foes(t.team).find(e=>e===r);n?e.hurt(n,t.dmg,t.hero):e.near(t.x,t.z,1.1*t.size,n=>e.strike(t.hero,n,t.dmg,{knock:.6,fromX:t.x,fromZ:t.z})),e.emit(`bite`,t.x,t.z)}}e.minions=e.minions.filter(e=>e.life>0)})(this),function(e){for(let t of e.enemies){if(t.dead)continue;if(t.poisonT>0){if(t.poisonT-=J,t.hp-=t.poison*(t.poisonBy?.stats.power??1)*J,t.poisonBy&&(t.poisonBy.dealt+=t.poison*J),t.hp<=0){e.kill(t,t.poisonBy);continue}t.poisonT<=0&&(t.poison=0)}if(t.slowT-=J,t.slowT<=0&&(t.slow=0),t.taunt-=J,t.atk-=J,Math.abs(t.kx)+Math.abs(t.kz)>.1&&(e.nav.move(t,t.kx*J,t.kz*J,t.r*.6),t.kx*=.86,t.kz*=.86),t.stun>0){t.stun-=J;continue}if(t.boss){a8(e,t);continue}let n=t.speed*(1-t.slow)*(e.director.slow>0?1-e.director.slow*.5:1);if(t.carry<0&&t.def.faction===`thief`&&!e.mode.versus&&u8(e,t,n))continue;if(t.carry>=0){d8(e,t);continue}if(--t.think<=0){t.think=6+t.id%5;let n=o8(e,t);if(n?(t.tx=n.at.x,t.tz=n.at.z):(t.tx=t.x+e.rng.range(-4,4),t.tz=t.z+e.rng.range(-4,4)),e.nav.dir(t.x,t.z,t.tx,t.tz,t.dir),Math.hypot(t.tx-t.x,t.tz-t.z)>46){let n=e.director.spot(e);n&&(t.x=n.x,t.z=n.z)}}let r=Math.hypot(t.tx-t.x,t.tz-t.z);if(t.charge>0)t.charge-=J,t.charge<.55&&e.nav.move(t,t.cx*J,t.cz*J,t.r*.6),l8(e,t,1.25);else{switch(t.def.behavior){case`ranged`:if(r<10&&t.atk<=0&&e.nav.clear(t.x,t.z,t.tx,t.tz)){t.atk=e.rng.range(2.2,3.2);let n=Math.atan2(t.tz-t.z,t.tx-t.x);e.shot({x:t.x,z:t.z,vx:Math.cos(n)*8.5,vz:Math.sin(n)*8.5,r:.38,dmg:t.dmg,life:1.9,look:t.def.faction===`thief`?`rock`:`hex`})}r<6?n*=-.7:r<9&&(n=0);break;case`charge`:r<8&&r>2&&t.atk<=0&&s8(e,t,1.25,19);break;case`leaper`:r<6&&r>1.5&&t.atk<=0&&s8(e,t,.95,15);break;case`bomber`:if(r<1.7){e.area({x:t.x,z:t.z,r:2.4,delay:.55,dmg:t.dmg,hit:new Set,look:`blast`,flame:t.def.faction===`thief`?-4:0}),e.kill(t,null);continue}break;case`support`:t.atk<=0&&(t.atk=3,e.near(t.x,t.z,6,e=>{e!==t&&!e.boss&&(e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.15))}),e.emit(`chant`,t.x,t.z)),r<7&&(n*=.15)}c8(e,t,n),l8(e,t,1)}}}(this),this.stepShots(),this.stepAreas(),this.stepGems(),function(e){if(e.mode.versus){e.flames.forEach((t,n)=>function(e,t,n){let r=e.mode.scoring===`raid`,i=r?e.map.bases[n]:e.map.shrines[0];if(t.hp=t.max,t.state===`carried`){let n=t.hero;if(!n||n.state!==`up`){t.state=`dropped`,t.hero=null,t.timer=e.rule(`flameDropped`);return}if(t.x=n.x,t.z=n.z,e.mode.scoring===`carry`){h8(e,n.team,J,`carryTarget`),n.score+=J;return}let a=e.map.bases[n.team];Math.hypot(a.x-n.x,a.z-n.z)<2.4&&(n.carry=-1,t.hero=null,n.score++,r?(t.x=i.x,t.z=i.z,t.state=`rest`,h8(e,n.team,1,`raidTarget`),e.emit(`say`,`scored`,n.name)):(t.x=a.x,t.z=a.z,t.state=`rest`,t.team=n.team,t.timer=e.rule(`flameReturn`),e.emit(`say`,`held`,n.name)));return}t.state===`travel`&&m8(e,t,i,6)&&(t.state=`rest`,t.team=r?n:-1,e.emit(`say`,`centre`)),t.state===`dropped`&&(t.timer-=.03333333333333333)<=0&&(t.state=`travel`,r||(t.team=-1)),t.state===`rest`&&e.mode.scoring===`hold`&&t.team>=0&&(h8(e,t.team,J,`holdTarget`),(t.timer-=.03333333333333333)<=0&&(t.state=`travel`,t.team=-1,e.emit(`say`,`centre`)));let a=e.heroes.filter(e=>e.state===`up`&&Math.hypot(e.x-t.x,e.z-t.z)<1.8),o=r?n:t.state===`rest`?t.team:-1;if(r&&t.state===`dropped`&&a.some(e=>e.team===n)){t.state=`travel`,t.x=i.x,t.z=i.z;return}let s=a.find(e=>e.team!==o&&e.carry<0);!s||a.some(e=>e.team!==s.team)?t.grab=Math.max(0,t.grab-J):(t.grab+=J,t.grab>=(o>=0?1.5:.6)&&(t.grab=0,t.state=`carried`,t.hero=s,s.carry=n,r||(t.team=-1),e.emit(`say`,`taken`,s.name)))}(e,t,n));return}let t=e.flames[0];switch(t.grabber<e.tick-1&&(t.grab=Math.max(0,t.grab-J*2)),t.hurry=Math.max(0,t.hurry-J),t.state){case`rest`:if(t.timer-=J,t.timer<10&&!t.warned){t.warned=!0;let n=e.map.shrines.map((e,t)=>t).filter(n=>n!==t.shrine&&(n!==t.last||e.map.shrines.length<3));t.next=e.rng.pick(n),e.emit(`say`,`moving`)}t.timer<=0&&(t.state=`travel`,t.last=t.shrine,e.emit(`say`,`travel`));break;case`travel`:m8(e,t,e.map.shrines[t.next],e.rule(`flameSpeed`)*(t.hurry>0?3:1))&&(t.state=`rest`,t.shrine=t.next,t.timer=f8(e),t.warned=!1,e.emit(`say`,`arrived`),e.emit(`burst`,t.x,t.z,4,`spirit`,0));break;case`dropped`:if(t.timer-=J,t.timer<=0){let n=1/0;e.map.shrines.forEach((r,i)=>{let a=e.nav.dist(t.x,t.z,r.x,r.z);a<n&&(n=a,t.next=i)}),t.state=`travel`}break;case`carried`:(!t.enemy||t.enemy.dead)&&(t.state=`dropped`,t.enemy=null,t.timer=e.rule(`flameDropped`))}let n=0;for(let t of e.heroes)t.state===`up`&&t.warm&&(n+=t.stats.flame*(n?.4:1));t.hp+=n*e.rule(`flameHeal`)*J;let r=e.director.weather;r>0&&(t.hp-=r*(n?.2/Math.max(1,n):1)*J),e.director.late>0&&(t.hp-=Math.min(12,1+e.director.late*.06)*J),t.hp=Math.min(t.max,t.hp),t.hp<t.max*.3&&!t.lowWarned&&(t.lowWarned=!0,e.emit(`say`,`low`)),t.hp>t.max*.5&&(t.lowWarned=!1),t.hp<=0&&(t.hp=e.mode.canLose?0:t.max,e.finish(!1,`quenched`))}(this),this.enemies.some(e=>e.dead)&&(this.enemies=this.enemies.filter(e=>!e.dead))}}botPick(e){let t=t=>{if(t.kind===`evolve`)return 100;if(t.kind===`weapon`)return t.level>1?8+t.level:e.weapons.length<4?9:5;if(t.kind===`passive`){let n=e.weapons.some(e=>this.content.weapons[e.id].evolve.passive===t.id);return([`strength`,`quickhands`,`widesky`,`wildheart`].includes(t.id)?8:4)+(n?5:0)}return 1},n=0;e.choices.forEach((r,i)=>{t(r)>t(e.choices[n])&&(n=i)}),this.pick(e.slot,n)}stepShots(){let e=this.director.wind;for(let t of this.shots){if(t.life-=J,t.homing>0){let e=t.team<0?null:t.hero?this.target(t.hero,9,t):this.nearest(t.x,t.z,9);if(e){let n=Math.hypot(t.vx,t.vz),r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i)||1,o=Math.min(1,t.homing*J);t.vx+=(r/a*n-t.vx)*o,t.vz+=(i/a*n-t.vz)*o}}t.x+=(t.vx+e.x*.4)*J,t.z+=(t.vz+e.z*.4)*J;let n=this.nav.blocked(t.x,t.z)?this.nav.tile(t.x,t.z):`.`;if(n===`#`||n===`R`||Math.abs(t.x)>64||Math.abs(t.z)>64)t.life=0;else if(t.team>=0&&this.near(t.x,t.z,t.r,e=>{t.life<=0||t.hit.has(e.id)||(t.hit.add(e.id),this.strike(t.hero,e,t.dmg,{knock:t.knock,fromX:t.x-t.vx,fromZ:t.z-t.vz,slow:t.slow,poison:t.poison,heal:t.heal}),t.pierce--<=0&&(t.life=0))}),t.team<0||this.mode.versus)for(let e of this.heroes)t.life<=0||e.team===t.team||e.state!==`up`||t.hit.has(e.id)||Math.hypot(e.x-t.x,e.z-t.z)>t.r+.5||(t.hit.add(e.id),e.inv<=0&&this.hurt(e,t.dmg,t.hero),t.pierce--<=0&&(t.life=0))}this.shots=this.shots.filter(e=>e.life>0)}stepAreas(){for(let e of this.areas){if(e.delay>0){if(e.delay-=J,e.delay>0)continue;this.emit(`burst`,e.x,e.z,e.kind===`line`?e.len/2:e.r,e.look,e.kind===`line`?e.ang:0)}if(e.x+=e.vx*J,e.z+=e.vz*J,e.r+=e.grow*J,e.tick-=J,e.tick<=0&&(e.tick=e.hit?0:e.every||99,this.applyArea(e)),e.pull){this.near(e.x,e.z,e.r,(t,n)=>{if(e.team>=0&&!t.boss&&n>.5){let r=e.pull*J/n;this.nav.move(t,(e.x-t.x)*r,(e.z-t.z)*r,t.r*.6)}});for(let t of this.heroes){let n=Math.hypot(t.x-e.x,t.z-e.z);if((e.team<0||this.mode.versus&&t.team!==e.team)&&t.state===`up`&&n<e.r&&n>.5&&t.dashT<=0){let r=e.pull*J/n;this.nav.move(t,(e.x-t.x)*r,(e.z-t.z)*r,.45)}}}e.life-=J}this.areas=this.areas.filter(e=>e.delay>0||e.life>0)}touches(e,t,n,r){let i=t-e.x,a=n-e.z;if(e.kind===`line`){let t=Math.cos(e.ang),n=Math.sin(e.ang),o=i*t+a*n,s=Math.abs(-i*n+a*t);return o>-r&&o<e.len+r&&s<e.r+r}let o=Math.hypot(i,a);return e.kind===`ring`?Math.abs(o-e.r)<.7+r:o<e.r+r}applyArea(e){let t=e.kind===`line`?e.len:e.r+1;e.team>=0&&(e.dmg||e.slow||e.stun)&&this.near(e.x,e.z,t,t=>{this.touches(e,t.x,t.z,t.r)&&!e.hit?.has(t.id)&&(e.hit?.add(t.id),this.strike(e.hero,t,e.dmg,{knock:e.knock,fromX:e.x,fromZ:e.z,slow:e.slow,stun:e.stun,poison:e.poison}))});for(let t of this.heroes)t.state===`up`&&this.touches(e,t.x,t.z,.4)&&(e.heal&&t.team===e.team&&this.heal(t,e.heal),!(e.team<0||this.mode.versus&&t.team!==e.team)||!(e.dmg||e.slow)||e.hit?.has(t.id)||t.inv>0||(e.hit?.add(t.id),e.dmg&&this.hurt(t,e.dmg,e.hero),e.slow&&(t.slowT=Math.max(t.slowT,.7))));if(e.flame)for(let t of this.flames)Math.hypot(t.x-e.x,t.z-e.z)<e.r+.6&&(e.flame>0||!this.mode.versus)&&(t.hp=Math.min(t.max,t.hp+e.flame),e.flame<0&&this.emit(`flamehurt`,Math.round(-e.flame)))}stepGems(){for(let e of this.gems){let t=null,n=1/0;for(let r of this.heroes)if(r.state===`up`){let i=Math.hypot(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r)}if(t){if(n<t.stats.magnet||e.pull>0){e.pull=Math.min(26,(e.pull||3)+40*J);let r=Math.min(1,e.pull*J/(n||1));e.x+=(t.x-e.x)*r,e.z+=(t.z-e.z)*r}if(n<.8){if(e.kind===0)for(let n of this.heroes)n.team===t.team&&(n.state!==`gone`||n===t)&&this.gainXp(n,e.value);else e.kind===1?this.heal(t,e.value):e.kind===2?(t.pending++,t.choices||this.offer(t),this.heal(t,t.maxHp*.2),this.emit(`relic`,t.slot)):this.director.embers+=e.value;this.emit(`pickup`,t.slot,e.kind),e.value=-1}}}this.gems=this.gems.filter(e=>e.value>=0)}},T8=class{online=!1;me=0;paused=!1;sim;setup;onSnapshot=()=>{};speed=1;auto=!1;acc=0;constructor(e,t){this.setup=t,this.sim=new w8(e,t)}get map(){return this.sim.map}update(e,t){if(this.paused)return;this.acc=Math.min(this.acc+e*this.speed,.25*Math.max(1,this.speed));let n=0;for(;this.acc>=J;)this.acc-=J,this.auto||n!==0&&this.speed!==1||this.sim.setInput(0,t()),this.sim.step(),n++;n&&this.flush(n*J/this.speed)}flush(e=J){let t=this.sim.events;this.sim.events=[],this.onSnapshot(d2(this.sim),e,t)}local(){return null}pick(e){this.sim.pick(0,e),this.flush()}reroll(){this.sim.reroll(0),this.flush()}command(e){let t=this.sim,n=t.heroes[0];e===`level`&&(n.pending++,n.choices||t.offer(n)),e===`boss`&&!t.director.boss&&(t.director.bossAt=t.t,t.director.practiceBoss(t)),e===`weather`&&t.director.forceWeather(t),e===`ready`&&(n.spCd=n.ultCd=n.dashCd=0),e===`giveup`&&t.finish(!1,`left`),this.flush()}leave(){}},E8=[`campaign`,`endless`,`daily`,`rush`,`hold`,`raid`,`ffa`],ex=e=>[Math.round(e.mx*100),Math.round(e.mz*100),Math.round(e.ax*20),Math.round(e.az*20),+!!e.dash|(e.special?2:0)|(e.ult?4:0)],tx=class{ws=null;session=null;onLobby=()=>{};onStart=()=>{};onError=()=>{};onClosed=()=>{};connect(e){this.close();let t=this.ws=new WebSocket(`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/ws`);t.onopen=()=>t.send(JSON.stringify(e)),t.onmessage=e=>{let t=JSON.parse(e.data);t.t===`lobby`?(sessionStorage.setItem(`turtle-sky-room`,JSON.stringify({code:t.lobby.code,key:t.key})),this.onLobby(t.lobby)):t.t===`start`?(this.session=new nx(this,t.setup,t.map,t.me),this.onStart(this.session,t)):t.t===`s`?this.session?.receive(t.s,t.ack,t.ev):t.t===`err`&&this.onError(t.text)},t.onclose=()=>{this.ws===t&&(this.ws=null,this.onClosed())}}send(e){this.ws?.readyState===1&&this.ws.send(JSON.stringify(e))}close(){let e=this.ws;this.ws=null,this.session=null,e?.close()}static seat(){try{return JSON.parse(sessionStorage.getItem(`turtle-sky-room`)??`null`)}catch{return null}}},nx=class{online=!0;paused=!1;me;map;setup;onSnapshot=()=>{};net;nav;acc=0;n=0;sent=[];pos=null;prev={x:0,z:0};off={x:0,z:0};spd=0;free=!1;light=!1;last=0;constructor(e,t,n,r){this.net=e,this.setup=t,this.map=n,this.me=r,this.nav=new te(n)}update(e,t){this.acc=Math.min(.2,this.acc+e);let n=Math.exp(-e*10);for(this.off.x*=n,this.off.z*=n;this.acc>=J;){this.acc-=J;let e=ex(t()),n=++this.n;this.net.send({t:`in`,n,i:e}),this.pos&&(this.prev={...this.pos},this.sent.push({n,mx:e[0]/100,mz:e[1]/100}),this.sent.length>60&&this.sent.shift(),this.free&&Ty(this.nav,this.pos,e[0]/100,e[1]/100,this.spd,this.light))}}receive(e,t,n){let r=e.h[this.me],i=performance.now();if(r){this.sent=this.sent.filter(e=>e.n>t),this.free=r.st===0&&!r.dash&&r.hp>0,this.spd=r.spd,this.light=wy.has(r.hero);let e={x:r.x,z:r.z};if(this.free)for(let t of this.sent)Ty(this.nav,e,t.mx,t.mz,r.spd,this.light);if(this.pos){let t=this.pos.x-e.x,n=this.pos.z-e.z;Math.hypot(t,n)<6?(this.off.x+=t,this.off.z+=n):this.off={x:0,z:0},this.prev.x-=t,this.prev.z-=n}else this.prev={...e};this.pos=e}let a=this.last?Math.min(.2,Math.max(.03,(i-this.last)/1e3)):1/15;this.last=i,this.onSnapshot(e,a*.3+1/15*.7,n)}local(){if(!this.pos)return null;let e=this.acc/J;return{x:this.prev.x+(this.pos.x-this.prev.x)*e+this.off.x,z:this.prev.z+(this.pos.z-this.prev.z)*e+this.off.z}}pick(e){this.net.send({t:`pick`,i:e})}reroll(){this.net.send({t:`reroll`})}command(){}leave(){this.net.send({t:`leave`}),this.net.close()}},rx=null,ix=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,ax=()=>matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches&&!document.fullscreenElement||navigator.standalone===!0,ox=()=>ax()?``:rx?`ask`:ix?`steps`:``;async function sx(){let e=rx;rx=null,await e?.prompt()}var Q={screen:`title`,back:[],content:k(),savedMaps:[],zone:0,run:1,mode:`campaign`,allies:0,side:2,viewHero:`fox`,modal:``,listening:null,lobby:null,busy:!1,code:``,note:``,story:0,setup:null,result:null},cx={emberclaws:`M7 25C9 15 13 9 17 5M13 27C15 17 19 11 23 7M20 27C21 20 24 15 27 12`,groundslam:`M16 4v12M10 11l6 6 6-6M4 22c4-3 7 2 12 0s8 3 12 0M7 27h18`,feathervolley:`M6 26C10 14 18 6 27 5 26 14 18 22 6 26zM6 26 20 12M12 13v7h7`,moonorbs:`M21 5a11 11 0 1 0 6 17A9 9 0 0 1 21 5zM24 9h.1M27 14h.1`,spiritbite:`M6 8l5 4h10l5-4v10l-5 8H11l-5-8zM12 17h.1M20 17h.1M13 22h6`,staffcombo:`M6 26 26 6M4 24l4 4M24 4l4 4M8 10c3-4 7-5 10-4`,toxicbubbles:`M12 20a6 6 0 1 0-.1 0zM23 26a4 4 0 1 0-.1 0zM23 12a3 3 0 1 0-.1 0z`,spiritlight:`M16 3v7M16 22v7M3 16h7M22 16h7M16 12l4 4-4 4-4-4z`,shadowdaggers:`M8 5l3 14-3 3-3-3zM8 22v5M22 5l3 14-3 3-3-3zM22 22v5`,windblades:`M4 11h15a4 4 0 1 0-4-4M4 17h21a4 4 0 1 1-4 5M4 23h9a3 3 0 1 1-3 4`,fireflies:`M16 16a9 9 0 1 1 .1 0M16 5v.1M26 18h.1M8 24h.1M16 13l3 3-3 3-3-3z`,thornring:`M16 4l3 6 7-2-3 6 5 5-7 1-1 7-5-5-5 5-1-7-7-1 5-5-3-6 7 2z`,skyspark:`M18 3 8 18h7l-2 11 11-16h-7z`,sunlance:`M4 28 24 8M24 8h-7M24 8v7M9 5v4M7 7h4M26 22v4M24 24h4`,rainofseeds:`M10 5c4 4 4 8 0 9-4-1-4-5 0-9zM22 9c4 4 4 8 0 9-4-1-4-5 0-9zM13 18c4 4 4 8 0 9-4-1-4-5 0-9z`,mistpool:`M4 14c4-3 7 3 12 0s8 3 12 0M4 20c4-3 7 3 12 0s8 3 12 0M8 26c3-2 5 2 8 0s5 2 8 0M12 8h8`,stonetoss:`M9 13l8-6 8 5 1 9-7 5-9-1-4-6zM17 7l-2 9 11 5M15 16l-9 3`,petalstorm:`M16 16c-6-2-6-10 0-12 6 2 6 10 0 12zM16 16c2-6 10-6 12 0-2 6-10 6-12 0zM16 16c6 2 6 10 0 12-6-2-6-10 0-12zM16 16c-2 6-10 6-12 0 2-6 10-6 12 0z`,oldbell:`M8 23c3-3 2-12 8-15 6 3 5 12 8 15zM16 5v3M14 26h4`,kindling:`M16 4c7 8 8 12 6 18a7 7 0 0 1-12 0c-2-5 2-7 3-11 2 2 3 3 3 5 1-4 1-8 0-12z`,sprites:`M6 19c0-7 5-11 10-11s10 4 10 11zM16 8v11M10 11l3 8M22 11l-3 8M5 19h22M9 19l-2 5M23 19l2 5M27 17l3-2`,whirlstar:`M16 4l3 9 9 3-9 3-3 9-3-9-9-3 9-3z`,strength:`M8 6c0 12 5 19 16 20-4-5-6-10-6-18l-4 3z`,quickhands:`M16 27V13M16 17C8 17 5 12 4 6c8 0 12 4 12 11zM16 17c8 0 11-5 12-11-8 0-12 4-12 11zM16 22c-5 0-7-2-8-5M16 22c5 0 7-2 8-5`,widesky:`M4 21c4-6 8 1 12-4s8 1 12-4M16 4v5M7 8l3 4M25 8l-3 4`,wildheart:`M16 27C4 18 5 7 11 7c3 0 5 3 5 5 0-2 2-5 5-5 6 0 7 11-5 20z`,swiftpaws:`M11 26a5 4 0 1 0 10 0c0-4-3-7-5-7s-5 3-5 7zM8 17h.1M13 12h.1M19 12h.1M24 17h.1`,stoneskin:`M16 4l10 4v8c0 6-4 10-10 12C10 26 6 22 6 16V8z`,evergreen:`M16 28V6M16 12l-6-4M16 12l6-4M16 18l-8-5M16 18l8-5M16 24l-8-5M16 24l8-5`,oldmagnet:`M8 5v11a8 8 0 0 0 16 0V5h-5v11a3 3 0 0 1-6 0V5zM8 10h5M19 10h5`,keeneye:`M3 16c6-9 20-9 26 0-6 9-20 9-26 0zM16 12a4 4 0 1 0 .1 0z`,longdusk:`M4 22h24M8 22a8 8 0 0 1 16 0M16 6v4M6 12l3 3M26 12l-3 3M9 27h14`,hearthstone:`M6 26h20M9 26V14l7-7 7 7v12M16 14c3 4 3 5 3 7a3 3 0 0 1-6 0c0-2 2-3 3-7z`,oldstories:`M16 8C12 5 8 5 4 6v19c4-1 8-1 12 2 4-3 8-3 12-2V6c-4-1-8-1-12 2zM16 8v19`,heal:`M16 27C4 18 5 7 11 7c3 0 5 3 5 5 0-2 2-5 5-5 6 0 7 11-5 20z`,embers:`M16 4c7 8 8 12 6 18a7 7 0 0 1-12 0c-2-5 2-7 3-11 2 2 3 3 3 5 1-4 1-8 0-12z`,flame:`M16 4c7 8 8 12 6 18a7 7 0 0 1-12 0c-2-5 2-7 3-11 2 2 3 3 3 5 1-4 1-8 0-12z`,dash:`M5 10h14M3 16h18M7 22h12M19 6l9 10-9 10`,skull:`M8 20v-6a8 8 0 0 1 16 0v6l-3 2v5H11v-5zM13 16h.1M19 16h.1`,crown:`M5 24V10l6 6 5-9 5 9 6-6v14z`,lock:`M9 14v-3a7 7 0 0 1 14 0v3M7 14h18v13H7zM16 19v4`},lx=(e,t)=>`<svg class="ico" viewBox="0 0 32 32" aria-hidden="true" style="color:${t??a[e]?.color??`currentColor`}"><path d="${cx[e]??cx.whirlstar}"/></svg>`,ux={fox:[`#f0772c`,`M6 5l8 6h4l8-6 1 12-11 11L5 17z`,`M5 17l11 11 11-11-7 2-4 4-4-4z`],bear:[`#9a6a44`,`M7 9a4 4 0 1 1 6-3 12 12 0 0 1 6 0 4 4 0 1 1 6 3c3 6 2 18-9 19C5 27 4 15 7 9z`,`M11 20a5 4 0 1 0 10 0c0-3-10-3-10 0z`],hawk:[`#c08040`,`M5 8c6-5 17-5 21 4 2 6-2 13-9 16-1-5-3-7-7-8-4-2-6-7-5-12z`,`M22 14l8 4-8 4c1-3 1-5 0-8z`],owl:[`#8f92c8`,`M6 4l6 4h8l6-4v14c0 6-4 10-10 10S6 24 6 18z`,`M7 15a4.5 4.5 0 1 0 9 0 4.5 4.5 0 1 0 9 0 4.5 4.5 0 0 0-9 0 4.5 4.5 0 0 0-9 0z`],wolf:[`#8fa6b8`,`M7 3l6 7h6l6-7 1 14-6 6-4 6-4-6-6-6z`,`M10 18l6 3 6-3-3 7-3 4-3-4z`],monkey:[`#c98840`,`M8 10a8 8 0 0 1 16 0 4 4 0 0 1 1 8 9 9 0 0 1-18 0 4 4 0 0 1 1-8z`,`M10 15c0-4 5-4 6-1 1-3 6-3 6 1 2 10-14 10-12 0z`],frog:[`#5cb84a`,`M5 12a4 4 0 1 1 8-2h6a4 4 0 1 1 8 2c4 10-4 15-11 15S1 22 5 12z`,`M7 19c5 5 13 5 18 0-2 8-16 8-18 0z`],deer:[`#d8a468`,`M10 13C4 12 4 7 5 3c1 4 4 5 7 6h8c3-1 6-2 7-6 1 4 1 9-5 10l-2 9-4 7-4-7z`,`M13 21l3 8 3-8-3-2z`],panther:[`#5a4c80`,`M6 6l6 4h8l6-4 1 11c0 6-5 11-11 11S5 23 5 17z`,`M9 16l5 2-4 1zM23 16l-5 2 4 1zM14 22h4l-2 2z`],crane:[`#f0f0ea`,`M6 26c8-1 8-9 6-14C10 6 16 2 20 6c2 2 2 4 1 5-3 2-5 5-4 9 1 5-3 8-11 6z`,`M20 7l10 4-10 1z`]},dx={owl:`#ffe890`,panther:`#ffe070`,hawk:`#ffc040`,crane:`#ffb060`,frog:`#f4f6b8`,fox:`#fff0d8`},fx=e=>{let[t,n,r]=ux[e];return`<svg class="emblem" viewBox="0 0 32 32" aria-hidden="true"><path d="${n}" fill="${t}"/><path d="${r}" fill="${dx[e]??`#fff0d8`}"/></svg>`},px=[`160,48 240,48 258,60 236,118 164,118 142,60`,`164,118 236,118 252,160 240,206 160,206 148,160`,`160,206 240,206 256,252 240,298 160,298 144,252`,`160,298 240,298 250,342 232,386 168,386 150,342`,`168,386 232,386 262,424 236,446 164,446 138,424`,`142,60 164,118 148,160 76,150 84,110 108,76`,`148,160 160,206 144,252 58,244 60,196 76,150`,`144,252 160,298 150,342 64,336 56,290 58,244`,`150,342 168,386 138,424 104,410 78,376 64,336`],mx=e=>e.split(` `).map(e=>{let[t,n]=e.split(`,`);return`${400-Number(t)},${n}`}).join(` `),hx=[...px,...px.slice(5).map(mx)],gx=e=>{let t=hx[e].split(` `).map(e=>e.split(`,`).map(Number));return[t.reduce((e,t)=>e+t[0],0)/t.length,t.reduce((e,t)=>e+t[1],0)/t.length]},_x=(()=>{let e=[[200,48],[160,48],[142,60],[108,76],[84,110],[76,150],[60,196],[58,244],[56,290],[64,336],[78,376],[104,410],[138,424],[164,446],[200,446]],t=[],n=([e,t])=>[200+(e-200)*1.17,247+(t-247)*1.1];for(let r=0;r<e.length-1;r++){let i=e[r],a=e[r+1],o=[i,a,n(a),n(i)].map(e=>`${e[0].toFixed(0)},${e[1].toFixed(0)}`).join(` `);t.push(o,mx(o))}return t})(),vx=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),yx=e=>`${Math.floor(Math.max(0,e)/60)}:${String(Math.floor(Math.max(0,e)%60)).padStart(2,`0`)}`,bx=(e,t,n=``,r=!1)=>`<button class="btn ${n}" data-do="${e}" ${r?`disabled`:``}>${t}</button>`,xx=()=>new Date().toISOString().slice(0,10),Sx=e=>({Mouse0:`Left click`,Mouse1:`Middle click`,Mouse2:`Right click`,Space:`Space`,Escape:`Esc`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`})[e]??e.replace(/^(Key|Digit)/,``),Cx=()=>new Set(X.bosses).size>=5,wx=(e,t=``)=>`<header class="top"><button class="btn quiet" data-do="back" data-back>Back</button><h1>${e}</h1>${t}</header>`,Tx=()=>`<span class="purse" title="Embers, spent on permanent upgrades">${lx(`embers`,`#ff8a3c`)}<b>${X.embers}</b> embers</span>`,Ex=[`Long before the first map, a turtle began to swim.`,`Forests grew on its back. Then temples. Then the people left, and only their guardians stayed.`,`Tonight a small flame has woken and gone wandering. The guardians think it is an intruder. Raiders think it is a prize.`,`It is neither. Keep it safe until morning.`];function e5(e,t){let n=t?i:fe(X),r=Q.content.heroes[e];return`<div class="heroes-row" role="group" aria-label="Hero">${i.map(t=>{let r=n.includes(t);return`<button class="hero-chip ${t===e?`on`:``}" data-do="hero:${t}" ${r?``:`disabled`} aria-pressed="${t===e}" title="${Q.content.heroes[t].name}${r?``:`, locked`}">${fx(t)}<span>${Q.content.heroes[t].name}</span></button>`}).join(``)}</div><p class="hero-line"><b>${r.name}</b>, ${r.role.toLowerCase()}. ${r.blurb}</p>`}var t5=(e,t,n,r,i,a=String(n))=>`<div class="stepper"><span>${t}</span><button class="btn small" data-do="${e}:-1" ${n<=r?`disabled`:``} aria-label="Fewer">−</button><b>${a}</b><button class="btn small" data-do="${e}:1" ${n>=i?`disabled`:``} aria-label="More">+</button></div>`;function n5(e,t=!1){let n=Q.content;return`<svg class="shell" viewBox="0 0 400 520" role="group" aria-label="The shell, thirteen zones">
    <g class="body"><path d="M166 34C160 4 180-14 200-14s40 18 34 48z"/><path d="M52 150C8 120-14 150-20 190c22-8 44 2 70 22zM348 150c44-30 66 0 72 40-22-8-44 2-70 22z"/><path d="M84 418c-34 14-40 42-34 62 18-8 40-16 60-34zM316 418c34 14 40 42 34 62-18-8-40-16-60-34zM190 470h20l-10 40z"/><path class="eye" d="M182 6h.1M218 6h.1"/></g>
    <g class="rim">${_x.map(e=>`<polygon points="${e}"/>`).join(``)}</g>
    ${hx.map((e,t)=>[e,t]).sort((t,n)=>Number(t[1]===e)-Number(n[1]===e)).map(([r,i])=>{let a=n.zones[i],o=t||ue(n,X,i),s=X.cleared[i]??0,[c,l]=gx(i),u=i===4?l-12:l,d=a.name.split(` `),f=d.pop(),p=d.join(` `);return`<g class="scute ${o?`open`:`shut`} ${i===e?`on`:``} ${s>=10?`done`:``}" data-do="zone:${i}" tabindex="${o?0:-1}" role="button" aria-disabled="${!o}" aria-label="${a.name}, ${o?`${s} of 10 runs cleared`:`locked`}" style="--c:${a.palette.leaf2};--w:${a.palette.light}">
        <polygon points="${r}"/><text x="${c}" y="${u-5}">${p}</text><text x="${c}" y="${u+10}">${f}</text>
        ${o?`<g class="pips">${Array.from({length:10},(e,t)=>`<circle class="${t<s?`lit`:``}" cx="${c-27+t*6}" cy="${u+22}" r="${oe(t+1)?2.8:1.7}"/>`).join(``)}</g>`:`<path class="lk" d="M${c-5} ${u+24}v-3a5 5 0 0 1 10 0v3M${c-7} ${u+24}h14v8h-14z"/>`}</g>`}).join(``)}</svg>`}var r5={title:()=>`<main class="title"><h1 class="logo">Turtle Sky</h1><p class="lede">Protect a wandering flame on the back of something very old.</p>
      <nav>${bx(`go:map`,X.cleared.reduce((e,t)=>e+t,0)===0?`Begin`:`Continue campaign`,`primary big`)}${bx(`go:modes`,`Other ways to play`)}${bx(`go:heroes`,`Heroes`)}${bx(`go:upgrades`,`Upgrades`)}${bx(`go:settings`,`Settings`)}${ox()?bx(`install`,`Install app`):``}</nav></main>`,story:()=>`<main class="story" data-do="story"><p>${Ex[Q.story]}</p>${bx(`story`,Q.story<Ex.length-1?`Next`:`Choose where to begin`,`primary`)}${bx(`story:skip`,`Skip`,`quiet`)}</main>`,map:()=>{let e=Q.content,t=e.zones[Q.zone],n=ue(e,X,Q.zone),r=le(e,Q.zone,Q.run),i=e.bosses[r.id],a=oe(Q.run),o=Math.round((a?t.bossLength:t.length)*e.rules.runLength/60);return`${wx(`The shell`,Tx())}<main class="split map">${n5(Q.zone)}
      <section class="panel detail"><h2>${t.name}</h2><p class="lead">${t.text}</p>
      ${n?`<div class="runs" role="group" aria-label="Runs">${Array.from({length:10},(t,n)=>{let r=n+1,i=de(e,X,Q.zone,r);return`<button class="run ${oe(r)?`bigrun`:``} ${r<=(X.cleared[Q.zone]??0)?`won`:``} ${r===Q.run?`on`:``}" data-do="run:${r}" ${i?``:`disabled`} aria-pressed="${r===Q.run}" aria-label="Run ${r}${oe(r)?`, great guardian`:``}">${r}</button>`}).join(``)}</div>
      <dl class="facts"><div><dt>${a?`Great guardian`:`Guardian`}</dt><dd>${lx(`crown`,`#c2385a`)}${v(_[r.twist].name,i.name)}</dd></div><div><dt>Weather</dt><dd>${t.hazard.name}</dd></div><div><dt>Length</dt><dd>About ${o} minutes</dd></div></dl>
      ${e5(X.hero,!1)}${t5(`allies`,`AI allies`,Q.allies,0,3)}
      ${bx(`start`,`Start run ${Q.run}`,`primary big`)}`:`<p>${Q.zone===4?`Opens when every other zone is clear.`:`Clear a neighbouring zone to open the way: ${t.neighbors.filter(e=>e!==4).map(t=>e.zones[t].name).join(`, `)}.`}</p>`}</section></main>`},modes:()=>{let e=(e,t=``,n=!1)=>{let r=ie[e];return`<button class="mode" data-do="mode:${e}" ${n?`disabled`:``}><b>${r.name}</b><span>${r.text}</span>${t?`<em>${t}</em>`:``}</button>`},t=e=>X.best[e]?`Best score ${X.best[e].toLocaleString(`en`)}`:``;return`${wx(`Other ways to play`,Tx())}<main class="modes"><section><h2>Protect the flame</h2><div class="cards">${e(`endless`,t(`endless`))}${e(`daily`,t(`daily:`+xx()))}${e(`rush`,Cx()?t(`rush`):`Free ${5-new Set(X.bosses).size} more great guardians to open this`,!Cx())}${e(`practice`)}</div></section>
      <section><h2>Fight over it</h2><div class="cards">${e(`hold`)}${e(`raid`)}${e(`ffa`)}</div><p class="hint">Rivals are played by AI here.</p></section></main>`},setup:()=>{let e=ie[Q.mode],t=Q.content,n=e.versus,r=n||Q.mode===`practice`,i=Q.mode===`daily`?pe(xx()):null;return`${wx(e.name)}<main class="split setup">${i||n||Q.mode===`rush`?``:n5(Q.zone,Q.mode===`practice`)}<section class="panel detail"><p class="lead">${e.text}</p>
      ${i?`<dl class="facts"><div><dt>Today in</dt><dd>${t.zones[i.zone].name}, run ${i.run}</dd></div>${i.mutators.map(e=>`<div><dt>${ae[e].name}</dt><dd>${ae[e].text}</dd></div>`).join(``)}</dl><p class="hint">Permanent upgrades are off. Changes at midnight UTC.</p>`:``}
      ${n||i||Q.mode===`rush`?``:`<h2>${t.zones[Q.zone].name}</h2><p>${t.zones[Q.zone].text}</p>`}
      ${e5(X.hero,r)}
      ${e.teams===`two`?t5(`side`,`Heroes per team`,Q.side,1,3):e.teams===`solo`?t5(`side`,`Rivals`,Q.side+1,2,5):t5(`allies`,`AI allies`,Q.allies,0,3)}
      ${n?`<p class="hint">First to ${t.rules[e.scoring===`hold`?`holdTarget`:e.scoring===`raid`?`raidTarget`:`carryTarget`]}${e.scoring===`raid`?` captures`:` seconds`}, or most after ${yx(t.rules.matchLength)}. Permanent upgrades are off.</p>`:``}
      ${bx(`start`,n?`Start match`:`Start run`,`primary big`)}</section></main>`},heroes:()=>{let e=fe(X),t=Q.content.heroes[Q.viewHero],n=Q.content.weapons[t.weapon],r=e.includes(Q.viewHero),a=i.indexOf(Q.viewHero),o=(e,t)=>`<div class="stat"><span>${e}</span><i style="--v:${Math.min(1,t)}"></i></div>`;return`${wx(`Heroes`)}<main class="split roster"><div class="grid">${i.map(t=>`<button class="hero-card ${t===Q.viewHero?`on`:``} ${e.includes(t)?``:`shut`}" data-do="view:${t}" aria-pressed="${t===Q.viewHero}">${fx(t)}<b>${Q.content.heroes[t].name}</b><span>${Q.content.heroes[t].role}</span></button>`).join(``)}</div>
      <section class="panel detail"><h2>${t.name}</h2><p class="lead">${t.title}</p><p>${t.blurb}</p>
      <div class="stats">${o(`Health`,t.hp/170)}${o(`Speed`,(t.speed-5)/4.5)}${o(`Toughness`,(t.armor+.6)/3.6)}</div>
      <dl class="skills"><dt>${lx(t.weapon)} ${n.name}</dt><dd>${n.text}</dd><dt>${t.specialName}</dt><dd>${t.specialText}</dd><dt>${t.ultName}</dt><dd>${t.ultText}</dd></dl>
      ${r?bx(`choose:`+Q.viewHero,X.hero===Q.viewHero?`Your hero`:`Play as ${t.name}`,`primary`,X.hero===Q.viewHero):`<p class="hint">Free ${a-e.length+1} more great guardian${a-e.length?`s`:``} in the campaign to earn ${t.name}. Everyone is available in Practice and versus.</p>`}</section></main>`},upgrades:()=>`${wx(`Upgrades`,Tx())}<main class="upgrades"><p class="lead">Embers are earned in every run, win or lose. Upgrades last, and apply everywhere except the daily challenge and versus.</p><div class="cards">${l.map(e=>{let t=X.meta[e.id]??0,n=t>=e.max,r=u(e.id,t);return`<div class="panel up"><h3>${e.name}</h3><p>${e.text}${e.max>1?` each`:``}</p><div class="dots" role="img" aria-label="${t} of ${e.max}">${Array.from({length:e.max},(e,n)=>`<i class="${n<t?`lit`:``}"></i>`).join(``)}</div>${n?`<span class="full">Complete</span>`:bx(`buy:`+e.id,`${r} embers`,`small`,X.embers<r)}</div>`}).join(``)}</div></main>`,settings:()=>`${wx(`Settings`)}<main class="settings-page">${a5()}</main>`,online:()=>`${wx(`Play online`)}<main class="online"><section class="panel detail"><label>Your name<input id="name" maxlength="14" value="${vx(X.name)}" autocomplete="off" spellcheck="false"></label>${e5(X.hero,!0)}
      <div class="join"><div><h2>Host</h2><p>Make a room and share its code.</p>${bx(`create`,`Create room`,`primary`,Q.busy)}</div><div><h2>Join</h2><label>Room code<input id="code" maxlength="4" value="${vx(Q.code)}" placeholder="ABCD" autocomplete="off" spellcheck="false"></label>${bx(`join`,`Join room`,``,Q.busy)}</div></div>
      <p class="note" role="alert">${vx(Q.note)}</p><p class="hint">Friends must be able to reach this same address. In co-op, permanent upgrades apply; in versus, they do not.</p></section></main>`,lobby:()=>{let e=Q.lobby;if(!e)return``;let t=ie[e.mode],n=e.you===e.host,r=Q.content.zones[e.zone],i=t.teams===`two`,a=t.maxHeroes,o=(e,t,n,r=!1)=>`<option value="${e}" ${n?`selected`:``} ${r?`disabled`:``}>${t}</option>`;return`${wx(`Room `+e.code,`<span class="purse">Share this code: <b class="code">${e.code}</b></span>`)}<main class="split lobby"><section class="panel detail"><h2>Heroes</h2><ul class="members">${e.members.map(t=>`<li>${fx(t.hero)}<span><b>${vx(t.name)}</b>${t.slot===e.host?` (host)`:``}${t.slot===e.you?` (you)`:``}<small>${Q.content.heroes[t.hero].name}${t.here?``:`, disconnected`}</small></span>${i?`<em style="color:${ab[t.team]}">Team ${t.team+1}</em>`:``}</li>`).join(``)}${Array.from({length:Math.max(0,e.size-e.members.length)},()=>`<li class="ai">${lx(`flame`,`#8f9a86`)}<span>AI hero</span></li>`).join(``)}</ul>
      ${e5(e.members.find(t=>t.slot===e.you)?.hero??`fox`,!0)}${i?bx(`team`,`Switch team`):``}</section>
      <section class="panel detail"><h2>Game</h2>${n?`<label>Mode<select data-lobby="mode">${E8.map(t=>o(t,ie[t].name,t===e.mode)).join(``)}</select></label>${t.versus||e.mode===`daily`||e.mode===`rush`?``:`<label>Zone<select data-lobby="zone">${Q.content.zones.map((t,n)=>o(n,t.name,n===e.zone,!ue(Q.content,X,n))).join(``)}</select></label>`}${e.mode===`campaign`?`<label>Run<select data-lobby="run">${Array.from({length:10},(t,n)=>o(n+1,`Run ${n+1}${oe(n+1)?`, great guardian`:``}`,n+1===e.run,!de(Q.content,X,e.zone,n+1))).join(``)}</select></label>`:``}${t5(`size`,`Heroes in the game`,e.size,Math.max(e.members.length,i?2:t.teams===`solo`?3:1),a)}`:`<p class="lead">${t.name}</p>${t.versus?``:`<p>${r.name}${e.mode===`campaign`?`, run ${e.run}`:``}</p>`}`}
      <p>${t.text}</p>${n?bx(`begin`,`Start for everyone`,`primary big`):`<p class="hint">Waiting for the host to start.</p>`}<p class="note" role="alert">${vx(Q.note)}</p></section></main>`},play:()=>``},i5=()=>r5[Q.screen]();function a5(){let e=X.settings,t=(e,t,n,r=0,i=1,a=.05)=>`<label class="range">${t}<input type="range" data-set="${e}" min="${r}" max="${i}" step="${a}" value="${n}"><output>${Math.round(n*100)}%</output></label>`,n=(e,t,n)=>`<label class="check"><input type="checkbox" data-set="${e}" ${n?`checked`:``}>${t}</label>`;return`<div class="settings"><section class="panel"><h2>Sound</h2>${t(`music`,`Music`,e.music)}${t(`sfx`,`Effects`,e.sfx)}</section>
    <section class="panel"><h2>Picture</h2><label>Quality<select data-set="picture">${[[`auto`,`Automatic`],[`low`,`Low`],[`medium`,`Medium`],[`high`,`High`]].map(([t,n])=>`<option value="${t}" ${t===e.picture?`selected`:``}>${n}</option>`).join(``)}</select></label><p class="hint">High is the sharpest, with thicker grass and more plants. It uses more battery.</p>${t(`text`,`Text size`,e.text,.85,1.35)}${n(`numbers`,`Show damage numbers`,e.numbers)}</section>
    <section class="panel"><h2>Comfort</h2>${n(`shake`,`Camera shake`,e.shake)}${n(`calm`,`Reduced motion: no shake, flashes or fly-in`,e.calm)}</section>
    ${Z.on?`<section class="panel"><h2>Controls</h2><p>Drag anywhere to move. Tap the buttons to dash, use your special and unleash your ultimate. You aim at the nearest enemy by yourself.</p></section>`:`<section class="panel keys"><h2>Keys</h2>${Object.keys(ub).map(t=>`<div><span>${ub[t]}</span><button class="btn small" data-do="bind:${t}">${Q.listening===t?`Press a key…`:e.keys[t].map(Sx).join(` or `)}</button></div>`).join(``)}${bx(`keys`,`Reset keys`,`small quiet`)}<p class="hint">A controller works too: left stick moves, right stick aims, A dash, X special, Y ultimate.</p></section>`}
    ${Q.screen===`settings`?`<section class="panel"><h2>Progress</h2><p>Kept in this browser.</p>${bx(`ask-erase`,`Erase progress`,`small`)}</section>`:``}</div>`}var o5={fallen:`You fell`,stolen:`The flame was stolen`,quenched:`The flame went out`,left:`Run ended`},s5={saved:[`The thief is down. The flame is free.`,`good`,`good`],down:[`% is down. Stand beside them to help.`,`warn`,`warn`],moving:[`The flame is about to wander.`,`plain`,`warn`],travel:[`The flame is moving. Go with it.`,`plain`,`warn`],arrived:[`The flame has settled.`,`good`,`good`],grabbing:[`A thief is at the flame!`,`warn`,`alarm`],stolen:[`The flame is stolen! Stop them before the edge.`,`warn`,`alarm`],returned:[`The flame slipped home.`,`good`,`good`],snuff:[`It means to smother the flame!`,`warn`,`alarm`],low:[`The flame is guttering. Stay close to it.`,`warn`,`alarm`],late:[`The night is too long. The flame is fading.`,`warn`,`alarm`],allies:[`The freed Ancients have come to stand with you.`,`good`,`evolve`],thieves:[`Raiders are coming for the flame.`,`warn`,`warn`],scored:[`% brought a flame home.`,`plain`,`good`],held:[`% set the flame in their shrine.`,`plain`,`good`],centre:[`The flame returns to its shrine.`,`plain`,`warn`],taken:[`% has the flame.`,`plain`,`warn`]},c5={dash:`A`,special:`X`,ult:`Y`},l5=class{root;view;el={};cache=new Map;ctx;canvas;pops=[];saidAt=0;saidRank=0;w=0;h=0;constructor(e,t){this.root=e,this.view=t,e.innerHTML=`<canvas id="marks" aria-hidden="true"></canvas>
      <div class="me"><div class="face" id="face"></div><div class="bars"><div class="hp"><i id="hp"></i><span id="hpt"></span></div><div class="xp"><i id="xp"></i></div></div><b class="lv" id="lv"></b></div>
      <div class="kit" id="kit"></div><div class="mates" id="mates"></div>
      <div class="mid"><div class="clock" id="clock"></div><div class="flame" id="flame">${lx(`flame`,`#ff8a3c`)}<div><i id="fhp"></i></div><span id="fst"></span></div><div class="scores" id="scores"></div>
        <div class="boss" id="boss"><b id="bn"></b><small id="bt"></small><div><i id="bhp"></i></div></div></div>
      <div class="right"><span class="purse">${lx(`embers`,`#ff8a3c`)}<b id="emb"></b></span><button class="btn small quiet" data-do="pause">Menu</button></div>
      <p class="say" id="say" role="status"></p>
      <div class="stick" id="stick"><i></i></div><div class="skillbar"><div class="skill" id="s0" data-skill="dash">${lx(`dash`,`#efe3c6`)}<i></i><kbd></kbd></div><div class="skill" id="s1" data-skill="special">${lx(`whirlstar`,`#8ff0c8`)}<i></i><kbd></kbd></div><div class="skill big" id="s2" data-skill="ult">${lx(`flame`,`#ffd060`)}<i></i><kbd></kbd></div></div>
      <div class="gone" id="gone"></div>`;for(let t of e.querySelectorAll(`[id]`))this.el[t.id]=t;this.canvas=this.el.marks,this.ctx=this.canvas.getContext(`2d`)}set(e,t,n,r){let i=e+t;this.cache.get(i)!==n&&(this.cache.set(i,n),r(this.el[e]))}text(e,t){this.set(e,`t`,t,e=>{e.textContent=t})}html(e,t){this.set(e,`h`,t,e=>{e.innerHTML=t})}fill(e,t){let n=Math.max(0,Math.min(1,t)).toFixed(3);this.set(e,`v`,n,e=>{e.style.setProperty(`--v`,n)})}show(e,t){this.set(e,`s`,String(t),e=>{e.hidden=!t})}say(e,t){let n=t===`warn`?2:+(t===`spirit`);if(performance.now()-this.saidAt<1800&&n<this.saidRank)return;this.saidAt=performance.now(),this.saidRank=n;let r=this.el.say;r.textContent=e,r.className=`say `+t,r.offsetWidth,r.classList.add(`in`)}events(e,t){for(let n of e)switch(n[0]){case`hit`:X.settings.numbers&&this.pops.length<70&&this.pops.push({x:Number(n[1]),z:Number(n[2]),t:0,text:String(n[3]),crit:n[4]===1,jitter:Math.random()*30-15}),_b.play(`hit`);break;case`say`:{let[e,t,r]=s5[n[1]]??[``,`plain`,``];e&&(this.say(e.replace(`%`,String(n[2]??``)),t),_b.play(r));break}case`warn`:this.say(String(n[1]),`warn`),_b.play(`warn`);break;case`weather`:n[1]===0&&this.say(`${n[3]} has passed.`,`plain`);break;case`boss`:this.say(`${n[1]} wakes.`,`warn`),_b.play(`boss`);break;case`bossdown`:{let e=Q.content.bosses[n[1]];e&&this.say(`${e.name} is free.`,`good`),_b.play(`evolve`);break}case`enrage`:this.say(`It is losing itself. Be careful.`,`warn`),_b.play(`boss`);break;case`hurt`:n[1]===t&&_b.play(`hurt`);break;case`flamehurt`:_b.play(`alarm`);break;case`evolve`:n[1]===t&&this.say(`${Q.content.weapons[n[2]].evolve.name}!`,`good`),_b.play(`evolve`);break;case`level`:case`dash`:case`special`:case`ult`:case`pickup`:n[1]===t&&_b.play(n[0]);break;case`relic`:case`rise`:n[1]===t&&_b.play(`good`);break;case`kill`:case`slash`:case`fire`:case`chain`:case`bite`:case`burst`:_b.play(n[0])}}update(e,t){let n=e.h[this.view.me],r=ie[Q.mode],i=innerWidth,a=innerHeight;this.html(`face`,fx(n.hero)),this.fill(`hp`,n.hp/n.max),this.text(`hpt`,`${Math.max(0,n.hp)} / ${n.max}`),this.fill(`xp`,n.xp),this.text(`lv`,String(n.lv)),this.set(`hp`,`low`,String(n.hp<n.max*.3),e=>e.parentElement.classList.toggle(`low`,n.hp<n.max*.3)),this.html(`kit`,n.w.map(([e,t,n])=>`<span class="${n?`ev`:``}" title="${Q.content.weapons[e].name}">${lx(e)}<b>${n?`★`:t}</b></span>`).join(``)+`<br>`+n.p.map(([e,t])=>`<span class="charm" title="${Q.content.passives[e].name}">${lx(e,`#c8bfa4`)}<b>${t}</b></span>`).join(``)),this.html(`mates`,e.h.filter(e=>e!==n&&(!r.versus||e.team===n.team)).map(e=>`<div class="${e.st?`out`:``}">${fx(e.hero)}<span>${vx(e.name)}</span><i style="--v:${(e.hp/e.max).toFixed(2)}"></i>${e.st===1?`<em>needs help</em>`:``}</div>`).join(``)),this.text(`clock`,r.versus?yx(Q.content.rules.matchLength-e.t):e.boss||e.bossAt<0?yx(e.t):`Guardian in ${yx(e.bossAt-e.t)}`);let o=e.f[0];if(this.show(`flame`,!r.versus),!r.versus){this.fill(`fhp`,o.hp/o.max);let e=o.st===`carried`||o.grab>0||o.hp<o.max*.3;this.set(`flame`,`c`,String(e),t=>t.classList.toggle(`danger`,e)),this.text(`fst`,o.st===`carried`?`Stolen`:o.grab>0?`Being taken`:o.st===`travel`?`Wandering`:o.st===`dropped`?`Loose`:n.warm?`Sheltered by you`:`Resting ${yx(o.timer)}`)}if(this.show(`scores`,r.versus),r.versus){let t=Q.content.rules[r.scoring===`hold`?`holdTarget`:r.scoring===`raid`?`raidTarget`:`carryTarget`];this.html(`scores`,e.scores.map((i,a)=>`<div class="${a===n.team?`mine`:``}" style="--c:${ab[a%6]};--v:${Math.min(1,i/t)}"><span>${r.teams===`two`?a===n.team?`Your team`:`Rivals`:vx(e.h[a]?.name??``)}</span><b>${Math.floor(i)}</b><i></i></div>`).join(``))}if(this.show(`boss`,!!e.boss),e.boss&&(this.text(`bn`,e.boss.name),this.text(`bt`,e.boss.title),this.fill(`bhp`,e.boss.hp)),this.text(`emb`,String(e.embers)),[`dash`,`special`,`ult`].forEach((e,t)=>{let r=n.cd[t],i=`s`+t,a=r<=0;this.set(i,`v`,a?`0`:(r/n.cdMax[t]).toFixed(2),e=>{e.style.setProperty(`--v`,a?`0`:(r/n.cdMax[t]).toFixed(2)),e.classList.toggle(`ready`,a)}),this.set(i,`k`,(bb.active?c5[e]:Sx(X.settings.keys[e][0]))+(a?``:Math.ceil(r)),t=>{t.querySelector(`kbd`).textContent=bb.active?c5[e]:Sx(X.settings.keys[e][0]),t.querySelector(`i`).textContent=a?``:String(Math.ceil(r))})}),this.html(`gone`,n.st===0||e.over?``:n.st===1?`<b>You are down</b><span>${n.lift>0?`Getting up, ${Math.round(n.lift*100)}%`:`Hold on. A friend can lift you.`}</span>`:`<b>Getting up</b><span>${Math.ceil(n.timer)}</span>`),performance.now()-this.saidAt>3600&&this.el.say.classList.remove(`in`),Z.on){let e=this.el.stick,t=Z.id>=0,n=Z.x-Z.ox,r=Z.y-Z.oy;e.classList.toggle(`on`,t),e.style.cssText=t?`left:${Z.ox}px;top:${Z.oy}px;--x:${n}px;--y:${r}px;--r:52px`:`--r:52px`}let s=Math.min(2,devicePixelRatio);(this.w!==i||this.h!==a)&&(this.w=i,this.h=a,this.canvas.width=i*s,this.canvas.height=a*s);let c=this.ctx;c.setTransform(s,0,0,s,0,0),c.clearRect(0,0,i,a),c.textAlign=`center`,c.lineJoin=`round`;let l=17*X.settings.text;for(let e of this.pops){e.t+=t;let n=this.view.project(e.x,1.4+e.t*2.2,e.z),r=e.t/.6;c.globalAlpha=Math.max(0,1-r*r),c.font=`700 ${e.crit?l*1.5:l}px "Alegreya Sans", sans-serif`,c.lineWidth=3.5,c.strokeStyle=`#0d1a1c`,c.fillStyle=e.crit?`#ffd060`:`#efe3c6`,c.strokeText(e.text,n.x+e.jitter,n.y),c.fillText(e.text,n.x+e.jitter,n.y)}if(c.globalAlpha=1,this.pops=this.pops.filter(e=>e.t<.6),e.h.length>1)for(let t of e.h){if(t===n||t.st===2)continue;let e=this.view.heroPos(t.slot);if(!e)continue;let o=this.view.project(e.x,2.4,e.z),s=r.versus&&t.team!==n.team;o.x<-50||o.x>i+50||o.y<-20||o.y>a+20||(c.font=`500 ${l*.9}px "Alegreya Sans", sans-serif`,c.lineWidth=3,c.strokeStyle=`#0d1a1c`,c.fillStyle=ab[t.team%6],c.strokeText(t.name,o.x,o.y),c.fillText(t.name,o.x,o.y),(s||t.hp<t.max)&&(c.fillStyle=`#0d1a1c`,c.fillRect(o.x-25,o.y+5,50,6),c.fillStyle=s?`#c2385a`:`#8ff0c8`,c.fillRect(o.x-24,o.y+6,48*Math.max(0,t.hp/t.max),4)))}for(let t of e.f)this.marker(t.x,t.z,t.team>=0&&r.flames===`perTeam`?ab[t.team]:t.by===`enemy`||t.grab>0?`#ff5038`:`#ff9a4c`,t.by===`enemy`||t.grab>0,n,`flame`);e.boss&&this.marker(e.boss.x,e.boss.z,`#e05070`,!1,n,`boss`);for(let t of e.h)t.st===1&&t!==n&&this.marker(t.x,t.z,`#8ff0c8`,!0,n,`ally`);if(!r.versus&&o.grab>0){let e=this.view.project(o.x,3.2,o.z);c.strokeStyle=`#0d1a1c`,c.lineWidth=9,c.beginPath(),c.arc(e.x,e.y,20,0,7),c.stroke(),c.strokeStyle=`#ff5038`,c.lineWidth=5,c.beginPath(),c.arc(e.x,e.y,20,-Math.PI/2,-Math.PI/2+Math.PI*2*o.grab),c.stroke()}}marker(e,t,n,r,i,a){let o=this.view.project(e,.8,t),s=this.w,c=this.h,l=s<=900||c<=500,u=c>500,d=l&&u?44:70,f=l?u?175:95:130,p=l?u?190:60:165;if(o.front&&o.x>d-30&&o.x<s-d+30&&o.y>(l?f-45:40)&&o.y<c-50)return;let m=o.x-s/2,h=o.y-c/2;o.front||(m=-m,h=-h);let g=Math.min((s/2-d)/Math.abs(m||1),Math.max(24,h<0?c/2-f:c/2-p)/Math.abs(h||1)),_=s/2+m*g,v=c/2+h*g,y=Math.atan2(h,m),b=this.ctx,x=r?23+Math.sin(performance.now()/90)*3:21;b.save(),b.translate(_,v),b.fillStyle=`#0d1a1cdd`,b.beginPath(),b.arc(0,0,x,0,7),b.fill(),b.strokeStyle=b.fillStyle=n,b.lineWidth=3,b.stroke(),b.save(),b.rotate(y),b.beginPath(),b.moveTo(x+12,0),b.lineTo(x+3,-8),b.lineTo(x+3,8),b.fill(),b.restore(),b.beginPath(),a===`flame`?(b.moveTo(0,-12),b.bezierCurveTo(9,-3,8,9,0,10),b.bezierCurveTo(-8,9,-9,-1,0,-12)):a===`boss`?(b.moveTo(-10,8),b.lineTo(-10,-7),b.lineTo(-4,0),b.lineTo(0,-9),b.lineTo(4,0),b.lineTo(10,-7),b.lineTo(10,8)):(b.rect(-3,-9,6,18),b.rect(-9,-3,18,6)),b.fill(),b.font=`700 15px "Alegreya Sans", sans-serif`,b.lineWidth=3,b.strokeStyle=`#0d1a1c`;let S=`${Math.round(Math.hypot(e-i.x,t-i.z))} m`;b.strokeText(S,0,x+17),b.fillText(S,0,x+17),b.restore()}},u5=e=>document.querySelector(e),d5=u5(`#game`),f5=u5(`#ui`),p5=u5(`#hud`),m5=u5(`#over`),h5=new URLSearchParams,g5=!1,$,_5=null,v5=null,y5=0,b5=0,x5=null,S5=``,C5=0,w5=0,T5=0,E5=new tx;function e7(e,t){let n=document.activeElement,r=n&&e.contains(n)?n.dataset.do??(n.dataset.set||n.dataset.lobby||n.id):null,i=e.scrollTop,a=e.querySelector(`.modal`)?.scrollTop??0;e.innerHTML=t,e.scrollTop=i;let o=e.querySelector(`.modal`);o&&(o.scrollTop=a),r&&(e.querySelector(`[data-do="${r}"]`)??e.querySelector(`[data-set="${r}"],[data-lobby="${r}"],#${CSS.escape(r)}`))?.focus({preventScroll:!0})}function t7(){f5.className=[`title`,`story`,`play`].includes(Q.screen)?``:`plain`,e7(f5,Q.screen===`play`?``:i5()),n7(!0),document.body.dataset.playing=Q.screen===`play`&&!Q.modal?`1`:``}function n7(e=!1){let t=x5?.h[v5?.me??0],n=Q.screen===`play`&&!Q.modal&&t?.ch&&!x5?.over&&!$.flying,r=Q.modal?`m`+Q.modal:n?`c${t.lv}:${t.rr}:${t.ch.map(e=>e.id+e.level).join()}`:$?.flying&&Q.screen===`play`?`fly`:``;if(r!==S5||e){let e=r!==S5;S5=r,e&&(C5=performance.now());let i=Q.setup?Q.content.zones[v5?.map.zone??Q.setup.zone]:null;e7(m5,Q.modal?function(e){let t=(e,t=``)=>`<div class="scrim"><div class="panel modal ${t}" data-modal role="dialog" aria-modal="true">${e}</div></div>`;if(Q.modal===`install`)return t(`<h2>Install Turtle Sky</h2><ol><li>Tap the Share button in your browser.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol><p>It opens full screen from its own icon and plays without a connection.</p><p class="hint">The installed game keeps its own progress. It starts fresh, separate from this browser.</p><div class="row">${bx(`close`,`Close`,`primary`)}</div>`);if(Q.modal===`erase`)return t(`<h2>Erase all progress?</h2><p>This clears every run, hero, ember and upgrade in this browser. It cannot be undone.</p><div class="row">${bx(`close`,`Keep progress`,`primary`)}${bx(`erase`,`Erase progress`)}</div>`);if(Q.modal===`settings`)return t(`<header class="top"><button class="btn quiet" data-do="modal:pause" data-back>Back</button><h2>Settings</h2></header>${a5()}`,`wide`);if(Q.modal===`leave`)return t(`<h2>${e?`Leave this game?`:`End this run?`}</h2><p>${e?`An AI hero takes your place. You can rejoin with the same code.`:`You keep the embers you have earned so far.`}</p><div class="row">${bx(`modal:pause`,`Keep playing`,`primary`)}${bx(`quit`,e?`Leave game`:`End run`)}</div>`);if(Q.modal===`pause`)return t(`<h2>${e?`Menu`:`Paused`}</h2>${e?`<p class="hint">The game carries on while this is open.</p>`:``}<div class="stack">${bx(`resume`,`Resume`,`primary big`)}${bx(`modal:settings`,`Settings`)}${Q.mode===`practice`?`<div class="practice"><h3>Practice tools</h3>${bx(`cmd:boss`,`Call a guardian`,`small`)}${bx(`cmd:level`,`Gain a level`,`small`)}${bx(`cmd:ready`,`Refill abilities`,`small`)}${bx(`cmd:weather`,`Start weather`,`small`)}</div>`:``}${e?``:bx(`restart`,`Restart`)}${bx(Q.mode===`practice`?`quit`:`modal:leave`,e?`Leave game`:Q.mode===`practice`?`Leave practice`:`End run`)}</div>`);if(Q.modal===`result`&&Q.result){let n=Q.result,r=ie[Q.setup.mode],i=Q.content,a=i.zones[Q.setup.zone],o=r.versus?n.over.team<0?`A draw`:n.won?`Victory`:`Defeat`:n.won?`The flame is safe`:o5[n.over.reason]??`The run is over`,s=r.id===`campaign`&&n.won&&Q.setup.run<10,c=r.versus||n.snap.h.length>1;return t(`<p class="where">${r.id===`campaign`?`${a.name}, run ${Q.setup.run}`:r.name}</p><h2>${o}</h2>
      ${n.memory?`<blockquote class="memory">${vx(n.memory)}</blockquote>`:``}<div class="spirit">${n.lines.map(e=>`<p>${vx(e)}</p>`).join(``)}</div>
      <dl class="tally"><div><dt>Time</dt><dd>${yx(n.snap.t)}</dd></div><div><dt>Level</dt><dd>${n.me.lv}</dd></div><div><dt>Freed</dt><dd>${n.me.kills}</dd></div>${r.versus?``:`<div><dt>Score</dt><dd>${n.over.score.toLocaleString(`en`)}${n.best?` <small>best yet</small>`:``}</dd></div>`}<div><dt>Embers</dt><dd>+${n.embers}</dd></div></dl>
      ${c?`<table><thead><tr><th>Hero</th><th>Level</th><th>Freed</th><th>Damage</th></tr></thead><tbody>${n.snap.h.map(e=>`<tr class="${e.slot===n.me.slot?`me`:``}"><td><i style="background:${ab[e.team%6]}"></i>${vx(e.name)}</td><td>${e.lv}</td><td>${e.kills}</td><td>${e.dealt.toLocaleString(`en`)}</td></tr>`).join(``)}</tbody></table>`:``}
      ${n.unlocked?`<p class="unlock">${fx(n.unlocked)}<span><b>${i.heroes[n.unlocked].name}</b> has come to help. Choose them before your next run.</span></p>`:``}${n.opened.length?`<p class="unlock">${lx(`flame`,`#ff8a3c`)}<span>The way is open to ${n.opened.join(`, `)}.</span></p>`:``}
      <div class="row">${e?bx(`to-lobby`,`Back to room`,`primary big`):s?bx(`next`,`Start run ${Q.setup.run+1}`,`primary big`):bx(`restart`,n.won||r.versus?`Play again`:`Try again`,`primary big`)}${e?bx(`quit`,`Leave game`):bx(`to-menu`,r.id===`campaign`?`The shell`:`Menu`)}</div>`,`result`)}return``}(!!v5?.online):n?function(e,t){let n=Q.content;return`<div class="${t?`live`:`scrim soft`}"><div class="choices" data-modal role="dialog" aria-label="Choose an upgrade"><h2>Level ${e.lv}</h2><div class="cards3">${e.ch.map((t,r)=>{let i=``,a=``,o=``,s=t.id,c=``;if(t.kind===`weapon`){let e=n.weapons[t.id];i=e.name;let r=n.passives[e.evolve.passive];o=t.level===1?`New attack`:`Level ${t.level}`,a=t.level===1?e.text:e.countAt.includes(t.level)?`One more at a time, and more damage.`:`More damage, a little faster.`,c=`At level 5, ${r.name} evolves it`}else if(t.kind===`evolve`){let e=n.weapons[t.id];i=e.evolve.name,a=e.evolve.text,o=`${e.name} evolves`}else if(t.kind===`passive`){let r=n.passives[t.id];i=r.name,a=r.text,o=t.level===1?`New charm`:`Level ${t.level}`;let s=e.w.find(([e])=>n.weapons[e].evolve.passive===t.id);s&&(c=`Evolves your ${n.weapons[s[0]].name}`)}else t.kind===`heal`?(i=`A quiet breath`,a=`Recover a third of your health.`,o=`Rest`):(i=`Loose embers`,a=`Five embers to spend later.`,o=`Embers`);return`<button class="card ${t.kind}" data-do="pick:${r}"><kbd>${r+1}</kbd>${lx(s,t.kind===`passive`?`#efe3c6`:void 0)}<em>${o}</em><b>${i}</b><span>${a}</span>${c?`<small>${c}</small>`:``}</button>`}).join(``)}</div><div class="row">${bx(`reroll`,`Offer others (${e.rr} left) <kbd>R</kbd>`,`small`,e.rr<=0)}${t?`<span class="timer" id="cht"></span>`:``}</div></div></div>`}(t,!!v5?.online):r===`fly`&&i?`<div class="caption"><h2>${Q.setup&&ie[Q.setup.mode].versus?ie[Q.setup.mode].name:i.name}</h2><p>${Q.setup&&ie[Q.setup.mode].versus?ie[Q.setup.mode].text:i.intro}</p>${v5?.online?``:`<button class="btn small quiet" data-do="skip">Skip</button>`}</div>`:``),e&&Q.modal&&(g5||bb.active)&&m5.querySelector(`[data-modal] .btn.primary, [data-modal] button`)?.focus({preventScroll:!0}),n&&e&&_b.play(`hover`)}if(n&&v5?.online){let e=document.getElementById(`cht`);e&&(e.textContent=`${Math.ceil(t.cht)} s`)}}function r7(e,t=!0){t&&Q.screen!==e&&Q.screen!==`play`&&Q.back.push(Q.screen),e===`title`&&(Q.back=[]),Q.screen=e,Q.note=``,t7(),f5.scrollTop=0,g5&&(f5.querySelector(`.btn.primary:not(:disabled)`)??f5.querySelector(`main button:not(:disabled)`))?.focus({preventScroll:!0})}var i7=matchMedia(`(pointer: coarse)`).matches?`medium`:`high`,a7=()=>X.settings.picture===`auto`?i7:X.settings.picture;function o7(){let e=X.settings;document.documentElement.style.setProperty(`--text`,String(e.text)),document.body.dataset.calm=e.calm?`1`:``,$.shakeOn=e.shake,$.calm=e.calm,$.quality!==a7()&&($.resize(innerWidth,innerHeight,a7()),$.repaint()),_b.volumes()}async function s7(){try{let e=await fetch(tb,{cache:`no-store`});if(!e.ok)return;let t=await e.json();Q.content=k(t.overrides),Q.savedMaps=t.maps}catch{}}async function c7(e){if(Q.savedMaps.includes(e))try{let t=await(await fetch(nb(e),{cache:`no-store`})).json();return _e(t).length?void 0:t}catch{}}async function l7(){if(!y5){y5=1;try{await s7();let e=ie[Q.mode],t=Math.floor(Math.random()*1e9),n=Q.mode===`daily`?pe(xx()):null,r=e.versus||Q.mode===`practice`?i:fe(X),a=h5.get(`hero`)??X.hero;!r.includes(a)&&!h5.has(`hero`)&&(a=`fox`);let o=i.filter(e=>e!==a).sort(()=>Math.random()-.5),s=e.teams===`two`?Q.side*2:e.teams===`solo`?Q.side+2:Q.allies+1,c=Array.from({length:s},(t,n)=>({name:n?Q.content.heroes[o[n-1]].name:`You`,hero:n?o[n-1]:a,team:e.teams===`two`?n%2:e.teams===`solo`?n:0,bot:n>0,meta:X.meta})),l={mode:Q.mode,zone:Q.zone,run:Q.mode===`campaign`?Q.run:Q.mode===`practice`?3:1,seed:t,solo:!0,players:c,...n};Q.mode===`rush`&&(l.zone=2);let u=e.arenas?ce[Math.floor(Math.random()*ce.length)]:se(l.zone,l.run),d=await c7(u)??(e.arenas?ge(Q.content,u):void 0);d&&(l.map=d,e.arenas&&(l.zone=d.zone));let f=new T8(Q.content,l);if(h5.has(`bot`)&&(f.sim.heroes[0].bot=f.auto=!0),h5.has(`speed`)&&(f.speed=Number(h5.get(`speed`))),h5.has(`level`)){let e=f.sim.heroes[0];for(e.level=Number(h5.get(`level`)),e.pending=e.level-1,e.bot=!0;e.pending>0;)e.choices||f.sim.offer(e),f.sim.botPick(e);e.bot=h5.has(`bot`),e.xpNext=f.sim.need(e.level)}if(h5.has(`t`)){let e=f.sim.heroes[0],t=e.bot;e.bot=!0;let n=Number(h5.get(`t`));for(;f.sim.t<n&&!f.sim.over;)f.sim.step();e.bot=t,f.sim.events=[]}u7(f,l,Q.content,h5.has(`skip`))}finally{y5=0}}}function u7(e,t,n,r){v5=e,Q.setup=t,Q.content=n,Q.mode=t.mode,Q.modal=``,Q.result=null,b5=0,x5=null,$.me=e.me,$.isVersus=ie[t.mode].versus,$.load(e.map,n),_5=new l5(p5,$),p5.hidden=!0,e.paused=!0,e.onSnapshot=(t,n,r)=>{x5=t,$.push(t,n),$.events(r),_5?.events(r,e.me),t.over&&!b5&&(b5=performance.now(),function(e){let t=Q.setup,n=ie[t.mode],r=e.over,i=e.h[v5.me],a=n.versus?r.team===i.team:r.won,o=r.embers[v5.me]??0,s=Q.content.zones.map((e,t)=>ue(Q.content,X,t)),c=fe(X).length,l,u=!1;if(X.embers+=o,n.id===`campaign`&&a&&de(Q.content,X,t.zone,t.run)&&(X.cleared[t.zone]=Math.max(X.cleared[t.zone]??0,t.run),oe(t.run))){let e=le(Q.content,t.zone,t.run).id;X.bosses.includes(e)||X.bosses.push(e),l=Q.content.bosses[e].memory}let d=n.id===`daily`?`daily:`+xx():n.id;[`endless`,`daily`,`rush`].includes(n.id)&&r.score>(X.best[d]??0)&&(X.best[d]=r.score,u=!0),mb();let f=fe(X),p=e=>e[Math.floor(Math.random()*e.length)];Q.result={over:r,won:a,embers:o,memory:l,best:u,snap:e,me:i,unlocked:f.length>c?f.at(-1):void 0,opened:Q.content.zones.filter((e,t)=>!s[t]&&ue(Q.content,X,t)).map(e=>e.name),lines:n.versus?[a?`Well fought. The flame enjoyed that more than it should.`:`It is only a game to the flame. Try again.`]:a?t.mode===`campaign`&&t.zone===4&&t.run===10?be:[p(ve)]:[p(ye[r.reason]??ye.left)]},Q.modal=``,a||n.versus?$.showSpirit():$.defeat=!0,_b.setMood(`off`),_b.play(a?`win`:`lose`),setTimeout(()=>{b5&&(_b.play(`spirit`),Q.modal=`result`,p5.hidden=!0,t7())},r.reason===`left`?250:a?2600:1700)}(t))},e instanceof T8&&e.flush(),_b.setMood(`off`),$.onFlyDone=()=>{e.paused=!1,_5&&(p5.hidden=!1),t8(),_b.setMood(`run`),n7(!0),t7(),Q.modal===`pause`&&!e.online&&(e.paused=!0),t.mode===`campaign`&&t.zone===0&&t.run===1&&!X.cleared[0]&&function(){let e=v5,t=[`The flame gives light and strength. Fight near it.`,Z.on?`You attack by yourself. Drag anywhere to move.`:`You attack by yourself. Move, and aim with the mouse.`,`Dash through trouble. Special and ultimate hit hardest.`,`If a thief takes the flame, run them down.`],n=()=>{v5===e&&!x5?.over&&t.length&&(S5?setTimeout(n,500):(_5?.say(t.shift(),`spirit`),setTimeout(n,6500)))};setTimeout(n,2500)}()},$.flyIn(t.zone,r||X.settings.calm),Q.screen=`play`,t7()}function d7(e){v5?.leave(),_5=v5=null,p5.innerHTML=``,p5.hidden=!0,x5=null,b5=0,Q.modal=``,Q.result=null,$.clear(),$.onFlyDone=null,$.showOcean(),_b.setMood(`menu`),Q.back=[`title`],Q.screen=e,r7(e,!1)}function f7(){Q.screen!==`play`||b5||($.flying?v5?.online||$.skipFly():Q.modal?Q.modal===`settings`?(Q.modal=`pause`,t7()):p7():(Q.modal=`pause`,v5&&!v5.online&&(v5.paused=!0),t8(),t7()))}function p7(){Q.modal=``,v5&&(v5.paused=!1),t8(),t7()}E5.onLobby=e=>{Q.busy=!1,Q.lobby=e,Q.screen===`online`||Q.screen===`play`&&!e.playing&&!v5?r7(`lobby`):Q.screen===`play`&&!e.playing&&Q.modal===`result`||Q.screen===`lobby`&&t7()},E5.onStart=(e,t)=>{Q.lobby&&(Q.lobby.playing=!0),v5&&m7(),u7(e,t.setup,k(t.overrides),t.wait<1)},E5.onError=e=>{Q.busy=!1,Q.note=e,(Q.screen===`online`||Q.screen===`lobby`)&&t7()},E5.onClosed=()=>{Q.busy=!1;let e=Q.screen===`lobby`||!!v5?.online;Q.lobby=null,v5?.online?d7(`online`):Q.screen===`lobby`&&r7(`online`,!1),Q.note=e?`The connection was lost. Join again with the same code to return to your seat.`:`Could not reach the server.`,Q.screen===`online`&&(Q.code=tx.seat()?.code??Q.code,t7())};function m7(){_5=v5=null,p5.innerHTML=``,b5=0,x5=null}var h7=e=>{let t=Q.lobby;E5.send({t:`setup`,mode:t.mode,zone:t.zone,run:t.run,size:t.size,...e})},g7=()=>{Q.run=Math.min(10,(X.cleared[Q.zone]??0)+1)},_7={go:e=>{if(e===`map`){if(Q.mode=`campaign`,!X.seen.includes(`story`)){Q.story=0,r7(`story`);return}ue(Q.content,X,Q.zone)||(Q.zone=0),g7()}e===`heroes`&&(Q.viewHero=X.hero),e===`online`&&(Q.code||=tx.seat()?.code??``),r7(e)},back:()=>{Q.screen===`lobby`&&(E5.send({t:`leave`}),E5.close(),Q.lobby=null),r7(Q.back.pop()??`title`,!1)},story:e=>{e!==`skip`&&Q.story<3?(Q.story++,t7(),f5.querySelector(`.primary`)?.focus()):(X.seen.push(`story`),mb(),g7(),Q.screen=`title`,r7(`map`))},zone:e=>{let t=Number(e);(Q.screen!==`setup`||Q.mode===`practice`||ue(Q.content,X,t))&&(Q.zone=t,g7(),t7())},run:e=>{Q.run=Number(e),t7()},hero:e=>{Q.screen===`lobby`&&E5.send({t:`hero`,hero:e}),X.hero=e,mb(),t7()},view:e=>{Q.viewHero=e,t7()},choose:e=>{X.hero=e,mb(),t7()},allies:e=>{Q.allies=Math.max(0,Math.min(3,Q.allies+Number(e))),t7()},side:e=>{Q.side=Math.max(1,Math.min(Q.mode===`ffa`?4:3,Q.side+Number(e))),t7()},mode:e=>{Q.mode=e,e!==`practice`&&!ue(Q.content,X,Q.zone)&&(Q.zone=0),e!==`ffa`&&(Q.side=Math.min(3,Q.side)),r7(`setup`)},start:()=>void l7(),buy:e=>{_b.play(function(e){let t=l.find(t=>t.id===e),n=X.meta[e]??0,r=u(e,n);return n>=t.max||X.embers<r?!1:(X.embers-=r,X.meta[e]=n+1,mb(),!0)}(e)?`good`:`deny`),t7()},bind:e=>{Q.listening=e,t7()},keys:()=>{X.settings.keys=structuredClone(db),mb(),t7()},install:()=>{ox()===`ask`?sx().then(t7):(Q.modal=`install`,t7())},"ask-erase":()=>{Q.modal=`erase`,t7()},close:()=>{Q.modal=``,t7()},erase:()=>{(function(){let e=X.settings,t=X.name;Object.assign(X,pb(),{settings:e,name:t}),mb()})(),Q.modal=``,Q.zone=0,Q.run=1,r7(`title`)},pause:f7,resume:p7,modal:e=>{Q.modal=e,t7()},skip:()=>$.skipFly(),cmd:e=>{v5?.command(e),p7()},restart:()=>{m7(),l7()},next:()=>{Q.run=Q.setup.run+1,m7(),l7()},quit:()=>{v5?.online?d7(`title`):Q.mode===`practice`?d7(`setup`):(Q.modal=``,v5.paused=!1,v5.command(`giveup`),x5?.over||d7(`title`))},"to-menu":()=>{let e=Q.setup?.mode===`campaign`;e&&g7(),d7(e?`map`:`modes`)},"to-lobby":()=>{E5.send({t:`lobby`}),m7(),p5.hidden=!0,Q.modal=``,Q.result=null,$.clear(),$.showOcean(),_b.setMood(`menu`),Q.back=[`title`,`online`],Q.screen=`lobby`,E5.session=null,t7()},pick:e=>{Z.on&&performance.now()-C5<400||(v5?.pick(Number(e)),_b.play(`click`),t8())},reroll:()=>v5?.reroll(),create:()=>{Q.busy=!0,Q.note=``,t7(),E5.connect({t:`create`,name:X.name,hero:X.hero,meta:X.meta})},join:()=>{let e=Q.code.trim().toUpperCase();if(!/^[A-Z]{4}$/.test(e)){Q.note=`A room code is four letters.`,t7();return}Q.busy=!0,Q.note=``,t7();let t=tx.seat();E5.connect({t:`join`,code:e,name:X.name,hero:X.hero,meta:X.meta,key:t?.code===e?t.key:void 0})},size:e=>h7({size:Q.lobby.size+Number(e)*(ie[Q.lobby.mode].teams===`two`?2:1)}),team:()=>{let e=Q.lobby;E5.send({t:`team`,team:1-(e.members.find(t=>t.slot===e.you)?.team??0)})},begin:()=>E5.send({t:`start`})};function v7(e){let t=Q.listening;if(Q.listening=null,e!==`Escape`||t===`pause`){let n=X.settings.keys;for(let r of Object.keys(n))r!==t&&n[r].length>1&&(n[r]=n[r].filter(t=>t!==e));n[t]=[e],mb()}t7()}document.addEventListener(`click`,e=>{_b.wake();let t=e.target.closest(`[data-do]`);if(!t||t.getAttribute(`aria-disabled`)===`true`&&Q.screen!==`map`)return;let[n,...r]=t.dataset.do.split(`:`);_b.play(`click`),_7[n]?.(r.join(`:`))}),document.addEventListener(`pointerover`,e=>{let t=e.target.closest?.(`button:not(:disabled), .scute.open`);t&&!t.contains(e.relatedTarget)&&_b.play(`hover`)}),document.addEventListener(`input`,e=>{let t=e.target;t.id===`name`&&(X.name=t.value.trim().slice(0,14)||`Keeper`,mb()),t.id===`code`&&(Q.code=t.value);let n=t.dataset.set;if(n){X.settings[n]=t.type===`checkbox`?t.checked:t.type===`range`?Number(t.value):t.value;let e=t.parentElement?.querySelector(`output`);e&&(e.textContent=`${Math.round(Number(t.value)*100)}%`),mb(),o7()}t.dataset.lobby&&h7(t.dataset.lobby===`mode`?{mode:t.value,size:ie[t.value].versus?4:Math.max(2,Q.lobby.members.length)}:t.dataset.lobby===`zone`?{zone:Number(t.value),run:1}:{run:Number(t.value)})}),addEventListener(`keydown`,e=>{if(Q.listening){e.preventDefault(),e.stopImmediatePropagation(),v7(e.code);return}_b.wake(),g5=[`Tab`,`Enter`,`Escape`,`ArrowUp`,`ArrowDown`].includes(e.code)||g5;let t=e.target.matches(`input:not([type]), select`),n=e.target.closest?.(`.scute`);if(n&&(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),n.dispatchEvent(new MouseEvent(`click`,{bubbles:!0}))),t)e.code===`Enter`&&e.target.id===`code`&&_7.join(``);else if(Q.screen===`play`){if($.flying&&!v5?.online&&[`Space`,`Enter`,`Escape`].includes(e.code)){e.preventDefault(),e.stopImmediatePropagation(),$.skipFly();return}if(S5.startsWith(`c`)){let t=[`Digit1`,`Digit2`,`Digit3`].indexOf(e.code);if(t>=0)_7.pick(String(t)),e.preventDefault();else if(e.code===`KeyR`)v5?.reroll();else if(!v5?.online&&(e.code===`ArrowLeft`||e.code===`ArrowRight`)){let t=[...m5.querySelectorAll(`.card`)];t[(t.indexOf(document.activeElement)+(e.code===`ArrowLeft`?-1:1)+t.length)%t.length]?.focus(),e.preventDefault(),e.stopImmediatePropagation()}}}else e.code===`Escape`&&!e.repeat&&(Q.modal?_7.close(``):Q.screen!==`title`&&_7.back(``))},!0),addEventListener(`mousedown`,e=>{g5=!1,Q.listening&&(e.preventDefault(),e.stopPropagation(),v7(`Mouse`+e.button))},!0),document.addEventListener(`visibilitychange`,()=>{document.hidden&&v5&&!v5.online&&!Q.modal&&!$.flying&&!h5.has(`bot`)&&f7()}),addEventListener(`resize`,()=>$?.resize(innerWidth,innerHeight));var y7=performance.now();function b7(e){requestAnimationFrame(b7);let t=Math.min(.1,Math.max(.001,(e-y7)/1e3));if(y7=e,function(e){let t=navigator.getGamepads?.().find(e=>e?.connected);t&&(e&&function(e){let t=t=>e.buttons[t]?.pressed&&!Cb.has(t),n=t(12)||t(14)?-1:t(13)||t(15)?1:0,r=document.querySelector(`[data-modal]`)??document.querySelector(`#ui`);if(n){let e=[...r.querySelectorAll(`button:not(:disabled), input, select, [tabindex="0"]`)].filter(e=>e.offsetParent!==null||e instanceof SVGElement);e[(e.indexOf(document.activeElement)+n+e.length)%e.length]?.focus()}t(0)&&document.activeElement?.dispatchEvent(new MouseEvent(`click`,{bubbles:!0})),t(1)&&r.querySelector(`[data-back]`)?.click()}(t),t.buttons.forEach((t,n)=>{if(t.pressed&&!Cb.has(n)){bb.active=!0;let t=Sb[n];t===`pause`?n8?.():t&&!e&&xb.add(t)}t.pressed?Cb.add(n):Cb.delete(n)}),Math.hypot(t.axes[0]??0,t.axes[1]??0)>.3&&(bb.active=!0))}(Q.screen!==`play`||!!Q.modal||S5.startsWith(`c`)),v5&&Q.screen===`play`){let e=$.heroPos(v5.me)??{x:0,z:0};if(x5?.over||v5.update(t,()=>Q.modal||v5.online&&$.flying?{mx:0,mz:0,ax:e.x,az:e.z+1,dash:!1,special:!1,ult:!1}:function(e,t,n){let r=+!!e8(`right`)-!!e8(`left`),i=+!!e8(`down`)-!!e8(`up`),a=Math.hypot(r,i);a>1&&(r/=a,i/=a);let o=t(yb.x,yb.y),s=navigator.getGamepads?.().find(e=>e?.connected);if(s&&bb.active){let[t=0,n=0,a=0,c=0]=s.axes;Math.hypot(t,n)>.18&&(r=t,i=n);let l=Math.hypot(a,c)>.3?a:r,u=Math.hypot(a,c)>.3?c:i;o={x:e.x+l*9,z:e.z+u*9}}if(Z.on){if(Z.id>=0){let e=Z.x-Z.ox,t=Z.y-Z.oy,n=Math.hypot(e,t),a=n<7.8?0:Math.min(1,n/39)/n;r=e*a,i=t*a,a&&(Tb={x:e/n,z:t/n})}o=n()??{x:e.x+Tb.x*9,z:e.z+Tb.z*9}}let c=[...wb.values()],l={mx:r,mz:i,ax:o.x,az:o.z,dash:xb.has(`dash`)||e8(`dash`)||c.includes(`dash`),special:xb.has(`special`)||e8(`special`)||c.includes(`special`),ult:xb.has(`ult`)};return xb=new Set,l}(e,(e,t)=>$.pick(e,t),()=>$.target())),$.local=v5.local(),x5&&_5&&!p5.hidden&&_5.update(x5,t),x5&&!$.flying&&!x5.over){let e=x5.f[0];_b.danger=Math.min(1,x5.e.length/7/90+(e.by===`enemy`?.5:0)+x5.t/1500),_b.setMood(x5.boss?`boss`:`run`)}n7(),$.flying||document.hidden||h5.has(`t`)||(T5++,w5+=t,T5===240&&(w5/240>1/27&&X.settings.picture===`auto`&&i7!==`low`&&(i7=i7===`high`?`medium`:`low`,$.resize(innerWidth,innerHeight,i7)),T5=w5=0))}$.frame(t)}(async function(){try{$=new lb(d5)}catch{f5.innerHTML=`<main class="title"><h1 class="logo">Turtle Sky</h1><p class="lede">This browser cannot draw 3D graphics right now. Turn on hardware acceleration in its settings, or open the game in Chrome, Edge or Firefox.</p></main>`;return}if($.resize(innerWidth,innerHeight,a7()),o7(),$.showOcean(),function(e,t){{let t=e;Eb(matchMedia(`(pointer: coarse)`).matches);for(let e of[`touchstart`,`touchmove`])t.addEventListener(e,e=>e.preventDefault(),{passive:!1});document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`pointerdown`,e=>{if(e.pointerType!==`mouse`!==Z.on&&Eb(e.pointerType!==`mouse`),!Z.on)return;let n=e.target.closest?.(`[data-skill]`)?.dataset.skill;n?(xb.add(n),wb.set(e.pointerId,n)):e.target===t&&Z.id<0&&(Z.id=e.pointerId,Z.ox=Z.x=e.clientX,Z.oy=Z.y=e.clientY)},!0),document.addEventListener(`pointermove`,e=>{if(e.pointerId!==Z.id)return;Z.x=e.clientX,Z.y=e.clientY;let t=Z.x-Z.ox,n=Z.y-Z.oy,r=Math.hypot(t,n);r>52&&(Z.ox+=t*(1-52/r),Z.oy+=n*(1-52/r))});for(let e of[`pointerup`,`pointercancel`])document.addEventListener(e,e=>{wb.delete(e.pointerId),e.pointerId===Z.id&&(Z.id=-1)})}let n=(e,n=!1)=>{vb.add(e),bb.active=!1;for(let[r,i]of Object.entries(X.settings.keys))i.includes(e)&&!n&&(r===`pause`?t():xb.add(r))};addEventListener(`keydown`,e=>{e.target.matches?.(`input, textarea, select`)||([`Space`,`ArrowUp`,`ArrowDown`].includes(e.code)&&document.body.dataset.playing&&e.preventDefault(),Z.on&&Eb(!1),n(e.code,e.repeat))}),addEventListener(`keyup`,e=>vb.delete(e.code)),addEventListener(`blur`,()=>{t8(),Z.id=-1,wb.clear()}),e.addEventListener(`mousedown`,e=>n(`Mouse`+e.button)),addEventListener(`mouseup`,e=>vb.delete(`Mouse`+e.button)),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,e=>{yb.x=e.clientX,yb.y=e.clientY,yb.used=performance.now()})}(d5,f7),r8(f7),_b.setMood(`menu`),await Promise.all([s7(),ib()]),ue(Q.content,X,Q.zone)||(Q.zone=0),function(e){addEventListener(`beforeinstallprompt`,t=>{t.preventDefault(),rx=t,e()}),addEventListener(`appinstalled`,()=>{rx=null,e()}),ax()&&navigator.storage?.persist?.().catch(()=>{}),`serviceWorker`in navigator&&navigator.serviceWorker.register(eb(`sw.js`)).catch(()=>{})}(()=>{Q.screen===`title`&&t7()}),g7(),r7(`title`),requestAnimationFrame(b7),h5.has(`play`)&&(Q.mode=h5.get(`play`),ie[Q.mode]||(Q.mode=`campaign`),Q.zone=Math.min(12,Math.max(0,Number(h5.get(`zone`)??1)-1)),Q.run=Number(h5.get(`run`)??1),Q.allies=Number(h5.get(`allies`)??0),l7()),h5.has(`screen`)){let[e,t]=h5.get(`screen`).split(`:`);t&&(Q.mode=t),X.seen.push(`story`),r7(e)}})();