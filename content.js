// Fixed content for Ayra Maryam's app: surahs, quizzes, missions, project helper.
window.SURAHS = {
  78:["An-Naba","The News",40],79:["An-Nazi'at","Those Who Pull Out",46],80:["Abasa","He Frowned",42],
  81:["At-Takwir","The Folding Up",29],82:["Al-Infitar","The Splitting",19],83:["Al-Mutaffifin","Those Who Give Less",36],
  84:["Al-Inshiqaq","The Splitting Open",25],85:["Al-Buruj","The Big Stars",22],86:["At-Tariq","The Night Star",17],
  87:["Al-A'la","The Most High",19],88:["Al-Ghashiyah","The Overwhelming Day",26],89:["Al-Fajr","The Dawn",30],
  90:["Al-Balad","The City",20],91:["Ash-Shams","The Sun",15],92:["Al-Layl","The Night",21],
  93:["Ad-Duha","The Morning Light",11],94:["Ash-Sharh","The Opening Up",8],95:["At-Tin","The Fig",8],
  96:["Al-Alaq","The Clinging Clot",19],97:["Al-Qadr","The Night of Power",5],98:["Al-Bayyinah","The Clear Proof",8],
  99:["Az-Zalzalah","The Earthquake",8],100:["Al-Adiyat","The Running Horses",11],101:["Al-Qari'ah","The Striking Hour",11],
  102:["At-Takathur","Wanting More",8],103:["Al-Asr","Time",3],104:["Al-Humazah","The Backbiter",9],
  105:["Al-Fil","The Elephant",5],106:["Quraysh","Quraysh",4],107:["Al-Ma'un","Small Kindnesses",7],
  108:["Al-Kawthar","Abundance",3],109:["Al-Kafirun","The Disbelievers",6],110:["An-Nasr","The Help",3],
  111:["Al-Masad","The Palm Fibre",5],112:["Al-Ikhlas","Sincerity",4],113:["Al-Falaq","The Daybreak",5],114:["An-Nas","Mankind",6]
};

