// Beyond the Hijab (Fiqh special session, Dec 24 2026): class notes, a topic door, flashcards and a practice quiz.
// STAGED, not live. Load this file last (just before app.js). It adds a note, a door, Arabic term cards and a practice quiz to the Fiqh course.
(function(){
const F=YOK.courses.find(c=>c.id==='fiqh');
if(!F) return;
const SRC='Qur\'an 24:30-31, 33:59, 33:33; sunnah.com (Bukhārī, Muslim, Abū Dāwūd, Tirmidhī, Nasāʾī, Ibn Mājah); Fiqh us-Sunnah (Sayyid Sabiq) vol. 1 pp. 18, 25-27, 44, 95-98 and vol. 2 p. 44';

// ---------- Class notes ----------
const idx=(F.notes||[]).length;
YOK.notes('fiqh',[
N('f27','Special session · Beyond the Hijab','Hijab guidelines, adornment, makeup, perfume and cosmetic procedures',
`FIRST, THE PURPOSE
• Our purpose is to worship Allah ﷻ. A woman's first identity is that she is a servant of Allah ﷻ (amatullāh).
• Hijab and beautification are acts of worship that build taqwā (God-consciousness) and shukr (gratitude). They are not a fashion code.
• Islam does not reject beauty. The Prophet ﷺ said that Allah ﷻ is Graceful and loves grace (Muslim 91 a).
• Our bodies are an amānah (a trust). We care for them and may enhance them in permitted ways, but we do not become slaves of an industry whose standards keep changing.
• Comparing ourselves with others feeds diseases of the heart: envy, ingratitude and dissatisfaction. The cure is shukr (95:4: "We have certainly created man in the best of stature.").

THE QUR'AN ON DRESS
• 24:30-31: believers lower their gaze and guard their chastity (men too). Women do not show their adornment except what ordinarily appears, draw their headcovers over their chests, and do not stamp their feet to draw attention to hidden adornment.
• Khimār = the garment that covers the head and hair, drawn over the chest. In the time of the Jāhiliyyah (the time of ignorance) women wore a head covering but left it open, so the chest and neck showed. This is why the verse names the chest.
• 33:59: the jilbāb is an outer garment worn over the clothing. The reason given: it is "more suitable that they will be known and not be abused."
• 33:33: "do not display yourselves as was the display of the former times of ignorance." This is the verse behind tabarruj (provocative display of beauty).
• Hijab is also behavior: how a woman walks, talks and deals with the opposite gender.

THE GENERAL GUIDELINES FOR HIJAB (eight)
• 1. Cover the whole body except the face and hands (the majority view). In the Ḥanafī school the feet are also exempt.
• 2. The garment is not itself decorated or flashy. Heavy decoration attracts attention, which defeats the purpose.
• 3. Opaque: the skin colour or hair must not show through.
• 4. Loose, not tight: the shape of the limbs must not show (leggings and tight sleeves fail this).
• 5. Not perfumed outside the home.
• 6. Not resembling the clothing of the other gender (Abū Dāwūd 4098; Bukhārī 5885).
• 7. Not resembling clothing that belongs only to non-Muslims.
• 8. Not a garment of fame and vanity (libās ash-shuhrah): Abū Dāwūd 4029.

APPLYING THEM
• Neck, ears and chest must be covered. A hijab thrown back with the neck exposed does not meet the guidelines unless an under-piece covers the neck and ears and the chest is covered.
• Earrings and necklaces worn over the hijab, tiaras and big pins are tabarruj.
• Loose abāyah or layered clothing both work. Loose pants with a long top that covers the bottom are acceptable. No single outfit is required.
• Under-caps are good as an under-piece. Worn alone they usually leave the chest uncovered, so they are not ideal.
• An abāyah belt is fine only if it does not define the waist or limbs.
• Colours and prints: the test is whether it attracts unnecessary attention in that place. It varies by culture.
• Heels: fine unless noisy where men are present. An unmarried woman wearing them to look taller than she is deceives a possible husband.
• Textbook (Sabiq vol. 1 pp. 95-98, on prayer): a woman's whole body is ʿawrah except the face and hands; clothing so thin that the skin colour shows is not suitable for prayer; the prayer of an adult woman is not accepted without a headcover. Sabiq says that for the validity of prayer, covering is enough even if the clothes are tight. The hijab guidelines above are a different question and do ask for loose clothing.

NIQĀB
• Both views come from "what ordinarily appears" in 24:31: the face and hands, or the outer garment (so the face is covered).
• All agree niqāb is recommended. Whether it is required is a matter of scholarly difference. It is a recognised position, not an extreme one.
• Neither woman should be judged less religious.

TABARRUJ: THE TEST FOR EVERYTHING ELSE
• If it attracts attention beyond the norm, it is tabarruj, even if you have no bad intention.
• If you intend to attract attention, it is tabarruj even for something permitted.
• The prohibition is about mixed company. In a women-only gathering a woman may dress up, keeping the ʿawrah covered. Even there, avoid dress that is very provocative.

MAKEUP AND SKINCARE: FIVE CHECKS
• Tabarruj: does it make me attractive beyond the norm?
• Ingredients: nothing impermissible (for example collagen or gelatin from a pig or dead animal). You do not have to obsess over labels; check when unsure.
• Water: waterproof makeup, nail polish and fake nails form a barrier. Remove them before wuḍūʾ. Sabiq (vol. 1 p. 44): a barrier such as wax invalidates the wuḍūʾ; henna colouring does not.
• Harm: a product that harms is not allowed.
• Intention and deception: heavy makeup or contouring that makes you look like someone else deceives, especially a possible husband.
• Outside the home, some scholars allow very light natural makeup (concealer, light powder); others say avoid anything that attracts attention. At home or with the husband: as you wish, if clean and harmless. In front of women only: allowed (be sure no pictures will be posted).
• Kuḥl: the original (antimony) is permitted. A plain eyeliner serving the same purpose is treated the same by those who count kuḥl as "what ordinarily appears". For medical use it must be the original.
• Coloured lenses: scholars differ; deception is the issue. Not for a possible husband; fine for a husband who does not mind.

PERFUME
• Not outside the home where it can be smelled. At home: wear what you like.
• If no non-mahram men are on the way (for example you drive straight to a women's gathering), it is fine.
• Hadith: Muslim 444 (not to join the ʿIshāʾ prayer perfumed); Abū Dāwūd 4173 (Hasan), Tirmidhī 2786 (Hasan), Nasāʾī 5126 (Hasan).
• Alcohol-based perfume: two views. (1) Alcohol is impure, so do not wear it when praying. (2) It is forbidden to drink but not impure. Avoiding it is the safer course; the other view is valid. Sabiq (vol. 1 p. 18) records both.

EYEBROWS, HAIR AND NAILS
• Plucking to reshape the eyebrows is not permitted without disagreement (Bukhārī 5943; Muslim 2125 a: Allah ﷻ cursed those who pluck).
• Trimming very thick or unruly brows is allowed according to many scholars. Hair between the brows or clearly outside the brow line may be removed.
• Microblading uses ink, so it counts as tattooing and is ḥarām. Lamination is not permitted if it harms. Dyeing: the schools differ.
• Hair extensions and wigs: prohibited (Bukhārī 5933; Muslim 2122 a, even for a girl whose hair fell out from smallpox). Weaving coloured thread into braids is fine because it does not look like hair.
• Hair piled high like a camel's hump: Muslim 2128; some scholars prohibit it, some allow it at home.
• Nail polish and fake nails: not when praying; at home between prayers they are fine.

COSMETIC PROCEDURES
• Six things decide: changing Allah's creation (4:119), harm, deception, impure ingredients or uncovering the ʿawrah, permanent versus non-permanent, and intention.
• Permitted when there is a real need: an accident, or something doctors treat as an abnormality (a cleft lip, a medically abnormal nose), or a medical reason (breast reconstruction after cancer, weight-loss medication when a doctor recommends it after other means have failed).
• Permanent changes without a need are prohibited: tattoos (Bukhārī 5933, 5937, 5940), gaps made in the teeth (Bukhārī 5943), and similar procedures.
• Veneers: only to repair damaged teeth. Whitening: fine to restore discolouration; not to imitate or attract attention.
• Non-permanent procedures: the majority say not permitted without need. Some allow them if harmless, with a permissible purpose and no deception.
• Facial hair other than the eyebrows may be removed. Pubic and underarm hair are part of the fiṭrah (Sabiq vol. 1 pp. 25-26). The ʿawrah must never be uncovered in a procedure unless there is absolute need.
• Piercings: nose and ears are not disputed. Others (eyebrow, navel) are generally not permitted: they resemble the disbelievers and change Allah's creation.

WHO MAY SEE WHAT
• Women-only: the minimum is to cover the ʿawrah (navel to knees). Tight clothing is the "dressed yet naked" of Muslim 2128. Wear a longer top over leggings.
• Mahram men: hair, neck, upper chest (not cleavage), arms and legs to the knees. Respect the local culture. Short sleeves yes, sleeveless no.
• A male doctor is allowed only if there is a real need and no female doctor, with the least exposure and not alone.

HEART AND CONDUCT
• Wearing hijab imperfectly is not a reason to remove it. One wrong does not justify another. Improve one step at a time.
• Do not look down on a woman who is not covered. Allah ﷻ alone knows hearts, and you will be asked about yourself.
• Being stared at as unusual in a non-Muslim place is not the attention the hijab prevents. That is attention from attraction.
• In real danger, adapt the style to blend in (a hijab tucked in a hoodie), and avoid going out alone.
• It is better to take down old posts from before you wore hijab.`,
SRC)
]);

// ---------- Door (topic group) ----------
const D=(YOK.doors&&YOK.doors.fiqh);
if(D && !D.find(d=>d.id==='d12')){
  const at=D.findIndex(d=>d.id==='d10'); // before "Essential surahs"
  D.splice(at<0?D.length:at,0,{id:'d12',ico:'🧕',t:'Beyond the hijab: dress, beauty and cosmetic procedures',notes:[idx],kw:'hijab|khimar|jilbab|niqab|tabarruj|awrah|adorn|makeup|cosmetic|tattoo|eyebrow|perfume|kohl|kuhl|wig|extension|piercing|fitrah|modesty|dress|clothing|beauty|nail polish|tabarruj'});
}

// ---------- Arabic term flashcards ----------
const AT=(id,ar,tr,en,why)=>({id:'ag27'+id,tag:'Arabic term',ar,front:tr,back:en,why:why||'',src:'Qur\'an and sunnah.com; Fiqh us-Sunnah (Sayyid Sabiq)'});
YOK.know('fiqh',[
AT(1,'خمار','khimār','The headcover that covers the head and hair and is drawn over the chest (24:31). Plural: khumur.'),
AT(2,'جلباب','jilbāb','An outer garment worn over the clothing (33:59). The reason given: so that women are recognised and not abused.'),
AT(3,'تبرج','tabarruj','Displaying beauty and adornment in a provocative, attention-drawing way, as in the Jāhiliyyah (33:33). It is the test for jewellery, colours, makeup and fashion.'),
AT(4,'عورة','al-ʿawrah','The part of the body that must be covered. For a woman, in front of non-mahram men: everything except the face and hands (Sabiq vol. 1 p. 97).'),
AT(5,'نقاب','niqāb','A face covering. All agree it is recommended; scholars differ on whether it is required.'),
AT(6,'لباس الشهرة','libās ash-shuhrah','A garment worn for fame and vanity. Whoever wears it for fame, Allah ﷻ clothes in a similar garment on the Day of Resurrection (Abū Dāwūd 4029, Hasan).'),
AT(7,'فطرة','al-fiṭrah','The natural acts of cleanliness: shaving the pubic hair, circumcision, trimming the moustache, removing underarm hair and trimming the nails (Sabiq vol. 1 pp. 25-27).'),
AT(8,'أمانة','al-amānah','A trust. Our bodies are a trust from Allah ﷻ.'),
AT(9,'تغيير خلق الله','taghyīr khalq Allāh','Changing the creation of Allah ﷻ (4:119). It is the main reason cosmetic procedures without a need are prohibited.')
]);

// ---------- Practice quiz (in the style of the real quizzes: English blanks, true/false, select all) ----------
const NOTE='Practice set built from the Qur\'an, the ḥadīth and the textbook. Not the real quiz.';
const FQ='Beyond the Hijab notes';
const q=Q('fq27p','Practice: Beyond the Hijab','Hijab guidelines, tabarruj, makeup, perfume, eyebrows and cosmetic procedures. Choose the missing word, true or false, select all that apply, and explain.',[
M("The Qur'an (24:31) tells women to draw their ______ over their chests.",["jilbāb","khimār","niqāb","izār"],[1],
 "24:31: \"to wrap [a portion of] their headcovers over their chests\". The word is khimār, the covering of the head and hair.",
 {0:"The jilbāb is the outer garment of 33:59.",2:"Niqāb is a face covering; not the word of 24:31.",3:"Not used in the verse."},"Qur'an 24:31",NOTE),
M("The outer garment mentioned in 33:59, which makes women known and not abused, is the ______.",["khimār","jilbāb","niqāb","ḥijāb"],[1],
 "33:59: \"bring down over themselves [part] of their outer garments\". The word is jilbāb.",
 {0:"The khimār is the headcover of 24:31.",2:"Not the word used.",3:"Not the word used in this verse."},"Qur'an 33:59",NOTE),
TF("Tabarruj is the display of beauty and adornment in an attention-drawing way, as in the time of ignorance.",true,
 "33:33 forbids displaying yourselves as in the former times of ignorance. Tabarruj is the test for jewellery, makeup and fashion.",
 "The meaning is the display of beauty, not simply wearing adornment.","Qur'an 33:33",NOTE),
M("Which of these is NOT one of the general hijab guidelines?",["Opaque","Loose, not tight","A black abāyah","Not perfumed outside the home"],[2],
 "No particular colour or outfit is required. The guidelines are about coverage, looseness, opacity, not being decorated or perfumed, and not resembling men or non-Muslims.",
 {0:"Opaque is a guideline.",1:"Looseness is a guideline.",3:"Not perfuming outside the home is a guideline."},FQ,NOTE),
M("Select all that are part of the general hijab guidelines.",["The garment is not itself decorated","It is not see-through","It is tight enough to show the shape","It does not resemble clothing of the other gender"],[0,1,3],
 "The garment must not be flashy, must be opaque, loose and must not resemble clothing of the other gender.",
 {2:"Tight clothing shows the shape of the limbs, which the guidelines rule out."},FQ,NOTE),
M("According to the textbook, for a woman the ʿawrah in prayer is her entire body except her ______ and ______.",["face and hands","hands and feet","face and neck","head and hands"],[0],
 "Sabiq (vol. 1, p. 97): her entire body is ʿawrah and must be covered, except her hands and face.",
 {1:"The feet are not named in this passage; the class said the Ḥanafī school exempts them.",2:"The neck is not exempt.",3:"The head is covered."},"Fiqh us-Sunnah vol. 1 p. 97",NOTE),
TF("All scholars agree that niqāb is obligatory.",false,
 "All agree niqāb is recommended. Whether it is required is a matter of scholarly difference, and both views are respected.",
 "The scholars differ on whether it is required.",FQ,NOTE),
M("Allah ﷻ cursed the women who ______ (Bukhārī 5943).",["tattoo and get tattooed, remove face hair and create gaps between their teeth to look beautiful","wear colourful clothes","wear gold","use kuḥl"],[0],
 "Bukhārī 5943 (Sahih): \"Allah has cursed those women who practise tattooing or get it done for themselves, and those who remove hair from their faces, and those who create spaces between their teeth artificially to look beautiful, such ladies as change the features created by Allah.\"",
 {1:"Colour is judged by whether it attracts unnecessary attention, not cursed.",2:"Not in this ḥadīth.",3:"Original kuḥl is permitted."},"Bukhārī 5943 (Sahih)",NOTE),
TF("Microblading is permitted because it is not a tattoo.",false,
 "Microblading uses ink, so it counts as tattooing and is ḥarām.",
 "It involves ink under the skin, which is what makes it tattooing.",FQ,NOTE),
M("Which is permitted for the eyebrows?",["Plucking to follow the trend","Removing hair between the brows or clearly outside the brow line","Microblading","Tattooing"],[1],
 "Plucking to reshape is not permitted without disagreement. Removing hair between the brows or clearly outside the brow line is allowed, and many scholars allow trimming very thick or unruly brows.",
 {0:"Plucking to reshape is prohibited.",2:"It is tattooing.",3:"Cursed in Bukhārī 5933."},FQ,NOTE),
TF("Hair extensions are permitted if a girl's hair fell out from an illness.",false,
 "Muslim 2122 a: a woman asked about a daughter whose hair fell out from smallpox, and the Prophet ﷺ said Allah ﷻ cursed the woman who adds false hair and the one who asks for it.",
 "The ḥadīth was about exactly this case.","Muslim 2122 a (Sahih)",NOTE),
M("Which is the correct ruling on perfume for a woman?",["Allowed anywhere","Not outside the home where it can be smelled","Only forbidden in the masjid","Only forbidden at night"],[1],
 "She may wear what she likes at home. Outside, where it can be smelled by non-mahram men, it is not allowed (Muslim 444; Abū Dāwūd 4173 Hasan; Tirmidhī 2786 Hasan; Nasāʾī 5126 Hasan).",
 {0:"Not allowed where men can smell it.",2:"Not limited to the masjid.",3:"Not limited to night."},"Muslim 444; Abū Dāwūd 4173",NOTE),
TF("Both views on alcohol-based perfume are recorded by the textbook: that alcohol is impure, and that it is pure.",true,
 "Sabiq (vol. 1, p. 18): according to most scholars alcohol is impure; some say it is pure. The safer course is to avoid alcohol-based perfume.",
 "The textbook records both.","Fiqh us-Sunnah vol. 1 p. 18",NOTE),
M("Select all that decide whether a cosmetic procedure is permitted.",["Changing Allah's creation","Harm","Deception","The fashion trend of the year"],[0,1,2],
 "The factors are changing Allah's creation, harm, deception, impure ingredients or uncovering the ʿawrah, permanent versus non-permanent, and intention.",
 {3:"Following a trend is not a reason that makes a prohibited procedure permitted."},FQ,NOTE),
TF("Wearing hijab imperfectly is a reason to take it off completely.",false,
 "One wrong does not justify another. Keep the hijab and improve it step by step, starting with covering the hair at the top and wearing looser clothing.",
 "Removing it adds a bigger wrong.",FQ,NOTE),
R("Name the six things that decide whether a cosmetic procedure is permitted.","Changing Allah's creation, harm, deception, impure ingredients or uncovering the ʿawrah, permanent versus non-permanent, and intention.","A real medical need or correcting an abnormality can make a procedure permitted.",FQ,NOTE),
R("Why is being stared at in hijab in a non-Muslim place not the \"attention\" the hijab prevents?","The attention the hijab guards against is the attention of attraction and desire. Being looked at as unusual is not attraction.","The hijab is still an act of worship and the right choice.",FQ,NOTE)
],NOTE);
F.quizzes.push(q);
})();
