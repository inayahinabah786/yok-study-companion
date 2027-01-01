// Gap-fill from the transcript audit (P1 items), part B: Hadith, Companions, Qur'anic Sciences, Tazkiyah.
// Qur'an text checked on Quran.com (Sahih International) via the Quran.ai connector, 2026-12-14. Hadith numbers are as printed in the class guides and are marked for checking on sunnah.com.
(function(){
const KK=(id,front,back,why,src)=>({id,tag:"⭐ Shaykah's Must Knows",front,back,why:why||'',src:src||''});
const course=id=>YOK.courses.find(c=>c.id===id);
const addKnow=(cid,list)=>{const c=course(cid); c.cards=(c.cards||[]).concat(list);};
const addNotes=(cid,list)=>{const c=course(cid); c.notes=(c.notes||[]).concat(list);};
const PP=(id,name,role,details,where,src)=>({id:'p'+id,tag:'Companion',front:name,back:role+'\n\n'+details,why:'Where we meet them: '+where,src});
const AT2=(id,ar,tr,en,why,star,src)=>({id:'g'+id,tag:star?"⭐ Shaykah's Must Knows":'Arabic term',ar,front:tr,back:en,why:why||'',src:src||'Class terms'});

// ---------------- HADITH ----------------
const h=course('hadith');
h.blurb='Quizzes 1–3 (Hadith sciences intro, Hadiths 1–6) plus class notes up to Hadith 16. Scope: the final covers Hadiths 1 to 19 (class, Nov 22). Hadith 17 is added; Hadiths 18 and 19 will be completed after they are taught in class. The Final exam guide (Resources) has a lesson for every hadith.';
addKnow('hadith',[
KK('g_h1',"Exam scope: Hadiths 1 to 19, and Ibn Rajab may be tested","Class (Nov 22 and Dec 6): the final covers the hadith sciences, the scholars and texts, and Hadiths 1 through 19. Teacher (intro): quiz and exam questions might draw on Ibn Rajab's commentary (Jami' al-'Ulum wa al-Hikam), but she will give a study guide so you do not need to read all of it.","Hadiths 17 to 19 will be added after class.",'Hadith class 01; Nov 22; Dec 6'),
KK('g_h2',"Most mutawatir hadith: \"whoever lies about me\" (and what mutawatir means)","The example given in class of the most mutawatir hadith is the one beginning \"whoever deliberately lies against me...\" (for example Sahih al-Bukhari 107: \"Whoever tells a lie against me intentionally, let him take his seat in Hellfire\"). Everyone quoting Hadith 1 does not make it mutawatir: Hadith 1 is gharib. Mutawatir in wording (lafzi): the \"lies about me\" hadith. Mutawatir in meaning (ma'nawi): descriptions of how the Prophet ﷺ prayed and raised his hands in du'a.","Student guessed Hadith 1; class said no.",'Hadith class 01'),
KK('g_h3',"Hafiz and the titles; Imam Ahmad's Musnad","Hafiz: often defined as someone who has memorized around 100,000 hadiths (scholars differ on the exact titles). Musnid: narrates with the chain whether or not he knows it. Imam Ahmad's Musnad is arranged by Companion and gathered well over 100,000 narrations of mixed grades; it did not apply the Bukhari-Muslim criteria. The Musnad of Abu Dawud al-Tayalisi came before it.","Only a small part of the Musnad is translated into English.",'Hadith class 01'),
KK('g_h4',"Abu Dawud: the religion revolves around five hadiths","Clear halal and clear haram (Hadith 6); \"no harm and no returning harm\"; \"actions are by intentions\" (Hadith 1); \"the religion is sincerity\" (Hadith 7); \"avoid what I forbid and do what you can of what I command\" (Hadith 9). Al-Shafi'i said Hadith 1 enters about 70 sections of fiqh.","List read from Ibn Rajab's introduction; check the wording against the book.",'Hadith class 02'),
KK('g_h5',"Hadith 15: three levels of neighbour rights","1) A non-Muslim neighbour: shared humanity and proximity. 2) A Muslim neighbour: faith and proximity. 3) A Muslim relative who is a neighbour: blood, faith and proximity. Guest: hosting is one day and one night minimum, hospitality up to three days, beyond that is sadaqah.","",'Hadith class, Nov 22'),
KK('g_h6',"Hadith 16 (class): every gathering should include remembrance of Allah","Every gathering should include some remembrance of Allah (dhikr, Qur'an or du'a); otherwise it is seen as a defect and loses blessing. Reading Qur'an together in homes is not bid'ah (summary wording). Also: Abu al-Darda' is Ibn Rajab's candidate for the man who asked for an action to enter the garden and was told \"do not become angry\".","As taught in class, Nov 22 and Dec 6 (paraphrased).",'Hadith class, Nov 22 and Dec 6')
]);
addNotes('hadith',[
N('hg1','Hadith sciences and Hadith 1: extra points from class','Classes 01-02',
`• The most mutawatir hadith in class: "whoever deliberately lies against me" (for example Sahih al-Bukhari 107). Hadith 1 is gharib, even though everyone quotes it.
• Mutawatir lafzi (in wording): the "lies about me" hadith. Mutawatir ma'nawi (in meaning): descriptions of the Prophet's ﷺ prayer and of raising the hands in du'a.
• Hafiz: often defined as one who memorized around 100,000 hadiths; scholars differ on the titles. Musnid: narrates with the chain whether or not he knows it.
• Imam Ahmad's Musnad (arranged by Companion): well over 100,000 narrations of mixed authenticity; he did not apply the Bukhari-Muslim conditions.
• Abu Dawud said the religion revolves around five hadiths (see the Must Knows card). Al-Shafi'i: Hadith 1 enters about 70 sections of fiqh.
• Learn "'an ibn Umar / 'an Abi Hurayrah": at least know the Companion who narrated each hadith. Class gives biographical details of the narrating Companions with each class.`,
'Hadith transcripts 01-02 (gap audit P1)'),
N('hg2','Hadith 15 and 16: extra points from class','Nov 22, Dec 6',
`• Hadith 15: three levels of neighbour rights (non-Muslim neighbour; Muslim neighbour; Muslim relative neighbour). Hosting a guest: one day and one night is the minimum; hospitality is three days; more is sadaqah.
• Hadith 16 (class): every gathering should include some remembrance of Allah (dhikr, Qur'an or du'a).
• Scope: the exam covers up to Hadith 19. Hadiths 17 to 19 will be added after class.`,
'Hadith transcripts Nov 22, Dec 6')
]);
h.quizzes=(h.quizzes||[]).concat([
Q('hgp','Class points practice (Hadith)','Practice from points stressed in class. NOT a real quiz.',[
M("Which hadith did class give as the most mutawatir?",["\"Whoever deliberately lies against me...\"","Hadith 1, actions are by intentions","Hadith 2, the Hadith of Jibril","Hadith 6, the clear halal and haram"],[0],"Class: the \"whoever lies about me\" hadith. Hadith 1 is gharib.",{1:"Class said no to this guess: Hadith 1 is gharib.",2:"Not given as the example.",3:"Not given as the example."},'Hadith class 01'),
TF("A hafiz is often defined as one who has memorized around 100,000 hadiths.",true,"Yes (class). Scholars differ on the titles.","False would contradict the class definition.",'Hadith class 01'),
M("Which hadith teaches the three levels of neighbour rights (non-Muslim neighbour, Muslim neighbour, Muslim relative neighbour)?",["The hadith on speaking good or keeping silent, and honouring the neighbour and the guest","The hadith that actions are by intentions","The hadith of the lump of flesh","The hadith on avoiding what the Prophet ﷺ forbade"],[0],"Hadith 15: non-Muslim neighbour, Muslim neighbour, Muslim relative neighbour.",{1:"That is Hadith 1, about intentions.",2:"That is Hadith 6, about the heart.",3:"That is Hadith 9, about commands and prohibitions."},'Hadith class, Nov 22'),
TF("The final covers Hadiths 1 to 16 only.",false,"Class (Nov 22): the exam covers up to Hadith 19.","True is out of date.",'Hadith class, Nov 22'),
M("Which of these did Abu Dawud list among the five hadiths the religion revolves around? (2 correct answers)",["Actions are by intentions","The religion is sincerity","Hadith 3, Islam is built on five","Hadith 8, the ones I was commanded to fight"],[0,1],"His five (as read in class): clear halal and haram; no harm and no returning harm; actions by intentions; the religion is sincerity; avoid what I forbid and do what you can of what I command.",{2:"Not on his list.",3:"Not on his list."},'Hadith class 02')
],'Practice from the points stressed in class; not the real quiz.')
]);
addKnow('hadith',[
AT2(101,'حافظ',"ḥāfiẓ","Often defined as one who has memorized around 100,000 hadiths with their chains (scholars differ on the exact titles). A musnid narrates with the chain whether or not he knows it.","",false,'Hadith class 01')
]);

// ---------------- COMPANIONS (11 missing) ----------------
const comp=course('companions');
comp.cards=(comp.cards||[]).concat([
PP(46,"Salman al-Farsi (رضي الله عنه)","Narrator of the du'a-and-qadr hadith; the convert on a quest.","Class (Nov 8): the quintessential convert on a journey, on a quest. He was in Madinah before the Prophet ﷺ arrived. His Christian teacher told him to look for the Prophet ﷺ, and he brought a gift to test him (the gift versus sadaqah test). He narrates \"nothing repels the divine decree except du'a\" (Tirmidhi 2139, Da'if per Darussalam; treat it as a weak hadith when quoting).","Hadith class on du'a and qadr (Nov 1 and Nov 8).","Hadith classes, Nov 1 and Nov 8"),
PP(47,"Umm Sulaym (رضي الله عنها)","Mother of Anas ibn Malik.","Class (Nov 18): devout; she brought Anas to serve the Prophet ﷺ at about ten years old and asked him to pray for him. (The transcript gives her name as Rumaysa bint Milhan; check the spelling.)","Hadith 13 and the biography of Anas.","Hadith class, Nov 18"),
PP(48,"Abu Talhah al-Ansari (رضي الله عنه)","Stepfather of Anas ibn Malik.","Class (Nov 18): Anas's stepfather. Class was not sure of more details, so check them with your TA.","Hadith 13 and the biography of Anas.","Hadith class, Nov 18"),
PP(49,"Abu al-Darda' (رضي الله عنه)","Ibn Rajab's candidate for the man who asked for an action.","Class (Dec 6): Ibn Rajab suggests the man who said \"show me an action that will enter me into the garden\" may be Abu al-Darda'. The answer: \"do not become angry, and the garden is yours.\"","Hadith 16, \"Do not get angry\".","Hadith class, Dec 6"),
PP(50,"Al-Husayn ibn 'Ali (رضي الله عنه)","Younger brother of al-Hasan; martyred at Karbala.","Class (Nov 8): leader of the youth of Paradise; he chose to stand against the Umayyads and was martyred at Karbala. Class said Jibril brought the soil of Karbala to the Prophet ﷺ (as taught in class).","Hadith 11 introduction (Nov 8).","Hadith class, Nov 8"),
PP(51,"Fatimah al-Zahra' bint Muhammad ﷺ (رضي الله عنها)","The Prophet's ﷺ youngest daughter.","Class (Nov 8): wife of 'Ali and mother of al-Hasan and al-Husayn. (Do not confuse her with Fatimah bint Qays, a different Companion.)","Hadith 11 introduction (Nov 8).","Hadith class, Nov 8"),
PP(52,"Mu'awiyah ibn Abi Sufyan (رضي الله عنه)","A Companion who founded the Umayyad rule in Damascus.","Class (Nov 8): al-Hasan relinquished the caliphate to him to stop bloodshed, in the year known as the year of unity.","Hadith 11 introduction (Nov 8).","Hadith class, Nov 8"),
PP(53,"Wahshi ibn Harb (رضي الله عنه)","Killed Hamza at Uhud, and later became Muslim.","Class (Dec 6): the Prophet ﷺ did not have him killed. The example shows restraint when one has the power to take revenge.","Hadith 16, \"Do not get angry\".","Hadith class, Dec 6"),
PP(54,"Hamza ibn 'Abd al-Muttalib (رضي الله عنه)","The Prophet's ﷺ uncle, martyred at Uhud.","Class (Dec 6): killed by Wahshi at Uhud. Called Sayyidina Hamza in class.","Hadith 16, \"Do not get angry\".","Hadith class, Dec 6"),
PP(55,"Sulayman ibn Surad (رضي الله عنه)","Narrator of the incident of two men abusing each other.","Class (Dec 6): the Prophet ﷺ taught the one who was angry to say \"a'udhu billahi min ash-shaytan ir-rajim\" (Sahih al-Bukhari 3282 and 6115).","Hadith 16, \"Do not get angry\".","Hadith class, Dec 6"),
PP(56,"Al-Miswar ibn Makhramah (رضي الله عنه)","Example of the Salaf's scrupulousness (wara').","Class (Nov 8, from Ibn Rajab): he stored food, disliked a rain cloud because it would hurt the price of his stock, then blamed himself: do I dislike what benefits the Muslims? (The transcript gives the name only; check the identity in Ibn Rajab.)","Hadith 11 and Ibn Rajab's commentary.","Hadith class, Nov 8")
]);
comp.updated='Companions mentioned in our classes so far (not a complete list)';

// ---------------- QUR'ANIC SCIENCES ----------------
addKnow('quran',[
KK('g_q1',"Basmalah: is it a verse? The strongest view (Nov 5)","Two views: 1) it is a verse at the start of every surah (Shafi'i and others; evidence: Uthman's copies carry it before every surah except al-Tawbah); 2) it is only a separator (Malik and Abu Hanifa). Strongest (class): it is a verse of al-Fatihah, and in the other surahs only a separator. Practical: if the imam does not recite it aloud, both are correct; do not call an imam wrong either way.","Hadith on dividing the prayer: Sahih Muslim 395 (Abu Hurairah: \"I have divided the prayer into two halves...\")",'Qur\'an class, Nov 5'),
KK('g_q2',"Order of the surahs: three views, and the strongest","1) Ijtihad of the Companions. 2) Mixed: mostly from the Prophet ﷺ, except al-Anfal and al-Tawbah. 3) All of it from the Prophet ﷺ: the strongest view (he recited them in order, and Uthman kept it). Following the order is obligatory when writing the Mushaf and recommended in recitation.","Class: \"I needed to know... the strongest opinion\".",'Qur\'an class, Nov 5'),
KK('g_q3',"Surah lengths: Tiwal, Mi'un, Mathani, Mufassal","Tiwal: the seven long surahs (memorize). Mi'un: about 100 verses or more. Mathani: under 100, often repeated. Mufassal: the short surahs at the end, strongest view from Surah Qaf to the end (some say from al-Fath). The Mi'un and Mathani boundaries are disputed.","Class: \"good luck if you don't know what mufassal is\".",'Qur\'an class, Nov 5'),
KK('g_q4',"The Madani surahs: memorize the shorter list (27)","Agreed Madani (20): al-Baqarah, Al 'Imran, an-Nisa', al-Ma'idah, al-Anfal, at-Tawbah, an-Nur, al-Ahzab, Muhammad, al-Fath, al-Hujurat, al-Hadid, al-Mujadilah, al-Hashr, al-Mumtahanah, al-Jumu'ah, al-Munafiqun, at-Talaq, at-Tahrim, an-Nasr. Disputed (12, al-Itqan): al-Fatihah, ar-Ra'd, ar-Rahman, as-Saff, at-Taghabun, al-Mutaffifin, al-Qadr, al-Bayyinah, az-Zalzalah, al-Ikhlas, al-Falaq, an-Nas. Al-Hajj is also debated. Count: 27 or 28 Madani.","Class: \"Why don't we just know the 27 surahs in Medina? Always memorize the least.\"",'Qur\'an class, Sep 29; study '),
KK('g_q5',"The seven ahruf: what are they? Three groups of opinions","1) No basis (for example seven subjects or seven levels of knowledge). 2) Weak but with some basis (seven qira'at, seven tribes, seven types of verses). 3) Strong: seven Arab dialects; seven synonymous ways; seven types of difference. No opinion is 100% certain, so first say there is a difference of opinion.","Class: \"I need to know this because that's part of the science of the Quran\". The scholar names are good to know but not required.",'Qur\'an class, Nov 12 and Nov 17'),
KK('g_q6',"Ahruf are NOT the qira'at","Ahruf: revealed in the Prophet's time, exactly seven, from Allah via Jibril. Qira'at: the ways of reciting transmitted later by the imams, ten authentic ones, still read today. Do not equate the seven ahruf with the seven (or ten) qira'at.","Class: most Muslims think the hadith of the ahruf means the qira'at, and \"it is not. I think you need to know this.\"",'Qur\'an class, Nov 12'),
KK('g_q7',"Do the ahruf exist today? Three positions","1) Only one harf (Tabari, Tahawi, Ibn Hibban). 2) All seven (Zarqani). 3) A portion of the seven is preserved: the strongest view. The long arguments with names are good to know, but the three positions are what to know.","Class: \"a portion of the seven are preserved. That's what you need to know.\"",'Qur\'an class, Nov 17'),
KK('g_q8',"Wisdom of the seven ahruf (four benefits)","1) Easier memorization (the only one the hadith states explicitly). 2) It shows the Qur'an's miraculous nature. 3) It shows the Prophet's ﷺ truthfulness: he was unlettered, yet it came in many dialects, all eloquent. 4) It shows the honour of this Ummah: no other nation was given its book in such a manner.","Scholars differ on the grading of the Ibn Mas'ud 'seven doors' narration. A similar 'state the wisdoms' question was on Quiz 3.",'Qur\'an class, Nov 18'),
KK('g_q9',"Three conditions of an authentic qira'ah","• 1. It agrees with Arabic grammar (at least one valid way).\n• 2. It agrees with one of the Uthmanic mushafs.\n• 3. It has an authentic (sahih) chain back to the Prophet ﷺ.\n• If a recitation fails any of these, it is shadhdh (irregular, not accepted as Qur'an).\nAnother view: Shaykh Yasir Qadhi (An Introduction to the Sciences of the Qur'aan) adds that the chain must be mutawatir (narrated by so many people that agreeing on a mistake is impossible).","Teacher counted these three on her fingers, three times.",'Qur\'an class, Nov 18'),
KK('g_q10',"Qira'at numbers (class: 'I want you to know')","Hafs 'an 'Asim is about 95% of the Muslim world. Warsh 'an Nafi' is about 3% (Morocco, Algeria, part of Tunisia). Ibn Mujahid collected seven (d. 324 AH); Ibn al-Jazari (d. 833 AH) made it ten.","corrects the class slip: it was Ibn al-Jazari, not al-Shatibi, who made it ten.",'Qur\'an class, Nov 18')
]);
addNotes('quran',[
N('qg1','Gap-fill: Basmalah, surah order and surah lengths','Nov 3 to Nov 10',
`• Basmalah: two views and the strongest (see the Must Knows card). It opens 113 surahs (not at-Tawbah) and appears inside Surah An-Naml 27:30, so there are 114 in all.
• Surah order: three views; the strongest is that all of it is from the Prophet ﷺ.
• Surah lengths: Tiwal, Mi'un, Mathani, Mufassal (see the card). The Mufassal is "separated" by the many Basmalahs.
• Madani surahs: learn the shorter list of 20 agreed Madani surahs (card), plus the 12 disputed.`,
'Qur\'an transcripts Nov 5; (gap audit P1)'),
N('qg2','Gap-fill: the ahruf and the qira\'at (what class said to know)','Nov 12 to Nov 18',
`• Ahruf: three groups of opinions on what they are (no basis; weak; strong). The strong group: seven dialects, seven synonymous ways, seven types of difference. Say there is a difference of opinion and never state one as certain.
• Ahruf are not the qira'at (origin, number, time).
• Ahruf today: only one harf, all seven, or a portion (strongest).
• Wisdom: easier memorization, miraculous nature, the Prophet's ﷺ truthfulness, the honour of this Ummah.
• Qira'ah is authentic if: it agrees with Arabic grammar, agrees with a Uthmanic mushaf, and has a sahih chain (must be mutawatir). Hafs about 95%; Warsh about 3%.`,
'Qur\'an transcripts Nov 12-18 (gap audit P1)')
]);
const qa=course('quran');
qa.quizzes=(qa.quizzes||[]).concat([
Q('q6p','Class points practice (Surahs, Basmalah, Ahruf and Qira\'at)','Practice from points stressed from Nov 3 to Nov 18. NOT a real quiz.',[
M("What is the strongest view on the Basmalah?",["A verse of al-Fatihah, and in other surahs only a separator","A verse of every surah","It is not part of the Qur'an","It is a verse only in an-Naml"],[0],"Class (Nov 5): the Basmalah is a verse of al-Fatihah and only a separator in the other surahs.",{1:"A view held by some, but not the strongest in class.",2:"It is part of the Qur'an (it is in 27:30).",3:"An-Naml has one inside the surah, but that is not the view."},'Qur\'an class, Nov 5'),
M("What is the strongest view on the order of the surahs?",["All of it is from the Prophet ﷺ","It was the ijtihad of the Companions","Mostly from the Prophet ﷺ except al-Anfal and al-Tawbah","It is in order of revelation"],[0],"The third view is the strongest. Following the order is obligatory when writing the Mushaf and recommended in recitation.",{1:"The first view.",2:"The second view.",3:"The order is not the order of revelation."},'Qur\'an class, Nov 5'),
M("Where does the Mufassal begin, on the strongest view?",["Surah Qaf","Surah al-Baqarah","Surah al-Anfal","Surah Yusuf"],[0],"The strongest view: from Surah Qaf to the end. Some say from al-Fath.",{1:"The Tiwal begins there.",2:"Not the start.",3:"Not the start."},'Qur\'an class, Nov 5'),
TF("The seven ahruf are the same as the seven qira'at.",false,"The ahruf were revealed in the Prophet's ﷺ time and are exactly seven; the qira'at are the transmitted ways of reciting, ten authentic ones.","True is the common mistake class warned about.",'Qur\'an class, Nov 12'),
M("Which view on the ahruf today is the strongest?",["A portion of the seven is preserved","Only one harf is left","All seven are preserved","None is preserved"],[0],"Position three: a portion of the seven is preserved.",{1:"Tabari, Tahawi and Ibn Hibban.",2:"Zarqani.",3:"Not a view in class."},'Qur\'an class, Nov 17'),
M("What are the three conditions of an authentic qira'ah? (3 correct answers)",["It agrees with Arabic grammar","It agrees with a Uthmanic mushaf","It has a sahih chain","It is read by many people","It is the easiest to recite"],[0,1,2],"Grammar, the Uthmanic mushaf, an authentic chain.\nAnother view: Shaykh Yasir Qadhi adds that the chain must be mutawatir.",{3:"Popularity is not a condition.",4:"Ease is not a condition."},'Qur\'an class, Nov 18'),
M("About what percentage of the Muslim world reads Hafs 'an 'Asim?",["About 95%","About 50%","About 3%","About 20%"],[0],"Hafs about 95%. Warsh about 3% (Morocco, Algeria, part of Tunisia).",{1:"Too low.",2:"That is Warsh.",3:"Too low."},'Qur\'an class, Nov 18')
],'Practice from the points stressed in class; not the real quiz.')
]);
addKnow('quran',[
AT2(102,'ثلاثة شروط',"Three conditions of an authentic qira'ah","• Agreement with Arabic grammar.\n• Agreement with a Uthmanic mushaf.\n• An authentic chain.\nAnother view: Shaykh Yasir Qadhi adds mutawatir.","",false,'Qur\'an class, Nov 18')
]);

// ---------------- TAZKIYAH ----------------
const tz=course('tazkiyah');
tz.updated='–12 (knowledge and intention through all seven traps)';
(tz.cards||[]).forEach(c=>{ if(typeof c.back==='string') c.back=c.back.replace('Class covered 1 to 3.','Class covered all seven (Dec 10).'); });
const tn=(tz.notes||[]).find(n=>n.id==='t06');
if(tn) tn.body=tn.body.replace('Class covered 1-3.','Class covered all seven (Dec 10).');
const TC=(tag,front,back,why,src)=>({id:'tg'+(++TC.n),tag,front,back,why:why||'',src:src||'Tazkiyah class (gap audit P1)'}); TC.n=0;
tz.cards=(tz.cards||[]).concat([
TC('The seven traps',"Trap 3: major sins","Iblis makes them look light and sells wishful thinking: \"faith is only the declaration, actions do not matter\". Counter: keep fear and hope balanced; never feel secure from Allah's plan, never despair.","Class (Dec 10): as class put it, no good deed benefits with shirk and no sin harms with tawhid is the devil's spin, not the truth."),
TC('The seven traps',"Trap 4: minor sins","The devil belittles them until you persist. Persistence is worse than the sin. No sin is major with repentance and seeking forgiveness, and no sin is minor with persistence. The parable: people on barren land gather sticks, and together they make a fire to bake bread.","Hadith \"beware of minor sins\" as taught in class (attributed to Ibn Mas'ud, Dec 10).",'Tazkiyah class, Dec 10'),
TC('The seven traps',"Trap 5: permissible things","He busies you with the permissible so you miss many acts of obedience, then you drop recommended acts of the Sunnah, then become lax in the obligations.","",'Tazkiyah class, Dec 10'),
TC('The seven traps',"Trap 6: good deeds that are not the best","He beautifies lesser good deeds to keep you from the best (what Allah loves from what Allah loves more). Few reach this obstacle; only people of insight who know the ranks of deeds avoid it.","",'Tazkiyah class, Dec 10'),
TC('The seven traps',"Trap 7: the devil's army","He sends his cavalry and infantry against the servant, with hand, tongue and heart. The higher the rank the bigger the army; only prophets and the awliya' reach this. No defence except to put on war gear and fight for Allah (the book calls it the worship of hostility, 'ubudiyyat al-muraghamah). The closer to Allah, the more the attack.","",'Tazkiyah class, Dec 10'),
TC('List',"Major sins by the limb that commits them (Dec 10)","Heart: shirk, persisting in sin, despair, feeling secure from Allah's plan. Tongue: false witness, slandering chaste women, false oaths, sorcery. Stomach: intoxicants, an orphan's wealth, usury. Private parts: zina and the like. Hands: killing, theft. Feet: fleeing from battle. Whole body: disobeying parents.","Class: \"it's important to know what they are, know how they're organised according to the limbs\". The slide says 17; check the count against your slide. Her anchors: Surah Al-Baqarah 2:21 (the first command) and 2:22 (the first prohibition); Surah Al-Furqan 25:43 (took his desire as his god).",'Tazkiyah class, Dec 10'),
TC('Reference',"Two verses on Allah's forbearance (memorize)","Surah An-Nahl 16:61 and Surah Fatir 35:45 (the last verse of Fatir): if Allah were to impose blame on people for their wrongdoing He would not leave a single creature on the earth, but He defers them to a set term.","Teacher (Nov 5): \"Memorize it. One is in an-Nahl, one is the last verse in Fatir.\" Pair with al-Halim.",'Tazkiyah class, Nov 5')
]);
addKnow('tazkiyah',[
KK('g_t1',"Three registers with Allah (memorize; hadith of 'A'ishah)","One register Allah never forgives (shirk); one He does not care about (what is between the servant and Allah); one He leaves nothing of (the rights of people). If you wrong someone you have wronged two: Allah and the person. Allah may forgive His part, but not the person's right unless they forgive.","As taught in class, Nov 5; the hadith number was not given.",'Tazkiyah class, Nov 5'),
KK('g_t2',"Hadith to memorize: the believer is not a slanderer or curser (Oct 22)","\"The believer is not one who attacks people's honour, nor curses, nor is obscene, nor foul-mouthed.\" It removes the perfection of iman, not iman itself. See Tirmidhi 1977.","Tirmidhi 1977: Hasan (Darussalam).",'Tazkiyah class, Oct 22'),
KK('g_t3',"Hadith qudsi on forgiveness (memorize at least the meaning)","Even if your sins reach the clouds, ask and Allah forgives; meet Him without shirk and He meets you with forgiveness nearly filling the earth. See Tirmidhi 3540.","Tirmidhi 3540: Hasan (Darussalam).",'Tazkiyah class, Oct 22'),
KK('g_t4',"Scholar over worshipper hadith (memorize)","\"The superiority of the scholar over the worshipper is like my superiority over the least of you.\" See Tirmidhi 2685 (Abu Umamah). In class class used a \"full moon over the stars\" version (that wording is in Abu Dawud 3641). Also: in the Mu'awiyah hadith (Bukhari 71), \"khayr\" is indefinite, meaning unlimited good.","Class stressed the Mu'awiyah hadith (Bukhari 71, Sahih). Tirmidhi 2685: Hasan (Darussalam). The \"full moon over the stars\" wording is in the Abu al-Darda' hadith, Abu Dawud 3641 (Sahih, al-Albani); the Tirmidhi version 2682 is graded Da'if by Darussalam.",'Tazkiyah class, Sep 10'),
KK('g_t5',"Two kinds of excuse (Oct 15)","An excuse that justifies (\"what's the big deal?\") cancels repentance. An excuse that acknowledges (\"I have no excuse, I was weak\") belongs to complete repentance.","Class: \"That's what I need.\"",'Tazkiyah class, Oct 15'),
KK('g_t6',"Reflection assignments: how Tazkiyah is assessed","Tazkiyah has no final. It is assessed through assignments that ask for reflection and for understanding of the assigned readings and what is taught in class. Class said Tazkiyah is about reflections, and the sign you are learning is change in how you react.","Confirmed by Ināyah (Dec 14).",'Tazkiyah class Nov 12')
]);
addNotes('tazkiyah',[
N('tg1','Reflection prompts for your assignments','Understanding, not exam prep',
`Tazkiyah has no final. Your assignments ask for reflection and understanding of the readings and of what is taught in class. These prompts use only what the class taught; answer them in your own words and your own life.
• The sign you are learning (class): how do you now react differently to the same situation, in a way more pleasing to Allah?
• Al-Harawi's three conditions of repentance (regret, relinquishing, apology): which one do you find hardest, and what would doing it look like this week?
• Two kinds of excuse: when did you last give an excuse that justifies, and how would an excuse that acknowledges have sounded?
• Resolve without action is only a wish: what is one thing you resolved that you have not yet acted on?
• Pillar 3 of self-reckoning (obedience you are pleased with counts against you): where do you see this in yourself?
• The seven traps of the devil: which trap do you recognise most, and what is one practical step against it?
• The three registers with Allah: whose rights (people's) do you still owe?
• Forbearance (Surah An-Nahl 16:61, Surah Fatir 35:45): how has Allah's deferral of your sins shown up in your life?`,
'Tazkiyah class guides and notes')
]);
})();