// Quiz banks: [question, [choices], index of right answer]
window.QUIZ = {
  "Maths": {emoji:"➗", q:[
    ["What is half of 18?",["6","9","8","12"],1],
    ["What is 1/3 of 12?",["3","6","4","9"],2],
    ["Which fraction is the same as 3/6?",["1/2","1/3","2/3","1/6"],0],
    ["An angle smaller than a right angle is called…",["obtuse","acute","straight","square"],1],
    ["An angle bigger than a right angle (but less than a straight line) is…",["acute","right","obtuse","round"],2],
    ["How many sides does a hexagon have?",["5","6","7","8"],1],
    ["How many minutes are in 1 hour?",["30","100","60","24"],2],
    ["Class starts at 8:00 and lasts 30 minutes. It ends at…",["8:15","8:30","9:00","8:45"],1],
    ["How many faces does a cube have?",["4","8","12","6"],3],
    ["Shapes that fit together with no gaps make a…",["tessellation","circle","graph","fraction"],0],
    ["How many lines of symmetry does a square have?",["1","2","4","0"],2],
    ["An ice-cream cone is shaped like a…",["cube","cone","cylinder","sphere"],1],
    ["36 ÷ 4 = ?",["8","9","7","6"],1],
    ["245 + 132 = ?",["377","367","387","357"],0],
    ["500 − 125 = ?",["385","375","425","365"],1],
    ["Which is the biggest fraction?",["1/8","1/4","1/2","1/3"],2]
  ], tables:true},
  "Science": {emoji:"🔬", q:[
    ["The very middle of the Earth is called the…",["crust","core","mantle","sky"],1],
    ["The outside layer of the Earth that we live on is the…",["crust","core","mantle","lava"],0],
    ["The layer between the crust and the core is the…",["ocean","mantle","cloud","magma"],1],
    ["Hot melted rock that comes OUT of a volcano is…",["magma","ice","lava","sand"],2],
    ["Hot melted rock UNDER the ground is called…",["magma","lava","soil","steam"],0],
    ["When the ground shakes suddenly, it is an…",["eclipse","earthquake","echo","island"],1],
    ["The place where a plant or animal lives is its…",["habitat","hobby","house","holiday"],0],
    ["A polar bear's habitat is…",["a hot desert","the cold, icy Arctic","a rainforest","a pond"],1],
    ["We can see things when light goes into our…",["ears","eyes","nose","hands"],1],
    ["Light travels in…",["circles","zig-zags","straight lines","spirals"],2],
    ["Which one is a light source?",["The Moon","A mirror","The Sun","A spoon"],2],
    ["A shadow forms when an object…",["blocks light","makes light","is wet","is cold"],0]
  ]},
  "Global Perspectives": {emoji:"🌍", q:[
    ["Fair trade means farmers get…",["nothing","a fair price for their work","only sweets","more homework"],1],
    ["Which one is a NEED?",["A new toy","Clean water","A video game","Sweets"],1],
    ["Which one is a WANT?",["Food","A home","A new toy","Clean air"],2],
    ["The Fairtrade mark on a packet tells us…",["it is free","farmers were treated fairly","it is very old","it is spicy"],1],
    ["Fair trade money can help farmers' children…",["go to school","stay up late","skip lunch","work all day"],0],
    ["An age-friendly community is…",["only for children","easy and safe for older people","very noisy","far away"],1],
    ["A kind way to help an older person is…",["run past them","help carry their bags","talk loudly","ignore them"],1],
    ["Older people can teach us…",["nothing","stories and wisdom from their life","only games","how to shout"],1],
    ["Which product often has a Fairtrade label?",["Chocolate","Rain","Sand","Clouds"],0],
    ["Is it fair if a farmer works hard but gets very little money?",["Yes","No"],1]
  ]},
  "Islamic Education": {emoji:"🕌", q:[
    ["Umar (RA) was the ___ Khalifah of Islam.",["first","second","third","fourth"],1],
    ["Umar (RA) was called Al-Faruq, which means…",["the one who tells right from wrong","the fast runner","the tall one","the rich one"],0],
    ["We enter the masjid with our ___ foot first.",["left","right"],1],
    ["We leave the masjid with our ___ foot first.",["left","right"],0],
    ["'Allahumma-ftah li abwaba rahmatik' means: O Allah, open for me the doors of Your…",["house","mercy","garden","school"],1],
    ["We say this dua when we…",["enter the masjid","leave the masjid","eat food","sleep"],0],
    ["'Allahumma inni as'aluka min fadlik' is said when we…",["enter the masjid","leave the masjid","wake up","sneeze"],1],
    ["The story of the Men in the Cave is in Surah…",["Al-Fatiha","Al-Kahf","Al-Ikhlas","An-Nas"],1],
    ["The young men in the cave slept for about…",["3 days","30 years","309 years","1 night"],2],
    ["The lesson of the Owner of the Two Gardens is…",["be proud of your things","be thankful to Allah and not proud","never plant trees","eat lots of fruit"],1],
    ["Al-Awwal means…",["The First","The Last","The Kind","The Strong"],0],
    ["Al-Akhir means…",["The First","The Last","The Light","The Creator"],1],
    ["We read the Tashahhud while…",["standing","bowing","sitting in Salah","walking"],2]
  ]},
  "English": {emoji:"📚", q:[
    ["big → bigger → ?",["biggest","more big","bigest","bigger"],0],
    ["happy → happier → ?",["happyest","happiest","most happy","happier"],1],
    ["good → ? → best",["gooder","better","more good","goodest"],1],
    ["I ___ brush my teeth before bed. (every single night)",["never","always","sometimes","rarely"],1],
    ["Which word is an adverb of frequency?",["quickly","sometimes","happy","table"],1],
    ["___ I go to the washroom, please?",["May","Must","Will","Did"],0],
    ["I was tired, ___ I went to sleep.",["but","so","before","because"],1],
    ["I wash my hands ___ I eat.",["after","so","before","but"],2],
    ["Yesterday I ___ to the park.",["go","goes","went","going"],2],
    ["Past tense of 'swim' is…",["swimmed","swam","swum","swims"],1],
    ["There isn't ___ milk left.",["many","much","a few","each"],1],
    ["How ___ apples are in the basket?",["much","many","lot","any"],1],
    ["___ is at the door. I don't know who!",["Nobody","Someone","Everything","Anywhere"],1]
  ]},
  "Kannada": {emoji:"ಕ", q:[], gen:"QUIZ_KN"},
  "Arabic": {emoji:"ع", q:[], gen:"QUIZ_AR"},
  "Qur'an": {emoji:"📖", q:[
    ["Which surah comes after Surah Al-Balad?",["Al-Layl","Ash-Shams","Ad-Duha","Al-Fajr"],1],
    ["Which surah comes after Surah Ash-Shams?",["Al-Layl","Al-Balad","Ad-Duha","At-Tin"],0],
    ["Which surah comes just before Surah Al-Balad?",["Al-Fajr","Ash-Shams","Al-Layl","Al-Buruj"],0],
    ["Al-Balad means…",["The Sun","The City","The Night","The Dawn"],1],
    ["Ash-Shams means…",["The Moon","The Sun","The Stars","The Sky"],1],
    ["Al-Layl means…",["The Night","The Day","The City","The Morning"],0],
    ["Al-Fajr means…",["The Dawn","The Night","The Fig","Time"],0],
    ["Ad-Duha means…",["The Morning Light","The Night Star","The City","The Fig"],0],
    ["Al-Buruj means…",["The Big Stars","The Earthquake","The Elephant","The Help"],0],
    ["How many ayahs are in Surah Ash-Shams?",["15","20","11","21"],0]
  ]}
};

