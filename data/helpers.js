// Content helpers. Each course file calls YOK.add({...}) with quizzes made from these.
window.YOK = { courses: [], add(c){ this.courses.push(c); } };
// M = multiple choice (ans: index or array of indexes). wrong: object {index: "why this option is wrong"}
function M(q, opts, ans, why, wrong, src, flag){ return {t:[].concat(ans).length>1?'multi':'mcq', q, opts, ans:[].concat(ans), why, wrong:wrong||{}, src, flag}; }
// TF = true/false. why = why the right answer is right; whyNot = why the other choice is wrong
function TF(q, ans, why, whyNot, src, flag){ return {t:'mcq', q, opts:['True','False'], ans:[ans?0:1], why, wrong:{[ans?1:0]:whyNot}, src, flag}; }
// R = recall (fill-in / short answer / definition): reveal answer, then self-grade.
function R(q, answer, why, src, flag){ return {t:'recall', q, answer, why, src, flag}; }
// Q = a quiz: id, title, scope, questions. note shows a banner (e.g. answers not released yet).
function Q(id, title, scope, qs, note){ return {id, title, scope, note, qs}; }
// K = a "teacher says: know this / you will be tested on this" item. Shown as flashcards under the course.
function K(id, front, back, why, src){ return {id, tag:'⭐ Shaykah\'s Must Knows', front, back, why, src}; }
YOK.know = function(courseId, list){ const c = this.courses.find(x=>x.id===courseId); c.cards = (c.cards||[]).concat(list); };

// FB = typed fill-in-the-blank. accept = list of accepted typed answers (case/punctuation ignored). A "my answer was right" override is offered on a mismatch.
function FB(q, answer, why, src, flag, accept){ return {t:'fill', q, answer, accept: accept||[answer], why, src, flag}; }
// YOK.matn(course, quizId, questionNumber(1-based), {pre, post}): attach the matn text. pre = shown above the question; post = shown in the explanation (so it does not give away a fill-in answer).
YOK.matn = function(courseId, quizId, n, o){ const q = this.courses.find(c=>c.id===courseId).quizzes.find(z=>z.id===quizId).qs[n-1]; Object.assign(q, o); };

// Class notes: YOK.notes(courseId, [{id,title,sub,body,src}]). Shown under Course material as 'Class notes' (one expandable entry per class or topic).
YOK.notes = function(courseId, list){ const c=this.courses.find(x=>x.id===courseId); c.notes=(c.notes||[]).concat(list); };
function N(id,title,sub,body,src){ return {id,title,sub,body,src}; }
