// Essential surahs per course: the surahs and verses class named or the quizzes asked about, with why each matters.
// Sources: class guides, class transcripts (gap-audit reports), quiz keys and finals handouts already in this app. Nothing here is new teaching.
// Verse text is shown by the app from Quran.com (Sahih International) wherever a reference like 42:11 appears.
(function(){
const ES='📖 Essential surahs';
const E=(id,front,back,why,src)=>({id,tag:ES,front,back,why:why||'',src:src||''});
const course=id=>YOK.courses.find(c=>c.id===id);
const addCards=(cid,list)=>{const c=course(cid); c.cards=(c.cards||[]).concat(list);};
const addNotes=(cid,list)=>{const c=course(cid); c.notes=(c.notes||[]).concat(list);};
const addQuiz=(cid,q)=>{const c=course(cid); c.quizzes=(c.quizzes||[]).concat([q]);};

// ======================= AQEEDAH =======================
addCards('aqeedah',[
E('es_a1',`Surah Ash-Shura (42)`,`Key verse 42:11: "There is nothing like Him, and He is the All-Hearing, the All-Seeing."`,`Matn 26. Quiz 2 asked which surah this verse comes from. It is the middle path: it denies likening Allah to creation and still affirms His attributes (hearing, seeing).`,`Aqeedah Quiz 2; matn 26`),
E('es_a2',`Surah Al-Isra' (17) and Surah An-Najm (53)`,`Isra' (the night journey) is in Surah Al-Isra' 17:1. Mi'raj (the ascension) is in Surah An-Najm 53:1-18, for example 53:11.`,`Class said "memorize this". 17:1 also uses the word 'abd (servant), which is the proof that the Prophet ﷺ travelled in body and soul together.`,`Aqeedah class (Isra and Mi'raj); matn 77-81`),
E('es_a3',`Surah An-Nisa' (4)`,`Key verse 4:65: no faith until they make you judge in their disputes and accept the decision with full submission. Also 4:150-151: rejecting any part of the faith is kufr.`,`4:65 is the proof for submission and surrender (matn on the foot of Islam). 4:150-151 is why we are careful about the six pillars and about calling people kafir.`,`Aqeedah matn 4490; notes a01`),
E('es_a4',`Surah At-Tawbah (9)`,`Key verse 9:6: "...so that he may hear the words of Allah."`,`Proof that the Qur'an is Allah's speech (matn 44-50). The meaning is known; the manner of His speaking is not. Also the verses of speech: Allah spoke to Musa (Surah An-Nisa' 4:164, Surah Al-A'raf 7:143).`,`Aqeedah Quiz 3 scope; matn 44-50`),
E('es_a5',`Surah Al-Muddaththir (74)`,`Key verses 74:25-26: they said "This is nothing but the word of a human being!" and Allah answered "I will cast him into Hell-fire" (Saqar).`,`Matn 51: this verse is why whoever says the Qur'an is human speech disbelieves. It is about al-Walid ibn al-Mughirah, not Abu Lahab.`,`Aqeedah Quiz 3 scope; matn 49-51`),
E('es_a6',`Surah Al-Qiyamah (75) and Surah Al-An'am (6)`,`75:22-23: "Some faces that Day will be radiant, looking at their Lord." 6:103: "Vision perceives Him not."`,`Matn 58-59, seeing Allah in Paradise without encompassing and without asking how. Quiz 3 asked the meaning of nazirah: with ila it means looking with the eyes. 6:103 is about encompassing, not about seeing.`,`Aqeedah Quiz 3 scope; matn 58-59`),
E('es_a7',`Surah Al-Baqarah (2)`,`Key verse 2:255 (Ayat al-Kursi): Allah is the Ever-Living, the Sustainer of existence, and no one intercedes except by His permission.`,`Matn 10 (living, never dies) and the first condition of intercession: Allah's permission. The second condition, that Allah approves the person, is in Surah Al-Anbiya' 21:28; both are joined in Surah An-Najm 53:26.`,`Aqeedah matn 10; intercession (matn 85+)`),
E('es_a8',`Surah Al-An'am (6), Surah Fatir (35), Surah Al-Hadid (57)`,`Quiz 1 matching: 6:14 and 6:164 are Rububiyyah. 6:114 is Uluhiyyah. 35:44 and 57:3 are Asma' wa'l-Sifat.`,`These verses were used to test the three types of tawhid. Rububiyyah: Allah's actions (creating, providing, Lord of all things). Uluhiyyah: Allah alone is worshipped and obeyed. Asma' wa'l-Sifat: His Names and attributes.`,`Aqeedah Quiz 1`),
E('es_a9',`Surah Al-Kafirun (109)`,`Verse 109:2: "I do not worship what you worship."`,`The verse class used for Tawhid al-Uluhiyyah (worship of Allah alone). Said in class: this is going to come up.`,`Aqeedah class (three types of tawhid)`),
E('es_a10',`Surah Saba' (34), Surah Al-A'raf (7), Surah Al-Anbiya' (21), Surah Al-Furqan (25)`,`The Prophet's message is for all people: 34:28, 7:158, 21:107, 25:1. For the jinn also 46:29-31 and 72:1-2.`,`The quiz question was: give one Qur'anic evidence that the message of Muhammad ﷺ is universal. Any one of these is enough.`,`Aqeedah Quiz (universality)`),
E('es_a11',`Surah Al-A'raf (7)`,`Verse 7:172: the covenant (al-mithaq) taken from the descendants of Adam.`,`Used with the fitrah: the fitrah is a reminder of that covenant.`,`Aqeedah matn 85+, notes`),
E('es_a12',`Surah Al-Insan (76) and Surah At-Takwir (81)`,`76:30 and 81:28-29: you do not will except that Allah wills.`,`Matn 33-34: Allah's will comes to pass. 76:30 is listed in the handout for matn 34 and shows the universal will (al-irada al-kawniyyah).`,`Aqeedah matn 33-34`)
]);
addNotes('aqeedah',[
N('aes','Essential surahs for Aqeedah','Which surah is the proof for what',
`The surahs class named or the quizzes asked about, with the point each one proves. Tap the book icon under each verse to read it.
• Surah Ash-Shura 42:11: nothing like Him (matn 26; Quiz 2).
• Surah Al-Isra' 17:1: the Isra'. Surah An-Najm 53:1-18: the Mi'raj (memorize).
• Surah An-Nisa' 4:65: submission. 4:150-151: rejecting any pillar is kufr.
• Surah At-Tawbah 9:6: the Qur'an is Allah's speech.
• Surah Al-Muddaththir 74:25-26: whoever says it is human speech disbelieves.
• Surah Al-Qiyamah 75:22-23: seeing Allah in Paradise. Surah Al-An'am 6:103: vision does not encompass Him.
• Surah Al-Baqarah 2:255: Ever-Living; intercession only with His permission.
• Surah Al-An'am 6:14 and 6:164 (Rububiyyah), 6:114 (Uluhiyyah); Surah Fatir 35:44 and Surah Al-Hadid 57:3 (Asma' wa'l-Sifat).
• Surah Al-Kafirun 109:2: Uluhiyyah.
• Surah Saba' 34:28 (and 7:158, 21:107, 25:1): the message is universal.`,
'Aqeedah quizzes 1-3, class guides and matn 4490')
]);
addQuiz('aqeedah',Q('esap','Which surah is the proof? (Aqeedah)','Recall practice on the essential surahs. NOT a real quiz.',[
M(`Which surah contains the verse "There is nothing like Him, and He is the All-Hearing, the All-Seeing" (matn 26)?`,[`Surah Ash-Shura`,`Surah Al-Ikhlas`,`Surah Al-Hashr`,`Surah Al-Baqarah`],[0],`Surah Ash-Shura 42:11. Quiz 2 asked exactly this.`,{1:`Al-Ikhlas speaks of His oneness, but the matn's verse is in Ash-Shura.`,2:`Al-Hashr lists Names but not this verse.`,3:`Not this verse.`},`Aqeedah Quiz 2`),
M(`The Isra' (the night journey) is mentioned in which surah?`,[`Surah Al-Isra'`,`Surah An-Najm`,`Surah At-Tur`,`Surah Al-Qadr`],[0],`Surah Al-Isra' 17:1.`,{1:`An-Najm is the surah for the Mi'raj (ascension), not the Isra'.`,2:`Not this event.`,3:`Not this event.`},`Aqeedah class: memorize`),
M(`The Mi'raj (the ascension) is mentioned in which surah?`,[`Surah An-Najm`,`Surah Al-Isra'`,`Surah Al-Ma'arij`,`Surah Al-Mulk`],[0],`Surah An-Najm 53:1-18.`,{1:`Al-Isra' mentions the Isra', the night journey to al-Aqsa.`,2:`Not the one the class named.`,3:`Not the one the class named.`},`Aqeedah class: memorize`),
M(`Which surah has the verse used to prove that the Qur'an is human speech is disbelief ("This is nothing but the word of a human being")?`,[`Surah Al-Muddaththir`,`Surah Al-Muzzammil`,`Surah Al-Masad`,`Surah Al-Qalam`],[0],`Surah Al-Muddaththir 74:25-26, about al-Walid ibn al-Mughirah.`,{1:`Not the surah of this verse.`,2:`Al-Masad is about Abu Lahab; the verse is not about him.`,3:`Not this verse.`},`Aqeedah matn 51`),
M(`Which surah's verse is the proof that believers will see their Lord in Paradise ("looking at their Lord")?`,[`Surah Al-Qiyamah`,`Surah Al-Waqi'ah`,`Surah Al-Hashr`,`Surah Al-Layl`],[0],`Surah Al-Qiyamah 75:22-23. Remember: nazirah with ila means looking with the eyes.`,{1:`Not this verse.`,2:`Not this verse.`,3:`Not this verse.`},`Aqeedah matn 58`),
M(`Which verse is the proof that no one intercedes except with Allah's permission?`,[`Ayat al-Kursi, Surah Al-Baqarah 2:255`,`Surah Al-Ikhlas 112:1`,`Surah Al-Fatihah 1:5`,`Surah Al-Kafirun 109:2`],[0],`Surah Al-Baqarah 2:255. The person must also be one Allah approves (Surah Al-Anbiya' 21:28).`,{1:`Not about intercession.`,2:`Not about intercession.`,3:`That verse is the example of Uluhiyyah.`},`Aqeedah matn 85+`),
M(`Which surah's verse did class use as the example of Tawhid al-Uluhiyyah ("I do not worship what you worship")?`,[`Surah Al-Kafirun`,`Surah Al-Ikhlas`,`Surah An-Nasr`,`Surah Al-Kawthar`],[0],`Surah Al-Kafirun 109:2.`,{1:`Not the verse she used.`,2:`Not this verse.`,3:`Not this verse.`},`Aqeedah class`),
M(`Which of these is Qur'anic evidence that the message of Prophet Muhammad ﷺ is universal? (any one is enough)`,[`Surah Saba' 34:28`,`Surah Al-Ikhlas 112:3`,`Surah Al-Fil 105:1`,`Surah Quraysh 106:1`],[0],`Surah Saba' 34:28 (also 7:158, 21:107, 25:1).`,{1:`Not a proof of universality.`,2:`Not a proof of universality.`,3:`Not a proof of universality.`},`Aqeedah Quiz (universality)`)
],'Recall practice built from surahs class named and the quizzes asked about.'));

// ======================= FIQH =======================
addCards('fiqh',[
E('es_f1',`Surah Al-Ma'idah (5)`,`Key verse 5:6: the verse of wudu': intention (from the class), the face, the arms to the elbows, wiping the head, the feet.`,`The class list of five fara'id of wudu' is based on this verse (Fiqh quiz).`,`Fiqh quiz on wudu'; class notes`),
E('es_f2',`Surah An-Nisa' (4)`,`4:43: the verse of tayammum, with the words "qur'" and "lamastum" as examples of words with more than one meaning. 4:102: the fear prayer (salat al-khawf). 4:83: istinbat, drawing out rulings from the texts.`,`Class used 4:43 to explain why scholars differ (ikhtilaf): one word, more than one meaning. 4:102 with Surah Al-Baqarah 2:239 are the proofs for the fear prayer.`,`Fiqh class notes (ikhtilaf, travel and fear prayer)`),
E('es_f3',`Surah Al-Baqarah (2)`,`2:238 "guard the prayers and the middle prayer" (the middle prayer is 'Asr, per the class). 2:239: pray on foot or riding when in danger.`,`Why 'Asr is called the middle prayer; and the allowance of the fear prayer.`,`Fiqh class notes (times and fear prayer)`),
E('es_f4',`Surah An-Nahl (16)`,`16:43: "Ask the people of the message if you do not know."`,`Proof that taqlid (following a qualified scholar) is fine for the layperson. Blind taqlid is discouraged.`,`Fiqh class notes (ijtihad and taqlid)`),
E('es_f5',`Surah Hud (11), Surah An-Nisa' (4), Surah Al-Jathiyah (45)`,`11:91 and 4:78: fiqh means deep understanding. 45:18: shari'ah is the path to flowing water.`,`The linguistic meanings of fiqh and shari'ah used in the first classes.`,`Fiqh class 1 notes`),
E('es_f6',`The 15 places of sujud al-tilawah`,`The class text counts 15 places, in: Al-A'raf, Ar-Ra'd, An-Nahl, Al-Isra', Maryam, Al-Hajj (two; the only surah with two), Al-Furqan, An-Naml, As-Sajdah, Sad, Fussilat, An-Najm, Al-Inshiqaq, Al-'Alaq. Three come from the Mufassal.`,`Learn the surah list in case it is asked. Class said she did not know whether it was on the quiz.`,`Fiqh class, Nov 22. Surah list as heard in class; the exact verse in each is on Quran.com.`)
]);
addNotes('fiqh',[
N('fes','Essential surahs for Fiqh','The verses the class used as proof',
`• Surah Al-Ma'idah 5:6: the five fara'id of wudu'.
• Surah An-Nisa' 4:43: the verse of tayammum (dry ablution with clean earth when water is unavailable or harmful). The word lamastum ("you touched women") is why scholars differ on whether touching breaks wudu.
• Surah Al-Baqarah 2:238: "maintain the prayers and the middle prayer", which is 'Asr. 2:239 and Surah An-Nisa' 4:102: the fear prayer (prayer in danger or during fighting).
• Surah An-Nahl 16:43: "ask the people of the message if you do not know": the proof that a person who does not know should ask those who know (taqlid for the layperson).
• Surah An-Nisa' 4:83: istinbat. Surah Hud 11:91 and Surah An-Nisa' 4:78: the meaning of fiqh. Surah Al-Jathiyah 45:18: shari'ah.
• Sujud al-tilawah: 15 places in 14 surahs (al-Hajj has two); see the card.`,
'Fiqh class guides and quizzes')
]);
addQuiz('fiqh',Q('esfp','Which surah is the proof? (Fiqh)','Recall practice on the essential surahs. NOT a real quiz.',[
M(`The five fara'id of wudu' in class were based on a verse in which surah?`,[`Surah Al-Ma'idah`,`Surah Al-Baqarah`,`Surah An-Nur`,`Surah Al-Mulk`],[0],`Surah Al-Ma'idah 5:6.`,{1:`Not the verse of wudu'.`,2:`Not the verse of wudu'.`,3:`Not the verse of wudu'.`},`Fiqh quiz on wudu'`),
M(`Which verse did class use to show that one word can have more than one meaning, causing scholars to differ (qur', lamastum)?`,[`Surah An-Nisa' 4:43`,`Surah Al-Ikhlas 112:1`,`Surah Al-Fil 105:1`,`Surah Al-Kawthar 108:1`],[0],`Surah An-Nisa' 4:43.`,{1:`Not this verse.`,2:`Not this verse.`,3:`Not this verse.`},`Fiqh class (ikhtilaf)`),
M(`Which verse mentions "the middle prayer", which the class explained as 'Asr?`,[`Surah Al-Baqarah 2:238`,`Surah Al-Ma'idah 5:6`,`Surah An-Nahl 16:43`,`Surah Al-Isra' 17:1`],[0],`Surah Al-Baqarah 2:238.`,{1:`That is the verse of wudu'.`,2:`That is the verse about asking the people of knowledge.`,3:`That is the Isra'.`},`Fiqh class notes`),
M(`Which verse is a proof that the layperson may follow a qualified scholar (taqlid)?`,[`Surah An-Nahl 16:43`,`Surah Al-Ma'idah 5:3`,`Surah Al-Kafirun 109:1`,`Surah Yusuf 12:1`],[0],`Surah An-Nahl 16:43: "Ask the people of the message if you do not know."`,{1:`Not about taqlid.`,2:`Not about taqlid.`,3:`Not about taqlid.`},`Fiqh class notes`),
TF(`Surah Al-Hajj is the only surah with two verses of prostration (sujud al-tilawah), according to the class.`,true,`Yes, per the class text counting 15 places.`,`False would contradict the class text.`,`Fiqh class, Nov 22`)
],'Recall practice built from verses the Fiqh class used.'));

// ======================= HADITH =======================
addCards('hadith',[
E('es_h1',`Surah Luqman (31)`,`Key verse 31:34: only Allah knows the Hour.`,`Used in the Hadith of Jibril (Hadith 2): "the one asked knows no more than the one asking" about the Hour.`,`Hadith class, Hadith 2`),
E('es_h2',`Surah Al-Baqarah (2): 2:256 and 2:190`,`2:256: no compulsion in religion. 2:190: fight those who fight you, without transgressing.`,`Hadith 8 ("I was commanded to fight the people"): the people meant are the hostile Quraysh who blocked the message, and there are rules of war.`,`Hadith class, Hadith 8`),
E('es_h3',`Surah Al-Baqarah (2): 2:67-71`,`The story of the cow of Bani Isra'il.`,`Hadith 9: excessive questioning burdened Bani Isra'il, and the man asked "Every year?" about Hajj.`,`Hadith class, Hadith 9`),
E('es_h4',`Surah An-Nur (24)`,`24:2 and 24:4: the punishment for zina and the need for four eyewitnesses.`,`Hadith 14 (the sanctity of a Muslim's life): zina needs four eyewitnesses or a confession.`,`Hadith class, Hadith 14`),
E('es_h5',`Surah Qaf (50)`,`Key verses 50:16-18: two angels record every word.`,`Hadith 15 ("speak good or stay silent"): speech is a right of Allah.`,`Hadith class, Hadith 15`),
E('es_h6',`Surah Al 'Imran (3) and Surah Al-A'raf (7)`,`3:134: those who swallow their rage and pardon. 7:154: Musa's anger became silent.`,`Hadith 16 ("Do not become angry"): the Qur'an's guidance on anger.`,`Hadith class, Hadith 16`),
E('es_h7',`Surah Al-Mu'minun (23)`,`Key verses 23:12-14: the stages of creation.`,`Hadith 4 (the decree and final deeds): Quiz 1 asked how many stages we were created in.`,`Hadith Quiz, Hadith 4`)
]);
addNotes('hadith',[
N('hes','Essential surahs for Hadith','Which surah goes with which hadith',
`• Hadith 2 (Jibril): Surah Luqman 31:34, the Hour.
• Hadith 4 (decree): Surah Al-Mu'minun 23:12-14, the stages of creation.
• Hadith 8 (commanded to fight): Surah Al-Baqarah 2:256 and 2:190.
• Hadith 9 (prohibitions and commands): Surah Al-Baqarah 2:67-71, the cow.
• Hadith 14 (sanctity of life): Surah An-Nur 24:2 and 24:4.
• Hadith 15 (speech, neighbour, guest): Surah Qaf 50:16-18.
• Hadith 16 (anger): Surah Al 'Imran 3:134 and Surah Al-A'raf 7:154.`,
'Hadith class notes')
]);
addQuiz('hadith',Q('eshp','Which surah goes with the hadith? (Hadith)','Recall practice on the essential surahs. NOT a real quiz.',[
M(`Which surah's verse is used with the Hadith of Jibril to show that only Allah knows the Hour?`,[`Surah Luqman`,`Surah Al-Mulk`,`Surah Al-Fil`,`Surah Al-Asr`],[0],`Surah Luqman 31:34.`,{1:`Not this verse.`,2:`Not this verse.`,3:`Not this verse.`},`Hadith class, Hadith 2`),
M(`The story of the cow of Bani Isra'il goes with the hadith on excessive questioning. In which surah is it?`,[`Surah Al-Baqarah`,`Surah Al-Ma'idah`,`Surah Al-Kahf`,`Surah Maryam`],[0],`Surah Al-Baqarah 2:67-71.`,{1:`Al-Ma'idah has a table sent down, not the cow.`,2:`Not this story.`,3:`Not this story.`},`Hadith class, Hadith 9`),
M(`Which surah mentions the two angels who record every word (Hadith 15, speech)?`,[`Surah Qaf`,`Surah Al-Humazah`,`Surah Ash-Sharh`,`Surah Al-Qadr`],[0],`Surah Qaf 50:16-18.`,{1:`Not this verse.`,2:`Not this verse.`,3:`Not this verse.`},`Hadith class, Hadith 15`),
M(`Which verse says those who swallow their rage and pardon are loved by Allah (Hadith 16, anger)?`,[`Surah Al 'Imran 3:134`,`Surah Al-Kafirun 109:1`,`Surah An-Nasr 110:1`,`Surah Al-Ikhlas 112:1`],[0],`Surah Al 'Imran 3:134. Musa's anger becoming silent is Surah Al-A'raf 7:154.`,{1:`Not this verse.`,2:`Not this verse.`,3:`Not this verse.`},`Hadith class, Hadith 16`),
M(`Which surah's verses (23:12-14) describe the stages of creation, as Hadith 4 does?`,[`Surah Al-Mu'minun`,`Surah Al-Kahf`,`Surah Al-Hadid`,`Surah An-Nur`],[0],`Surah Al-Mu'minun 23:12-14.`,{1:`Not this passage.`,2:`Not this passage.`,3:`Not this passage.`},`Hadith Quiz, Hadith 4`)
],'Recall practice built from verses the Hadith class used with each hadith.'));

// ======================= ULUM AL-QUR'AN =======================
addCards('quran',[
E('es_ank',`Surah Al-'Ankabut 29:48: proof the Prophet ﷺ did not write the Qur'an himself`,`Surah Al-'Ankabut 29:48: "And you did not recite before it any scripture, nor did you inscribe one with your right hand. Then [i.e., otherwise] the falsifiers would have had [cause for] doubt." (Saheeh International)`,`When a question asks for a verse proving the Qur'an is from Allah and not from the Prophet ﷺ, this is the verse to write. He was unlettered (ummi), so the revelation could not have come from his own reading or writing. Tip shared by a sister in the study group, 14 Dec.`,`Qur'an Quiz 5 review; Surah Al-'Ankabut 29:48 (Quran.com, Saheeh International)`),
E('es_q1',`Surah Al-'Alaq (96)`,`96:1-5: the first revelation, according to the strongest opinion.`,`Write "the first five verses of Surah al-'Alaq", not "Surat al-'Alaq" alone.`,`Qur'an Quiz 4`),
E('es_q2',`Surah Al-Muddaththir (74)`,`Other opinion: the first revelation (Bukhari 4922, Jabir), reconciled as the first after the pause.`,`The quiz distractor: it came after the pause. Some say it was the first complete surah, but the Quiz 4 key says al-Fatihah.`,`Qur'an Quiz 4; notes`),
E('es_q3',`Surah Al-Fatihah (1)`,`Reported as the first complete surah revealed. Also called al-Mathani: 15:87. Basmalah: the strongest view in class is that it is a verse of al-Fatihah only.`,`Why Al-Fatihah is called al-Mathani is in Surah Al-Hijr 15:87.`,`Qur'an Quiz 4; Nov 5 class`),
E('es_q4',`Surah An-Nasr (110)`,`The last complete surah revealed (Muslim 3024). The last verse (Ibn 'Abbas, Quiz 4 key) is 2:281; the Prophet ﷺ lived nine nights after.`,`Quiz 4: "which surah is the last complete surah?" Other opinions for the last verse: 2:278, 2:282, 4:176, 9:128-129, 5:3 and others. The Companions differed because some meant last on a ruling, others last overall.`,`Qur'an Quiz 4; notes`),
E('es_q5',`Surah Ash-Shura (42)`,`Key verse 42:51: the modes of revelation: revelation into the heart, from behind a partition, or by sending a messenger.`,`The quiz asked which surah has the definitive verse on the modes of revelation.`,`Qur'an Quiz (modes of wahy)`),
E('es_q6',`Surah Al-Qadr (97) and Surah Ad-Dukhan (44)`,`97:1 and 44:3: sending down all at once (inzal) in Laylat al-Qadr. Gradual (tanzil): Surah Al-Isra' 17:106.`,`Class: "MEMORIZE (this will be on exams)": inzal means all at once, tanzil means bit by bit.`,`Qur'an class; Must Knows`),
E('es_q7',`Surah At-Tawbah (9)`,`9:3 is the verse whose reading was misunderstood when the case ending was changed.`,`This led Abu al-Aswad al-Du'ali to add tashkil, the first change to the written Qur'an. At-Tawbah is also called al-Bara'ah, and it is the only surah without the basmalah.`,`Qur'an class (compilation, Oct 29); Quiz 5`),
E('es_q8',`Surah An-Naml (27)`,`27:30: the basmalah appears inside this surah, so the basmalah appears 114 times in all.`,`The basmalah opens 113 surahs (not at-Tawbah), and appears inside An-Naml too.`,`Qur'an class, Nov 5`),
E('es_q9',`Names of the Qur'an in the Qur'an`,`al-Dhikr: Surah Al-Hijr 15:9. al-Kitab: Surah Al-Baqarah 2:2. al-Tanzil: Surah Ash-Shu'ara' 26:192. al-Furqan: Surah Al-Furqan 25:1.`,`Five names of the Qur'an (Uthmani) were taught in class.`,`Qur'an Quiz 1; notes`),
E('es_q10',`Surah Al-Qiyamah (75) and Surah Al-Furqan (25)`,`75:17-18: Allah took upon Himself the collection of the Qur'an. 25:32: revealed gradually to strengthen the Prophet's heart.`,`Proofs used for the preservation and the wisdom of gradual revelation.`,`Qur'an class (revelation and preservation)`),
E('es_q11',`The Madani surahs (the shorter list of 20 agreed)`,`Al-Baqarah, Al 'Imran, An-Nisa', Al-Ma'idah, Al-Anfal, At-Tawbah, An-Nur, Al-Ahzab, Muhammad, Al-Fath, Al-Hujurat, Al-Hadid, Al-Mujadilah, Al-Hashr, Al-Mumtahanah, Al-Jumu'ah, Al-Munafiqun, At-Talaq, At-Tahrim, An-Nasr. Twelve more are disputed.`,`Class: "Why don't we just know the 27 surahs in Medina? Always memorize the least."`,`Qur'an class, Sep 29; study `),
E('es_q12',`Surah Al-Ma'idah (5)`,`5:3: "This day I have perfected for you your religion", revealed at 'Arafah on a Friday (Bukhari 45).`,`One of the opinions for the last verse revealed.`,`Qur'an notes (last revealed)`)
]);
addNotes('quran',[
N('qes','Essential surahs for Qur\'anic Sciences','The surahs behind the quiz questions',
`• First revelation: Surah Al-'Alaq 96:1-5. After the pause: Surah Al-Muddaththir (reported). First complete surah: Al-Fatihah.
• Last complete surah: Surah An-Nasr. Last verse (Ibn 'Abbas): Surah Al-Baqarah 2:281.
• Modes of revelation: Surah Ash-Shura 42:51.
• Inzal vs tanzil: Surah Al-Qadr 97:1, Surah Ad-Dukhan 44:3, Surah Al-Isra' 17:106.
• First change to the text: tashkil, after a misreading of Surah At-Tawbah 9:3.
• Basmalah inside a surah: Surah An-Naml 27:30.
• Names of the Qur'an: 15:9, 2:2, 26:192, 25:1.
• Preservation and wisdom: 75:17-18, 25:32.
• Madani surahs: learn the shorter list (card).`,
'Qur\'anic Sciences quizzes 1-5, class guides')
]);
addQuiz('quran',Q('esqp','Essential surahs recall (Qur\'anic Sciences)','Recall practice on the essential surahs. NOT a real quiz.',[
M(`Which surah contains the first revelation (the first five verses), according to the strongest opinion?`,[`Surah Al-'Alaq`,`Surah Al-Muddaththir`,`Surah Al-Fatihah`,`Surah Al-Qadr`],[0],`Surah Al-'Alaq 96:1-5.`,{1:`Came after the pause.`,2:`Reported as the first complete surah.`,3:`Not the first revelation.`},`Qur'an Quiz 4`),
M(`Which surah is reported to be the last complete surah revealed?`,[`Surah An-Nasr`,`Surah Al-Baqarah`,`Surah Al-Ma'idah`,`Surah At-Tawbah`],[0],`Surah An-Nasr (Muslim 3024).`,{1:`Not the last.`,2:`5:3 was at 'Arafah but is a different question.`,3:`Not the answer.`},`Qur'an Quiz 4`),
M(`Which surah has the definitive verse about the modes of revelation?`,[`Surah Ash-Shura`,`Surah Al-Baqarah`,`Surah Maryam`,`Surah Adh-Dhariyat`],[0],`Surah Ash-Shura 42:51.`,{1:`No verse specifies the three modes.`,2:`Not the verse.`,3:`Not the verse.`},`Qur'an Quiz (modes)`),
M(`Which verses say the Qur'an was sent down all at once on Laylat al-Qadr (inzal)?`,[`Surah Al-Qadr 97:1 and Surah Ad-Dukhan 44:3`,`Surah Al-Isra' 17:106`,`Surah Al-Fatihah 1:1`,`Surah An-Nasr 110:1`],[0],`97:1 and 44:3. Gradual sending down (tanzil) is 17:106.`,{1:`That is the verse for gradual revelation (tanzil).`,2:`Not this.`,3:`Not this.`},`Qur'an class; Must Know`),
M(`The reading of which verse led to the first change in the written Qur'an (tashkil by Abu al-Aswad al-Du'ali)?`,[`Surah At-Tawbah 9:3`,`Surah Al-Ikhlas 112:1`,`Surah Al-Fil 105:1`,`Surah Quraysh 106:1`],[0],`Surah At-Tawbah 9:3.`,{1:`Not this verse.`,2:`Not this verse.`,3:`Not this verse.`},`Qur'an class, Oct 29`),
M(`In which surah does the basmalah appear inside the surah (not only at the start)?`,[`Surah An-Naml`,`Surah At-Tawbah`,`Surah Yusuf`,`Surah Al-Kahf`],[0],`Surah An-Naml 27:30. At-Tawbah is the surah that has no basmalah at all.`,{1:`At-Tawbah has no basmalah.`,2:`Not this surah.`,3:`Not this surah.`},`Qur'an class, Nov 5`),
M(`Which surah is also called al-Mathani, and why?`,[`Surah Al-Fatihah, because it is repeated in every rak'ah (15:87)`,`Surah Al-Baqarah, because it is the longest`,`Surah An-Nasr, because it is the last`,`Surah Al-Ikhlas, because it is short`],[0],`Surah Al-Fatihah; 15:87 mentions "the seven al-Mathani".`,{1:`Not the reason.`,2:`Not al-Mathani.`,3:`Not al-Mathani.`},`Qur'an class`),
TF(`According to the class, At-Tawbah is a Madani surah that has no basmalah.`,true,`At-Tawbah is on the agreed Madani list, and it is the only surah without the basmalah (also called al-Bara'ah).`,`False would deny either point.`,`Qur'an class`)
],'Recall practice on the surahs mentioned in class and on quizzes.'));

// ======================= TAZKIYAH =======================
addCards('tazkiyah',[
E('es_t1',`Surah Al-Fatihah (1)`,`Key verse 1:5: "It is You we worship and You we ask for help."`,`The whole of Madarij al-Salikin is built on this verse (worship and seeking help).`,`Tazkiyah class`),
E('es_t2',`Verses on knowledge`,`Surah Az-Zumar 39:9, Surah Al-Mujadilah 58:11, Surah Fatir 35:28, Surah Ta-Ha 20:114.`,`Knowledge changes conduct: humility, khashyah, acting on what you learn. 20:114 is the du'a "My Lord, increase me in knowledge."`,`Tazkiyah class`),
E('es_t3',`Surah An-Nur (24) and Surah Al 'Imran (3)`,`24:31: turn to Allah in repentance, all of you. 3:159: when you have decided, rely on Allah (the verse of resolve, 'azm).`,`Repentance is the first, middle and last station. Resolve is firm purpose with action.`,`Tazkiyah class`),
E('es_t4',`Surah Al-Hujurat (49)`,`Verse 49:11: there are only two kinds of people: the repentant and the wrongdoers.`,`There is no third group.`,`Tazkiyah class`),
E('es_t5',`The three kinds of nafs`,`Al-ammarah: Surah Yusuf 12:53. Al-lawwamah: Surah Al-Qiyamah 75:2. Al-mutma'innah: Surah Al-Fajr 89:27.`,`Commanding evil, self-blaming, at peace. Know all three and their surahs.`,`Tazkiyah class`),
E('es_t6',`Surah Ibrahim (14) and Surah Al-A'raf (7)`,`14:22: Satan says "I had no authority over you except that I invited you." 7:200: seeking refuge in Allah from Satan.`,`The greatest threat is the nafs: Iblis cannot get through unless the nafs opens the door. The defence is isti'adhah and dhikr.`,`Tazkiyah class`),
E('es_t7',`Allah's justice and mercy`,`4:165 and 17:15: no punishment until a messenger is sent. 67:8-9 (Surah Al-Mulk). 17:70 (Surah Al-Isra'): Allah honoured the human being.`,`Proof is established before punishment, so we must hurry to repent. The honour of the human being is Allah's grace.`,`Tazkiyah class`),
E('es_t8',`Allah's forbearance (memorize)`,`Surah An-Nahl 16:61 and Surah Fatir 35:45 (the last verse of Fatir).`,`Teacher (Nov 5): "Memorize it. One is in an-Nahl, one is the last verse in Fatir." Pair with al-Halim.`,`Tazkiyah class, Nov 5`),
E('es_t9',`Anchors for the traps and major sins`,`Surah Al-Baqarah 2:21 (the first command) and 2:22 (the first prohibition). Surah Al-Furqan 25:43 (took his desire as his god).`,`Class's anchors in the class on the seven traps (Dec 10).`,`Tazkiyah class, Dec 10`)
]);
addNotes('tazkiyah',[
N('tes','Essential surahs for Tazkiyah','The verses behind the concepts',
`Tazkiyah has no quizzes or final. These are the verses your class built each concept on, so you can use them in reflections and assignments.
• Surah Al-Fatihah 1:5: worship and seeking help, the base of Madarij.
• Knowledge: Surah Az-Zumar 39:9, Surah Al-Mujadilah 58:11, Surah Fatir 35:28, Surah Ta-Ha 20:114.
• Repentance: Surah An-Nur 24:31; two kinds of people: Surah Al-Hujurat 49:11.
• Resolve: Surah Al 'Imran 3:159.
• The nafs: Surah Yusuf 12:53, Surah Al-Qiyamah 75:2, Surah Al-Fajr 89:27. Iblis: Surah Ibrahim 14:22; refuge: Surah Al-A'raf 7:200.
• Forbearance: Surah An-Nahl 16:61, Surah Fatir 35:45.
• Traps and sins: Surah Al-Baqarah 2:21-22, Surah Al-Furqan 25:43.`,
'Tazkiyah class')
]);
addQuiz('tazkiyah',Q('estp','Which surah? (Tazkiyah understanding check)','A self-check on the verses your class used. Not a quiz or exam.',[
M(`Madarij al-Salikin is built on which verse?`,[`Surah Al-Fatihah 1:5 ("You we worship and You we ask for help")`,`Surah Al-Ikhlas 112:1`,`Surah Al-Asr 103:1`,`Surah An-Nas 114:1`],[0],`Surah Al-Fatihah 1:5.`,{1:`Not the verse the class named.`,2:`Not the verse the class named.`,3:`Not the verse the class named.`},`Tazkiyah class`),
M(`Which surah is the proof that repentance is for all believers, at every stage?`,[`Surah An-Nur 24:31`,`Surah Al-Kawthar 108:1`,`Surah Al-Fil 105:1`,`Surah Al-Humazah 104:1`],[0],`Surah An-Nur 24:31.`,{1:`Not this.`,2:`Not this.`,3:`Not this.`},`Tazkiyah class`),
M(`The "soul at peace" (al-nafs al-mutma'innah) is in which surah?`,[`Surah Al-Fajr 89:27`,`Surah Yusuf 12:53`,`Surah Al-Qiyamah 75:2`,`Surah Al-Ma'un 107:1`],[0],`Surah Al-Fajr 89:27. Al-ammarah is Surah Yusuf 12:53; al-lawwamah is Surah Al-Qiyamah 75:2.`,{1:`That is the commanding soul.`,2:`That is the self-blaming soul.`,3:`Not a nafs verse.`},`Tazkiyah class`),
M(`Which two verses did class say to memorize about Allah's forbearance?`,[`Surah An-Nahl 16:61 and Surah Fatir 35:45`,`Surah Al-Baqarah 2:255 and 2:256`,`Surah Al-Fatihah 1:1 and 1:2`,`Surah Al-Kafirun 109:1 and 109:2`],[0],`An-Nahl 16:61 and the last verse of Fatir, 35:45.`,{1:`Not the forbearance verses.`,2:`Not the forbearance verses.`,3:`Not the forbearance verses.`},`Tazkiyah class, Nov 5`),
M(`In which surah does Satan say "I had no authority over you except that I invited you"?`,[`Surah Ibrahim 14:22`,`Surah Al-Fil 105:1`,`Surah Quraysh 106:1`,`Surah An-Nasr 110:1`],[0],`Surah Ibrahim 14:22: the point is that the nafs opens the door.`,{1:`Not this verse.`,2:`Not this verse.`,3:`Not this verse.`},`Tazkiyah class`)
],'A self-check on the verses your class used.'));
})();
