/* =====================================================================
   YAHAN SE SAB KUCH BADLO — sirf ye ek file edit karni hai.
   Naam, resume, contact, aur videos sab isi file me hain.
   ===================================================================== */

const SITE = {
  // ---------- Aapki details ----------
  name: "Gulfam Hasan",
  role: "Video Editor & Motion Graphics Designer",
  tagline: "Voiceover, sound aur animation ko ek saath jod kar aisi videos jo log aakhri second tak dekhte hain.",
  location: "Jaipur, Rajasthan",
  photo: "images/me.jpg",

  // ---------- Contact ----------
  email: "Gulfamhasan5000@gmail.com",
  whatsapp: "919588261460",                // country code ke saath, bina + ke
  instagram: "",                           // apna Instagram link daalo, khali = button nahi dikhega
  youtube: "",
  linkedin: "",

  // Resume PDF ka naam (original me ghar ka address hai, isliye online nahi dala). Khali "" karo to printable resume page khulega.
  resumePdf: "",

  // ---------- Numbers (hero ke neeche) ----------
  stats: [
    { value: "100+", label: "Videos & short films" },
    { value: "3+",  label: "Years editing" },
    { value: "6+",  label: "Brands & channels" },
    { value: "4",   label: "Pro tools mastered" }
  ],

  // ---------- About ----------
  about: [
    "Main ek video editor aur motion graphic designer hoon. Voiceover aur sound effects ko visuals ke saath jod kar story ko zyada asardaar banata hoon.",
    "Audio ko dynamic animations ke saath sync karna meri khaasiyat hai — taaki video ek smooth aur immersive experience bane. Client ki zaroorat ke hisaab se high-quality, impactful videos deliver karta hoon."
  ],

  services: [
    { title: "Video Editing", text: "Reels, YouTube videos, short films — Premiere Pro me clean, fast-paced edits." },
    { title: "Motion Graphics & VFX", text: "After Effects me animations, titles, maps aur visual effects." },
    { title: "Color Grading", text: "Color correction aur grading se video ka mood aur look set karna." },
    { title: "Audio Editing & Mixing", text: "Voiceover clean-up, SFX, music mix aur perfect sync." }
  ],

  // ---------- Resume ----------
  skills: [
    "Video Editing", "Motion Graphics", "Visual Effects", "Color Grading",
    "Color Correction", "Audio Editing & Mixing", "Sound Design", "Voiceover Sync"
  ],
  tools: [
    "Adobe Premiere Pro", "Adobe After Effects", "Adobe Photoshop", "Canva"
  ],
  experience: [
    {
      period: "Apr 2025 — Present",
      title: "Senior Video Editor",
      place: "Samyak — An Institute for Civil Services",
      points: [
        "Corporate videos aur ads — Premiere Pro aur After Effects.",
        "History documentaries, current-affairs reels aur coaching promo ads."
      ]
    },
    {
      period: "Aug 2024 — Mar 2025",
      title: "Senior Video Editor",
      place: "Digital Gyaan Technology",
      points: [
        "YouTube channel “Rajasthan Pravasi” ke liye video editing.",
        "Multimedia production — 100+ promotional videos aur short films edit kiye."
      ]
    },
    {
      period: "Jan 2024 — Jul 2025",
      title: "Freelance Video Editor",
      place: "Kairab · Sadhna News · Khabar Vision",
      points: []
    },
    {
      period: "Mar 2023 — Jan 2024",
      title: "Junior Video Editor",
      place: "Onepixel Pvt. Ltd.",
      points: []
    }
  ],
  education: [
    { period: "2022 — 2023", title: "COPA ITI Diploma", place: "Ganesham ITI" },
    { period: "2020 — 2022", title: "Bachelor of Commerce", place: "Parik PG College" }
  ],
  languages: ["Hindi", "English"],

  // ---------- Videos ----------
  // Naya video add karna:
  //  1) Chhota MP4 (50 MB se kam) → "videos" folder me daalo, thumbnail "thumbs" me.
  //     { type: "file", src: "videos/naam.mp4", thumb: "thumbs/naam.jpg", ... }
  //  2) YouTube video → sirf link do:
  //     { type: "youtube", src: "https://youtu.be/XXXXXXXXXXX", ... }   (thumb apne aap aa jayega)
  //  3) Google Drive video → share "Anyone with the link" karke link do:
  //     { type: "drive", src: "https://drive.google.com/file/d/FILE_ID/view", thumb: "thumbs/naam.jpg", ... }
  //
  // category: "reels" | "documentary" | "motion" | "ads"
  // ratio: "9:16" (vertical) ya "16:9" (horizontal)
  // featured: true → sabse upar bada dikhega

  showreel: "videos/showreel.mp4",

  videos: [
    { title: "Muhammad bin Tughlaq — Documentary", client: "History Unfold", category: "documentary", ratio: "16:9",
      type: "file", src: "videos/tughlaq-doc.mp4", thumb: "thumbs/tughlaq-doc.jpg", featured: true,
      desc: "Long-form history film: chapter cards, archival textures, animated maps." },

    { title: "Razia Sultan — Documentary", client: "History Unfold", category: "documentary", ratio: "16:9",
      type: "file", src: "videos/razia-doc.mp4", thumb: "thumbs/razia-doc.jpg",
      desc: "History film: miniature paintings, gold typography, story backgrounds." },

    { title: "Parisiman — Delimitation Explained", client: "पड़ताल", category: "documentary", ratio: "16:9",
      type: "file", src: "videos/parisiman-doc.mp4", thumb: "thumbs/parisiman-doc.jpg",
      desc: "Political explainer: vintage look, animated text, maps and data." },

    { title: "PM Modi in Czechia", client: "Current Affairs Reel", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-czechia.mp4", thumb: "thumbs/reel-czechia.jpg",
      desc: "Editorial paper-card look, presenter + motion cards." },

    { title: "Copper Token Coins", client: "History Reel", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-coins.mp4", thumb: "thumbs/reel-coins.jpg",
      desc: "Tughlaq's token currency explained in 60 seconds." },

    { title: "History Unfold — Intro", client: "History Unfold", category: "reels", ratio: "9:16",
      type: "file", src: "videos/history-unfold.mp4", thumb: "thumbs/history-unfold.jpg",
      desc: "Channel intro reel with animated map sequence." },

    { title: "RAS Mock Test — Bold", client: "Samyak IAS", category: "ads", ratio: "9:16",
      type: "file", src: "videos/ras-bold.mp4", thumb: "thumbs/ras-bold.jpg",
      desc: "Bold-typography coaching promo." },

    { title: "Afghanpur Palace", client: "History Reel", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-afghanpur.mp4", thumb: "thumbs/reel-afghanpur.jpg",
      desc: "Story reel with reconstructed scenes." },

    { title: "RAS Promo Reel", client: "Samyak IAS", category: "ads", ratio: "9:16",
      type: "file", src: "videos/ras-promo.mp4", thumb: "thumbs/ras-promo.jpg",
      desc: "Coaching ad — teachers, offers, CTA." },

    { title: "Delhi to Daulatabad", client: "History Reel", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-daulatabad.mp4", thumb: "thumbs/reel-daulatabad.jpg",
      desc: "Capital shift told with an animated route map." },

    { title: "Subscribe End Card", client: "History Unfold", category: "motion", ratio: "16:9",
      type: "file", src: "videos/endcard.mp4", thumb: "thumbs/endcard.jpg",
      desc: "8-second like / share / subscribe animation." }
  ]
};