// Big Sister missions with Yusuf (always with Mama nearby)
window.MISSIONS = [
  "Play peek-a-boo with Yusuf 🙈",
  "Sing a nasheed to Yusuf 🎵",
  "Read Yusuf a picture book 📕",
  "Hold Yusuf's hands while he stands, with Mama watching 🧍",
  "Show Yusuf 3 colourful toys and say their names 🧸",
  "Make funny animal sounds for Yusuf 🐮",
  "Clap a rhythm and see if Yusuf copies 👏",
  "Say Bismillah with Yusuf before his food 🍽️",
  "Tell Yusuf about your day at school 🏫",
  "Push a soft toy car slowly to Yusuf 🚗",
  "Give Yusuf a big gentle hug and say 'I love you' 🤗",
  "Teach Yusuf to wave bye-bye 👋",
  "Point to your eyes, nose and mouth for Yusuf 👀"
];

// Daily star chart
window.DAILY = [
  {k:"fajr",l:"Fajr",e:"🌅"},{k:"dhuhr",l:"Dhuhr",e:"☀️"},{k:"asr",l:"Asr",e:"🌤️"},
  {k:"maghrib",l:"Maghrib",e:"🌇"},{k:"isha",l:"Isha",e:"🌙"},
  {k:"hifdh",l:"Hifdh practice",e:"📖"},{k:"quran",l:"Qur'an reading",e:"🕋"},
  {k:"homework",l:"Homework",e:"✏️"},
  {k:"home",l:"Came home before Maghrib",e:"🏡"}
];

// Tidy & ready checklist (each gives a star)
window.TIDY = [
  {k:"uniform",l:"Uniform ready for tomorrow",e:"👗"},{k:"bag",l:"Pack my bag (timetable)",e:"🎒"},
  {k:"pencil",l:"Pencil box ready",e:"✏️"},{k:"shoes",l:"Shoes in their place",e:"👟"},
  {k:"chappal",l:"Chappals in their place",e:"🩴"},{k:"wash",l:"Clothes in the wash basket",e:"🧺"},
  {k:"bedsheet",l:"Folded my bedsheet",e:"🛏️"},{k:"bath",l:"Bath time",e:"🛁"},{k:"brushAM",l:"Brush (morning)",e:"🪥"},{k:"brushPM",l:"Brush (night)",e:"🪥"}
];

// Healthy habits (each gives a star)
window.HEALTH = [
  {k:"sleep",l:"Went to bed by 8:30 last night",e:"😴"},
  {k:"juice",l:"Dry-fruit juice in the morning",e:"🥤"},
  {k:"water1",l:"Finished my school water bottle",e:"💧"},
  {k:"water2",l:"Bonus: drank more than 1 bottle!",e:"🌊"}
];

// Extra things for Yusuf (each gives a heart)
window.YUSUF = [["🎵","Sang a nasheed to Yusuf"],["😂","Made Yusuf laugh"],["📕","Read to Yusuf"],["🥄","Helped Mama feed Yusuf"],["👀","Watched Yusuf for Mama"],["🧸","Played with Yusuf"],["🧹","Picked up small things from the floor so Yusuf can't put them in his mouth"]];

