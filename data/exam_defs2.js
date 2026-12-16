// Fuller exam-ready wording for definition flashcards, taken from the finals review handouts
// and the Fiqh guide on istikhārah. Each entry replaces a short card back with short lines.
(function(){
const D={
 aqeedah:[
  [/^tawḥīd$/,"Linguistic meaning: making something one.\nTechnical meaning: singling out Allah with worship and leaving the worship of anything else."],
  [/^tawḥīd al-rubūbiyyah$/,"Oneness of Lordship.\nTaking Allah as One in His actions: creating, providing, giving life, bringing death and handling the affairs of the universe.\nEvidence: 6:164 and 6:14.\nThe disbelievers of Makkah affirmed it, so it alone does not make a person Muslim."],
  [/^tawḥīd al-ulūhiyyah$/,"Oneness of worship.\nWorshipping Allah alone: loving Him, fearing Him, having hope in Him, obeying His commands and leaving what He has forbidden.\nEvidence: 6:114 and 16:36.\nThis was the focus of the messengers' call."],
  [/^qadar$/,"Linguistic meaning: measure.\nTechnical meaning: what Allah decreed before things exist; qaḍāʾ is the carrying out of that decree in time (as taught in class).\nFour levels: knowledge, writing, will and creation.\nKnowing is not forcing."],
  [/^al-Qadariyyah$/,"Those who deny qadar.\nThey say people have an absolute will and create their own actions (for example the Muʿtazilah).\nAhl al-Sunnah: people have a real will, but it is bound by Allah's will (81:28-29; 76:30)."],
  [/^al-Jabriyyah$/,"The fatalists.\nThey say people have no will and are moved like a tool.\nAhl al-Sunnah: people have a real will, but it is bound by Allah's will (81:28-29; 76:30)."],
  [/^sharīʿah \(aqeedah course\)$/,"Linguistic meaning: the practice side of religion.\nTechnical meaning: what you practise: prayer, zakah, fasting, Ḥajj, dealings and conduct.\nAqeedah is what you believe."],
  [/^Muʿaṭṭilah$/,"Those who deny Allah's Names and Attributes in order to avoid likening Him to creation (taʿṭīl).\nCorrect position: affirm them without likening and without denying (42:11)."],
  [/^Mushabbihah$/,"Those who liken Allah to His creation (tashbīh).\nCorrect position: affirm His Names and Attributes without likening and without denying (42:11)."]
 ],
 fiqh:[
  [/^istikhārah$/,"Literally: seeking the best outcome (khayr) from Allah in a decision.\nOnly between two permissible options, major or minor; never for obligations or sins.\nTwo voluntary rakʿahs at any permitted time, then the duʿāʾ naming the matter (Bukhari 1162).\nThe sign is ease or obstruction with peace of heart, not dreams."],
  [/^istishārah$/,"Seeking counsel from wise, trustworthy, experienced people before istikhārah.\nDo your due diligence and weigh the pros and cons.\nThen leave the final decision to Allah through istikhārah."]
 ],
 hadith:[
  [/^ṣaḥīḥ$/,"Linguistic meaning: healthy, sound.\nTechnical meaning: a ḥadīth with a connected chain, upright (ʿadl) and precise (ḍābiṭ) narrators, no shudhūdh and no ʿillah."],
  [/^iḥsān$/,"Worshipping Allah as though you see Him; and if you do not see Him, He sees you.\nIslām is the outward actions and Īmān is the inner belief.\nIḥsān is the excellence that leads to tazkiyah (Hadith of Jibrīl: Muslim 8)."],
  [/^taqwā$/,"Carrying out what Allah commands and avoiding what He forbids.\nRoot w-q-y: to guard, protect and ward off."]
 ],
 tazkiyah:[
  [/^Tazkiyah \(tazkiyat al-nafs\)$|^tazkiyah$/,"Purification and development of the soul (tazkiyat al-nafs)."],
  [/^'Ilm nafi'/,"Knowledge that lives in the heart and changes conduct.\nSigns: humility, khashyah (awe of Allah) and acting on what you learn."],
  [/^Tawbah \(repentance\)$/,"Returning to Allah.\nRegret over the past, quitting in the present, and resolving never to return in the future.\nAl-Harawī's three conditions: regret (nadam), relinquishing (iqlāʿ), apology (iʿtidhār).\nIt is the first, middle and last station of the journey (24:31)."],
  [/^tawbah$/,"Returning to Allah.\nAl-Harawī's three conditions: regret (nadam), relinquishing (iqlāʿ), apology (iʿtidhār).\nIbn al-Qayyim: regret over the past, quitting in the present, resolving never to return."],
  [/^Nadam$/,"Regret: \"Oh, what did I do?\"\nIt is the first condition of tawbah.\n\"Regret is repentance\": Sunan Ibn Majah 4252, Hasan (Darussalam)."],
  [/^manāzil$/,"Stations: the stages of the heart's journey to Allah.\nYou keep what you gained earlier and move on; you do not leave a station behind."]
 ]
};
YOK.courses.forEach(c=>{
  const m=D[c.id]; if(!m) return;
  (c.cards||[]).forEach(card=>{
    const f=String(card.front||'').trim(); const hit=m.find(x=>x[0].test(f)); if(!hit) return;
    card.back=hit[1]; card.exam=true;
  });
});
})();
