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

  // "Download PDF" button ki file. Ye resume.html se bani hai (ghar ka address nahi hai). Details badlo to PDF bhi dobara banani hogi.
  resumePdf: "Gulfam-Hasan-Resume.pdf",

  // ---------- Numbers (hero ke neeche) ----------
  stats: [
    { value: "100+", label: "Videos & short films" },
    { value: "3+",  label: "Years editing" },
    { value: "6+",  label: "Brands & channels" },
    { value: "4",   label: "Pro tools mastered" }
  ],

  // Jin ke saath kaam kiya (Resume wali companies). Pehli screen ke neeche dikhte hain.
  workedWith: ["Samyak IAS", "Digital Gyaan", "Sadhna News", "Khabar Vision", "Kairab", "Onepixel"],

  // Contact me client ye chunta hai, phir WhatsApp me likha hua message khulta hai.
  brief: [
    { id: "type", label: "What do you need?", options: ["Reel", "Ad or promo", "Motion graphics", "Product video", "YouTube video", "Documentary"] },
    { id: "length", label: "How long?", options: ["Under 30 sec", "30–60 sec", "1–3 min", "Longer"] },
    { id: "footage", label: "Do you have footage?", options: ["Yes, it's ready", "Some of it", "No, start from scratch"] }
  ],

  // ---------- About ----------
  about: [
    "I'm a video editor and motion graphics designer. I bring voiceover, sound effects and visuals together to tell stories that hold people's attention.",
    "My strength is timing: every animation moves with the audio, so the video feels smooth from the first second to the last. I start with what the client needs and deliver clean, high-quality work that makes an impact."
  ],

  // image = card ki photo, pos = photo ka kaunsa hissa dikhe, work = dabane par Work ka kaunsa hissa khule.
  // reel: true = photo ki jagah showreel ki asli aawaz ki wave, dabane par showreel chalti hai.
  services: [
    { title: "Video Editing", text: "Clean, fast-paced edits for reels, YouTube videos and short films.", image: "thumbs/reel-ras-seminar.webp", pos: "50% 52%", work: "reels" },
    { title: "Motion Graphics", text: "Animated titles, maps and icons, made in After Effects.", image: "thumbs/motion-bermuda.webp", pos: "50% 36%", work: "motion" },
    { title: "Color Grading", text: "Color correction and grading that set the mood and look of your video.", image: "thumbs/free-fitness-clean.webp", pos: "50% 32%", work: "freelance" },
    { title: "Audio Editing & Mixing", text: "Voiceover clean-up, sound effects and music, mixed and in perfect sync.", reel: true }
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
  //     { type: "file", src: "videos/naam.mp4", thumb: "thumbs/naam.webp", ... }
  //  2) YouTube video → sirf link do:
  //     { type: "youtube", src: "https://youtu.be/XXXXXXXXXXX", ... }   (thumb apne aap aa jayega)
  //  3) Google Drive video → share "Anyone with the link" karke link do:
  //     { type: "drive", src: "https://drive.google.com/file/d/FILE_ID/view", thumb: "thumbs/naam.webp", ... }
  //
  // category: "documentary" | "ai" | "motion" | "type" | "ads" | "freelance" | "coaching" | "reels"  (neeche "sections" wale id)
  // ratio: "9:16" (vertical) ya "16:9" (horizontal)
  // len: "1:22" → video ki lambai (na likho to nahi dikhegi)
  // featured: true → sabse upar bada dikhega

  showreel: "videos/showreel.mp4",
  // Showreel ka kaunsa hissa kis second par shuru hota hai. id = Work ka hissa.
  reelLen: 35.27,
  reelParts: [
    { at: 2.65, id: "freelance" }, { at: 9.7, id: "motion" }, { at: 16.75, id: "ads" },
    { at: 23.81, id: "type" }, { at: 27.33, id: "reels", end: 30.86 }
  ],
  // har shot ki shuruaat; photo images/reel/r00.webp se isi order me
  reelCuts: [0, 2.65, 6.17, 9.7, 13.23, 16.75, 18.52, 20.28, 22.04, 23.81, 27.33, 30.86],
  reelWave: [38,43,45,39,60,52,40,39,62,60,61,56,83,87,70,61,60,60,52,53,50,70,66,51,47,57,52,52,45,75,76,54,51,41,39,40,49,49,79,60,51,50,60,61,61,55,99,86,71,58,55,55,50,51,60,75,59,54,54,52,43,51,46,91,62,53,50,49,41,43,43,60,63,47,41,41,53,54,61,61,99,77,57,57,61,53,53,48,61,71,55,46,48,51,48,44,49,85,59,51,44,47,38,46,46,70,58,46,45,51,57,58,58,78,100,72,62,55,64,54,54,52,78,63,58,56,57,48,49,51,82,74,56,50,54,59,46,58,47,73,56,45,40,69,54,65,55,97,73,63,60,60,55,54,50,58,68,49,41,35,39,29,23,19,25,15,8,3],

  // Pehli screen par (phone aur laptop dono) chalne wali 3 chhoti jhalak. Click karne par "open" wali poori video khulti hai.
  heroReels: [
    { loop: "videos/loop-ots.mp4", open: "videos/motion-ots-2.mp4" },
    { loop: "videos/loop-diamonds.mp4", open: "videos/free-diamonds.mp4" },
    { loop: "videos/loop-bermuda.mp4", open: "videos/motion-bermuda.mp4" }
  ],

  // Work ke alag-alag hisse. Order, naam aur line yahan se badlo. Khaali hissa apne aap chhup jaata hai.
  sections: [
    { id: "documentary", title: "Documentary", text: "Long-form films on history and politics. These are short excerpts." },
    { id: "freelance", title: "Freelance", text: "Jewelry product edits, app ads, gym promos and tech explainers.", flip: true,
      points: ["Macro product shots", "Glow and light sweeps", "Fast, rhythmic cuts", "Glitch and split-screen transitions"] },
    { id: "motion", title: "Motion Graphics", text: "Pure design and animation: maps, charts, text and characters." },
    { id: "ads", title: "Ads & Offers", text: "Promos and festival offers made for brands." },
    { id: "type", title: "Typography", text: "Text does the talking: every word moves with the voice.",
      points: ["Hindi and English text animation", "Word-by-word reveals", "Highlights on key words", "Matching icons and characters"] },
    { id: "ai", title: "AI Reels", text: "Reels with an AI presenter, finished with editing and graphics." },
    { id: "coaching", title: "Coaching Reels", text: "Batch launches, seminars and exam tips for Samyak IAS." },
    { id: "reels", title: "Reels", text: "Short vertical videos: history, politics and current affairs." }
  ],

  videos: [
    { title: "PSI Seminar", client: "Samyak IAS", category: "type", ratio: "9:16",
      type: "file", src: "videos/type-psi.mp4", len: "0:24", thumb: "thumbs/type-psi-cover.webp",
      desc: "Bold Hindi text animation on yellow, with characters, calendar and clock." },

    { title: "Civil Services Seminar", client: "Samyak IAS", category: "type", ratio: "9:16",
      type: "file", src: "videos/type-civil-seminar.mp4", len: "0:31", thumb: "thumbs/type-civil-seminar.webp",
      desc: "Seminar invite with moving Hindi and English titles, date card and venue." },

    { title: "RAS Foundation Course", client: "Samyak IAS", category: "type", ratio: "9:16",
      type: "file", src: "videos/type-ras-foundation.mp4", len: "0:34", thumb: "thumbs/type-ras-foundation.webp",
      desc: "Text-led course promo: checklist, coupon tag and app screen." },

    { title: "Samyak IAS Brand Film", client: "Samyak IAS", category: "ads", ratio: "16:9",
      type: "file", src: "videos/ad-samyak-brand.mp4", len: "1:54", thumb: "thumbs/ad-samyak-brand.webp",
      desc: "Full brand ad for the institute: results, faculty, campus and admissions." },

    { title: "Samyak Gurukul", client: "Samyak IAS", category: "ads", ratio: "16:9",
      type: "file", src: "videos/ad-gurukul.mp4", len: "0:35", thumb: "thumbs/ad-gurukul.webp",
      desc: "Campus promo: photo-frame transitions, brush-stroke titles and contact screen." },

    { title: "Happy Diwali — 50% Off", client: "Samyak IAS", category: "ads", ratio: "16:9",
      type: "file", src: "videos/ad-diwali-offer.mp4", len: "0:28", thumb: "thumbs/ad-diwali-offer.webp",
      desc: "Festival offer ad: gold sparkle title, discount reveal and app download screen." },

    { title: "Deepawali Uphaar", client: "Samyak IAS", category: "ads", ratio: "16:9",
      type: "file", src: "videos/ad-diwali-uphaar.mp4", len: "0:19", thumb: "thumbs/ad-diwali-uphaar.webp",
      desc: "Diwali sale ad: Hindi gold lettering, coupon code and call to action." },

    { title: "Miggz 187 Pendant", client: "Jewelry", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-miggz.mp4", len: "0:38", thumb: "thumbs/free-miggz.webp",
      desc: "Custom gold pendant edit with glow, glitch and split-screen transitions." },

    { title: "Google Summer of Code", client: "Code Innings", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/reel-gsoc.mp4", len: "0:33", thumb: "thumbs/reel-gsoc.webp",
      desc: "Tech explainer: host, phone screens, step cards and fast cuts." },

    { title: "Diamond Jewelry", client: "Jewelry", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-diamonds.mp4", len: "0:25", thumb: "thumbs/free-diamonds.webp",
      desc: "Pendant and necklace close-ups with light sweeps and sparkle." },

    { title: "Anytime Fitness", client: "Gym Promo", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-fitness-clean.mp4", len: "0:30", thumb: "thumbs/free-fitness-clean.webp",
      desc: "Gym promo for Jaipur: neon looks, workout shots and an animated logo." },

    { title: "Chat Now", client: "Astro App", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-astro-chat.mp4", len: "0:17", thumb: "thumbs/free-astro-chat-cover.webp",
      desc: "Astrology app ad: story hook, phone screen reveal and sticker titles." },

    { title: "Should I Text?", client: "Astro App", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-astro-text-clean.mp4", len: "0:28", thumb: "thumbs/free-astro-text-clean.webp",
      desc: "Astrology app ad told through an animated chat screen." },

    { title: "Instant Answers", client: "Astro App", category: "freelance", ratio: "9:16",
      type: "file", src: "videos/free-astro-questions-clean.mp4", len: "0:20", thumb: "thumbs/free-astro-questions-clean.webp",
      desc: "Astrology app ad with photo cards, question bubbles and call to action." },

    { title: "RAS Promo Reel", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/ras-promo.mp4", len: "0:47", thumb: "thumbs/ras-promo.webp",
      desc: "AI presenter, word-synced hooks, icons and CTA.",
      points: ["AI presenter", "Word-synced text", "Animated icons", "QR code end screen"] },

    { title: "Test Series Chat", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-chat.mp4", len: "1:20", thumb: "thumbs/motion-chat.webp",
      desc: "Test-series promo told as an animated phone chat: live typing, replies and highlighted offers." },

    { title: "OTS Paper Collage", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-ots-2.mp4", len: "1:22", thumb: "thumbs/motion-ots-2.webp",
      desc: "Course launch in a cut-paper collage style: torn cards, halftone cut-outs and taped photos." },

    { title: "RAS Mains 2026", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-ots-1.mp4", len: "1:20", thumb: "thumbs/motion-ots-1.webp",
      desc: "Course launch in red and yellow: bold titles, answer-sheet animation and counters." },

    { title: "Israel’s New Government", client: "Current Affairs", category: "motion", ratio: "9:16",
      type: "file", src: "videos/reel-israel.mp4", len: "2:12", thumb: "thumbs/reel-israel.webp",
      desc: "Editorial paper-card look with a live seat count, photos and presenter." },

    { title: "RAS Mock Test — Cartoon", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/reel-papercut.mp4", len: "0:46", thumb: "thumbs/reel-papercut.webp",
      desc: "Torn-paper text and an animated cartoon character." },

    { title: "The Bermuda Triangle", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-bermuda.mp4", len: "1:23", thumb: "thumbs/motion-bermuda.webp",
      desc: "Animated satellite map, glowing triangle, radar, ships and storm scenes." },

    { title: "Strait of Hormuz", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/motion-hormuz.mp4", len: "1:24", thumb: "thumbs/motion-hormuz.webp",
      desc: "Map animation: colored countries, oil routes and barrel counts." },

    { title: "RAS Mock Test — Bold", client: "Samyak IAS", category: "motion", ratio: "9:16",
      type: "file", src: "videos/ras-bold.mp4", len: "0:46", thumb: "thumbs/ras-bold.webp",
      desc: "Kinetic typography, gold icons and light animation.",
      points: ["Kinetic typography", "Gold line icons", "Light animation", "Logo end screen"] },

    { title: "100-Day Batch", client: "Samyak IAS", category: "coaching", ratio: "9:16",
      type: "file", src: "videos/promo-batch-100.mp4", len: "1:34", thumb: "thumbs/promo-batch-100.webp",
      desc: "RAS Mains batch launch: photo-grid cards, a calendar date reveal and presenter." },

    { title: "Masterclass", client: "Samyak IAS", category: "coaching", ratio: "9:16",
      type: "file", src: "videos/promo-masterclass.mp4", len: "1:57", thumb: "thumbs/promo-masterclass.webp",
      desc: "Free RAS Mains webinar promo: presenter, exam scenes and bold yellow keywords." },

    { title: "Minimum Marks", client: "Samyak IAS", category: "coaching", ratio: "9:16",
      type: "file", src: "videos/reel-minimum-marks.mp4", len: "0:53", thumb: "thumbs/reel-minimum-marks.webp",
      desc: "RAS Mains rule explained: presenter, exam scenes and big number titles." },

    { title: "RAS Mains Seminar", client: "Samyak IAS", category: "coaching", ratio: "9:16",
      type: "file", src: "videos/reel-ras-seminar.mp4", len: "0:53", thumb: "thumbs/reel-ras-seminar.webp",
      desc: "Seminar promo in black and gold: presenter, glowing titles and cinematic scenes." },

    { title: "OTS Test Series", client: "Samyak IAS", category: "coaching", ratio: "9:16",
      type: "file", src: "videos/promo-ots-kaushal.mp4", len: "1:51", thumb: "thumbs/promo-ots-kaushal.webp",
      desc: "Test-series launch in maroon and yellow: day cards, growth chart and app screen." },

    { title: "RAS Mains Workshop", client: "Samyak IAS", category: "coaching", ratio: "9:16",
      type: "file", src: "videos/reel-ras-workshop.mp4", len: "1:02", thumb: "thumbs/reel-ras-workshop.webp",
      desc: "Workshop promo: red neon keywords, class footage and title cards." },

    { title: "The Delimitation Bill", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-delimitation.mp4", len: "1:05", thumb: "thumbs/reel-delimitation-cover.webp",
      desc: "Current-affairs reel with an animated India map and seat charts." },

    { title: "50 Years Later", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-delimitation-2.mp4", len: "1:04", thumb: "thumbs/reel-delimitation-2.webp",
      desc: "Delimitation series, part 2: seat charts, an animated India map and a timeline of past delimitations." },

    { title: "The Old Census", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-delimitation-3.mp4", len: "0:58", thumb: "thumbs/reel-delimitation-3.webp",
      desc: "Delimitation series, part 3: clock, population charts and a north and south balance scale." },

    { title: "Women’s 272 Seats", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-delimitation-4.mp4", len: "0:58", thumb: "thumbs/reel-delimitation-4.webp",
      desc: "Delimitation series, part 4: women’s reservation explained with colored seats in an animated house." },

    { title: "PM Modi in Czechia", client: "Current Affairs", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-czechia-full.mp4", len: "1:48", thumb: "thumbs/reel-czechia.webp",
      desc: "Editorial paper-card look, presenter + motion cards." },

    { title: "Garibi Hatao 1971", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-garibi.mp4", len: "0:42", thumb: "thumbs/reel-garibi.webp",
      desc: "Election history reel with archival photos and animated cards." },

    { title: "Swatantra Party 1959", client: "Samyak IAS", category: "reels", ratio: "9:16",
      type: "file", src: "videos/reel-swatantra.mp4", len: "1:26", thumb: "thumbs/reel-swatantra.webp",
      desc: "History reel: old photos, stamps and paper textures." },

  ]
};