// Help Mama (each gives a cake)
window.MAMA = [["🍽️","Helped set the table"],["🥣","Cleared my plate"],["🧽","Cleaned up any food I dropped after eating"],["🛏️","Made my bed"],["🧸","Put my toys away"],["🍳","Helped in the kitchen"],["🤲","Brought things for Mama"]];

window.BADGES = [
  {id:"s10",e:"🌟",n:"Shining Start",d:"Earn 10 stars",t:s=>s.stars>=10},
  {id:"s50",e:"💫",n:"Star Collector",d:"Earn 50 stars",t:s=>s.stars>=50},
  {id:"s150",e:"🏆",n:"Super Star",d:"Earn 150 stars",t:s=>s.stars>=150},
  {id:"salah5",e:"🕌",n:"Salah Star",d:"All 5 prayers in one day",t:s=>s._salahFull>=1},
  {id:"salah7",e:"🌙",n:"Salah Champion",d:"All 5 prayers on 7 days",t:s=>s._salahFull>=7},
  {id:"hifdh5",e:"📖",n:"Hifdh Hero",d:"Learn 5 lines",t:s=>s._chunksDone>=5},
  {id:"hifdh15",e:"🌸",n:"Qur'an Heart",d:"Learn 15 lines",t:s=>s._chunksDone>=15},
  {id:"read7",e:"🕋",n:"Reading Streak",d:"Read Qur'an 7 days",t:s=>s._readDays>=7},
  {id:"quiz5",e:"🧠",n:"Quiz Whiz",d:"Finish 5 quizzes",t:s=>(s.quiz.played||0)>=5},
  {id:"bag5",e:"🎒",n:"Ready Girl",d:"Pack your bag 5 times",t:s=>s._bagDays>=5},
  {id:"sis",e:"👑",n:"Super Sister",d:"Help Yusuf on 5 days in a week",t:s=>s._weekMissions>=5},
  {id:"heart20",e:"💖",n:"Heart of Gold",d:"Collect 20 hearts for Yusuf",t:s=>(s.hearts||0)>=20},
  {id:"rain5",e:"🌈",n:"Rainbow Girl",d:"Learn 5 bonus lines",t:s=>(s.rainbows||0)>=5},
  {id:"cake20",e:"🎂",n:"Mama's Helper",d:"Collect 20 cakes",t:s=>(s.cakes||0)>=20}
];

// GP project helper: Journey of a Fair-Trade Product
window.FAIRTRADE = {
  steps: [
    "Choose your product",
    "Find out where it grows (find it on a map)",
    "Draw the journey in 6 or 7 steps with arrows",
    "Write one short sentence for each step",
    "Add 3 fair-trade facts",
    "Draw the Fairtrade logo",
    "Colour it neatly and add a title",
    "Practise telling Mama about your project"
  ],
  facts: [
    "Farmers get a fair price for their crops.",
    "Workers are safe and treated kindly.",
    "Farmers' children go to school instead of working.",
    "Extra Fairtrade money helps the village build wells, schools and clinics.",
    "The Fairtrade mark on a packet shows it was traded fairly.",
    "Our Prophet ﷺ was called Al-Amin because he was an honest trader."
  ],
  products: {
    "Chocolate 🍫": ["A cocoa farmer in Ghana grows cocoa trees.","Big cocoa pods are cut and the beans are taken out.","The beans dry in the hot sun.","Sacks of beans travel across the sea by ship.","A factory roasts the beans and makes chocolate.","The chocolate is packed and sent to shops.","Ayra Maryam buys a bar with the Fairtrade mark!"],
    "Coffee from Coorg ☕": ["A farmer grows coffee plants in the hills of Coorg.","Red coffee cherries are picked by hand.","The cherries dry in the sun and the beans come out.","A truck takes the beans to a factory.","The beans are roasted and ground.","The coffee is packed and sold in shops.","A family enjoys a warm cup of coffee."],
    "Tea from Assam 🍵": ["Workers pick two leaves and a bud from tea bushes in Assam.","The leaves are spread out to go soft.","The leaves are rolled.","The leaves are dried until they turn dark.","The tea is packed in boxes.","The tea is sent to shops.","Mama makes a cup of tea!"],
    "Bananas 🍌": ["A farmer grows banana plants.","Green bananas are cut in big bunches.","They are washed and packed in boxes.","Trucks and ships carry them far away.","They ripen and turn yellow.","Shops sell them.","Ayra Maryam eats a healthy banana snack!"],
    "Cotton T-shirt 👕": ["A farmer grows cotton plants.","Fluffy white cotton is picked.","The cotton is spun into thread.","The thread is woven into cloth.","The cloth is dyed a bright colour.","Workers sew it into a T-shirt.","Ayra Maryam wears a fair-trade T-shirt!"]
  }
};

