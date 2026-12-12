// Kannada for Grade 3A (from the Kannada Google Classroom: Varnamaale, numbers 1-20,
// colours / animals / fruits / vegetables, Kagunitha ಅ to ಋ). Built 10 Dec 2026.
window.KN = {
  vowels: ["ಅ","ಆ","ಇ","ಈ","ಉ","ಊ","ಋ","ಎ","ಏ","ಐ","ಒ","ಓ","ಔ"],
  vowelSay: ["a","aa","i","ee","u","oo","ru","e","ae","ai","o","oa","au"],
  yoga: [["ಅಂ","am"],["ಅಃ","aha"]],
  consonants: [["ಕ","ಖ","ಗ","ಘ","ಙ"],["ಚ","ಛ","ಜ","ಝ","ಞ"],["ಟ","ಠ","ಡ","ಢ","ಣ"],["ತ","ಥ","ದ","ಧ","ನ"],["ಪ","ಫ","ಬ","ಭ","ಮ"],["ಯ","ರ","ಲ","ವ","ಶ","ಷ","ಸ","ಹ","ಳ"]],
  consSay: [["ka","kha","ga","gha","nga"],["cha","chha","ja","jha","nya"],["Ta","Tha","Da","Dha","Na"],["ta","tha","da","dha","na"],["pa","pha","ba","bha","ma"],["ya","ra","la","va","sha","Sha","sa","ha","La"]],
  // Kagunitha signs learnt so far: ಅ ಆ ಇ ಈ ಉ ಊ ಋ
  signs: [["", "a"], ["ಾ", "aa"], ["ಿ", "i"], ["ೀ", "ee"], ["ು", "u"], ["ೂ", "oo"], ["ೃ", "ru"]],
  numbers: [["೧","ಒಂದು","ondu"],["೨","ಎರಡು","eradu"],["೩","ಮೂರು","mooru"],["೪","ನಾಲ್ಕು","naalku"],["೫","ಐದು","aidu"],["೬","ಆರು","aaru"],["೭","ಏಳು","aelu"],["೮","ಎಂಟು","entu"],["೯","ಒಂಬತ್ತು","ombattu"],["೧೦","ಹತ್ತು","hattu"],["೧೧","ಹನ್ನೊಂದು","hannondu"],["೧೨","ಹನ್ನೆರಡು","hanneradu"],["೧೩","ಹದಿಮೂರು","hadimooru"],["೧೪","ಹದಿನಾಲ್ಕು","hadinaalku"],["೧೫","ಹದಿನೈದು","hadinaidu"],["೧೬","ಹದಿನಾರು","hadinaaru"],["೧೭","ಹದಿನೇಳು","hadinaelu"],["೧೮","ಹದಿನೆಂಟು","hadinentu"],["೧೯","ಹತ್ತೊಂಬತ್ತು","hattombattu"],["೨೦","ಇಪ್ಪತ್ತು","ippattu"]],
  words: {
    "Colours": {e:"🎨", w:[["🔴","ಕೆಂಪು","kempu","red"],["🟢","ಹಸಿರು","hasiru","green"],["🟡","ಹಳದಿ","haladi","yellow"],["🔵","ನೀಲಿ","neeli","blue"],["⚪","ಬಿಳಿ","bili","white"],["⚫","ಕಪ್ಪು","kappu","black"],["🟠","ಕಿತ್ತಳೆ","kittale","orange"],["🟣","ನೇರಳೆ","naerale","purple"],["🩷","ಗುಲಾಬಿ","gulaabi","pink"],["🟤","ಕಂದು","kandu","brown"]]},
    "Animals": {e:"🐘", w:[["🐄","ಹಸು","hasu","cow"],["🐕","ನಾಯಿ","naayi","dog"],["🐈","ಬೆಕ್ಕು","bekku","cat"],["🐘","ಆನೆ","aane","elephant"],["🐎","ಕುದುರೆ","kudure","horse"],["🦁","ಸಿಂಹ","simha","lion"],["🐅","ಹುಲಿ","huli","tiger"],["🐒","ಕೋತಿ","koti","monkey"],["🐐","ಮೇಕೆ","maeke","goat"],["🐇","ಮೊಲ","mola","rabbit"],["🐪","ಒಂಟೆ","onte","camel"]]},
    "Fruits": {e:"🥭", w:[["🍌","ಬಾಳೆಹಣ್ಣು","baalehannu","banana"],["🥭","ಮಾವಿನಹಣ್ಣು","maavinahannu","mango"],["🍎","ಸೇಬು","saebu","apple"],["🍊","ಕಿತ್ತಳೆಹಣ್ಣು","kittalehannu","orange"],["🍇","ದ್ರಾಕ್ಷಿ","draakshi","grapes"],["🍉","ಕಲ್ಲಂಗಡಿ","kallangadi","watermelon"],["🍍","ಅನಾನಸ್","anaanas","pineapple"],["🍈","ಪಪ್ಪಾಯಿ","pappaayi","papaya"]]},
    "Vegetables": {e:"🥕", w:[["🍅","ಟೊಮೆಟೊ","tomato","tomato"],["🥔","ಆಲೂಗಡ್ಡೆ","aaloogadde","potato"],["🧅","ಈರುಳ್ಳಿ","eerulli","onion"],["🥕","ಗಜ್ಜರಿ","gajjari","carrot"],["🍆","ಬದನೆಕಾಯಿ","badanekaayi","brinjal"],["🥒","ಸೌತೆಕಾಯಿ","soutekaayi","cucumber"],["🎃","ಕುಂಬಳಕಾಯಿ","kumbalakaayi","pumpkin"],["🌶️","ಮೆಣಸಿನಕಾಯಿ","menasinakaayi","chilli"],["🥬","ಎಲೆಕೋಸು","elekosu","cabbage"],["🫛","ಬಟಾಣಿ","bataani","peas"]]}
  },
  classroom: "https://classroom.google.com/c/ODY1MjA0MjkxNjQ3"
};

