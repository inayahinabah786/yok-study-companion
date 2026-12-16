// Exam-ready definitions: each flashcard that has an exam definition in the Definitions set
// (taken from the finals model answers) now shows that full answer, as short lines.
// Wording is copied from the Definitions set at load time, so the two can never disagree.
(function(){
const MAP={
 quran:[[/^waḥy$/,1],[/^īḥāʾ$/,1],[/^waḥy ghayr matluww$/,3],[/^Madanī$/,4],[/^Makkī$/,4],[/^sabab al-nuzūl$/,5],[/^āyah$/,7],[/^sūrah$/,8],[/^qirāʾāt$/,10]],
 aqeedah:[[/^توحيد$|^tawḥīd$/,1],[/^tawḥīd al-asmāʾ waʾl-ṣifāt$/,2],[/^nabī$/,3],[/^rasūl$/,3],[/^taʿṭīl$/,6],[/^tashbīh$/,6],[/^fiṭrah$/,8],[/^mīthāq$/,8]],
 fiqh:[[/^fiqh$/,0],[/^sharīʿah$/,1],[/^madhhab$/,2],[/^ijtihād$/,3],[/^taqlīd$/,3],[/^sharṭ$/,4],[/^rukn$/,4],[/^adhān$/,5],[/^iqāmah$/,5],[/^ḥayḍ$/,6],[/^nifās$/,6],[/^istiḥāḍah$/,6],[/^tayammum$/,7],[/^witr$/,8],[/^sujūd al-sahw$/,9]],
 hadith:[[/^isnād$/,1],[/^matn$/,1],[/^āḥād$/,3],[/^mutawātir$/,3],[/^ṣaḥīḥ$/,2],[/^niyyah$/,4],[/^bidʿah$/,5],[/^naṣīḥah$/,6],[/^waraʿ$/,7],[/^shubuhāt$/,7],[/^ṭayyib$/,8],[/^ḥasad$/,9],[/^ghibṭah$/,9]]
};
const LAB=/\s(?=(?:Linguistically|Linguistic|Technically|Technical|Differences|Conditions|Categories|Types|Proof|Hanafi|Maliki|Shafi'i|Hanbali|Majority|Qunut|Time|Nifas|Istihadah|Hayd|Iqamah|Adhan|Taqlid|Ijtihad|Method|Nabī|Rasūl|Mutawatir|Mutawātir|Ahad|Makkī|Madanī|Inzāl|Tanzīl|Isnad|Matn|Wara'|Shubuhat|Hasad|Ghibtah)\b:?)/g;
function lines(a){
  return String(a).replace(/\s*\((?:al-Fawzān, pg\. \d+(?:-\d+)?)\)/g,'').replace(/([.;])\s+(?=[A-Z"“'])/g,'$1\n').replace(/\n+/g,'\n').trim();
}
YOK.courses.forEach(c=>{
  const m=MAP[c.id]; if(!m) return; const d=(c.quizzes||[]).find(z=>z.id==='d'); if(!d) return;
  (c.cards||[]).forEach(card=>{
    const f=String(card.front||'').trim(); const hit=m.find(x=>x[0].test(f)||x[0].test(String(card.ar||'')));
    if(!hit||!d.qs[hit[1]]) return;
    const full=d.qs[hit[1]].answer; if(!full||full.length<=String(card.back||'').length) return;
    card.back=lines(full); card.exam=true;
  });
});
// waḥy matluww needs its own full answer (the Qur'an), built from the exam answers
(function(){
  const c=YOK.courses.find(x=>x.id==='quran'); if(!c) return; const d=(c.quizzes||[]).find(z=>z.id==='d'); if(!d) return;
  const card=(c.cards||[]).find(x=>/^waḥy matluww$/.test(String(x.front||''))); if(!card) return;
  const q=d.qs[0].answer.replace(/^Linguistic:[^]*?Technical: /,'Technical: ');
  card.back='Waḥy matluww is recited revelation: the Qurʾān.\n'+lines(q)+'\nIt is different from waḥy ghayr matluww (unrecited revelation: the Sunnah, where the meaning is from Allah and the Prophet ﷺ expressed it in his own words).'; card.exam=true;
})();
})();