// Qur'an Word of the Day: common Qur'an words (Arabic, sound, meaning, where to spot it)
window.WORDS = [
  ["اللّٰه","Allah","Allah, our Creator",""],["رَبّ","Rabb","Lord, the One who takes care of us","Surah Al-Fatiha: Rabbil 'alamin"],
  ["رَحْمٰن","Ar-Rahman","The Most Kind","Bismillahir-Rahmanir-Rahim"],["رَحِيم","Ar-Rahim","The Most Merciful","Bismillahir-Rahmanir-Rahim"],
  ["حَمْد","Hamd","Praise","Al-hamdu lillah"],["يَوْم","Yawm","Day",""],["دِين","Din","Religion, way of life","Surah Al-Fatiha: Yawmid-din"],
  ["صِرَاط","Sirat","Path","Surah Al-Fatiha: As-siratal mustaqim"],["بَلَد","Balad","City","Surah Al-Balad, ayah 1"],
  ["شَمْس","Shams","Sun","Surah Ash-Shams, ayah 1"],["قَمَر","Qamar","Moon","Surah Ash-Shams, ayah 2"],["لَيْل","Layl","Night","Surah Al-Layl, ayah 1"],
  ["نَهَار","Nahar","Daytime","Surah Ash-Shams, ayah 3"],["فَجْر","Fajr","Dawn","Surah Al-Fajr, ayah 1"],["ضُحَى","Duha","Morning light","Surah Ad-Duha, ayah 1"],
  ["سَمَاء","Sama'","Sky","Surah Ash-Shams, ayah 5"],["أَرْض","Ard","Earth, land","Surah Ash-Shams, ayah 6"],["نَفْس","Nafs","Soul, self","Surah Ash-Shams, ayah 7"],
  ["نَاس","Nas","People","Surah An-Nas"],["كِتَاب","Kitab","Book",""],["رَسُول","Rasul","Messenger",""],["نَبِيّ","Nabi","Prophet",""],
  ["قَلْب","Qalb","Heart",""],["عِلْم","'Ilm","Knowledge",""],["نُور","Nur","Light",""],["صَلَاة","Salah","Prayer",""],
  ["رَحْمَة","Rahmah","Mercy",""],["جَنَّة","Jannah","Garden, Paradise",""],["حَقّ","Haqq","Truth",""],["خَيْر","Khayr","Good",""],
  ["أَجْر","Ajr","Reward",""],["مَاء","Ma'","Water",""],["بَيْت","Bayt","House",""],["سَبِيل","Sabil","Way",""],
  ["قَالَ","Qala","He said",""],["قُلْ","Qul","Say!","Surah Al-Ikhlas: Qul huwallahu ahad"],["أَحَد","Ahad","One","Surah Al-Ikhlas, ayah 1"],
  ["هُوَ","Huwa","He",""],["نَحْنُ","Nahnu","We",""],["أَنْتَ","Anta","You",""],["كُلّ","Kull","All, every",""],["شَيْء","Shay'","Thing",""],
  ["مِنْ","Min","From",""],["فِي","Fi","In",""],["عَلَى","'Ala","On",""],["إِلَى","Ila","To",""],["لَا","La","No",""],
  ["عَلِيم","'Alim","All-Knowing",""],["حَكِيم","Hakim","All-Wise",""],["غَفُور","Ghafur","Most Forgiving",""],["سَمِيع","Sami'","All-Hearing",""],
  ["بَصِير","Basir","All-Seeing",""],["قَدِير","Qadir","All-Powerful",""],["خَلَقَ","Khalaqa","He created","Surah Al-Alaq, ayah 1"],
  ["اِقْرَأْ","Iqra'","Read!","Surah Al-Alaq, ayah 1"],["هُدًى","Huda","Guidance",""],["أُمّ","Umm","Mother",""],["أَب","Ab","Father",""],
  ["عَبْد","'Abd","Servant (of Allah)",""],["سَلَام","Salam","Peace","As-salamu 'alaikum"]
];

