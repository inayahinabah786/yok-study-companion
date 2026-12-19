// Gap-fill round 2, part 2: Hadith first (P2/P3 and conflicts from the audit); Qur'anic Sciences and Tazkiyah follow below.
// Verses were checked on Quran.com (Saheeh International) on 2026-12-14. Hadith numbers and grades were checked on sunnah.com. Verse text is shown by the app wherever a reference like 3:134 appears.
(function(){
const KK=(id,front,back,why,src)=>({id,tag:"⭐ Shaykah's Must Knows",front,back,why:why||'',src:src||''});
const AT2=(id,ar,tr,en,why,star,src)=>({id:'g'+id,tag:star?"⭐ Shaykah's Must Knows":'Arabic term',ar,front:tr,back:en,why:why||'',src:src||'Class terms'});
const course=id=>YOK.courses.find(c=>c.id===id);
const addCards=(cid,list)=>{const c=course(cid); c.cards=(c.cards||[]).concat(list);};
const addNotes=(cid,list)=>{const c=course(cid); c.notes=(c.notes||[]).concat(list);};
const addQuiz=(cid,q)=>{const c=course(cid); c.quizzes=(c.quizzes||[]).concat([q]);};

// ===================== HADITH =====================
addCards('hadith',[
AT2(201,'قوة العدل',"qūwat al-ʿadl","In al-Mawlud's scheme, the faculty that keeps the other three (rational, irascible and desiring) in balance.","The four capacities of the self in Imam al-Mawlud's Purification of the Heart (Dec 6): rational, irascible (ghadab), desiring (shahwah) and the power of balance.",false,'Hadith class, Dec 6'),
AT2(202,'كاظم',"kāẓim","One who swallows his anger and holds it in; stronger than merely suppressing it. The Qur'anic praise is for those who restrain anger (3:134), even when able to retaliate.","Hadith 16, Dec 6.",false,'Hadith class, Dec 6'),
AT2(203,'احتياط',"iḥtiyāṭ","Precaution: leaving what is doubtful to be safe.","Linked to Hadith 11 and wara'.",false,'Hadith class, Nov 8'),
AT2(204,'تقوى',"taqwā","From w-q-y: to guard, protect, ward off. Guarding yourself from what Allah forbade by following His commands.","Hadith 10, Nov 8.",false,'Hadith class, Nov 8'),
KK('g_e11',`Hadith 16: the remedies for anger in class`,`Forbearance (hilm) and humility; remember that there is no actor but Allah; cold wudu'; silence; sit down if standing and lie down if sitting; seek refuge in Allah from the accursed shaytan.`,`Imam al-Mawlud (Purification of the Heart, tr. Hamza Yusuf): anger is the "swelling ocean" of the heart's diseases; two treatments: remove it entirely, or restrain it when it shows. The root of the diseases is love of the world (or self-admiration). Class, Dec 6.`,`Hadith class, Dec 6`),
KK('g_e12',`Four levels of wara' (scrupulousness)`,`1) Leave the haram. 2) Leave the doubtful. 3) Leave some permissible things that may lead to the doubtful. 4) Complete wara': leave even some of the permissible. Wara' is also called iḥtiyāṭ (precaution).`,`Hadith 11, Nov 8. Class gave Abu Bakr's wara' (vomiting food of a doubtful source) as an example.`,`Hadith class, Nov 8`)
]);
addNotes('hadith',[
{id:'hg1',title:'Hadith 16 (do not become angry): more from class',sub:'Dec 6',src:'Hadith class notes',body:`• The hadith: a man said "Advise me" and the Prophet ﷺ said "Do not become angry", three times (Sahih al-Bukhari 6116, Abu Hurayrah). Ibn Rajab's candidate for the questioner is Abu al-Darda'.
• The Qur'anic frame: Surah Al 'Imran 3:133-135. Those who spend in ease and hardship, restrain anger and pardon people, and who remember Allah and seek forgiveness and do not persist knowingly. "Kazim" means to swallow the anger, which is stronger than just suppressing it, and is praised most when you have the power to retaliate.
• The four capacities of the self in Imam al-Mawlud's scheme: rational, irascible (ghadab), desiring (shahwah), and the power of balance (qūwat al-'adl) that keeps the three in harmony.
• Imam al-Mawlud (Purification of the Heart, translated by Hamza Yusuf): anger is the "swelling ocean" among the heart's diseases. Two treatments: remove it entirely, or restrain it when it shows. Roots of all diseases: love of the world, or self-admiration ('ujb).
• Remedies in class: forbearance and humility; no actor but Allah; cold wudu'; silence; change position (sit if standing, lie down if sitting); seek refuge in Allah.
• "Do not supplicate against yourselves, your children, your servants or your wealth, lest it coincide with an hour in which Allah answers" (Sunan Abi Dawud 1532, Jabir; Sahih per al-Albani).
• The fitan hadith as a simile for how fast conflict escalates: "the sitting one is better than the standing, the standing better than the walking, the walking better than the running" (Sahih al-Bukhari 7081, Abu Hurayrah).
• Examples of restraint when able to retaliate: the Conquest of Makkah, and Wahshi, killer of Hamza, who was forgiven. 'Umar ibn 'Abd al-'Aziz: whoever is protected from desire, anger and covetousness is successful. Al-Hasan al-Basri's four (raghbah, rahbah, shahwah, ghadab).`},
{id:'hg2',title:'Hadiths 9 to 11: more from class',sub:'Nov 1 and Nov 8',src:'Hadith class notes',body:`• Qur'an references the class used for halal and tayyib: 2:168 and 2:172 (believers told to eat the lawful and good things), 23:51 (messengers told to eat the good things), 5:100 (the bad and the good are not equal), 7:157 (the Prophet makes the good things lawful) and 14:24-25 (a good word like a good tree).
• 2:260 is a different topic: Ibrahim asks so that his heart may be at rest, a good example of a question asked for reassurance.
• 4:148 belongs to the discussion of those who publicly announce their sins (al-mujahirun), with Bukhari 6069.
• Hadith 9: A'ishah's narration (Sahih al-Bukhari 4993): had the first thing revealed been "do not drink wine", they would have said "we will never leave wine". Gradualism. Khabbab's narration of the tortured Companions (Sahih al-Bukhari 6943) is the example of patience.
• Taqwa is from w-q-y: to guard or ward off. Wara' is piety in the sense of guarding yourself from the doubtful.
• People whose du'a is answered, as class listed them: the oppressed, the one fasting at the time of breaking the fast, the traveller, the pilgrim and the parent for the child. Etiquette: do not be hasty; do not call the answer slow when you have blocked its path with disobedience.
• Four levels of wara': leave the haram; leave the doubtful; leave some permissible that may lead to doubt; complete wara'.
• Halal and tayyib also covers ethical sourcing and humane raising. An example of the question of what is tayyib: investment funds linked to weapons manufacturers.`},
{id:'hg3',title:'Hadiths 4, 7, 8, 11, 13 and 14: further points',sub:'Nov 1 to Nov 22',src:'Hadith class notes',body:`• Hadith 4: Ibn Mas'ud calls the Prophet ﷺ "al-sadiq al-masduq" (the truthful, the confirmed). The Pen was commanded to write everything that will be, in the Preserved Tablet. Evil happens within Allah's knowledge and will, but He does not command it, is not pleased with it, and punishes it. Saying it happens outside His will is the Mu'tazila position.
• Hadith 7: nasihah to the Qur'an includes believing it is the uncreated speech of Allah (from Ibn Rajab). Al-Qadi 'Iyad was born in Ceuta in 476 AH (1083 CE); his Shifa lists signs of the Prophet's ﷺ nature (the class spoke of 13).
• Hadith 8: for 13 years the Prophet ﷺ gave peaceful da'wah in Makkah before fighting; "fight" does not mean "kill".
• Hadith 11: sincere brotherhood includes disliking the sin but not hating the person. Al-Hasan ibn 'Ali was the eldest son of 'Ali and Fatimah; he resembled the Prophet ﷺ and is a leader of the youth of Paradise. He relinquished the caliphate to Mu'awiyah to stop bloodshed, in the year of unity (41 AH / 661 CE).
• Hadith 13: the question "was gradualism only for people of the past?" Class answer: it still applies, but for those born Muslim, leaving the haram is only the minimum, so keep adding obligations. "No envy except two": wealth spent day and night in right, and the Qur'an recited night and day. This is ghibtah (admiration and healthy competition), not hasad. Anas: raised by his mother Umm Sulaym, stepfather Abu Talha, brought to serve the Prophet ﷺ at 10; the Prophet ﷺ never scolded him.
• Hadith 14: the married adulterer is stoned (from the Sunnah) and the unmarried fornicator is lashed (the Qur'an). The hudud are deterrents with a very high evidence bar: four witnesses or a confession. Taking a life is for the ruler, not for individuals; Abu Bakr refused to execute a man who insulted him. Three of the four rightly guided caliphs were killed by people who took matters into their own hands.
• Abdullah ibn Mas'ud settled in Iraq (Kufa) and taught circles.`},
{id:'hg4',title:'Hadith 15 and the course',sub:'Nov 22',src:'Hadith class notes',body:`• Humour and sarcasm are allowed if truthfulness, dignity and sacred limits are not harmed. Avoid excessive banter in mixed company.
• Advise family with hikmah, then step back and make du'a.
• Unannounced guests: Surah An-Nur 24:27-28, ask permission and go back if told to; you are not obliged to open.
• Reading Qur'an in gatherings in homes is not a bid'ah.
• Teacher's reading: Jonathan Brown, Hadith: Muhammad's Legacy in the Medieval and Modern World, and Misquoting Muhammad; Maher Hathout, In Pursuit of Justice. Read hadith holistically, not a single narration alone.
• Course: the exam covers up to Hadith 19 according to the Nov 22 summary. The final is late January or early February.`}
]);
addQuiz('hadith',Q('hg2p','Hadith gap-fill: recall (Hadiths 4 to 16)','Practice on points added from classes 4 to 16. NOT a real quiz.',[
M("In Hadith 16, 'kazim' means:",["To swallow the anger, stronger than just suppressing it","To get angry and then apologize","To avoid the person","To argue calmly"],[0],"Surah Al 'Imran 3:134 praises those who restrain anger; kazim is stronger than suppress, most of all when you have the power to retaliate.",{1:"Not the meaning.",2:"Not the meaning.",3:"Not the meaning."},'Hadith class, Dec 6'),
M("Which are among the remedies for anger in class? (select all that apply)",["Cold wudu'","Silence","Sit if standing, lie down if sitting","Seeking refuge in Allah"],[0,1,2,3],"All are remedies given in class, along with forbearance, humility and remembering that there is no actor but Allah.",{},'Hadith class, Dec 6'),
TF("In Hadith 14, the married adulterer is stoned and the unmarried fornicator is lashed.",true,"Stoning is from the Sunnah and lashes from the Qur'an. The hudud need four witnesses or a confession.","False reverses the two.",'Hadith class, Nov 18'),
M("What does 'ihtiyat' mean?",["Precaution: leaving what is doubtful","A type of du'a","The pilgrimage","Spending in charity"],[0],"Linked to wara' in Hadith 11.",{1:"Not related.",2:"Not related.",3:"Not related."},'Hadith class, Nov 8'),
TF("Gradualism means born Muslims may leave the haram slowly.",false,"Class: for those born Muslim, leaving the haram is only the minimum; keep adding obligations.","True is not the class answer.",'Hadith class, Nov 18')
]));

// ===== Qur'anic Sciences gap-fill =====
addCards('quran',[
KK('g_q1',"7 + 1 certain facts about the ahruf","1) They are from Allah, brought by Jibril. 2) They were given for ease on the ummah. 3) Different Companions were taught different ahruf. 4) The differences are small. 5) Each harf is complete. 6) There are exactly seven. 7) They began in Madinah.\n+1 Benefit: it shows the Companions' care for the Qur'an.","Class: write the 100% facts for yourself so that years from now you still have them. Order and wording are class's summary (Nov 17).","Class, Nov 17"),
KK('g_q2',"Never write 'always' on an exam","Class's warning: anytime you write always or whenever, it is wrong, because there is nothing that is 'ever' without an exception. Example: the rule about reasons of revelation and its exception.","Answer exactly what is asked, and avoid absolute words unless the question demands them.","Class, Oct 15"),
KK('g_q3',"Teacher's closing on the ahruf (Dec 9, guest teacher)","We cannot put forth a definitive conclusion about what the ahruf were, and we do not need to. What we have today is a faithful preservation of the ahruf that Sayyiduna Uthman determined. There is no such thing as multiple versions of the Qur'an.","The three points to remember. Uthman is Uthman ibn Affan, the third Caliph.","Class, Dec 9"),
AT2('301','عَدْل',"ʿadl","Upright and just in character (the quality behind Kullu al-Sahabati ʿudul: all the Companions are upright). Different from thiqah (reliable in memory and accuracy).","Class, Nov 17"),
]);
addNotes('quran',[
{id:'qg1',title:'Evidence for the ahruf: the hadith',sub:'Nov 10 and Nov 17',src:'to 15, sunnah.com',body:`• Ibn Abbas: the Prophet ﷺ said, "Gabriel recited the Qur'an to me in one way. Then I requested him to read it in another way, and continued asking him until he ultimately recited it in seven different ways." (Sahih al-Bukhari 4991, Sahih; also Sahih Muslim 819 a.)
• Umar and Hisham ibn Hakim: Umar heard Hisham reciting Surat al-Furqan differently from how the Prophet ﷺ had taught him. The Prophet ﷺ approved both recitations: "The Qur'an was revealed in seven ahruf." (Sahih al-Bukhari 4992 and 2419, Sahih; Sahih Muslim 818 a.)
• Ubayy ibn Kaʿb: two men recited in styles Ubayy disliked; the Prophet ﷺ approved both. (Sahih Muslim 820 a.)
• Ubayy ibn Kaʿb: the Prophet ﷺ met Jibril and said, "I have been sent to an illiterate nation." Jibril answered that the Qur'an was revealed in seven modes. (Jami at-Tirmidhi 2944, Hasan per Darussalam.)
• Teacher's key point: the seven are essentially one in meaning. The differences do not change halal and haram. "This is very important."
• 21 Companions narrated the hadith of the ahruf, so it is mutawatir.`},
{id:'qg2',title:'The speech of Allah; names of the Qur\'an',sub:'Sep 10',src:'Class, Usmani, Qur\'an 9:6',body:`• Proof that the Qur'an is the words of Allah: Surat at-Tawbah 9:6, "so that he may hear the words of Allah [i.e., the Qur'an]." (Saheeh International.)
• A translation is not the Qur'an (class view): the translation is not the original Qur'an, so the rulings that apply to the Arabic mushaf do not apply to a translation. Class point, not a ruling quoted from a book.
• Names of the Qur'an: Mufti Muhammad Taqi Usmani gives five names. Some scholars count about 55 names, others 90 or more, because they count attributes (descriptions) as names.`},
{id:'qg3',title:'Stage 2 vs stage 3 of the compilation: memorise the contrasts',sub:'Oct 22',src:'Class, Usmani, Qadhi',body:`• Stage 2 is the compilation of Sayyiduna Abu Bakr (the first Caliph). Stage 3 is the compilation of Sayyiduna Uthman ibn Affan (the third Caliph).
• Reason: Abu Bakr's was to preserve the Qur'an after the deaths at Yamamah; Uthman's was to end disputes over recitation.
• Arrangement and ahruf: Abu Bakr's copy was arguably not arranged in the order we have; Uthman's copies are in the order we have today and follow the Quraysh dialect.
• Number of copies: Abu Bakr had one copy; Uthman had several copies sent to the main cities.
• Zayd ibn Thabit (the Prophet's ﷺ chief scribe) led both. The four who memorised, and Zayd, are a Must Know.
• There were 24 scribes of revelation, among them the four Rightly Guided Caliphs (class).`},
{id:'qg4',title:'Background for muhkam and mutashabih (hold for Dec 16-17)',sub:'Dec 10, guest teacher',src:'Class, Qur\'an 48:10 and 7:54',body:`• Early community (the Salaf): kept 'aqidah simple. Imam Malik, asked about istiwa' (Allah rising over the Throne), is reported in class to have said that believing in it is a must and asking how is a bid'ah. (Class report; the wording was not checked in a classical book.)
• Schools on the attributes: Athari/Hanbali affirm them as they came (ithbat); Ash'ari consign the meaning to Allah (tafwid) or interpret (ta'wil); Maturidi is similar to Ash'ari; the Mu'tazila strip the attributes (ta'til).
• Order the early sects appeared (class): Khawarij, then Shia, then Mu'tazila.
• Verses used: 48:10, "The hand of Allah is over their hands"; 7:54, "then established Himself above the Throne."
• Class did not flag this as exam material on Dec 10. It is background for the muhkam and mutashabih chapter.`},
{id:'qg5',title:'Qira\'at: names to know',sub:'Nov 18',src:'',body:`• Class on Nov 18: "you don't even worry about the exam, but I need you to learn" these names.
• The ten qiraʾat imams and some transmitters: Nafiʿ (Qalun, Warsh); Ibn Kathir (al-Bazzi, Qunbul); Abu ʿAmr (al-Duri, al-Susi); Ibn ʿAmir; ʿAsim (Shuʿbah, Hafs); Hamzah; al-Kisaʾi; Abu Jaʿfar; Yaʿqub; Khalaf. Hafs from ʿAsim is the recitation most widely used today.
• Famous Tabiʿun the qiraʾat passed through: Hasan al-Basri, Saʿid ibn al-Musayyib, ʿAbdullah ibn al-Zubayr (class said you have to know these names).
• The rules of tajwid came after the practice: the Companions applied the recitation first, and scholars then made the science.
• Qiraʾat are named after later imams because those imams devoted their lives to teaching the recitation, not because the Companions did not recite it.
• Correction: credit for completing the ten goes to Ibn al-Jazari, not al-Shatibi.`},
{id:'qg6',title:'Where class, the book and the quiz key differ',sub:'Quran gap-fill',src:'Class, Quiz 4 key, Usmani',body:`• Last verse revealed: the class mentioned 5:3, but the Quiz 4 key and the app use 2:281. For a quiz, follow the key (2:281). Class view: 5:3, which speaks of the religion being completed.
• First complete surah: al-Fatihah; the class also noted al-Muddaththir as the first surah revealed after the break.
• Madani surahs: the class said 27; the book gives 27 or 28 (and 86 or 87 Makki). Say "27/28" if unsure.
• Printing dates (class, not exam material): roughly 1600s, then the 1800s by non-Muslims, then the 1900s a Muslim edition, the Cairo edition at the order of King Fuad. The book's dates are Hamburg 1694, St Petersburg 1787 and Cairo 1925.
• Ahruf plural: a small plural (3 to 10).`}
]);
addQuiz('quran',Q('qgp','Qur\'anic Sciences gap-fill: recall','Practice on points added from classes 1 to 17. NOT a real quiz.',[
M("The Prophet ﷺ approved both Umar's and Hisham ibn Hakim's recitations of Surat al-Furqan. What does this show?",["The Qur'an was revealed in seven ahruf","The Qur'an has seven different texts","Hisham was wrong","Umar should recite louder"],[0],"Sahih al-Bukhari 4992: 'The Qur'an was revealed in seven ahruf.' The seven are essentially one in meaning.",{1:"There are no multiple versions of the Qur'an.",2:"Both were approved.",3:"Not related."},'Class, Nov 10'),
TF("The differences between the ahruf change what is halal and what is haram.",false,"Class stressed that the seven are essentially one in meaning and do not change halal and haram.","True is not the class answer.",'Class, Nov 17'),
M("Which verse is used to prove the Qur'an is the words of Allah?",["9:6","48:10","7:54","2:21"],[0],"9:6: 'so that he may hear the words of Allah [i.e., the Qur'an].'",{1:"This verse speaks of the hand of Allah over their hands.",2:"This verse speaks of istiwa'.",3:"This verse commands worship."},'Class, Sep 10'),
M("Which verse was used in class when discussing the attribute of the hand of Allah?",["48:10","9:6","24:21","66:8"],[0],"48:10: 'The hand of Allah is over their hands.'",{1:"Not the verse.",2:"Not the verse.",3:"Not the verse."},'Class, Dec 10'),
TF("In the final exam, it is good practice to write 'always' for every rule.",false,"Class warned that writing 'always' is wrong because there is nothing without exceptions.","True is not the class answer.",'Class, Oct 15'),
M("Who is credited with completing the ten qira'at?",["Ibn al-Jazari","al-Shatibi","Ibn Mujahid only","al-Suyuti"],[0],"The class corrected this slip: Ibn al-Jazari, not al-Shatibi.",{1:"Not the correction.",2:"Ibn Mujahid is known for the seven.",3:"Not related."},'Class, Nov 18')
]));

// ===== Tazkiyah gap-fill (assessed by reflection and understanding; no final) =====
addCards('tazkiyah',[
AT2('311','إِنَابَة',"inābah","Continually turning back to Allah, the believer's permanent state. Tawbah is the single act of repentance; inābah is the ongoing return.","Class, Dec 10"),
AT2('312','إِخْلَاص',"ikhlāṣ","Sincerity: doing the deed for Allah alone.","Class"),
AT2('313','رِيَاء',"riyāʾ","Showing off: doing a deed so that people see it.","Class"),
AT2('314','كِبْر',"kibr","Arrogance: rejecting the truth and looking down on people.","Class"),
AT2('315','عُجْب',"ʿujb","Self-admiration: being impressed with oneself and one's deeds.","Class"),
AT2('316','يَقِين',"yaqīn","Certainty of faith.","Class"),
AT2('317','فَقْر',"faqr","Utter need before Allah: meeting Allah in a state of poverty and need.","Class, Nov 18"),
AT2('318','عُبُودِيَّة',"ʿubūdiyyah","Servanthood: the state of being a servant of Allah.","Class"),
AT2('319','مِنَّة',"minnah","A favour: recognising that every good thing is a favour from Allah.","Class, Nov 18"),
AT2('320','غَفْلَة',"ghaflah","Heedlessness: being unaware of Allah and the purpose of life.","Class"),
KK('g_t1',"After a sin: what the insightful person looks at","1) The promise and the threat: what could Allah do to me? 2) The command and the prohibition: did Allah order or forbid this?","The man of insight does not stop at the act; he looks at what Allah said about it.","Class, Nov 5"),
KK('g_t2',"Tawbah: steps taught on Nov 12","1) Nadam: regret. 2) Stop the sin and replace it with a good deed (tabdil). 3) Firm resolve (ʿazm) not to return. When a person's right is involved, apologise to Allah first (\"Number one is Allah\"), then the person.","Added to al-Harawi's three conditions.","Class, Nov 12"),
KK('g_t3',"\"My tawbah needs tawbah\"","Repenting from the shortcomings of your tawbah, for example praying Fajr only a few minutes before sunrise. Do not dwell on the sin; return and keep moving.","Class, Oct 29 and Nov 12","Class"),
KK('g_t4',"The nafs: memorise","The nafs is the source of evil and the destination of wrongdoing, and there is no good in it except what Allah gives. Admit: \"I do have an ego.\" The Khutbat al-Hajah asks refuge from the evils of our souls (Sunan Abi Dawud 2118, Sahih per al-Albani).","Class: \"I want you to memorize it.\" The exact Arabic is in Madarij al-Salikin, pp. 486-490 (check the book).","Class, Nov 18"),
KK('g_t5',"Sayyid al-Istighfar: its meaning","Sahih al-Bukhari 6306 (Shaddad ibn Aws): the best way of asking forgiveness. Class's points: meet Allah in a state of utter need (faqr); and \"my sign that I am truthful is how I respond to my sins.\"","Learn the du'a from Bukhari 6306.","Class, Nov 18"),
KK('g_t6',"Sayings class said to memorise","Hasan al-Basri: Were it not for the scholars, people would become like animals. Al-Kanud (ungrateful): Hasan al-Basri's definition, and Abu ʿUbayda: the one with little good, like land that bears nothing.","These are quoted in the book and class; they are sayings of the Salaf, not hadith.","Class, Sep 10 and Oct 22"),
KK('g_t7',"Allah as al-Halim and al-ʿAdil","Class's summary of the Nov 18 class: Allah is al-Halim, the Forbearing, and al-ʿAdil, the Just.","The names pair with the 'Two reasons Allah lets a servant fall' card.","Class, Nov 18"),
]);
addNotes('tazkiyah',[
{id:'tg1',title:'Qur\'an passages the class used (references)',sub:'Reflection support',src:'verified on Quran.com',body:`• Surat al-Baqarah 2:21-22: worship your Lord who created you; do not attribute equals to Allah (Dec 10).
• Surat al-Furqan 25:43: "Have you seen the one who takes as his god his own desire?" (Dec 10).
• Surat an-Nur 24:40: the darkness upon darkness, "he to whom Allah has not granted light, for him there is no light." (quoted in Madarij on bid'ah, Dec 10).
• Surat al-A'raf 7:23: Adam's du'a, "Our Lord, we have wronged ourselves...".
• Surat Al 'Imran 3:14: beautified for people is the love of desires (Oct 15).
• Surat at-Tahrim 66:8: "repent to Allah with sincere repentance" (nasuh tawbah).
• Surat an-Nahl 16:53: "whatever you have of favor, it is from Allah" (Nov 18).
• Surat an-Nur 24:21: "not one of you would have been pure, ever, but Allah purifies whom He wills" (Nov 18).
• Surat al-Hujurat 49:7: Allah has endeared faith to you and made it pleasing in your hearts (Nov 18).`},
{id:'tg2',title:'Knowledge and sincerity',sub:'Ibn Qudamah, Book of Knowledge',src:'Class, book',body:`• Knowledge of sincerity (ikhlas, doing a deed for Allah alone) and of the diseases of the heart is also obligatory knowledge, according to the people of spirituality (Ibn Qudamah al-Maqdisi). Other scholars said the knowledge meant is jurisprudence, or the Qur'an and Sunnah; Ibn Qudamah's answer covers what to believe, what to do and what to avoid.
• In the hadith about understanding the religion, the one word to underline is khayr (good). It is indefinite in Arabic, so it means unlimited good.
• These next sayings are quoted in the book. They are sayings of early Muslims, not hadith of the Prophet ﷺ, so do not present them as hadith.
• Sayyiduna Ibn ʿAbbas (raḍiyAllāhu ʿanhuma), the Prophet's ﷺ cousin, said the scholars are above the devotees (those who only worship) by 700 degrees (levels), and between each two degrees is a distance of 500 years of travel. The class example: someone who spends the hours before dawn learning and reviewing Qur'an is, by this saying, above someone who spends those hours only in voluntary prayer. This is why knowledge must be sought sincerely.
• Sayyiduna Muʿadh ibn Jabal (raḍiyAllāhu ʿanhu) said: learning knowledge for Allah's sake is khashyah (reverent fear of Allah); seeking it is worship; studying it together is glorifying Allah (tasbih); searching for it is jihad (striving); teaching it to someone who does not know is charity; and giving it to those who deserve it brings you close to Allah. He is the Companion to whom the Prophet ﷺ said, "By Allah, I love you" (Sunan Abi Dawud 1522).
• Al-Hasan al-Basri (a leading early scholar of the generation after the Companions) said: "Were it not for the scholars, people would have become like animals." Animals eat, drink and sleep; knowledge is what raises a human being above that.`},
{id:'tg3',title:'Reflect: how do I respond after a sin?',sub:'Assignment support',src:'Class notes',body:`• Reflection questions class gave: Am I mostly repenting or mostly wronging myself? Which five major flaws do I have? What are my five daily sins and my excuses for them?
• After a sin: look at the promise and the threat, then at the command and the prohibition; feel nadam; stop and replace with a good deed; resolve not to return; apologise to Allah first, then to any person wronged.
• Tazkiyah has no final. It is assessed through reflections and your understanding of the readings and class.
• Book named in class (Dec 3): Talbis Iblis by Ibn al-Jawzi, a classical book on Iblis's deceptions.`}
]);
addQuiz('tazkiyah',Q('tgp','Tazkiyah gap-fill: recall','Practice for understanding. Tazkiyah has no final.',[
M("Which describes inabah?",["Continually turning back to Allah","A single act of repentance","A kind of fasting","A kind of du'a for rain"],[0],"Tawbah is the single act; inabah is the ongoing return, the believer's permanent state.",{1:"This describes tawbah.",2:"Not related.",3:"Not related."},'Class, Dec 10'),
M("According to class, what is first when you have wronged a person?",["Apologise to Allah first, then to the person","Apologise only to the person","Ignore it","Tell others"],[0],"\"Number one is Allah.\"",{1:"Allah first.",2:"Not advised.",3:"Not advised."},'Class, Nov 12'),
M("The two things the insightful person looks at after a sin are:",["The promise and threat, and the command and prohibition","His mood and his friends","His wealth and his health","Nothing"],[0],"This is the answer given in class on Nov 5.",{1:"Not the answer.",2:"Not the answer.",3:"Not the answer."},'Class, Nov 5'),
TF("Sayyid al-Istighfar was narrated by Sayyidunā Shaddād ibn Aws (raḍiyAllāhu ʿanhu).",true,"Narrated by Sayyidunā Shaddād ibn Aws (raḍiyAllāhu ʿanhu), in Sahih al-Bukhari 6306; Sahih.","It was narrated by him, so False is wrong.",'sunnah.com'),
M("Which Qur'an verse did the class use for 'the one who takes his own desire as his god'?",["25:43","24:21","66:8","16:53"],[0],"25:43.",{1:"Different verse.",2:"Different verse.",3:"Different verse."},'Class, Dec 10')
]));
})();
