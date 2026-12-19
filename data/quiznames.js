// Plain-language titles and one-line descriptions for practice sets (newcomer wording).
(function(){
const FILL='Type the missing word in each sentence from class, then check the answer. Practice only, not a real quiz.';
const PTS='Quick questions on the points that were stressed in class. Practice only, not a real quiz.';
const SURAH='Each question gives a point and asks which surah is its proof. Practice only, not a real quiz.';
const REC='Write what you remember in your own words, then reveal the model answer and compare. Practice only, not a real quiz.';
const N={
 aqeedah:{agp:['Fill in the missing words (Matn 69-91)',FILL],uvp:['Universality of the Prophet\'s ﷺ message: explain it in your own words',REC],esap:['Which surah is the proof? (Aqeedah)',SURAH],graqp:['Recall practice from the study guides',REC]},
 fiqh:{fgp:['Key points stressed in class (Fiqh)',PTS],esfp:['Which surah is the proof? (Fiqh)',SURAH],fg2p:['Fill in the missing words (later classes, Nov to Dec)',FILL],grfip:['Recall practice from the study guides',REC]},
 hadith:{hgp:['Key points stressed in class (Hadith)',PTS],eshp:['Which surah goes with the hadith?',SURAH],hg2p:['Fill in the missing words (Hadiths 4 to 16)',FILL],grhap:['Recall practice from the study guides',REC]},
 quran:{q6p:['Key points stressed in class (Surahs, Basmalah, Ahruf and Qira\'at)',PTS],esqp:['Which surah is the proof? (Qur\'anic Sciences)',SURAH],ahp:['The seven ahruf: hadith and verses',REC],qgp:['Fill in the missing words (Qur\'anic Sciences)',FILL],grqup:['Recall practice from the study guides',REC],q6ahp:[null,'Built from what was drilled in class, then checked against the textbook chapter on the Aḥruf. Practice only, not the real quiz. Items marked with a star were stressed in class.']},
 tazkiyah:{estp:['Which surah is the proof? (Tazkiyah)','Each question gives a point and asks which surah is its proof. A self-check, not a quiz or exam.'],tgp:['Fill in the missing words (Tazkiyah)','Type the missing word in each sentence from class, then check the answer. Practice only; Tazkiyah has no final.'],grtap:['Recall practice from the study guides',REC]}
};
for(const c of YOK.courses){ const m=N[c.id]; if(!m) continue; (c.quizzes||[]).forEach(z=>{ const r=m[z.id]; if(!r) return; if(r[0]) z.title=r[0]; if(r[1]) z.scope=r[1]; }); }
})();
