// Arabic terms with English meanings. AT(id, arabic, transliteration, english, extra, star)
// star=true puts the card under ⭐ Shaykah's Must Knows (class said to know it); otherwise it is a flashcard.
// Arabic spellings are given without vowel marks unless the class guide wrote them with vowels. English meanings come from the finals handouts.
const AT=(id,ar,tr,en,why,star,src)=>({id:'a'+id,tag:star?"⭐ Shaykah's Must Knows":'Arabic term',ar,front:tr,back:en,why:why||'',src:src||'Class terms and finals handouts'});
YOK.know('aqeedah',[
AT(1,'عقيدة',"ʿaqīdah","Creed; the things hearts affirm and hold as certain, with no doubt. From ʿaqd, to tie firmly.","Class: the definition comes in the exam every year.",true,'Aqeedah class'),
AT(2,'توحيد',"tawḥīd","Singling out Allah with worship and leaving the worship of anything else.","",false),
AT(3,'توحيد الربوبية',"tawḥīd al-rubūbiyyah","Oneness of Lordship: Allah alone in His actions, such as creating and providing (6:164).","",false),
AT(4,'توحيد الألوهية',"tawḥīd al-ulūhiyyah","Oneness of worship: worship only Allah (16:36).","",false),
AT(5,'توحيد الأسماء والصفات',"tawḥīd al-asmāʾ waʾl-ṣifāt","Oneness of His Names and Attributes: affirm them without likening and without denying (42:11).","",false),
AT(6,'تعطيل',"taʿṭīl","Denying Allah's revealed attributes.","",false),
AT(7,'تشبيه',"tashbīh","Likening Allah's attributes to those of creation.","Ahl al-Sunnah affirm without likening and without denying (42:11).",false),
AT(8,'نبي',"nabī","Prophet: receives revelation but is not commanded to deliver it as a new message.","Every rasūl is a nabī, but not every nabī is a rasūl.",false),
AT(9,'رسول',"rasūl","Messenger: receives revelation and is commanded to deliver it.","",false),
AT(10,'خاتم النبيين',"khātam al-nabiyyīn","Seal of the Prophets: no prophet comes after Muḥammad ﷺ (33:40).","Know the Prophet's ﷺ characteristics in Matn 40-41 'like you know your name' (Dr. Haifaa).",true,'Aqeedah class guide; finals handout'),
AT(11,'قدر',"qadar","Divine decree.","",false),
AT(12,'القدرية',"al-Qadariyyah","Say humans have absolute free will, independent of Allah.","",false),
AT(13,'الجبرية',"al-Jabriyyah","Say humans have no will and are moved like a tool.","Ahl al-Sunnah: a real human will, bound by Allah's will (81:28-29).",false),
AT(14,'فطرة',"fiṭrah","The natural disposition to recognise and worship the Creator.","In the textbook (al-Fawzān, pg. 97-98) 7:172 means the fiṭrah attests to Allah's Oneness, so no one has an excuse.",false),
AT(15,'ميثاق',"mīthāq","The covenant; the fiṭrah is linked to it.","",false),
AT(16,'شفاعة',"shafāʿah","Intercession: mediating for someone with one who can meet the need. Conditions: Allah's permission, and Allah being pleased with the person interceded for (a person of tawḥīd).","",false),
AT(17,'تسليم',"taslīm","Surrender: full acceptance of what Allah and His Messenger ﷺ said, without distorting it or reinterpreting it by opinion (Matn 62-65; 4:65).","",false),
AT(18,'متن',"matn","Here: each numbered line of al-Ṭaḥāwī's creed (al-ʿAqīdah al-Ṭaḥāwiyyah).","Memorize the MEANING of each boxed matn (it comes in the exams).",true,'Aqeedah class guide')
]);
YOK.know('fiqh',[
AT(1,'فقه',"fiqh","Linguistically: deep understanding. Technically (ash-Shāfiʿī): knowledge of practical legal rulings derived from detailed evidences.","",false),
AT(2,'شريعة',"sharīʿah","Linguistically: the path to a flowing water source. Technically: the entire religion Allah legislated (45:18).","Shari'ah is divine and error-free; fiqh is human understanding and fallible.",false),
AT(3,'مذهب',"madhhab","School of thought. The surviving four: Ḥanafī, Mālikī, Shāfiʿī, Ḥanbalī.","",false),
AT(4,'اجتهاد',"ijtihād","A qualified scholar's exhaustive effort to deduce rulings from detailed evidences.","",false),
AT(5,'تقليد',"taqlīd","Following a qualified scholar's ruling without examining the proofs. Fine for the layperson (16:43).","",false),
AT(6,'شرط',"sharṭ","Condition: outside the prayer, needed before it begins and throughout (purity, time, qiblah, ʿawrah, intention).","",false),
AT(7,'ركن',"rukn","Pillar: part of the prayer itself (opening takbīr, Fātiḥah, rukūʿ, sujūd). If missed, even by forgetting, the prayer is invalid.","",false),
AT(8,'أذان',"adhān","The call to prayer: a public proclamation with revealed phrases that the time has begun.","",false),
AT(9,'إقامة',"iqāmah","The second call, when the prayer is about to start.","",false),
AT(10,'حيض',"ḥayḍ","Menstruation: blood from the uterus of a healthy adult woman.","",false),
AT(11,'نفاس',"nifās","Postnatal bleeding.","",false),
AT(12,'استحاضة',"istiḥāḍah","Irregular bleeding from a blood vessel (ʿirq) that is not menstruation.","",false),
AT(13,'تيمم',"tayammum","Dry ablution: wipe the face and hands with pure soil when water cannot be found or used.","",false),
AT(14,'وتر',"witr","Linguistically: the odd number. A night prayer, time from ʿIshāʾ to true dawn.","",false),
AT(15,'سجود السهو',"sujūd al-sahw","Two prostrations to repair an unintentional error in the prayer. It cannot repair a missing pillar.","",false),
AT(16,'استخارة',"istikhārah","Praying two voluntary rakʿahs and making the du'a to seek what is best between two permissible options.","",false),
AT(17,'استشارة',"istishārah","Consulting trustworthy, knowledgeable people before deciding.","Do this before istikhārah.",false)
]);
YOK.know('hadith',[
AT(1,'حديث',"ḥadīth","Linguistically: something new or recent, and speech. Technically: any statement, action, approval or description ascribed to the Prophet ﷺ.","",true,'Hadith finals handout; Quiz 1 key'),
AT(2,'إسناد',"isnād","The chain of transmitters through which scholars traced the text back to the Prophet ﷺ.","",false),
AT(3,'متن',"matn","The text of the hadith.","",false),
AT(4,'متواتر',"mutawātir","Narrated by so many at every level that agreeing on a lie is inconceivable.","Number vs authenticity are separate questions (exam point).",true,'Hadith class'),
AT(5,'آحاد',"āḥād","Any report that does not reach mutawātir.","Three types: mashhūr (3 or more), ʿazīz (not less than 2), gharīb (one at some level).",false),
AT(6,'صحيح',"ṣaḥīḥ","Authentic: connected chain, ʿadālah of every narrator, complete ḍabṭ, no shudhūdh, no ʿillah.","",false),
AT(7,'نية',"niyyah","Linguistically: purpose, determination and will. Technically: what distinguishes acts of worship from habits, and one act of worship from another.","",false),
AT(8,'إحسان',"iḥsān","Excellence: to worship Allah as if you see Him; and if you do not see Him, He sees you (Hadith 2).","",false),
AT(9,'بدعة',"bidʿah","Linguistically: to start, to originate. Technically: a new belief or practice in the religion with no basis in the Qur'an or Sunnah.","",false),
AT(10,'نصيحة',"naṣīḥah","Sincerely wishing and seeking what is good for another. Linguistically: to purify, and to join what is scattered.","",false),
AT(11,'ورع',"waraʿ","Leaving the doubtful, and even some permissible things, to protect religion and honour.","",false),
AT(12,'شبهات',"shubuhāt","Doubtful matters between the clear ḥalāl and clear ḥarām.","",false),
AT(13,'طيب',"ṭayyib","Pure, wholesome, free of defect. Ḥalāl is the baseline; ṭayyib adds purity and ethics.","",false),
AT(14,'حسد',"ḥasad","Resenting another's blessing and wishing it removed. Ḥarām.","",false),
AT(15,'غبطة',"ghibṭah","Wishing the same good for yourself without wishing the other loss. Praiseworthy in religion.","",false)
]);
YOK.know('quran',[
AT(1,'قرآن',"qurʾān","Linguistically: from qaraʾa, to read or recite. Technically: the uncreated Arabic speech of Allah, revealed to Muḥammad ﷺ, preserved in the maṣāḥif and transmitted mutawātir.","Memorize the full definition word for word.",true,'Quran Sciences class guide; finals handout'),
AT(2,'وحي',"waḥy","Revelation. Linguistically: to signify something quickly and discreetly.","",false),
AT(3,'إيحاء',"īḥāʾ","The act of inspiring; also used for inspiration to others besides prophets.","",false),
AT(4,'وحي متلو',"waḥy matluww","Recited revelation: the Qur'an.","",false),
AT(5,'وحي غير متلو',"waḥy ghayr matluww","Unrecited revelation: the Sunnah, with meaning from Allah and wording from the Prophet ﷺ.","",false),
AT(6,'مكي',"Makkī","Revealed before the Hijrah, wherever it was revealed.","Classification is by TIME, not place (memorize the Usmani sentence).",true,'Quran Sciences class'),
AT(7,'مدني',"Madanī","Revealed after the Hijrah, wherever it was revealed (e.g. 5:3 at ʿArafah).","",false),
AT(8,'سبب النزول',"sabab al-nuzūl","The event or question that was the direct cause of the revelation of a verse or surah.","",false),
AT(9,'إنزال',"inzāl","Sending down ALL AT ONCE (97:1, 44:3).","Memorize: inzāl = all at once; tanzīl = bit by bit (this will be on exams).",true,'Quran Sciences class guide'),
AT(10,'تنزيل',"tanzīl","Sending down BIT BY BIT, according to need (17:106).","",true,'Quran Sciences class guide'),
AT(11,'آية',"āyah","Linguistically: a sign, a lesson, a miracle. Technically: a part of the Qur'an with a beginning and an end, in a specific place in a specific surah.","",false),
AT(12,'سورة',"sūrah","Linguistically: a fence or wall; also high rank. Technically: a specific group of verses with a beginning, an end and a name.","",false),
AT(13,'الأحرف السبعة',"al-aḥruf al-sabʿah","The seven aḥruf: the various ways in which the verses of the Qur'an are read; the hadith is mutawātir (21 Companions).","Know the seven types of difference (teacher's instruction).",true,'Quran Sciences class'),
AT(14,'قراءات',"qirāʾāt","The various ways of reciting the Qur'an that exist today, transmitted with authentic chains.","",false),
AT(15,'مصحف',"muṣḥaf","A bound, written copy of the Qur'an (plural: maṣāḥif).\nSuhuf (loose pages gathered together, from Abu Bakr's collection) were not a bound book and not an official copy for the Ummah.\nThe maṣāḥif are the official standard copies made by Sayyiduna ʿUthman (raḍiyAllāhu ʿanhu).","",false),
AT(16,'لغة',"lughatan","Linguistically (the linguistic meaning).","In definition answers, always give BOTH the linguistic and the technical meaning.",true,'TA score-release email'),
AT(17,'اصطلاحا',"iṣṭilāḥan","Technically (the technical meaning).","In definition answers, always give BOTH the linguistic and the technical meaning.",true,'TA score-release email')
]);
YOK.know('tazkiyah',[
AT(1,'تزكية',"tazkiyah","Purification and development of the soul.","",false),
AT(2,'منازل',"manāzil","Stations: the stages of the heart's journey to Allah. You keep what you gained earlier.","",false),
AT(3,'محاسبة',"muḥāsabah","Self-reckoning: distinguishing what you owe from what you own.","Three pillars (memorize).",true,'Tazkiyah class'),
AT(4,'توبة',"tawbah","Repentance. Al-Harawi's three conditions: regret (nadam), relinquishing (iqlāʿ), apology (iʿtidhār).","",true,'Tazkiyah class'),
AT(5,'فطرة',"fiṭrah","The natural disposition.","",false)
]);
