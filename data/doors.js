// Doors by topic for each course. notes = indexes into the course's notes list.
// kw = words (accents and apostrophes ignored) that place a question or flashcard in the door.
// Essential-surah items and "Exam practice" items (Must Knows, definitions, written answers, anything unmatched) are placed by code.
window.YOK=window.YOK||{};
YOK.doors={
fiqh:[
 {id:'d1',ico:'📚',t:'What is fiqh, and the four Imams',notes:[0,1],kw:'fiqh|madhhab|four imams|abu hanifah|imam malik|shafii|ibn hanbal|hanafi|maliki|hanbali|taqlid|ijtihad|usul|mujtahid|ijma|qiyas|sharia'},
 {id:'d2',ico:'💧',t:'Purification (ṭahārah)',notes:[2],kw:'tahara|purif|wudu|ablution|ghusl|najas|impur|water|tayammum|istinja|miswak|siwak|khuff|wiping|urine|filth|dry ablution|pure'},
 {id:'d3',ico:'🌙',t:'Menses, nifās and istiḥāḍah',notes:[3,19],kw:'menstru|haid|nifas|postnatal|istihadah|period|bleeding|lochia|menses'},
 {id:'d4',ico:'🕌',t:'Prayer times and the adhan',notes:[4,16],kw:'prayer times|time of|fajr|dhuhr|zuhr|asr|maghrib|isha|adhan|iqamah|qiblah|prerequisite|condition|awrah|dawn|sunrise|shadow|muadhdhin|muadhin|weather|call to prayer'},
 {id:'d5',ico:'🧎',t:'How to pray: pillars and sunan',notes:[5],kw:'pillar|rukn|arkan|sunan|takbir|ruku|bowing|sujud|tashahhud|opening supplication|istiftah|fatihah|jalsah|wajib|obligatory act|rakah|salams|allahu akbar|right hand|standing|bismillah|niyyah|womens prayer|sitting|recit'},
 {id:'d6',ico:'🌟',t:'After the prayer, and voluntary prayers',notes:[6,7,17],kw:'dhikr|after the prayer|tasbih|rawatib|nafl|nawafil|witr|qunut|tahajjud|night prayer|duha|tahiyyat|istikharah|tarawih|prayer of need|voluntary|supererogatory|praise'},
 {id:'d7',ico:'☁️',t:'Eclipse, rain, prostrations and forgetfulness',notes:[8,18],kw:'eclipse|kusuf|khusuf|rain|istisqa|forget|sahw|tilawah|recitation prostration|prostration of|shukr|gratitude prostration'},
 {id:'d8',ico:'🤝',t:'Congregation, the imam and the masjid',notes:[9,13],kw:'congregation|jamaah|imam|masjid|mosque|sutrah|sutra|row|straight|friday|jumuah|latecomer|masbuq|follow'},
 {id:'d9',ico:'🧳',t:'What invalidates the prayer, and missed, sick, fear and travel prayers',notes:[10,14,15],kw:'invalidat|nullif|break the prayer|disliked|makruh|allowed in prayer|missed|qada|make up|sick|illness|fear|khawf|travel|qasr|shorten|combin|musafir|traveler'},
 {id:'d10',ico:'📖',t:'Essential surahs for Fiqh',notes:[12],surah:1},
 {id:'d11',ico:'🎯',t:'Exam practice',notes:[11,20],exam:1}
],
aqeedah:[
 {id:'d1',mt:'Matn 1-17',ico:'📚',t:'Foundations of ʿaqīdah and how to study the Matn',notes:[0,11],kw:'aqidah|aqeedah|creed|tahawi|tahawiyyah|ahl al-sunnah|sunnah and the jama|sharia|matn 1\\b|matn [1-9]\\b|matn [1-3][0-9]\\b|salaf|study'},
 {id:'d2',mt:'Matn 18-39, 52-56, 72-74',ico:'✨',t:"Allah's attributes and eternal life",notes:[1,12],kw:'attribute|asma|sifat|tawhid|rububiyyah|uluhiyyah|ever-living|eternal|likeness|tashbih|tatil|negation|likening|matn 5[2-6]|matn 7[2-4]|matn 7[5-6]|oneness|uniqueness|directions|names|perceived|never die|point of creation|origination|muhyi|ordained all things|nothing like him|without fear'},
 {id:'d3',mt:'Matn 85-119',ico:'⚖️',t:'Qadar (the decree): extremes and the middle path',notes:[2,14],kw:'qadar|decree|qadariyyah|jabriyyah|predestin|free will|matn 8[5-9]|matn 90|matn 9[1-9]|matn 1[01][0-9]|fortunate|wretched|knowledge before|endings'},
 {id:'d4',mt:'Matn 40-43',ico:'🌍',t:'The Prophet ﷺ and the universality of his message',notes:[3,10,15],kw:'prophet|messenger|universal|nabi|rasul|khatam|seal|farewell|heraclius|fitrah|all of mankind|all people|race|sent to|claim to prophecy|whims'},
 {id:'d5',mt:'Matn 44-71',ico:'📜',t:"The Qur'an, and seeing Allah in the Hereafter",notes:[4],kw:"quran|word of allah|created|speech|seeing allah|vision|matn 4[4-9]|matn 5[01]|matn 57|matn 5[89]|matn 6|matn 69|matn 7[01]|beatific|mihnah|word of a human|nazirah"},
 {id:'d6',mt:'Matn 75-81',ico:'🌌',t:'Transcendence, the Isrāʾ and Miʿrāj',notes:[5],kw:"isra|miraj|mi'raj|night journey|ascension|transcend|above|buraq|matn 7[7-9]|matn 8[01]"},
 {id:'d7',mt:'Matn 82-84',ico:'🌊',t:'The Pool, intercession, sins and the covenant',notes:[6,13],kw:'pool|hawd|intercession|shafaah|covenant|mithaq|sin|fire|major sin|matn 8[2-4]|abode|enter paradise'},
 {id:'d8',ico:'📖',t:'Essential surahs for Aqeedah',notes:[9],surah:1},
 {id:'d9',mt:'Whole course',ico:'🎯',t:'Exam practice',notes:[7,8],exam:1}
],
hadith:[
 {id:'d1',ico:'📚',t:'Hadith sciences, and al-Nawawi and Ibn Rajab',notes:[0,1,14],kw:'mutawatir|mashhur|aziz|gharib|ahad|sahih|hasan|daif|isnad|sanad|matn|narrator|grading|sciences|nawawi|ibn rajab|forty|arbaun|jami al-ulum|classif|authentic|fabricated|mawdu'},
 {id:'d2',ico:'🎯',t:'Hadith 1: Actions are by intentions',notes:[2],kw:'hadith 1\\b|intention|niyyah|niyyat|hijrah|migrat|umm qays'},
 {id:'d3',ico:'🕊️',t:'Hadiths 2–3: Jibrīl and the five pillars',notes:[3],kw:'hadith 2\\b|hadith 3\\b|jibril|jibreel|gabriel|the hour|day of judgment|stages|five pillars|iman|ihsan|pillars of islam|signs of the hour|built upon five|hadith 2-3'},
 {id:'d4',ico:'🔮',t:'Hadiths 4–6: the decree, innovation, the clear and the doubtful',notes:[4,5],kw:'hadith 4\\b|hadith 5\\b|hadith 6\\b|decree|womb|final deeds|angel|innovation|bidah|rejected|clear and the doubtful|halal is clear|doubtful|hadith 5-6'},
 {id:'d5',ico:'🤲',t:'Hadiths 7–8: nasīḥah, and the sanctity of life and property',notes:[6,7],kw:'hadith 7\\b|hadith 8\\b|nasihah|sincere advice|sincerity|sanctity of life|property|fight the people|hadith 7-8|naseehah'},
 {id:'d6',ico:'🍎',t:'Hadiths 9–12: commands, pure provision, doubt',notes:[8,9,18],kw:'hadith 9\\b|hadith 1[0-2]\\b|what i have forbidden|forbade|pure provision|tayyib|pure and accepts|leave that which|what does not concern|doubt|hadith 9-10|hadith 11-12'},
 {id:'d7',ico:'❤️',t:'Hadiths 13–14: love for your brother, sanctity of a Muslim',notes:[10,11],kw:'hadith 13\\b|hadith 14\\b|love for your brother|love for himself|blood of a muslim|three reasons|spill|hadith 13-14|apostate|life for a life|envy|hasad|ghibtah|blessing|maqasid|five objectives'},
 {id:'d8',ico:'🗣️',t:'Hadiths 15–16: speech, neighbours, guests and anger',notes:[12,15,17,20],kw:'hadith 15\\b|hadith 16\\b|speak good|remain silent|neighbour|neighbor|guest|anger|do not become angry|hadith 15-16'},
 {id:'d9',ico:'📖',t:'Essential surahs for Hadith',notes:[16],surah:1},
 {id:'d10',ico:'🎯',t:'Exam practice',notes:[13,19],exam:1}
],
quran:[
 {id:'d1',ico:'📚',t:"The Qur'an: definition and names",notes:[0,11],kw:'definition|names of the quran|furqan|kitab|dhikr|noor|speech of allah|word of allah|uncreated|quran means|root|intention for studying|study the quran|teacher|hadith qudsi|created speech|benefit of studying|sciences of the quran'},
 {id:'d2',ico:'☁️',t:'Waḥy (revelation): meaning and methods',notes:[1],kw:'wahy|revelation|inspiration|ilham|ihaa|ihaa|methods|dream|veil|behind a veil|jibril|bell'},
 {id:'d3',ico:'🌙',t:'Descent, first and last revelation, and asbāb al-nuzūl',notes:[2,3],kw:'descent|nuzul|first revelation|last revelation|iqra|laylat|night of power|qadr|asbab|occasion of revelation|reason for revelation|makki|madani|meccan|medinan|gradual|seven aspects|piecemeal'},
 {id:'d4',ico:'📜',t:"Compilation of the Qur'an",notes:[4,12],kw:'compil|collect|zayd|abu bakr|uthman|umar|yamamah|mushaf|stage|codex|scribe|hafsah|manuscript|memoriz|written down|wrote|write|codices|pages|copies|burn'},
 {id:'d5',ico:'✍️',t:'Script, printing, verses, surahs and the Basmalah',notes:[6],kw:'script|printing|printed|dots|diacritic|rasm|verse|ayah|surah|basmalah|bismillah|order of|length|tiwal|mathani|mufassal|mi.un|sab.'},
 {id:'d6',ico:'🔤',t:'The seven aḥruf and the qirāʾāt',notes:[5,7,9,10,14],kw:'ahruf|harf|seven|qiraat|qira.at|reciter|hafs|warsh|asim|nafi|tawatur|ten recitations|variant|dialect|shadh'},
 {id:'d9',ico:'🧩',t:'Muḥkam, mutashābih and the terms of interpretation',notes:[],kw:'muhkam|mutashabih|majaz|haqiqi|amm and khass|mutlaq|mantuq|mafhum|attributes of allah|3:7|all-seeing'},
 {id:'d7',ico:'📖',t:"Essential surahs for Qur'anic Sciences",notes:[8],surah:1},
 {id:'d8',ico:'🎯',t:'Exam practice',notes:[13,15],exam:1}
],
tazkiyah:[
 {id:'d1',ico:'🌱',t:'Knowledge and intention',notes:[0,9],kw:'knowledge|intention|niyyah|ikhlas|sincer|ilm|learning|purpose|seek'},
 {id:'d2',ico:'🧭',t:'The journey: awakening to resolve',notes:[1],kw:'journey|awakening|yaqazah|resolve|azm|stage|station|manzil|sair|travel|path|heedless|ghaflah'},
 {id:'d3',ico:'📝',t:'Muḥāsabah (self-reckoning)',notes:[2],kw:'muhasabah|reckon|account|self-examin|hasib|weigh|review your day'},
 {id:'d4',ico:'🌧️',t:'Tawbah (repentance)',notes:[3,10],kw:'tawbah|repent|istighfar|forgive|return|conditions of|remorse|regret|abandon|sin'},
 {id:'d5',ico:'⚖️',t:"Wisdom behind sinning, Allah's justice, and the seven traps",notes:[4,5],kw:'wisdom|justice|adl|trap|enemy|shaytan|satan|iblis|whisper|waswas|seven|disbelief|innovation|major sin|minor sin|distract'},
 {id:'d6',ico:'✍️',t:'Reflection prompts for your assignments',notes:[6,8],kw:'reflect|assignment|prompt|how do i|my own|apply'},
 {id:'d7',ico:'📖',t:'Essential surahs for Tazkiyah',notes:[7],surah:1},
 {id:'d8',ico:'🎯',t:'Practice and key terms',notes:[],exam:1}
]
};
// Companions: doors grouped for the guided path (numbers are positions in the Companions card list, starting at 1).
YOK.compGroups=[
 {t:'The Rightly Guided Caliphs',ico:'👑',ids:[13,2,14,18]},
 {t:'Mothers of the Believers',ico:'🌙',ids:[5,17,23]},
 {t:"Companions of the Qur'an",ico:'📖',ids:[15,16,21,7,12,26,27,38]},
 {t:'Great narrators and scholars',ico:'🎓',ids:[1,3,4,6,8,9,40]},
 {t:'Narrators of the hadith we studied',ico:'📜',ids:[10,11,19,35,36,42,43,45,31,32,41]},
 {t:'More Companions, more lessons',ico:'🌟',ids:[20,22,24,25,28,29,30,33,34,37,39,44]}
];
