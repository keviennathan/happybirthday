const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Ni Kadek Vivian Abelina",
  photo: "./img/vivian.jpg",
  music: "./music/hbd.mp3",

  // ── Theme Colors ──────────────────────────────────────────────
  colors: {
    primary: "#ff6ec7",
    accent: "#7dd3fc",

    dark: {
      background: "#0f172a",
      text: "#f1f5f9",
    },

    light: {
      background: "#fff7fb",
      text: "#1e293b",
    },
  },

  defaultMode: "dark",

  sections: [

    {
      type: "greeting",
      title: "Hai Vivian 🎉",
      subtitle: "Ada sesuatu spesial untuk kamu hari ini...",
    },

    {
      type: "stars",
      count: 70,
    },

    {
      type: "countdown",
      from: 5,
      goText: "🎂",
    },

    {
      type: "announcement",
      text: "Hari ini adalah hari yang sangat spesial... karena kamu lahir ke dunia ini! 🥳",
    },

    {
      type: "chatbox",
      message:
        "Happy Birthday Vivian!! Semoga panjang umur, sehat selalu, dan semua yang kamu impikan bisa tercapai ✨",
      buttonText: "Send 💌",
    },

    {
      type: "ideas",
      lines: [
        "Awalnya aku hanya ingin bilang...",
        "Selamat ulang tahun.",
        "Tapi rasanya itu terlalu sederhana.",
        "Karena kamu bukan orang yang sederhana.",
        "Kamu adalah teman yang baik.",
        "Teman yang selalu membawa energi positif.",
        "Dan aku sangat bersyukur mengenal kamu.",
      ],
      bigLetters: "VIVIAN",
    },

    {
      type: "quote",
      text:
        "A beautiful friendship makes life brighter, happier, and more meaningful.",
      author: "For Vivian ✨",
    },

    {
      type: "balloons",
      count: 40,
    },

    {
      type: "chatbox",
      message:
        "Semoga di umur yang baru ini, semua langkahmu dipenuhi kebahagiaan, kesuksesan, dan cerita indah ✨",
      buttonText: "Continue",
    },

    {
      type: "profile",
      wishTitle: "Happy 21st Birthday Vivian 🎂",
      wishText:
        "Semoga kuliahmu lancar sampai wisuda, hidupmu selalu diberkati Tuhan, dan semoga kebahagiaan selalu menyertaimu setiap hari 💙",
    },

    {
      type: "stars",
      count: 80,
    },

    {
      type: "fireworks",
      count: 40,
    },

    {
      type: "confetti",
      count: 20,
    },

    {
      type: "closing",
      text:
        "Terima kasih sudah menjadi teman yang luar biasa Vivian. Semoga kamu selalu bahagia! 🎁",
      replayText:
        "Klik di sini kalau mau melihat kejutan ini lagi ✨",
    },
  ],
};