// Puts each Aqeedah quiz under the topic whose matns it tests; sets that cross several topics go under "Whole course".
(function(){
const A=YOK.courses.find(c=>c.id==='aqeedah'); if(!A) return;
const T={q1:'d1',q3p:'d5',uvp:'d4',q5mp:'d3',q2:'d9',q4p:'d9',q4fp:'d9',esap:'d9',agp:'d9',graqp:'d9',gmaqp:'d9'};
(A.quizzes||[]).forEach(z=>{ if(T[z.id]) z.topic=T[z.id]; });
})();
