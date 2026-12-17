// School data for Ayra Maryam's app. Updated by Claude from the Grade 3A document and Google Classroom.
window.SCHOOL = {
  updated: "2026-12-17",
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
    {from: "2026-12-11", to: "2026-12-11", subject: "Maths", bring: ["Maths notebook", "Glue stick", "Scissors"], leave: ["Maths Workbook", "Maths Learner's Book"], text: "Activity lesson. Bring ONLY Maths notebook, glue and scissors.", replace: true},
    {from: "2026-12-14", to: "2026-12-15", subject: "Maths", bring: ["Maths notebook", "Maths Learner's Book"], leave: ["Maths Workbook"], text: "Bring ONLY Maths notebook and Learner's Book. Workbook stays at home.", replace: true},
    {from: "2026-12-16", to: "2027-01-03", subject: "Maths", bring: ["Maths notebook"], leave: ["Maths Learner's Book"], text: "Learner's Book stays at home until Mon 4 Jan. Carry only notebooks.", replace: true},
    {from: "2027-01-04", to: "2027-01-04", subject: "Maths", bring: ["Maths Learner's Book"], leave: [], text: "Bring the Maths Learner's Book back to school today.", replace: false},
    {from: "2027-01-05", to: "2027-01-05", subject: "English", bring: ["Holiday Adventure Diary"], leave: [], text: "Bring the completed English Holiday Adventure Diary.", replace: false}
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
    {id: "gc-eng-diary", subject: "English", text: "Holiday Adventure Diary: 15-20 minutes a day, parent signs the star chart. Bring on 5 Jan", due: "2027-01-05", link: "https://classroom.google.com/c/ODE5NDE4MTEzOTEy/p/ODkwMzc3MzQyMDYx"},
    {id: "gc-sci-ws", subject: "Science", text: "Print the worksheets, complete them and stick them in the notebook", due: "", link: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/a/ODk0MzU4MTk1MTcw/details"},
    {id: "gc-sci-54", subject: "Science", text: "Complete any missed 5.4 notebook and workbook work (answer key shared)", due: "", link: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/m/OTAzNjUxOTE2NjMz/details"},
    {id: "gc-hifdh-winter", subject: "Hifdh", text: "Winter break: revise and memorise the portions written in the diary / Record Book", due: "2027-01-04", link: "https://classroom.google.com/c/ODU0NjMzMjg5NTI5/a/ODgzOTQwMjAyOTMz/details"},
    {id: "gc-math-101", subject: "Maths", text: "Unit 10.1: complete missed work and hand in books for correction (answer keys shared)", due: "", link: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/m/OTAyODIwNTA0MzY1/details"},
    {id: "gc-eng-cups", subject: "English", text: "Complete the spelling, handwriting and punctuation worksheet", due: "", link: "https://classroom.google.com/c/ODE5NDE4MTEzOTEy/p/OTAzMzExMDU4NDUw"},
    {id: "gc-sci-fa2key", subject: "Science", text: "Check the FA-2 worksheet with the answer key (exam Mon 14 Dec)", due: "2026-12-14", link: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/m/OTAzMTMyNzc2NTUz/details"},
    {id: "gc-gp-fa2rev", subject: "Global Perspectives", text: "Revise with the FA-2 revision worksheet (exam Tue 15 Dec)", due: "2026-12-15", link: "https://classroom.google.com/c/ODU0NTYwNDg2Mzkz/m/ODk0MjczOTEwMjcz/details"},
    {id: "gc-math-2d", subject: "Maths", text: "Complete missed notebook work (2D Shapes) and hand in books for correction", due: "", link: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/m/ODk0MjY4MDM0ODU3/details"},
    {id: "gc-gp-ft", subject: "Global Perspectives", text: "Project: Journey of a Fair-Trade Product (25 marks)", due: "", link: "https://classroom.google.com/c/ODU0NTYwNDg2Mzkz/p/OTAyNjEzNTE1ODI3"},
    {id: "gc-ie-rev", subject: "Islamic Education", text: "FA-2 revision worksheet (answer key for Mama)", due: "2026-12-11", link: "https://classroom.google.com/c/ODYyNjA3NTM0ODEx/p/ODk0MDYwNjI4ODkw"},
    {id: "gc-sci-51", subject: "Science", text: "Read 5.1 How we see things, activity page 98", due: "", link: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/a/OTAwNjA3MzYwMjI5/details"}
  ],
  // Latest Google Classroom posts (newest first)
  news: [
    {c: "819418113912", d: "2026-12-16", t: "English holiday diary: do 15-20 minutes a day of neat writing, spelling and a drawing. Parents sign the star chart. Bring it to school on Tue 5 Jan.", l: "https://classroom.google.com/c/ODE5NDE4MTEzOTEy/p/ODkwMzc3MzQyMDYx"},
    {c: "865186142171", d: "2026-12-16", t: "Science worksheets shared. Print them, complete them and stick them in the Science notebook.", l: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/a/ODk0MzU4MTk1MTcw/details"},
    {c: "865186142171", d: "2026-12-16", t: "Science 5.4 notebook work and workbook answer key shared. Complete any missed work.", l: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/m/OTAzNjUxOTE2NjMz/details"},
    {c: "865186142171", d: "2026-12-16", t: "Science 5.3 class notes (Light reflects off different surfaces) shared. If you were absent, copy the notes.", l: "https://classroom.google.com/c/ODY1MTg2MTQyMTcx/m/OTAzNjUxMzkxNTc1/details"},
    {c: "854633289529", d: "2026-12-15", t: "Winter break Hifdh: revise and memorise the portions written in the diary or Record Book. Keep reading Qur'an daily.", l: "https://classroom.google.com/c/ODU0NjMzMjg5NTI5/a/ODgzOTQwMjAyOTMz/details"},
    {c: "865208420163", d: "2026-12-14", t: "Maths Learner's Book is corrected and returned. Keep it at home and bring it back on Mon 4 Jan. Carry only notebooks.", l: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/p/OTAzMzQ4OTY2ODg5"},
    {c: "865208420163", d: "2026-12-14", t: "Maths answer keys for Unit 10.1 (Learner's Book and Workbook) shared. Finish missed work and hand in books for correction.", l: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/m/OTAyODIwNTA0MzY1/details"},
    {c: "819418113912", d: "2026-12-14", t: "English worksheet on spelling, handwriting and punctuation shared. Please complete it carefully.", l: "https://classroom.google.com/c/ODE5NDE4MTEzOTEy/p/OTAzMzExMDU4NDUw"},
    {c: "865208420163", d: "2026-12-13", t: "Mon 14 and Tue 15 Dec: bring ONLY Maths notebook and Learner's Book. Keep the Maths Workbook at home.", l: "https://classroom.google.com/c/ODY1MjA4NDIwMTYz/p/ODk0MTcwNzI0OTM3"},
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