// Kannada quiz questions, made fresh each time
(function () {
  const K = window.KN, pick = (a, n) => a.slice().sort(() => Math.random() - .5).slice(0, n);
  const mk = (q, right, wrongs) => { const o = pick([right].concat(pick([...new Set(wrongs)].filter(x => x !== right), 3)), 4); return [q, o, o.indexOf(right)]; };
  window.QUIZ_KN = function () {
    const qs = [], N = K.numbers, cats = Object.values(K.words), all = cats.flatMap(c => c.w);
    pick(N.map((n, i) => i), 2).forEach(i => qs.push(mk(`How do you say ${i + 1} in Kannada?`, N[i][1], N.map(n => n[1]))));
    pick(N.map((n, i) => i), 1).forEach(i => qs.push(mk(`Which number is ${N[i][0]}?`, String(i + 1), N.map((n, j) => String(j + 1)))));
    pick(all, 3).forEach(w => qs.push(mk(`${w[0]} ${w[3]} in Kannada is…`, w[1], all.map(x => x[1]))));
    pick(all, 2).forEach(w => qs.push(mk(`What does ${w[1]} (${w[2]}) mean?`, w[3], all.map(x => x[3]))));
    const ci = Math.floor(Math.random() * K.consonants.length), cj = Math.floor(Math.random() * K.consonants[ci].length);
    const c = K.consonants[ci][cj], s = pick(K.signs.slice(1), 1)[0];
    qs.push(mk(`Kagunitha: ${c} + ${s[1]} sign =`, c + s[0], K.signs.map(x => c + x[0])));
    const vi = Math.floor(Math.random() * K.vowels.length);
    qs.push(mk(`Which letter says "${K.vowelSay[vi]}"?`, K.vowels[vi], K.vowels));
    return qs.sort(() => Math.random() - .5);
  };
})();
