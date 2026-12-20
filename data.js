/* =====================================================================
   YAHAN SE SAB KUCH BADLO — sirf ye ek file edit karni hai.
   Naam, resume, contact, aur videos sab isi file me hain.
   ===================================================================== */

const SITE = {
  // ---------- Aapki details ----------
  name: "Gulfam Hasan",
  role: "Video Editor & Motion Graphics Designer",
  tagline: "Voiceover, sound and animation, cut together into videos people watch to the last second.",
  location: "Jaipur, Rajasthan",
  photo: "images/me-passport.jpg",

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
    "I'm a video editor and motion graphics designer. I bring voiceover, sound effects and visuals together to tell stories that hold people's attention.",
    "My strength is timing: every animation moves with the audio, so the video feels smooth from the first second to the last. I start with what the client needs and deliver clean, high-quality work that makes an impact."
  ],

  services: [
    { title: "Video Editing", text: "Clean, fast-paced edits for reels, YouTube videos and short films." },
    { title: "Motion Graphics", text: "Animated titles, maps and icons, made in After Effects." },
    { title: "Color Grading", text: "Color correction and grading that set the mood and look of your video." },
    { title: "Audio Editing & Mixing", text: "Voiceover clean-up, sound effects and music, mixed and in perfect sync." }
  ],

  // ---------- Resume ----------
  skills: [
    "Video Editing", "Motion Graphics", "Color Grading",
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
        "Edit corporate videos and ads in Premiere Pro and After Effects.",
        "Create history documentaries, current-affairs reels and coaching promos."
      ]
    },
    {
      period: "Aug 2024 — Mar 2025",
      title: "Senior Video Editor",
      place: "Digital Gyaan Technology",
      points: [
        "Edited videos for the YouTube channel “Rajasthan Pravasi”.",
        "Edited 100+ promotional videos and short films."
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
  // category: "documentary" | "ai" | "motion" | "type" | "ads" | "freelance" | "reels"  (neeche "sections" wale id)
  // ratio: "9:16" (vertical) ya "16:9" (horizontal)
  // featured: true → sabse upar bada dikhega

  showreel: "videos/showreel.mp4",

  // Work ke alag-alag hisse. Order, naam aur line yahan se badlo. Khaali hissa apne aap chhup jaata hai.
  sections: [
    { id: "documentary", title: "Documentary", text: "Long-form films on history and politics. These are short excerpts." },
    { id: "ai", title: "AI Reels", text: "Reels with an AI presenter, finished with editing and graphics." },
    { id: "motion", title: "Motion Graphics", text: "Pure design and animation: maps, charts, text and characters." },
    { id: "type", title: "Typography", text: "Text does the talking: every word moves with the voice.",
      points: ["Hindi and English text animation", "Word-by-word reveals", "Highlights on key words", "Matching icons and characters"] },
    { id: "ads", title: "Ads & Offers", text: "Promos and festival offers made for brands." },
    { id: "freelance", title: "Freelance", text: "Jewelry product edits, app ads and gym promos.", flip: true,
      points: ["Macro product shots", "Glow and light sweeps", "Fast, rhythmic cuts", "Glitch and split-screen transitions"] },
    { id: "reels", title: "Reels", text: "Short vertical videos: history, politics, current affairs and promos." }
  ],

  videos: [
    { title: "Rajasthan Vidhan Sabha 1962", client: "Samyak IAS · Part 3", category: "documentary", ratio: "16:9",
      type: "file", src: "videos/vidhansabha-doc.mp4", thumb: "thumbs/vidhansabha-doc.jpg", featured: true,
      desc: "Election history film: presenter, animated seat charts, maps and archival cards." },

    { title: "Rajasthan’s First Election 1952", client: "Samyak IAS", category: "documentary", ratio: "16:9",
      type: "file", src: "videos/doc-pehla-chunav.mp4", thumb: "thumbs/doc-pehla-chunav.jpg",
      desc: "How Rajasthan voted for the first time, told with archive photos and maps." },

    { title: "The Swatantra Party Story", client: "Samyak IAS", category: "documentary", ratio: "16:9",
      type: "file", src: "videos/doc-swatantra.mp4", thumb: "thumbs/doc-swatantra.jpg",
      desc: "The rise and fall of the Swatantra Party, on paper textures with archive photos." },

    { title: "PSI Seminar", client: "Samyak IAS", category: "type", ratio: "9:16",
      type: "file", src: "videos/type-psi.mp4", thumb: "thumbs/type-psi-cover.jpg",
      desc: "Bold Hindi text animation on yellow, with characters, calendar and clock." },

    { title: "Civil Services Seminar", client: "Samyak IAS", category: "type", ratio: "9:16",
      type: "file", src: "videos/type-civil-seminar.mp4", thumb: "thumbs/type-civil-seminar.jpg",
      desc: "Seminar invite with moving Hindi and English titles, date card and venue." },

    { title: "RAS Foundation Course", client: "Samyak IAS", category: "type", ratio: "9:16",
      type: "file", src: "videos/type-ras-foundation.mp4", thumb: "thumbs/type-ras-foundation.jpg",
      desc: "Text-led course promo: checklist, coupon tag and app screen." },

    { title: "Samyak IAS Brand Film", client: "Samyak IAS", category: "ads", ratio: "16:9",
      type: "file", src: "videos/ad-samyak-brand.mp4", thumb: "thumbs/ad-samyak-brand.jpg",
      desc: "Full brand ad for the institute: results, faculty, campus and admissions." },

    { title: "Samyak Gurukul", client: "Samyak IAS", category: "ads", ratio: "16:9",
      type: "file", src: "videos/ad-gurukul.mp4", thumb: "thumbs/ad-gurukul.jpg",
      desc: "Campus promo: photo-frame transitions, brush-stroke titles and contact screen." },

    { title: "Happy Diwali — 50% Off", client: "Samyak IAS", category: "ads", ratio: "16:9",
      type: "file", src: "videos/ad-diwali-offer.mp4", thumb: "thumbs/ad-diwali-offer.jpg",
      desc: "Festival offer ad: gold sparkle title, discount reveal and app download screen." },

    { title: "Deepawali Uphaar", client: "Samyak IAS", category: "ads", ratio: "16:9",
      type: "file", src: "videos/ad-diwali-uphaar.mp4", thumb: "thumbs/ad-diwali-uphaar.jpg",
      desc: "Diwali sale ad: Hindi gold lettering, coupon code and call to action." },

    { title: "Miggz 187 Pendant", client: "Jewelry", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-miggz.mp4", thumb: "thumbs/free-miggz.jpg",
      desc: "Custom gold pendant edit with glow, glitch and split-screen transitions." },

    { title: "Anytime Fitness", client: "Gym Promo", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-fitness-clean.mp4", thumb: "thumbs/free-fitness-clean.jpg",
      desc: "Gym promo for Jaipur: neon looks, workout shots and an animated logo." },

    { title: "Chat Now", client: "Astro App", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-astro-chat.mp4", thumb: "thumbs/free-astro-chat-cover.jpg",
      desc: "Astrology app ad: story hook, phone screen reveal and sticker titles." },

    { title: "Should I Text?", client: "Astro App", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-astro-text-clean.mp4", thumb: "thumbs/free-astro-text-clean.jpg",
      desc: "Astrology app ad told through an animated chat screen." },

    { title: "Instant Answers", client: "Astro App", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-astro-questions-clean.mp4", thumb: "thumbs/free-astro-questions-clean.jpg",
      desc: "Astrology app ad with photo cards, question bubbles and call to action." },

    { title: "Diamond Jewelry", client: "Jewelry", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-diamonds.mp4", thumb: "thumbs/free-diamonds.jpg",
      desc: "Pendant and necklace close-ups with light sweeps and sparkle." },

    { title: "PM Modi in Czechia", client: "Current Affairs", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-czechia-full.mp4", thumb: "thumbs/reel-czechia.jpg",
      desc: "Editorial paper-card look, presenter + motion cards." },

    { title: "RAS Mains Seminar", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-ras-seminar.mp4", thumb: "thumbs/reel-ras-seminar.jpg",
      desc: "Seminar promo in black and gold: presenter, glowing titles and cinematic scenes." },

    { title: "OTS Paper Collage", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-ots-2.mp4", thumb: "thumbs/motion-ots-2.jpg",
      desc: "Course launch in a cut-paper collage style: torn cards, halftone cut-outs and taped photos." },

    { title: "RAS Mains 2026", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-ots-1.mp4", thumb: "thumbs/motion-ots-1.jpg",
      desc: "Course launch in red and yellow: bold titles, answer-sheet animation and counters." },

    { title: "Google Summer of Code", client: "Code Innings", category: "motion", ratio: "9:16",
      type: "file", src: "videos/reel-gsoc.mp4", thumb: "thumbs/reel-gsoc.jpg",
      desc: "Tech explainer: host, phone screens, step cards and fast cuts." },

    { title: "The Delimitation Bill", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-delimitation.mp4", thumb: "thumbs/reel-delimitation.jpg",
      desc: "Current-affairs reel with an animated India map and seat charts." },

    { title: "Garibi Hatao 1971", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-garibi.mp4", thumb: "thumbs/reel-garibi.jpg",
      desc: "Election history reel with archival photos and animated cards." },

    { title: "Israel’s New Government", client: "Current Affairs", category: "motion", ratio: "9:16",
      type: "file", src: "videos/reel-israel.mp4", thumb: "thumbs/reel-israel.jpg",
      desc: "Editorial paper-card look with a live seat count, photos and presenter." },

    { title: "RAS Mock Test — Cartoon", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/reel-papercut.mp4", thumb: "thumbs/reel-papercut.jpg",
      desc: "Torn-paper text and an animated cartoon character." },

    { title: "RAS Mains Workshop", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-ras-workshop.mp4", thumb: "thumbs/reel-ras-workshop.jpg",
      desc: "Workshop promo: red neon keywords, class footage and title cards." },

    { title: "Swatantra Party 1959", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-swatantra.mp4", thumb: "thumbs/reel-swatantra.jpg",
      desc: "History reel: old photos, stamps and paper textures." },

    { title: "The Bermuda Triangle", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-bermuda.mp4", thumb: "thumbs/motion-bermuda.jpg",
      desc: "Animated satellite map, glowing triangle, radar, ships and storm scenes." },

    { title: "Strait of Hormuz", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-hormuz.mp4", thumb: "thumbs/motion-hormuz.jpg",
      desc: "Map animation: colored countries, oil routes and barrel counts." },

    { title: "RAS Mock Test — Bold", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/ras-bold.mp4", thumb: "thumbs/ras-bold.jpg",
      desc: "Kinetic typography, gold icons and light animation.",
      points: ["Kinetic typography", "Gold line icons", "Light animation", "Logo end screen"] },

    { title: "RAS Promo Reel", client: "Samyak IAS", category: "ai", ratio: "9:16",
      type: "file", src: "videos/ras-promo.mp4", thumb: "thumbs/ras-promo.jpg",
      desc: "AI presenter, word-synced hooks, icons and CTA.",
      points: ["AI presenter", "Word-synced text", "Animated icons", "QR code end screen"] },

  ]
};