// Islamic Education corner (follow how your teacher shows you)
window.IE = {
  wudu: [
    ["💭","Make the intention in your heart and say Bismillah."],
    ["🙌","Wash both hands up to the wrists, 3 times."],
    ["💧","Rinse your mouth, 3 times."],
    ["👃","Rinse your nose gently, 3 times."],
    ["🙂","Wash your whole face, 3 times."],
    ["💪","Wash your right arm up to the elbow 3 times, then the left arm 3 times."],
    ["🧕","Wipe over your head once with wet hands."],
    ["👂","Wipe your ears, inside and behind."],
    ["🦶","Wash your right foot up to the ankle 3 times, then the left foot 3 times."],
    ["🤲","Say: Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh."]
  ],
  salah: [
    ["🧭","Face the Qiblah and make the intention in your heart."],
    ["🙌","Raise your hands and say: Allahu Akbar."],
    ["🧍","Stand and recite Surah Al-Fatiha, then another surah you know."],
    ["🙇","Ruku (bow): say Subhana Rabbiyal 'Azim, 3 times."],
    ["🧍","Stand up: say Sami' Allahu liman hamidah, Rabbana lakal hamd."],
    ["🛐","Sujood: say Subhana Rabbiyal A'la, 3 times."],
    ["🧎","Sit for a moment, then do the second sujood."],
    ["🔁","That is 1 rak'ah! Stand up for the next one."],
    ["🧎","After 2 rak'ahs, sit and read the Tashahhud."],
    ["🌸","In the last sitting, read Tashahhud and Durood Ibrahim."],
    ["👋","Turn your face right, then left: As-salamu 'alaikum wa rahmatullah."]
  ],
  rakahs: [["Fajr",2],["Dhuhr",4],["Asr",4],["Maghrib",3],["Isha",4]],
  duas: [
    ["Tashahhud (Dua 20, 21)","At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu 'alaika ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu 'alaina wa 'ala 'ibadillahis-salihin. Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.","All greetings, prayers and good things are for Allah. Peace be on you, O Prophet, and Allah's mercy and blessings. Peace be on us and on Allah's good servants. I bear witness that there is no god but Allah, and that Muhammad is His servant and messenger."],
    ["Durood Ibrahim (Dua 23)","Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallaita 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid. Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibrahima wa 'ala ali Ibrahim, innaka Hamidun Majid.","O Allah, send blessings on Muhammad and his family, as You sent blessings on Ibrahim and his family. You are Praised and Glorious."],
    ["Entering the masjid (right foot first)","Allahumma-ftah li abwaba rahmatik.","O Allah, open for me the doors of Your mercy."],
    ["Leaving the masjid (left foot first)","Allahumma inni as'aluka min fadlik.","O Allah, I ask You for Your bounty."]
  ],
  lessons: [
    ["Umar (RA)","He became Muslim after hearing the Qur'an and was the second Khalifah. He was called Al-Faruq because he knew right from wrong, and he was very fair to people."],
    ["Adab of the Masjid","Enter with the right foot and say the dua. Be calm and quiet, keep it clean, and leave with the left foot."],
    ["The Men in the Cave","Young believers hid in a cave to keep their faith. Allah made them sleep for 309 years and kept them safe. (Surah Al-Kahf)"],
    ["The Owner of the Two Gardens","A man with two beautiful gardens became proud and forgot Allah, and his gardens were destroyed. Be thankful and say MashaAllah. (Surah Al-Kahf)"],
    ["Prophet Musa and Harun (AS)","Allah kept baby Musa safe in a basket on the river. Later Musa and his brother Harun told Fir'awn to believe in Allah."],
    ["Names of Allah","Al-'Azim (The Great), Al-Khaliq (The Creator), Al-Hayy (The Ever-Living), Al-Awwal (The First), Al-Akhir (The Last)."]
  ]
};
