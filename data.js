// School data for Ayra Maryam's app. Updated by Claude from the Grade 3A document and Google Classroom.
window.SCHOOL = {
  updated: "2026-12-13",
  classroomHome: "https://classroom.google.com/",
  courses: {
    "854633289529": {name: "Hifdh", emoji: "📖"},
    "865204291647": {name: "Kannada", emoji: "🔤"},
    "854703220806": {name: "Arabic", emoji: "🌙"},
    "862607534811": {name: "Islamic Education", emoji: "🕌"},
    "854560486393": {name: "Global Perspectives", emoji: "🌍"},
    "865567496804": {name: "Computing", emoji: "💻"},
    "865186142171": {name: "Science", emoji: "🔬"},
    "865208420163": {name: "Maths", emoji: "➗"},
    "819418113912": {name: "English", emoji: "📚"},
    "865375782964": {name: "Class Teacher", emoji: "🏫"}
  },
  // Weekly timetable (Grade 3A 2026-27)
  timetable: {
    1: ["Tarbiyah", "Hifdh", "English", "Global Perspectives", "Science LB", "Art", "Maths", "STEM"],
    2: ["Life Skills", "Hifdh", "Science WB", "Maths", "English", "Islamic Education", "PE", "Arabic"],
    3: ["Voices of Tomorrow", "Arabic", "Kannada", "PE", "Library", "Global Perspectives", "English", "Maths"],
    4: ["Tarbiyah", "Hifdh", "Maths", "English", "PE", "Art", "Islamic Education", "Computing"],
    5: ["Computing", "Hifdh", "Science WB", "Islamic Education", "Maths", "Salah", "English", "PE"]
  },
  // What each class needs in the bag (Noor can change these in the Grown-ups area)
  bagItems: {
    "Hifdh": ["Qur'an / Hifdh book"],
    "Maths": ["Maths notebook"],
    "Science LB": ["Science Learner's Book", "Science notebook"],
    "Science WB": ["Science Workbook", "Science notebook"],
    "Global Perspectives": ["GP textbook", "GP notebook"],
    "Islamic Education": ["Islamic Education book", "IE notebook"],
    "Arabic": ["Arabic book", "Ta'allam al-Kitabah book"],
    "Kannada": ["Kannada Red book", "Kannada notebook"],
    "English": [],
    "Library": ["Library book (to return)"],
    "Art": []
  },
  everyday: ["School diary", "Pencil case: 2 sharp pencils, eraser, sharpener, ruler"],
  // Teacher instructions from Google Classroom, by date (YYYY-MM-DD)
  bagNotes: [
    {from: "2026-12-11", to: "2026-12-11", subject: "Maths", bring: ["Maths notebook", "Glue stick", "Scissors"], leave: ["Maths Workbook", "Maths Learner's Book"], text: "Activity lesson. Bring ONLY Maths notebook, glue and scissors.", replace: true}
  ],
  // Exams, holidays and events (type: exam, holiday, event). "to" makes a range.
  calendar: [
    {d: "2026-12-07", to: "2026-12-11", t: "Hifdh FA-2 oral test (Balad to Layl, read Buruj)", type: "exam"},
    {d: "2026-12-07", t: "FA-2 Maths", type: "exam"},
    {d: "2026-12-08", t: "FA-2 Arabic", type: "exam"},
    {d: "2026-12-09", t: "FA-2 English", type: "exam"},
    {d: "2026-12-10", t: "FA-2 Computing", type: "exam"},
    {d: "2026-12-11", t: "FA-2 Islamic Education", type: "exam"},
    {d: "2026-12-14", t: "FA-2 Science", type: "exam"},
    {d: "2026-12-15", t: "FA-2 Global Perspectives", type: "exam"},
    {d: "2026-12-16", t: "FA-2 Kannada", type: "exam"},
    {d: "2026-12-21", to: "2027-01-03", t: "Winter break", type: "holiday"},
    {d: "2027-01-04", t: "School starts again", type: "event"},
    {d: "2027-01-09", t: "Parent-teacher meeting (PTM-3)", type: "event"},
    {d: "2027-01-15", t: "Makar Sankranti holiday", type: "holiday"},
    {d: "2027-01-18", to: "2027-01-22", t: "Revival & Litosphere Week", type: "event"},
    {d: "2027-01-26", t: "Republic Day holiday", type: "holiday"},
    {d: "2027-02-01", to: "2027-02-05", t: "SA-2 oral tests", type: "exam"},
    {d: "2027-02-08", t: "Ramadan begins (about)", type: "event"},
    {d: "2027-02-22", to: "2027-02-26", t: "SA-2 orals: Hifdh and subjects", type: "exam"},
    {d: "2027-03-10", to: "2027-03-14", t: "Eid al-Fitr break", type: "holiday"},
    {d: "2027-03-15", t: "School starts again", type: "event"},
    {d: "2027-03-22", to: "2027-03-25", t: "SA-2 exams", type: "exam"},
    {d: "2027-03-26", t: "Good Friday holiday", type: "holiday"},
    {d: "2027-03-29", to: "2027-04-02", t: "SA-2 exams", type: "exam"},
    {d: "2027-04-07", t: "Ugadi holiday (about)", type: "holiday"},
    {d: "2027-04-10", t: "Parent-teacher meeting (PTM-4)", type: "event"},
    {d: "2027-04-11", to: "2027-05-30", t: "Summer break", type: "holiday"},
    {d: "2027-05-31", t: "School starts again", type: "event"}
  ],
  // Homework from Google Classroom (Ayra Maryam ticks these off)
  homework: [
    {id: "gc-sci-fa2key", subject: "Science", text: "Check the FA-2 worksheet with the answer key (exam Mon 14 Dec)", due: "2026-12-14", link: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/m/OTAzMTMyNzc2NTUz/details"},
    {id: "gc-gp-fa2rev", subject: "Global Perspectives", text: "Revise with the FA-2 revision worksheet (exam Tue 15 Dec)", due: "2026-12-15", link: "https://classroom.google.com/c/ODU0NTYwNDg2Mzkz/m/ODk0MjczOTEwMjcz/details"},
    {id: "gc-math-2d", subject: "Maths", text: "Complete missed notebook work (2D Shapes) and hand in books for correction", due: "", link: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/m/ODk0MjY4MDM0ODU3/details"},
    {id: "gc-gp-ft", subject: "Global Perspectives", text: "Project: Journey of a Fair-Trade Product (25 marks)", due: "", link: "https://classroom.google.com/c/ODU0NTYwNDg2Mzkz/p/OTAyNjEzNTE1ODI3"},
    {id: "gc-ie-rev", subject: "Islamic Education", text: "FA-2 revision worksheet (answer key for Mama)", due: "2026-12-11", link: "https://classroom.google.com/c/ODYyNjA3NTM0ODEx/p/ODk0MDYwNjI4ODkw"},
    {id: "gc-sci-51", subject: "Science", text: "Read 5.1 How we see things, activity page 98", due: "", link: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/a/OTAwNjA3MzYwMjI5/details"}
  ],
  // Latest Google Classroom posts (newest first)
  news: [
    {c: "854560486393", d: "2026-12-12", t: "GP FA-2 revision worksheet shared. Revise from the GP textbook, notebook and the worksheet. Exam on Tue 15 Dec.", l: "https://classroom.google.com/c/ODU0NTYwNDg2Mzkz/m/ODk0MjczOTEwMjcz/details"},
    {c: "865208420163", d: "2026-12-12", t: "Maths notebook work from class shared (2D Shapes, Part 2). Complete any missed work and hand in books for correction.", l: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/m/ODk0MjY4MDM0ODU3/details"},
    {c: "865186142171", d: "2026-12-11", t: "Science FA-2 worksheet answer key shared. Check the worksheet with it before the exam on Mon 14 Dec.", l: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/m/OTAzMTMyNzc2NTUz/details"},
    {c: "865208420163", d: "2026-12-11", t: "Maths answer keys for Unit 14.2 (Workbook and Learner's Book). Unit 14.1 is left out. Finish missed work and hand in workbooks.", l: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/m/ODk0MDg5NTgxMzU3/details"},
    {c: "819418113912", d: "2026-12-10", t: "English notebook work for Unit 7, Week 1 shared.", l: "https://classroom.google.com/c/ODE5NDE4MTEzOTEy/m/OTAyMzczNDkyOTEx/details"},
    {c: "865208420163", d: "2026-12-10", t: "Workbooks corrected and returned. Tomorrow bring ONLY Maths notebook, glue stick and scissors (activity lesson). Keep Workbook and Learner's Book at home.", l: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/p/ODk0MjAwMjIwMzMy"},
    {c: "862607534811", d: "2026-12-09", t: "Grade 3 started praying Salah in Jama'ah on 2 Dec. Please practise the Salah duas daily at home.", l: "https://classroom.google.com/c/ODYyNjA3NTM0ODEx/p/OTAyODExMTQ0MTkw"},
    {c: "854560486393", d: "2026-12-08", t: "FA-2 topics: Unit 3 Older and wiser (3.2 to 3.6), Unit 4 A fair trade (4.1, 4.2). Project: Journey of a Fair-Trade Product (25 marks).", l: "https://classroom.google.com/c/ODU0NTYwNDg2Mzkz/p/OTAyNjEzNTE1ODI3"},
    {c: "854703220806", d: "2026-12-07", t: "Arabic FA-2: units 3 and 4. Revise notes, vocabulary, translations, dialogues and passages.", l: "https://classroom.google.com/c/ODU0NzAzMjIwODA2/p/OTAyNDY3MDQwMTM1"},
    {c: "862607534811", d: "2026-12-05", t: "FA-2 revision worksheet and answer key shared. Read the textbook first, then try the worksheet.", l: "https://classroom.google.com/c/ODYyNjA3NTM0ODEx/p/ODk0MDYwNjI4ODkw"},
    {c: "865208420163", d: "2026-12-04", t: "7 to 11 Dec: bring only Maths notebook and Workbook. Learner's Book stays at home.", l: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/p/OTAyMjg5ODk3OTk3"},
    {c: "819418113912", d: "2026-12-01", t: "Learnt adverbs of frequency (always, usually, sometimes, never) with a Four Corners game. Grammar book starts again in January.", l: "https://classroom.google.com/c/ODE5NDE4MTEzOTEy/p/OTAxNjkwNjQwNjQw"},
    {c: "865208420163", d: "2026-12-01", t: "Exam stationery: 2 sharp pencils, eraser, sharpener, ruler. Revise all concepts and practise the worksheets.", l: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/p/OTAxNjg0OTc1MDk0"},
    {c: "865186142171", d: "2026-11-27", t: "Concept check on Unit 4 Earth and its habitats. Use Learner's Book, Workbook and Notebook.", l: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/p/OTAxMzQ1MDg5MjUx"},
    {c: "862607534811", d: "2026-11-21", t: "Homework page 59, The Owner of the Two Gardens: draw and write the lesson in your own words.", l: "https://classroom.google.com/c/ODYyNjA3NTM0ODEx/p/ODgzNjE2OTkyNjE1"},
    {c: "865186142171", d: "2026-11-20", t: "Read 5.1 How we see things and do the activity on page 98.", l: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/a/OTAwNjA3MzYwMjI5/details"},
    {c: "862607534811", d: "2026-11-18", t: "IE oral test duas: 20 Middle Tashahhud, 21 and 23 Final Tashahhud, 12 Before entering the Masjid, 13 When leaving the Masjid, with meanings.", l: "https://classroom.google.com/c/ODYyNjA3NTM0ODEx/p/ODkxMzkxMTc0NjI5"},
    {c: "854633289529", d: "2026-11-09", t: "Hifdh FA-2 (7 to 11 Dec): Ayra memorises Surah Balad to Surah Layl and reads Surah Buruj. No written test.", l: "https://classroom.google.com/c/ODU0NjMzMjg5NTI5/a/ODkwOTkzODY1NTM1/details"}
  ]
};
