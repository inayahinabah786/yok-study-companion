// Reminder box shown at the top of each course page. Built from what teachers and TAs stressed (Must Knows, TA emails, Dec 7 hub talk).
(function(){
const N={
 aqeedah:{h:"Teacher reminder",t:["Memorize the definition of 'aqeedah. It comes in the exam every year.","Memorize the MEANING of each boxed matn. Quizzes test the exact matn wording (fill in the blank), so learn it as in the course book.","Know Imam al-Tahawi's full name: Abu Ja'far Ahmad ibn Muhammad ibn Salamah al-Azdi al-Tahawi.","Matn 4: say \"No one has the right to be worshipped except Allah.\" Do not say \"nothing is worshipped besides Him.\"","Know the Prophet's characteristics (Matns 40-41) like you know your own name."]},
 fiqh:{h:"Exam reminder",t:["Answer according to the textbook (Fiqh al-Sunnah) where it differs from your own madhhab.","Used wudu water (ma' musta'mal) is pure and purifying: that is the exam standard.","Three mosques: Masjid al-Haram 100,000, Masjid an-Nabawi 1,000, Masjid al-Aqsa 500.","Definitions are the ones your teacher pointed out. Memorize them."]},
 hadith:{h:"Teacher reminder",t:["Number vs authenticity: mutawatir, mashhoor, 'azeez and ghareeb describe only the NUMBER of narrators. Sahih, hasan, da'if and mawdu' describe authenticity.","Hadith 1: know the text, the Companion who narrated it (Umar ibn al-Khattab) and the collections (al-Bukhari and Muslim).","Ideally know all 42 hadiths of Imam al-Nawawi, in Arabic or translation. If that is too much, set a realistic goal (5, 10 or half).","Where the class lesson and a quiz answer key differ, follow the quiz key."]},
 quran:{h:"TA reminder",t:["Memorize the definition of the Qur'an (note the word 'uncreated').","In definitions give BOTH the linguistic and the technical meaning.","Some quiz questions repeat on the final.","Inzal = sending down all at once; tanzil = sending down bit by bit. This will be on exams.","Do not say the Mushaf was 'unreadable' before dots and vowels were added."]},
 tazkiyah:{h:"Assignment reminder",t:["There is no final exam. You are assessed through assignments that ask for reflection and understanding of the readings and class.","Where class and the textbook (Madarij) differ, answer with the class view.","Know the lists and their counts: three conditions of repentance, three levels of insight, three pillars of self-reckoning.","The sign that you are learning is how much you have changed, not a grade."]},
 companions:{h:"Study reminder",t:["The Companions you meet in class narrate our hadiths and shaped the compilation of the Qur'an. Know who each one is and their role.","These profiles are not comprehensive. Check your class notes for anyone not listed."]}
};
(YOK.courses||[]).forEach(c=>{ if(N[c.id]) c.notice=N[c.id]; });
})();

// Trim intro text that repeated the "Covers:" line.
(function(){ const B={
 aqeedah:'', fiqh:'', quran:'',
 hadith:"Class notes go up to Hadith 16. The final covers Hadiths 1 to 19 (class, Nov 22); Hadiths 17, 18 and 19 are added after they are taught.",
 tazkiyah:"Class notes, terms, lists and what the teacher stressed, built for understanding and reflection.",
 companions:"The Companions (ṣaḥābah) who narrate our hadiths and shaped the Qur'an's compilation. Each profile says who they are and where they show up in our courses. This is not a complete list: more are added as classes go on. Ask your TA if a detail differs in class." };
 const U={hadith:'Quizzes 1–5 (Hadith sciences intro, Hadiths 1–14). Quizzes 4 and 5 have no released answer key yet.', companions:''};
 (YOK.courses||[]).forEach(c=>{ if(c.id in B) c.blurb=B[c.id]; if(c.id in U) c.updated=U[c.id]; });
})();
