// PASSWORD GATE (light gate only; see README). Hash = SHA-256 of  salt + ":" + password.
// To change the password: run   printf '%s' 'yok-v1:YOURPASSWORD' | sha256sum   and paste the hex below.
window.YOK_CONFIG = {
  salt: "yok-v1",
  passwordHash: "e05ff416b49b08e94f0649707e5d5463dc8e45bdf05a770ca23533084e7efbd1",   // set (password is not case-sensitive; spaces at the ends are ignored)
  appName: "YOK Study Companion",
  termLabel: "Fall 2026",
  masteryStreak: 3,   // right answers in a row needed to leave the Drill list
  contentUpdated: "2026-12-13"
};
