# YOK Study Companion

A static web app (plain HTML/CSS/JS, no server, no database, no paid service). Progress is saved in the student's own browser (localStorage), per device.

## Files
- `index.html`, `styles.css`, `app.js`: the app. You normally never edit these.
- `data/config.js`: password hash and settings.
- `data/aqeedah.js`, `fiqh.js`, `hadith.js`, `quran.js`, `tazkiyah.js`: the content, one file per course.
- `data/know.js`: the "⭐ Shaykah's Must Knows" items for every course.

## Set or change the password
The password is stored only as a SHA-256 hash. Run:

    printf '%s' 'yok-v1:your-new-password-in-lowercase' | sha256sum

and paste the 64-character hex into `passwordHash` in `data/config.js`. (Keep the `yok-v1:` prefix, it is the salt. Use all lowercase: the app lowercases what students type, so the password is not case-sensitive.)
This is a LIGHT gate: anyone who can open the files can read the questions in them. It keeps casual visitors out; it is not strong security.

## Add a new quiz (each week)
Open the course file and add a `Q(...)` to the `quizzes` array:

    Q('q4','Quiz 4','What it covered',[
      M("Question?", ["opt a","opt b","opt c"], [1],            // [1] = index of the right option(s)
        "Why the right answer is right.",
        {0:"Why option a is wrong.", 2:"Why option c is wrong."},
        "Source (handout section / verified Qur'an ref / hadith number+grade+grader)"),
      TF("True/false statement", true, "Why true.", "Why false would be wrong.", "Source"),
      R("Fill-in / short answer / definition", "Model answer", "Teaching note", "Source")
    ])

Rules for content: every wrong option needs a reason; Qur'an verses must be verified on Quran.com; hadith need number, grade and grader checked on sunnah.com, otherwise add a flag (the 7th argument) saying it is unverified.
Add new Tazkiyah terms to `cards` in `data/tazkiyah.js`, and teacher-flagged items to `data/know.js`.
Keep existing question order: question IDs are position-based, so ADD to the end of a quiz (or add a new quiz) to keep students' Drill history.

## Free hosting (recommended: GitHub Pages)
1. Create a free GitHub account and a new PUBLIC repository (GitHub Pages from a private repo needs a paid plan, and the password gate is light either way).
2. Upload the contents of this folder to the repository root.
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)` → Save.
4. Your site appears at `https://<username>.github.io/<repo>/` in about a minute. To update, edit a data file on GitHub and commit; the site refreshes by itself.
Alternatives (also free): Cloudflare Pages, Netlify, Vercel (drag the folder in; no build step needed).
