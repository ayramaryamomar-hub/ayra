// Arabic for Grade 3A, from the Arabic Google Classroom (units 1 to 4). FA-2 portion: units 3 and 4.
// Each word: [Arabic, how to say it, meaning]
window.AR = {
  classroom: "https://classroom.google.com/c/ODU0NzAzMjIwODA2",
  units: [
    {t: "Unit 1: House, door and colours", w: [
      ["بَيْت","bayt","house"],["بَاب","baab","door"],["لَوْن","lawn","colour"],["أَلْوَان","alwaan","colours"],
      ["أَزْرَق","azraq","blue"],["أَحْمَر","ahmar","red"],["أَصْفَر","asfar","yellow"],["أَخْضَر","akhdar","green"],
      ["أَسْوَد","aswad","black"],["أَبْيَض","abyad","white"],["أَيْنَ","ayna","where?"],["لَا أَدْرِي","laa adree","I do not know"]]},
    {t: "Unit 2: I want… (shopping with Dad)", w: [
      ["أُرِيدُ","ureedu","I want"],["حَقِيبَة","haqeebah","bag"],["كُرَة","kurah","ball"],["نَظَّارَة شَمْسِيَّة","naththaarah shamsiyyah","sunglasses"],
      ["سَاعَة","saa'ah","watch / clock"],["نَعَم","na'am","yes"],["لَا","laa","no"],["يُرِيدُ","yureedu","he wants"],
      ["تُرِيدُ","tureedu","she wants"],["أَخَذَ","akhatha","took"],["أَعْطَى","a'taa","gave"],["أَب","ab","father"],["أُمّ / وَالِدَة","umm / waalidah","mother"]]},
    {t: "Unit 3: Where is it? (FA-2)", w: [
      ["قَلَم","qalam","pen"],["يَبْحَثُ","yabhathu","he is searching"],["أَمَامَ","amaama","in front of"],["خَلْفَ","khalfa","behind"],
      ["عِرَاقِيّ","iraaqiyy","from Iraq (Iraqi)"],["سُورِيّ","sooriyy","from Syria (Syrian)"],["حَقِيبَة","haqeebah","bag"],["بَاب","baab","door"]]},
    {t: "Unit 4: My school things (FA-2)", w: [
      ["الأَدَوَاتُ المَدْرَسِيَّةُ","al-adawaat al-madrasiyyah","stationery"],["خُذْ","khuth","take"],["بَرَّايَة","barraayah","sharpener"],
      ["مَحَّايَة","mahhaayah","eraser"],["مِسْطَرَة","mistarah","ruler / scale"],["مِقْلَمَة","miqlamah","pencil pouch"],["دَفْتَر","daftar","notebook"],
      ["هَيَّا","hayyaa","come on / let's"],["نَلْعَبُ","nal'abu","we play"],["ثَقِيل","thaqeel","heavy"],["خَفِيف","khafeef","light"],["أَنْتَ","anta","you"],
      ["كِتَاب","kitaab","book"],["كَبِير","kabeer","big"],["صَغِير","sagheer","small"]]}
  ],
  // Colours: boy word / girl word (Unit 2)
  colours: [["🔵","أَزْرَق","زَرْقَاء","blue"],["🔴","أَحْمَر","حَمْرَاء","red"],["🟡","أَصْفَر","صَفْرَاء","yellow"],["🟢","أَخْضَر","خَضْرَاء","green"],["⚫","أَسْوَد","سَوْدَاء","black"],["⚪","أَبْيَض","بَيْضَاء","white"]]
};
(function () {
  const A = window.AR, pick = (a, n) => a.slice().sort(() => Math.random() - .5).slice(0, n);
  const mk = (q, right, wrongs) => { const o = pick([right].concat(pick([...new Set(wrongs)].filter(x => x !== right), 3)), 4); return [q, o, o.indexOf(right)]; };
  window.QUIZ_AR = function () {
    const all = A.units.flatMap(u => u.w), fa2 = A.units.slice(2).flatMap(u => u.w), qs = [];
    pick(fa2, 3).forEach(w => qs.push(mk(`What does ${w[0]} (${w[1]}) mean?`, w[2], all.map(x => x[2]))));
    pick(all, 3).forEach(w => qs.push(mk(`"${w[2]}" in Arabic is…`, w[0], all.map(x => x[0]))));
    pick(A.colours, 2).forEach(c => qs.push(mk(`${c[0]} ${c[3]} for a girl word (feminine) is…`, c[2], A.colours.flatMap(x => [x[1], x[2]]))));
    return qs.sort(() => Math.random() - .5);
  };
})();
