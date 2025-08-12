
type Translations = {
  [key: string]: { [key: string]: string };
};

export const translations: Translations = {
  en: {
    startTitle: 'The Asch Conformity Experiment',
    startSubtitle: 'Welcome to a modern replication of a classic psychology study.',
    startInstructions: "You will join a virtual room with several other participants. In each round, you will be shown a reference line and three comparison lines. Your task is to identify which comparison line (A, B, or C) is the same length as the reference line. Before you make your choice, you will see the answers selected by the other participants.",
    startButton: 'Begin the Experiment',
    
    gettingReady: 'Getting Ready...',
    assigningTurns: 'Assigning turn order...',
    youWereSelected: 'You have been randomly selected to go last (Participant {{number}}).',
    loading: 'Loading experiment...',
    
    trialHeader: 'Trial {{current}} of {{total}}',
    trialSubheader: 'Which line matches the reference line?',
    referenceLine: 'Reference',
    participantLabel: 'Participant {{number}}',
    youLabel: 'Participant {{number}} (You)',
    
    resultsTitle: 'Experiment Complete',
    resultsSubtitle: 'Here are your results.',
    resultsPerformanceTitle: 'Performance Summary',
    resultsTotalTrials: 'Total Trials',
    resultsCorrect: 'Correct Answers',
    resultsConformityTitle: 'Conformity Analysis',
    resultsCriticalTrials: 'Critical Trials Faced',
    resultsConformed: 'Times Conformed to Group',
    resultsConformityRate: 'Conformity Rate',
    
    aboutTitle: 'About the Asch Experiment',
    aboutParagraph1: "The studies conducted by Solomon Asch in the 1950s demonstrated the power of social pressure. In his experiments, a significant number of people conformed to a group's obviously incorrect answer rather than state their own, correct judgment.",
    aboutParagraph2: "Conforming doesn't mean you're weak-willed; it's a common human tendency. It highlights our desire to fit in and the influence a group can have on individual perception. Your results are a personal snapshot, not a definitive judgment of your character.",
    
    restartButton: 'Try Again',
    finishButton: 'Finish',
    finishTitle: 'Thank You!',
    finishMessage: 'You have completed the experiment. You can now close this window.',
  },
  he: {
    startTitle: 'ניסוי הקונפורמיות של אש',
    startSubtitle: 'ברוכים הבאים לשחזור מודרני של מחקר פסיכולוגי קלאסי.',
    startInstructions: 'אתה תצטרף לחדר וירטואלי עם מספר משתתפים אחרים. בכל סיבוב, יוצג לך קו ייחוס ושלושה קווי השוואה. המשימה שלך היא לזהות איזה קו השוואה (א\', ב\', או ג\') זהה באורכו לקו הייחוס. לפני שתבחר, תראה את תשובותיהם של המשתתפים האחרים.',
    startButton: 'התחל את הניסוי',
    
    gettingReady: 'מתכוננים...',
    assigningTurns: 'מקצים סדר תורים...',
    youWereSelected: 'נבחרת באקראי לענות אחרון (משתתף {{number}}).',
    loading: 'טוען ניסוי...',

    trialHeader: 'סיבוב {{current}} מתוך {{total}}',
    trialSubheader: 'איזה קו תואם לקו הייחוס?',
    referenceLine: 'ייחוס',
    participantLabel: 'משתתף {{number}}',
    youLabel: 'משתתף {{number}} (אתה)',

    resultsTitle: 'הניסוי הושלם',
    resultsSubtitle: 'להלן התוצאות שלך.',
    resultsPerformanceTitle: 'סיכום ביצועים',
    resultsTotalTrials: 'סך כל הסיבובים',
    resultsCorrect: 'תשובות נכונות',
    resultsConformityTitle: 'ניתוח קונפורמיות',
    resultsCriticalTrials: 'סיבובים קריטיים',
    resultsConformed: 'פעמים שהתאמת לקבוצה',
    resultsConformityRate: 'שיעור קונפורמיות',

    aboutTitle: 'על הניסוי של אש',
    aboutParagraph1: 'המחקרים שערך סולומון אש בשנות ה-50 הדגימו את כוחו של לחץ חברתי. בניסוייו, מספר משמעותי של אנשים התאימו את עצמם לתשובה שגויה בעליל של קבוצה במקום להביע את שיפוטם הנכון.',
    aboutParagraph2: 'קונפורמיות אינה מעידה על חולשת אופי; זוהי נטייה אנושית נפוצה. היא מדגישה את רצוננו להשתלב ואת ההשפעה שיכולה להיות לקבוצה על תפיסה אישית. התוצאות שלך הן תמונת מצב אישית, לא שיפוט מוחלט של אופייך.',
    
    restartButton: 'נסה שוב',
    finishButton: 'סיום',
    finishTitle: 'תודה רבה!',
    finishMessage: 'השלמת את הניסוי. כעת באפשרותך לסגור חלון זה.',
  }
};