# דין והחיות · ליגת החיות

[פתיחת המשחק](https://dean-sports-math.enjoyableacorn.chatgpt.site/) · [הגדרות הקריינות להורים](https://dean-sports-math.enjoyableacorn.chatgpt.site/?parents=voice)

משחק לימודי בעברית עם שמונה עולמות. בכל עולם עשר משימות בסיבוב. אחרי הסיום נפתחת רמה נוספת באותו עולם.

## מה נמצא במאגר

גרסה 12 של המשחק, מקוד המקור של [ChatGPT Sites](https://dean-sports-math.enjoyableacorn.chatgpt.site/). מזהה המקור הוא `c3fb8d011c567d387cce192588eb489e6c8d13d9`.

| רכיב | מיקום |
|---|---|
| מסכים, שמירה ומעבר בין שלבים | [index.html](public/index.html) |
| משחקים ורמות | [games.js](public/games.js) |
| מפת הליגה | [league.js](public/league.js) |
| הרכבת מילים | [words.js](public/words.js) |
| קריינות וסנכרון | [voicepack.js](public/voicepack.js) |
| שרת המשחק | [worker/index.js](worker/index.js) |

## בדיקה מקומית

הפקודות נבדקו עם Node.js 24 ו־Bash. אין צורך בהתקנת חבילות נוספות.

```sh
npm run build
npm run validate
node scripts/check.cjs
node scripts/sync-check.mjs
```

לבדיקת הממשק בלבד אפשר להריץ `python3 -m http.server 8080 --directory public` ולפתוח את [מצב הבדיקה](http://localhost:8080/?test=1). במצב הזה ההתקדמות אינה נשמרת וסנכרון הקול מושבת.

## פרסום ופרטיות

האתר הפעיל מתארח ב־ChatGPT Sites. עדכון ענף `main` ב־GitHub אינו מפרסם גרסה חדשה באתר באופן אוטומטי. תהליך הבנייה מחבר את התוכן של `public` ואת השרת לקובץ שנוצר בתיקייה `dist`.

ההתקדמות נשמרת בדפדפן. הקריינות המשפחתית מסונכרנת באמצעות נתיב `/api/voice` ואחסון R2 בחיבור `BUCKET`. השרת מסתמך על זיהוי משתמש מהימן של פלטפורמת האירוח. במעבר לספק אחר יש להגדיר אימות בצד השרת ולמנוע מהלקוח לספק בעצמו את כותרת הזהות. GitHub Pages לבדו אינו מפעיל את השרת הזה.

במאגר נמצאים 95 מתוך 97 קובצי הקריינות המקוריים. שני הקבצים הבאים זמינים בגרסה הפעילה וממתינים לאישור העברה. יש להשלים אותם לפני פריסה מלאה של העתק זה.

- `public/voice/097a7b8809c0ad.mp3` — נכון! שלושה.
- `public/voice/09afd97955a8e1.mp3` — סמן שלוש חתיכות מתוך ארבע.

 השמירות האישיות, ההקלטות שנוצרו בחשבון המשפחתי ומפתחות API נשארים מחוץ למאגר.
