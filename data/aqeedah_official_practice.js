// Aqeedah practice sets built from the topics, question styles and official answer keys of Quiz 2 (Matn 18-43) and Quiz 3 (Matn 44-90).
// Practice only, not the real quizzes. Matn wording is from the matn text already in the app (al-Fawzan's numbering); verses checked on Quran.com
// (Saheeh International); hadith checked on sunnah.com (Sahih al-Bukhari 99, 3885, 4712). No student scores or answers are stored.
(function(){
const A=YOK.courses.find(c=>c.id==='aqeedah'); if(!A) return;
const NOTE='Practice set in the style of the real quiz. Not the real quiz.';
const TB='al-Fawzān, Commentary on al-Ṭaḥāwiyyah; Aqeedah class';
const X={};

// ---------- Matn 18-39 (Quiz 2 style) ----------
const a=Q('q2ap','Practice: Matn 18-39, in the style of Quiz 2','Names and attributes of Allah ﷻ, what He was before creation, His knowledge, measure and will. Question types like the real Quiz 2: choose the word, select all that apply, true or false, and type the exact word of the matn.',[
M("Matn 16: Bringing the creation into existence did not add anything to His ______ that was not there already.",["attributes","angels","subjects","mercy only"],[0],
 "Matn 16 says that creating did not add anything to His attributes.\n• Meaning: Allah ﷻ did not become more perfect or gain a new quality when He created. Everything He is, He always was.\n• Example: a person becomes a mother or a doctor and gains a new title. Allah ﷻ never gained a title.\n• Matn 17 adds that His attributes have no beginning and no end.",
 {1:"Angels are part of creation; the matn is about what Allah ﷻ Himself has.",2:"'Subjects' appears in Matn 20, about the name al-Rabb, not in this line.",3:"Mercy is one attribute, but the matn speaks of all His attributes."},TB+" (Matn 15-17)",NOTE),
TF("Allah ﷻ only became al-Khāliq (the Creator) at the moment He created the creation.",false,
 "False. Matn 18 says it was not only after the point of creation that He could be considered al-Khāliq.\n• The ability and the name were always His, even when there was nothing yet to create.\n• Creation does not give Him the name. It only shows what was already true of Him.",
 "True would mean Allah ﷻ gained a quality over time, which Matn 16 and 17 reject.",TB+" (Matn 18-21)",NOTE),
M("Nor was it only after the point of origination that He could be considered ______. (Matn 19)",["al-Bāriʾ (the Originator)","al-Khāliq (the Creator)","al-Muṣawwir (the Fashioner)","al-Karīm (the Generous)"],[0],
 "Matn 19 pairs origination (the act of bringing into being) with the name al-Bāriʾ.\n• Matn 18 pairs creation with al-Khāliq. Read the two lines together, they are a pair.\n• Both names were His before anything existed.",
 {1:"al-Khāliq is the name in Matn 18, which speaks of creation.",2:"al-Muṣawwir (the Fashioner) is a different name; it is not in this line.",3:"al-Karīm is not in this matn."},TB+" (Matn 18-21)",NOTE),
M("Matn 20: He was always ______ even if there were no subjects, and always ______ even if there was no creation. (Select both.)",["al-Rabb (the Lord)","al-Khāliq (the Creator)","al-Muḥyī (the Giver of life)","al-Bāriʾ (the Originator)"],[0,1],
 "Matn 20 names two: al-Rabb and al-Khāliq.\n• al-Rabb (the Lord) has a subject who is ruled and cared for (a marbūb). Allah ﷻ had the meaning of Lordship even before any subject existed.\n• al-Khāliq (the Creator) has creation (a makhlūq). He had the meaning of Creator even before any creation existed.\n• al-Muḥyī and al-Bāriʾ are in Matn 21 and 19.",
 {2:"al-Muḥyī is the example of Matn 21 (giving life to the dead).",3:"al-Bāriʾ is in Matn 19."},TB+" (Matn 20)",NOTE),
FB("Matn 21: ...similarly, He is worthy of the name al-Khāliq (the Creator) before He ______ them.","created",
 "Matn 21 says that just as He is al-Muḥyī (the Giver of life) to the dead after having given them life, He possessed this name before giving life to anything; similarly, He is worthy of the name al-Khāliq before He created them.\n• The word is \"created\".\n• Point: He had the name first, then the act.",
 TB+" (Matn 21)",NOTE,["created"]),
FB("Matn 25: He is not in ______ of anything.","need",
 "Matn 25: He is not in need of anything. This is the meaning of His name al-Ghanī (the Self-Sufficient).\n• Everything depends on Him (Matn 23). He depends on nothing.\n• A reminder from Qur'an 35:15: \"O mankind, you are those in need of Allāh, while Allāh is the Free of need, the Praiseworthy.\"",
 TB+" (Matn 22-25)",NOTE,["need"]),
M("\"There is nothing like unto Him, and He is the Hearing, the Seeing.\" Which reference is this verse?",["Qur'an 42:11 (Surah ash-Shūrā)","Qur'an 2:255 (Ayat al-Kursī)","Qur'an 112:4 (Surah al-Ikhlāṣ)","Qur'an 59:22 (Surah al-Ḥashr)"],[0],
 "It is Qur'an 42:11 (Surah ash-Shūrā). Matn 26 is taken from it.\n• The first half, \"there is nothing like unto Him\", rejects likening Allah ﷻ to creation (tashbīh).\n• The second half, \"the Hearing, the Seeing\", rejects denying His attributes (taʿṭīl). Together they are the middle way.\n• 112:4 is also about no equal (\"nor is there to Him any equivalent\") but it is a different verse.",
 {1:"2:255 is Ayat al-Kursī (the Ever-Living, the Sustainer). It is the proof for Matn 10-11.",2:"112:4 says there is no equivalent to Him. Close in meaning, but the words of Matn 26 are 42:11.",3:"59:22 lists names of Allah ﷻ; it does not contain these words."},"Qur'an 42:11 (verified on Quran.com); "+TB+" (Matn 26)",NOTE),
M("Which reason does the Qur'an give that the One who created must know His creation? (Matn 27)",["\"Does He who created not know, while He is the Subtle, the Aware?\" (67:14)","\"He is the First and the Last\" (57:3)","\"Say, He is Allah, One\" (112:1)","\"And We have not sent you except as a mercy\" (21:107)"],[0],
 "Qur'an 67:14 is put as a question: \"Does He who created not know, while He is the Subtle, the Aware?\"\n• The argument: the Maker of a thing knows it. So the Creator of everything knows everything.\n• This is His all-encompassing knowledge, which the class linked to the name al-Muḥīṭ (the All-Encompassing).\n• Matn 27: He created the creation according to His divine knowledge.",
 {1:"57:3 is about His being First and Last, not about knowledge of creation.",2:"112:1 is about His oneness.",3:"21:107 is about the mercy of the Prophet's ﷺ message, Matn 43."},"Qur'an 67:14 (verified on Quran.com); "+TB+" (Matn 27)",NOTE),
FB("Matn 28: And He ordained all things in ______ ______.","due measure",
 "Matn 28: And He ordained all things in due measure.\n• Due measure (qadar, taqdīr) means Allah ﷻ fixed the exact measure, form and time of everything.\n• Qur'an 54:49: \"Indeed, all things We created with predestination.\" Qur'an 13:8: \"...And everything with Him is by due measure.\"\n• Type the matn's own words. 'His wisdom' is true of Allah ﷻ but it is not the matn's wording.",
 TB+" (Matn 28); Qur'an 54:49, 13:8 (verified)",NOTE,["due measure"]),
FB("Matn 29: And set a fixed ______ for them.","term",
 "Matn 29: And set a fixed term for them.\n• Every creature has an appointed term (ajal): a life span, and a time when it ends.\n• Qur'an 35:11: no one is granted a longer life, or has it shortened, except that it is in a register.\n• It follows Matn 28: measure first, then term.",
 TB+" (Matn 29); Qur'an 35:11 (verified)",NOTE,["term","terms"]),
M("Matn 30-32: Allah ﷻ knew what people would do before He created them. Why are people still rewarded or punished?",["Because reward and punishment follow what people actually choose and do, not His knowledge of it","Because Allah's knowledge forces people to act","Because people have no choice at all","Because punishment is not linked to actions"],[0],
 "Matn 31 says He knew what they would do. Matn 32 says He commanded them to obey and forbade them to disobey.\n• Knowing something in advance is not the same as forcing it. Allah ﷻ knows; the person chooses and acts.\n• So reward and punishment follow the person's own deeds.\n• This is the middle way between saying people have no choice (Jabriyyah) and saying people create their acts independently of Allah's will (Qadariyyah).",
 {1:"Knowing is not forcing. That is the mistake of the Jabriyyah.",2:"Matn 32 commands and forbids, which only makes sense if people can choose.",3:"Matn 32 links the command and the prohibition to reward and punishment."},TB+" (Matn 30-32)",NOTE),
FB("Matn 34: His will always comes to pass; His slaves have no ______ except as He has willed for them.","will",
 "Matn 34: His will always comes to pass; His slaves have no will except as He has willed for them.\n• People do have a will and a choice, but it works inside Allah's will. Qur'an 76:30: \"And you do not will except that Allāh wills.\"\n• Two wrong views: the Qadariyyah (people's will is independent) and the Jabriyyah (people have no will).",
 TB+" (Matn 34); Qur'an 76:30 (verified)",NOTE,["will"]),
M("Matn 35: He guides whom He wills out of His ______, and leads astray whom He wills out of ______.",["grace, justice","justice, grace","anger, mercy","wisdom, power"],[0],
 "Matn 35: He guides whom He wills, and protects and keeps them safe from harm out of His grace; and He leads astray whom He wills, and abases and afflicts them out of justice.\n• Guidance is a favour (grace) that no one has a right to.\n• Misguidance is never injustice: the person turned away, and Allah ﷻ does not wrong anyone.\n• Matn 36: all of them move between His grace and His justice.",
 {1:"The order is reversed: guidance is grace and misguidance is justice.",2:"Mercy and grace fit guidance, but 'anger' is not the matn's word.",3:"Wisdom and power are true of Allah ﷻ but not the words of this matn."},TB+" (Matn 35-36)",NOTE),
FB("Matn 38: There is no one to prevent His decree, nor anyone to override His judgment, nor anyone to overpower His ______.","command",
 "Matn 38: ...nor anyone to overpower His command.\n• Nothing can overpower His universal decree. People can disobey His legal commands, but that is the test, and it also happens only by His permission.\n• Matn 37: He is above all opponents and rivals.",
 TB+" (Matn 37-39)",NOTE,["command"])
],NOTE);
a.matns='18-39'; a.topic='d2';

// ---------- Matn 40-43 (Quiz 2 style) ----------
const b=Q('q2bp','Practice: Matn 40-43, in the style of Quiz 2','Who the Prophet ﷺ is, his finality and his message to all jinn and mankind. Question types like the real Quiz 2: fill the matn, select all that apply, true or false, and give Qur\'an evidence.',[
FB("Matn 40: And Muhammad ﷺ is His chosen slave, selected prophet, and messenger with whom He is ______.","pleased",
 "Matn 40: His chosen slave (al-muṣṭafā), selected prophet (al-mujtabā), and messenger with whom He is pleased (al-murtaḍā).\n• Three words for being picked by Allah ﷻ: chosen, selected, approved.\n• 'Slave' comes first: he is a slave of Allah. We do not praise him beyond that, and we do not belittle him.",
 TB+" (Matn 40)",NOTE,["pleased","well pleased"]),
M("Matn 41: He ﷺ is the final Prophet (khātam al-anbiyāʾ), ______, ______, and ______. (Select all that are in the matn.)",["the foremost of the pious","the chief of the Messengers","the beloved of the Lord of the Worlds","the first of the Messengers","the friend of the Lord of the Worlds"],[0,1,2],
 "Matn 41 has four titles: final Prophet, foremost (imām) of the pious, chief (sayyid) of the Messengers, and beloved (ḥabīb) of the Lord of the Worlds.\n• 'Chief' means the best of them; he is not the first of the Messengers.\n• 'Beloved' is the matn's word. Do not swap it for 'friend'.",
 {3:"He is the chief and the final Prophet, not the first Messenger.",4:"The matn's word is 'beloved' (ḥabīb), not 'friend'."},TB+" (Matn 41)",NOTE),
TF("Every claim to prophecy after Prophet Muḥammad ﷺ is false (ghayy) and based on whims and desires (hawā).",true,
 "True. Matn 42 says every claim to prophecy after him is false and based on whims and desires.\n• Qur'an 33:40: Muḥammad ﷺ is \"the Messenger of Allāh and seal [i.e., last] of the prophets.\"\n• A seal closes something: nothing is added after it.",
 "False would mean a later prophet could be genuine, which the seal of the prophets rules out.",TB+" (Matn 42); Qur'an 33:40 (verified)",NOTE),
FB("Matn 43: He ﷺ was sent to all of the jinn and all of mankind with truth, guidance, light, and ______.","illumination",
 "Matn 43: ...with truth, guidance, light, and illumination.\n• The four words: truth (ḥaqq), guidance (hudā), light (nūr), illumination (ḍiyāʾ).\n• 'Ultimate power' is not one of them.\n• All of the jinn and all of mankind: his message is universal, not for one people.",
 TB+" (Matn 43)",NOTE,["illumination"]),
M("Which verse says: \"O mankind, indeed I am the Messenger of Allāh to you all\"?",["Qur'an 7:158 (Surah al-Aʿrāf)","Qur'an 21:107 (Surah al-Anbiyāʾ)","Qur'an 25:1 (Surah al-Furqān)","Qur'an 34:28 (Surah Saba')"],[0],
 "Qur'an 7:158: \"Say, [O Muḥammad], 'O mankind, indeed I am the Messenger of Allāh to you all.'\"\n• It proves his message is for all people, not only Quraysh or the Arabs.\n• The other three verses are also evidence of universality; each has different words.",
 {1:"21:107: \"...except as a mercy to the worlds.\"",2:"25:1: \"...that he may be to the worlds a warner.\"",3:"34:28: \"...except comprehensively to mankind as a bringer of good tidings and a warner.\""},"Qur'an 7:158 (verified on Quran.com); "+TB+" (Matn 43)",NOTE),
M("Which verse says he was sent \"except as a mercy to the worlds\"?",["Qur'an 21:107 (Surah al-Anbiyāʾ)","Qur'an 7:158 (Surah al-Aʿrāf)","Qur'an 34:28 (Surah Saba')","Qur'an 25:1 (Surah al-Furqān)"],[0],
 "Qur'an 21:107: \"And We have not sent you, [O Muḥammad], except as a mercy to the worlds.\"\n• 'The worlds' includes all people and jinn, so it points to a universal message.\n• To remember: 'mercy' goes with 21:107 (al-Anbiyāʾ).",
 {1:"7:158 has 'O mankind... Messenger of Allāh to you all'.",2:"34:28 has 'comprehensively to mankind'.",3:"25:1 has 'warner to the worlds'."},"Qur'an 21:107 (verified on Quran.com); "+TB,NOTE),
M("Which verse says \"that he may be to the worlds a warner\"?",["Qur'an 25:1 (Surah al-Furqān)","Qur'an 21:107 (Surah al-Anbiyāʾ)","Qur'an 7:158 (Surah al-Aʿrāf)","Qur'an 34:28 (Surah Saba')"],[0],
 "Qur'an 25:1: \"Blessed is He who sent down the Criterion upon His Servant that he may be to the worlds a warner.\"\n• The Criterion (al-Furqān) is the Qur'an. It separates truth from falsehood.\n• The warning is for 'the worlds', not for one nation.",
 {1:"21:107 is 'a mercy to the worlds'.",2:"7:158 is 'O mankind... to you all'.",3:"34:28 is 'comprehensively to mankind'."},"Qur'an 25:1 (verified on Quran.com); "+TB,NOTE),
R("Name one Qur'anic evidence that the message of Prophet Muḥammad ﷺ is universal. Give the surah name, the verse number and the words of the verse.",
 "Any one of:\n• Surah al-Aʿrāf 7:158: \"O mankind, indeed I am the Messenger of Allāh to you all.\"\n• Surah Saba' 34:28: \"And We have not sent you except comprehensively to mankind as a bringer of good tidings and a warner.\"\n• Surah al-Anbiyāʾ 21:107: \"And We have not sent you... except as a mercy to the worlds.\"\n• Surah al-Furqān 25:1: \"...that he may be to the worlds a warner.\"",
 "A full answer has three parts: the surah name, the verse number, and the key words of the verse. The released Quiz 2 key did not show the teacher's model answer, so check yourself against these four verses, all checked on Quran.com (Saheeh International).",
 "Qur'an 7:158, 34:28, 21:107, 25:1 (verified); "+TB+" (Matn 43)",NOTE)
],NOTE);
b.matns='40-43'; b.topic='d4';

// ---------- Matn 44-90 (Quiz 3 style): evidence and exact words ----------
const c=Q('q3ep','Practice: evidence and exact words, Matn 44-90 (Quiz 3 style)','The kinds of questions the real Quiz 3 asked: Qur\'an proofs, who a verse is about, hadith matched to its matn, exact typed words, and naming a hadith on intercession.',[
M("Which two surahs contain the commands of the hijab? (Select both.)",["Surah an-Nūr","Surah al-Aḥzāb","Surah al-Fātiḥah","Surah al-Ikhlāṣ"],[0,1],
 "Two surahs carry the command:\n• Surah an-Nūr 24:31: believing women are to \"wrap [a portion of] their headcovers over their chests\".\n• Surah al-Aḥzāb 33:59: women are to \"bring down over themselves [part] of their outer garments\".\n• al-Fātiḥah and al-Ikhlāṣ are about other things (the opening prayer, and Allah's oneness).",
 {2:"al-Fātiḥah has no command about clothing.",3:"al-Ikhlāṣ is about Allah's oneness."},"Qur'an 24:31, 33:59 (verified on Quran.com); Aqeedah class",NOTE),
M("Surah al-Muddaththir 74:26 says \"I will drive him into Saqar.\" Who is the verse about?",["Al-Walīd ibn al-Mughīrah, the father of Khālid ibn al-Walīd","Abū Lahab","Abū Ṭālib","Abū Jahl"],[0],
 "The verse is about al-Walīd ibn al-Mughīrah, a leader of Quraysh and the father of Khālid ibn al-Walīd.\n• He heard the Qur'an and knew it was not ordinary speech. Then he \"thought and deliberated\" (74:18) and said: \"This is not but magic imitated [from others]. This is not but the word of a human being.\" (74:24-25)\n• For saying the Qur'an is human speech, Allah ﷻ threatened him with Saqar (74:26). This is the evidence for Matn 49-50.\n• Saqar is a name of Hellfire.",
 {1:"Abū Lahab is in Surah al-Masad (111).",2:"Abū Ṭālib is not the one in these verses.",3:"Abū Jahl is not the one in these verses."},"Qur'an 74:18-26 (verified on Quran.com); "+TB+" (Matn 49-50)",NOTE),
M("According to Qur'an 74:24-25, what did the man say about the Qur'an that brought the threat of Saqar?",["\"This is not but magic imitated [from others]. This is not but the word of a human being.\"","\"This is the word of an angel.\"","\"This is a poem of a poet.\"","\"This is the word of Allāh.\""],[0],
 "Qur'an 74:24-25: \"And said, 'This is not but magic imitated [from others]. This is not but the word of a human being.'\"\n• Calling the Qur'an the speech of a human being is the claim Matn 49 rejects: whoever hears it and says that it is the speech of man has disbelieved.\n• The Qur'an is the word of Allah ﷻ, not created, and not like the speech of human beings (Matn 48, 52).",
 {1:"The man did not say that.",2:"Not what 74:24-25 quotes.",3:"That would be true belief, not the reason for the threat."},"Qur'an 74:24-25 (verified on Quran.com); "+TB+" (Matn 48-52)",NOTE),
FB("Matn 63: Because no one is safe in his religion except the one who ______ himself completely to Allah and His Messenger ﷺ.","surrenders",
 "Matn 63: ...except the one who surrenders himself completely to Allah and His Messenger ﷺ.\n• Surrender (istislām) means giving yourself over to what Allah ﷻ and His Messenger ﷺ said, accepting it without twisting its wording (taḥrīf) or explaining it away (taʾwīl).\n• 'Submits' is close in meaning, but the matn's word is 'surrenders'. Typed answers are marked on the matn's exact word.",
 TB+" (Matn 63)",NOTE,["surrenders","surrender","surrenders himself"]),
FB("Matn 65: One's Islam is not ______ unless it is based on acceptance and submission.","secure",
 "Matn 65: One's Islam is not secure unless it is based on acceptance and submission.\n• Secure means safe from doubt and from being lost.\n• The proof is Qur'an 4:65: they do not truly believe until they make the Prophet ﷺ judge in their disputes, \"and then find within themselves no discomfort from what you have judged and submit in [full, willing] submission.\"",
 TB+" (Matn 65); Qur'an 4:65 (verified)",NOTE,["secure","safe"]),
M("Hadith of Abū Hurayrah, Sahih al-Bukhari 99:\n«أَسْعَدُ النَّاسِ بِشَفَاعَتِي يَوْمَ الْقِيَامَةِ مَنْ قَالَ لاَ إِلَهَ إِلاَّ اللَّهُ، خَالِصًا مِنْ قَلْبِهِ أَوْ نَفْسِهِ»\nWhich matn is this hadith evidence for?",["Matn 83: the intercession of the Prophet ﷺ is real","Matn 57: the people of Paradise will see Allah","Matn 85: Allah knew the exact number of those who enter Jannah","Matn 88: the final deeds dictate one's fate"],[0],
 "This hadith is evidence for Matn 83: the Shafāʿah (intercession) allocated to his ﷺ followers is real, as related in the ahadith.\n• English (sunnah.com): \"The luckiest person who will have my intercession on the Day of Resurrection will be the one who said sincerely from the bottom of his heart 'None has the right to be worshipped but Allah.'\"\n• Lesson: the intercession reaches the people of tawḥīd who said it sincerely.\n• Abū Hurayrah asked the question because he was eager to learn hadith.",
 {1:"Matn 57 is about seeing Allah in Paradise (the hadith of Jarīr, Bukhari 7434).",2:"Matn 85 is about knowledge of the number of people of Jannah and the Fire.",3:"Matn 88 is about final deeds."},"Sahih al-Bukhari 99 (sunnah.com); "+TB+" (Matn 83)",NOTE),
M("In Sahih al-Bukhari 99, who did the Prophet ﷺ say would be the luckiest to gain his intercession on the Day of Resurrection?",["The one who said sincerely, from the bottom of his heart, that none has the right to be worshipped but Allah","The one who prayed the most voluntary prayers","The one who gave the most charity","The one who memorised the whole Qur'an"],[0],
 "The Prophet ﷺ said: \"The luckiest person who will have my intercession on the Day of Resurrection will be the one who said sincerely from the bottom of his heart 'None has the right to be worshipped but Allah.'\"\n• The key word is sincerely (khāliṣan): the statement of tawḥīd said from the heart, not only with the tongue.\n• The other acts are good, but they are not what this hadith names.",
 {1:"Good, but not what this hadith says.",2:"Good, but not what this hadith says.",3:"Good, but not what this hadith says."},"Sahih al-Bukhari 99 (sunnah.com)",NOTE),
M("Hadith of Abū Saʿīd al-Khudrī, Sahih al-Bukhari 3885. When the Prophet ﷺ was told about his uncle Abū Ṭālib, what did he say?",["\"Perhaps my intercession will be helpful to him on the Day of Resurrection so that he may be put in a shallow fire reaching only up to his ankles.\"","\"He will enter Paradise by my intercession.\"","\"He will be taken out of the Fire completely.\"","\"My intercession will not be asked for.\""],[0],
 "Sahih al-Bukhari 3885 (English, sunnah.com): \"Perhaps my intercession will be helpful to him on the Day of Resurrection so that he may be put in a shallow fire reaching only up to his ankles. His brain will boil from it.\"\n• His punishment is lightened, but he is not taken out of the Fire.\n• Lesson: even the Prophet's ﷺ intercession does not take a person who died without Islam out of the Fire. Our intercession is for the people of tawḥīd.",
 {1:"The hadith does not say he enters Paradise.",2:"The hadith says his punishment is lightened, not that he leaves the Fire.",3:"The hadith says the intercession will help him a little."},"Sahih al-Bukhari 3885 (sunnah.com); "+TB+" (Matn 83)",NOTE),
TF("Because of the Prophet's ﷺ intercession, his uncle Abū Ṭālib is taken out of the Fire.",false,
 "False. In Sahih al-Bukhari 3885 the Prophet ﷺ says his intercession may help Abū Ṭālib only so that he is put in a shallow fire reaching his ankles.\n• His punishment is made lighter, but he is not taken out.\n• Remember the class point: if anyone's intercession could have helped a non-Muslim relative, it would have been the Prophet's ﷺ for his uncle.",
 "True would contradict the words of the hadith: a shallow fire up to his ankles.","Sahih al-Bukhari 3885 (sunnah.com); Aqeedah class",NOTE),
M("Sahih al-Bukhari 4712 describes the Day of Resurrection. Why do people go looking for someone to intercede for them with their Lord?",["The sun comes so close that they suffer distress and trouble they cannot bear","Because the books of deeds have been lost","Because the angels have left them","Because the Fire is closed"],[0],
 "The Prophet ﷺ described that Allah ﷻ gathers all people on one plain, and the sun comes so close that they suffer distress and trouble they cannot bear or stand. They say: \"Won't you look for someone who can intercede for you with your Lord?\" and go from prophet to prophet.\n• This is the start of the great intercession (al-shafāʿah al-ʿuẓmā), linked in class to the praised station (al-maqām al-maḥmūd, Qur'an 17:79).\n• Lesson: the Prophet ﷺ intercedes so that the waiting ends and judgment can begin.",
 {1:"The hadith gives the sun and the distress as the reason.",2:"Not in the hadith.",3:"Not in the hadith."},"Sahih al-Bukhari 4712 (sunnah.com); Qur'an 17:79 (verified); Aqeedah class",NOTE),
R("Name one hadith mentioned for Matn 83 (the intercession of the Prophet ﷺ). Quote it or give its meaning in your own words.",
 "Any one of these (all Sahih al-Bukhari, checked on sunnah.com):\n• Bukhari 99 (Abū Hurayrah): the luckiest person to gain his intercession is the one who said sincerely from his heart that none has the right to be worshipped but Allah.\n• Bukhari 3885 (Abū Saʿīd al-Khudrī): his intercession may help his uncle Abū Ṭālib so that he is put in a shallow fire up to his ankles.\n• Bukhari 4712 (Abū Hurayrah): on the Day of Resurrection people ask for someone to intercede with their Lord, the great intercession.",
 "Name one clearly and give its meaning. The released Quiz 3 key did not show the teacher's model answer, so these are three hadith taught under Matn 83 and verified on sunnah.com. Hadith in Sahih al-Bukhari are accepted as authentic by consensus.",
 "Sahih al-Bukhari 99, 3885, 4712 (sunnah.com); "+TB+" (Matn 83)",NOTE)
],NOTE);
c.matns='44-90'; c.topic='d9';

const i=A.quizzes.findIndex(z=>z.id==='q3');
A.quizzes.splice(i+1,0,a,b,c);

// ---------- Resource note ----------
YOK.notes('aqeedah',[
N('aq23','Quizzes 2 and 3: the evidence, word by word','Matn 18-90 (from the official quizzes and keys)',
`• Exact words count. Typed answers are marked on the matn's own word: "due measure" (Matn 28), "surrenders" (Matn 63), "secure" (Matn 65), "life" (Matn 21).
• Qur'an proofs to know with surah, verse number and words:
  – 42:11 (ash-Shūrā): "There is nothing like unto Him, and He is the Hearing, the Seeing." (Matn 26)
  – 7:158 (al-Aʿrāf): "O mankind, indeed I am the Messenger of Allāh to you all." 34:28 (Saba'): "...comprehensively to mankind." 21:107 (al-Anbiyāʾ): "...a mercy to the worlds." 25:1 (al-Furqān): "...to the worlds a warner." (Matn 43, universality)
  – 24:31 (an-Nūr) and 33:59 (al-Aḥzāb): the two surahs of the hijab.
  – 74:24-26 (al-Muddaththir): the man who said "the word of a human being" is threatened with Saqar. He is al-Walīd ibn al-Mughīrah, the father of Khālid ibn al-Walīd. (Matn 49-50)
• Matn 40-43: chosen slave, selected prophet, approved messenger; final Prophet, foremost of the pious, chief of the Messengers, beloved of the Lord of the Worlds; sent to all jinn and mankind with truth, guidance, light and illumination.
• Matn 85-89 word bank: exact number, actions, easy, final deeds, Allah's decree.
• Hadith on intercession (Matn 83), Sahih al-Bukhari, English from sunnah.com:
  – Bukhari 99 (Abū Hurayrah): أَسْعَدُ النَّاسِ بِشَفَاعَتِي يَوْمَ الْقِيَامَةِ مَنْ قَالَ لاَ إِلَهَ إِلاَّ اللَّهُ، خَالِصًا مِنْ قَلْبِهِ أَوْ نَفْسِهِ. "The luckiest person who will have my intercession on the Day of Resurrection will be the one who said sincerely from the bottom of his heart 'None has the right to be worshipped but Allah.'"
  – Bukhari 3885 (Abū Saʿīd al-Khudrī): لَعَلَّهُ تَنْفَعُهُ شَفَاعَتِي يَوْمَ الْقِيَامَةِ، فَيُجْعَلُ فِي ضَحْضَاحٍ مِنَ النَّارِ، يَبْلُغُ كَعْبَيْهِ، يَغْلِي مِنْهُ دِمَاغُهُ. "Perhaps my intercession will be helpful to him on the Day of Resurrection so that he may be put in a shallow fire reaching only up to his ankles. His brain will boil from it." (about Abū Ṭālib)
  – Bukhari 4712 (Abū Hurayrah): people on the Day of Resurrection ask for someone to intercede for them with their Lord (the great intercession).
• Practice: find these sets under Practice quizzes: Matn 18-39, Matn 40-43, and "evidence and exact words, Matn 44-90".`,
 'Official Quiz 2 and Quiz 3 answer keys; al-Fawzān, Commentary; Qur\'an (Quran.com); Sahih al-Bukhari (sunnah.com)')
]);
const ni=A.notes.findIndex(n=>n.id==='aq23');
const D=YOK.doors&&YOK.doors.aqeedah; if(D&&ni>=0){ ['d4','d9'].forEach(id=>{ const d=D.find(x=>x.id===id); if(d&&d.notes&&d.notes.indexOf(ni)<0) d.notes.push(ni); }); }
})();
