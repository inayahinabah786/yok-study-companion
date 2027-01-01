// Calendar page. Each item: date = YYYY-MM-DD (first day), end = last day (optional), hides itself after its last day.
// Dates verified 1 Jan 2027 from the portal calendar and the YOK team posts. Update here when the portal changes.
YOK.calendar={
 checked:'January 1, 2027',
 items:[
  {date:'2026-12-20',end:'2027-01-09',title:'Winter break',what:'No classes.',kind:'Break'},
  {date:'2027-01-10',title:'Classes resume',what:'See the weekly class times below.',kind:'Class'},
  {date:'2027-01-17',title:'Last day to request an alternative final time',what:'Use the request form in the YOK team post. The post says 2026, which looks like a typo for 2027.',kind:'Deadline'},
  {date:'2027-01-24',end:'2027-01-30',title:'Review week',what:'Classes continue as usual.',kind:'Review'},
  {date:'2027-01-31',title:'Final: Qurʾānic Sciences',what:'9:00 to 11:00 AM CT. Alternative time: 6:00 PM CT.',kind:'Final'},
  {date:'2027-02-02',title:'Final: Ḥadīth',what:'9:00 to 11:00 AM CT. Alternative time: 6:00 PM CT.',kind:'Final'},
  {date:'2027-02-04',title:'Final: Fiqh of ʿIbādah',what:'9:00 to 11:00 AM CT. Alternative time: 6:00 PM CT.',kind:'Final'},
  {date:'2027-02-06',title:'Final: ʿAqīdah',what:'9:00 to 11:00 AM CT. Alternative time: 6:00 PM CT.',kind:'Final'}
 ],
 weekly:[
  ['Ḥadīth','Sunday','8:30 to 10:30 AM'],
  ['Fiqh of ʿIbādah','Sunday','11:30 AM to 12:30 PM'],
  ['Fiqh of ʿIbādah','Monday','10:00 to 11:00 AM'],
  ['Qurʾānic Sciences','Tuesday','11:00 AM to 12:00 PM'],
  ['ʿAqīdah','Tuesday','12:00 to 2:00 PM'],
  ['Qurʾānic Sciences','Thursday','11:00 AM to 12:00 PM'],
  ['Tazkiyah','Thursday','12:00 to 2:00 PM']
 ],
 notes:['All times are Central Time (CT). Pacific Time is 2 hours earlier.','Tazkiyah has no final exam.','The last question on every final is a bonus reflection worth up to 5 points.','No quiz or assignment due dates are posted on the portal yet. They appear under Assignments and Quizzes on each course page.']
};
