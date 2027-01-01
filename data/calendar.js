// Calendar page. date = YYYY-MM-DD (last day shown, item hides itself after it).
// Dates verified 1 Jan 2027 from the portal calendar, the YOK team posts and the study group plan. Update here when they change.
// To show a "Join on Google Meet" button on study sessions, set meet:'https://meet.google.com/...' below.
YOK.calendar={
 checked:'January 1, 2027',
 meet:'',
 quizzes:[], // add {title:'Quiz 7',course:'Ḥadīth',when:'Due Sun, Jan 17, 11:59 PM CT'} when the portal posts one
 sessions:[
  {date:'2027-01-03',title:'Qurʾānic Sciences review, part 1',when:'Sun, Jan 3, 3 to 4 PM CT',topics:['Virtues and benefits of studying the Qurʾān','What the Qurʾān is, and waḥy','How it came down: descent, first and last, Makkī and Madanī']},
  {date:'2027-01-05',title:'Qurʾānic Sciences review, part 2',when:'Tue, Jan 5, 11 AM to 2 PM CT',topics:['Asbāb al-nuzūl, the causes of revelation','Compilation, script, verses and surahs','The seven aḥruf and the qirāʾāt']},
  {date:'2027-01-06',title:'ʿAqīdah review',when:'Wed, Jan 6, 11 AM to 2 PM CT',topics:['Foundations and the three kinds of tawḥīd (Matn 1 to 4)','The Names and Attributes (Matn 5 to 27)','The Prophet ﷺ and the Qurʾān (Matn 40 to 49)','Seeing Allah, surrender and intercession (Matn 54 to 60 and 83)','Qadar, free will and our final deeds (Matn 85 to 89)']},
  {date:'2027-01-18',title:'Fiqh of ʿIbādah review',when:'Mon, Jan 18, 12 to 3 PM CT',topics:['Fiqh, Sharīʿah and the four madhhabs','Purification','Menstruation, nifās and istiḥāḍah','The prayer: times, conditions, pillars and sunnahs','Voluntary and special prayers, and the prostrations','Congregation, the traveller and the sick, Jumuʿah and the ʿĪds'],note:'The Fiqh study guide is not posted yet, so these topics may change.'},
  {date:'2027-01-24',title:'Qurʾānic Sciences review, part 3',when:'Sun, Jan 24, 3 to 4 PM CT',topics:['Muḥkam, mutashābih and the interpretive terms','Naskh: nāsikh and mansūkh']},
  {date:'2027-01-27',title:'Ḥadīth review',when:'Wed, Jan 27, 3:30 to 6:30 PM CT',topics:['Hadith sciences and types of hadith','Hadiths 1 to 4','Hadiths 5 to 8','Hadiths 9 to 12','Hadiths 13 to 17','Hadiths 18 and 19']}
 ],
 exams:[
  {date:'2027-01-17',title:'Last day to request an alternative final time',when:'Sat, Jan 17',what:'Use the request form in the YOK team post. The post says 2026, which looks like a typo for 2027.',kind:'Deadline'},
  {date:'2027-01-31',title:'Final: Qurʾānic Sciences',when:'Sun, Jan 31',what:'9:00 to 11:00 AM CT. Alternative time: 6:00 PM CT.',kind:'Final'},
  {date:'2027-02-02',title:'Final: Ḥadīth',when:'Tue, Feb 2',what:'9:00 to 11:00 AM CT. Alternative time: 6:00 PM CT.',kind:'Final'},
  {date:'2027-02-04',title:'Final: Fiqh of ʿIbādah',when:'Thu, Feb 4',what:'9:00 to 11:00 AM CT. Alternative time: 6:00 PM CT.',kind:'Final'},
  {date:'2027-02-06',title:'Final: ʿAqīdah',when:'Sat, Feb 6',what:'9:00 to 11:00 AM CT. Alternative time: 6:00 PM CT.',kind:'Final'}
 ],
 notes:['All times are Central Time (CT). Pacific Time is 2 hours earlier.','Study session dates are tentative. The sign-up sheet and handout are in the study group chat.','Winter break ends January 9. Classes resume January 10, and review week is January 24 to 30.','Tazkiyah has no final exam.','The last question on every final is a bonus reflection worth up to 5 points.']
};
