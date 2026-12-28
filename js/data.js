/* =========================================
   MAURA PORTFOLIO — PROJECT DATA
========================================= */

/*
  Add your images and videos inside /assets.

  Example:
  cover: "assets/fanta/cover.jpg"

  Empty paths will remain placeholders.

  The order below determines the order
  projects appear on the homepage.
*/

window.PORTFOLIO = [
  /* ======================================
       01. BASKIN-ROBBINS X IF
    ====================================== */

  {
    slug: "baskin-if",
    brand: "Baskin-Robbins X IF",
    title: "Treat Your Imagination",
    heroLayout: "image-right",
    tagline: "Treat Your Imagination",

    cover: "assets/baskin-if/cover.webp",
    shape: "portrait",

    hoverImages: [
      // "assets/baskin-if/cover.png",
      "assets/baskin-if/cover-gif.webp",
      // "assets/baskin-if/landing/1.png",
      // "assets/baskin-if/landing/2.png",
      // "assets/baskin-if/landing/3.png",
      // "assets/baskin-if/landing/4.png",
      // "assets/baskin-if/landing/5.png",
      // "assets/baskin-if/landing/6.jpg",
    ],

    intro: `Our brains are in adulting mode 24/7. That leaves barely any time for our inner child to play.

    Introducing, Treat Your Imagination 🍨🌈
    
    In partnership with Paramount Pictures and John Krasinski's <a href="https://www.imdb.com/title/tt11152168/" target="_blank" rel="noopener noreferrer">IF</a>, I helped create an integrated campaign that brought imaginary friends (or IFs) into the real world—all with the help of Baskin-Robbins ice cream.<br>
    Press:
        <a href="https://www.mashed.com/1574149/baskin-robbins-new-menu-inspired-if-movie/" target="_blank" rel="noopener noreferrer">Mashed ⇢</a>
        <a href="https://ktla.com/video/if-partners-with-baskin-robbins-to-treat-your-imagination-and-taste-buds/9662877/" target="_blank" rel="noopener noreferrer">KTLA5 ⇢</a>
        <a href="https://www.nasdaq.com/press-release/treat-your-imagination-with-baskin-robbins-exclusive-if-movie-menu-2024-05-01" target="_blank" rel="noopener noreferrer">Nasdaq ⇢</a>
        <a href="https://www.foodworldnews.com/articles/70845/20240507/bring-imagination-life-baskin-robbins-movie-experience.htm" target="_blank" rel="noopener noreferrer">Food World News ⇢</a>
        <a href="https://comicbook.com/movies/news/if-movie-website-imaginary-friends-generator/" target="_blank" rel="noopener noreferrer">Comic Book ⇢</a>`,

    hero: {
      type: "video",
      src: "assets/baskin-if/video-1.mp4",
      label: "",
      // autoplay: true,
      muted: true,
      loop: false,
      controls: true,
    },

    heroBlocks: [
      {
        type: "intro",
        col: 1,
        span: 3,
        row: 1,
      },
      {
        type: "hero",
        col: 4,
        span: 9,
        row: 1,
      },
    ],

    // press: [
    //   {
    //     title: "Mashed",
    //     url: "https://www.mashed.com/1574149/baskin-robbins-new-menu-inspired-if-movie/",
    //   },
    //   {
    //     title: "KTLA5",
    //     url: "https://ktla.com/video/if-partners-with-baskin-robbins-to-treat-your-imagination-and-taste-buds/9662877/",
    //   },
    //   {
    //     title: "Nasdaq",
    //     url: "https://www.nasdaq.com/press-release/treat-your-imagination-with-baskin-robbins-exclusive-if-movie-menu-2024-05-01",
    //   },
    //   {
    //     title: "Food World News",
    //     url: "https://www.foodworldnews.com/articles/70845/20240507/bring-imagination-life-baskin-robbins-movie-experience.htm",
    //   },
    //   {
    //     title: "Comic Book",
    //     url: "https://comicbook.com/movies/news/if-movie-website-imaginary-friends-generator/",
    //   },
    // ],

    links: [
      // { title: "Campaign website", url: "https://..." },
    ],

    sections: [
      {
        title: "TV/OLV Spots",
        description: "",
        media: [
          {
            // type: "youtube",
            // id: "v2GiAfEaVfc",
            // ratio: "wide",
            // title: "",
            // description: "",
            type: "video",
            src: "assets/baskin-if/tv/video-1.mp4",
            label: "",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: true,
          },
          {
            // type: "youtube",
            // id: "-cYY2rxZFZg",
            // ratio: "wide",
            // title: "",
            // description: "",
            type: "video",
            src: "assets/baskin-if/tv/video-2.mp4",
            label: "",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: true,
          },
        ],
      },

      {
        title: "4D Photo Booth",
        description: `I helped create a 4D photo booth for fans to immerse in the world of IF. With Baskin-Robbins' ice cream and our pink spoon, fans unlocked the magic: the IFs greeted them via seat rumbles, a sneeze and more surprises.`,
        // media: [
        //   // 6 images
        //   ...Array.from({ length: 6 }, (_, i) => ({
        //     type: "image",
        //     src: "",
        //     label: `Photo Booth Image ${i + 1}`,
        //     ratio: "portrait",
        //   })),

        //   // 3 videos initially; add up to 5
        //   ...Array.from({ length: 3 }, (_, i) => ({
        //     type: "video",
        //     src: "",
        //     label: `Photo Booth Video ${i + 1}`,
        //     ratio: "portrait",
        //   })),
        // ],
        media: [
          // IMAGE 1
          {
            type: "video",
            src: "assets/baskin-if/4d/asset-1.mp4",
            label: "4D PhotoBooth",
            ratio: "wide",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "image",
            src: "assets/baskin-if/4d/asset-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin-if/4d/asset-3.webp",
            ratio: "portrait",
          },
          // {
          //   type: "video",
          //   src: "assets/baskin-if/4d/asset-2.mov",
          //   label: "4D PhotoBooth",
          //   ratio: "wide",
          //   autoplay: true,
          //   muted: true,
          //   loop: true,
          // },
          {
            type: "video",
            src: "assets/baskin-if/4d/asset-4.mp4",
            label: "4D PhotoBooth",
            ratio: "wide",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "image",
            src: "assets/baskin-if/4d/asset-5.webp",
            ratio: "wide",
          },
          {
            type: "video",
            src: "assets/baskin-if/4d/asset-6.mp4",
            label: "4D PhotoBooth",
            ratio: "wide",
            autoplay: true,
            muted: true,
            loop: true,
          },
        ],
      },

      {
        title: "Imagination Station",
        description: ` The magic doesn't stop there. Fans created their own IFs through our <a href="https://www.imdb.com/title/tt11152168/" target="_blank" rel="noopener noreferrer">IF Generator</a>, powered by Baskin-Robbins. Not one IF looked the same.`,
        media: [
          {
            type: "video",
            src: "assets/baskin-if/imagination-station/video-1.mp4",
            label: "Imagination Station Video",
            ratio: "wide",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "image",
            src: "assets/baskin-if/imagination-station/image-1.webp",
            label: "Imagination Station Image",
            ratio: "wide",
          },
        ],
      },

      {
        title: "Social Takeover",
        className: "gallery-tall",
        description: "",
        media: [
          // ...Array.from({ length: 4 }, (_, i) => ({
          //   type: "video",
          //   src: "",
          //   label: `Social Takeover Video ${i + 1}`,
          //   ratio: "portrait",
          // })),
          {
            type: "video",
            src: "assets/baskin-if/social/video-1.mp4",
            label: "Imagination Station Video",
            ratio: "wide",
            autoplay: true,
            muted: true,
            loop: true,
            // controls: true,
          },
          {
            type: "video",
            src: "assets/baskin-if/social/video-2.mp4",
            label: "Imagination Station Image",
            ratio: "wide",
            autoplay: true,
            muted: true,
            loop: true,
            // controls: true,
          },
          {
            type: "video",
            src: "assets/baskin-if/social/video-3.mp4",
            label: "Imagination Station Video",
            ratio: "wide",
            autoplay: true,
            muted: true,
            loop: true,
            // controls: true,
          },
          {
            type: "video",
            src: "assets/baskin-if/social/video-4.mp4",
            label: "Imagination Station Image",
            ratio: "wide",
            autoplay: true,
            muted: true,
            loop: true,
            // controls: true,
          },
        ],
      },
    ],

    credits: [
      { role: "Agency", name: "22Squared" },
      { role: "Group Creative Director", name: "Rocío Alvarado" },
      { role: "Senior Art Director", name: "Ryan Bailey" },
      { role: "Senior Copywriter", name: "Me!" },
      { role: "Junior Art Director", name: "Jeremiah Adeola" },
      { role: "Junior Copywriter", name: "Dana Gross" },
      { role: "Producer", name: "Dana Taji" },
      { role: "Production House", name: "Unicorns & Unicorns" },
      { role: "Director", name: "John Poliquin" },
    ],
  },

  /* ======================================
       02. VENMO
    ====================================== */

  {
    slug: "venmo",
    brand: "Venmo",
    title: "Social At Venmo",
    tagline: "Social At Venmo",
    heroLayout: "text-right",

    cover: "assets/venmo/cover.webp",
    shape: "large",

    hoverImages: [
      "assets/venmo/cover.webp",
      "assets/venmo/landing/1.webp",
      "assets/venmo/landing/2.webp",
      "assets/venmo/landing/3.webp",
      "assets/venmo/landing/4.webp",
      "assets/venmo/landing/5.webp",
      "assets/venmo/landing/6.webp",
      "assets/venmo/landing/7.webp",
      "assets/venmo/landing/8.webp",
    ],

    intro:
      "Money stress is real for Zillennials. But Venmo believed it didn't have to be.\n\nWe created zesty and playful organic social content that turned Venmo into a destination for feel-good money—no matter what transaction you're making.",

    heroBlocks: [
      {
        type: "text",
        content:
          "We created zesty and playful organic social content that turned Venmo into a destination for feel-good money—no matter what transaction you're making.",
        col: 7,
        span: 3,
        row: 2,
      },
      {
        type: "text",
        content:
          "Money stress is real for Zillennials. But Venmo believed it didn't have to be.",
        col: 4,
        span: 4,
        row: 1,
      },
    ],

    sections: [
      {
        title: "IRL Content",
        className: "gallery-tall",
        layout: "social",
        media: [
          {
            type: "image",
            src: "assets/venmo/irl-content/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/irl-content/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/irl-content/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/irl-content/image-4.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/irl-content/image-5.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/irl-content/image-6.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/irl-content/image-7.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/irl-content/image-8.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/irl-content/image-9.webp",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "Meme Content",
        className: "gallery-tall",
        layout: "social",
        media: [
          {
            type: "image",
            src: "assets/venmo/meme-content/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/meme-content/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/meme-content/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/meme-content/image-4.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/meme-content/image-5.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/meme-content/image-6.webp",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "Vibey Content",
        className: "gallery-tall",
        layout: "social",
        media: [
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-4.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-5.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-6.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-7.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-8.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/vibey-content/image-9.webp",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "Twitter",
        layout: "social",
        media: [
          {
            type: "image",
            src: "assets/venmo/twitter/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-4.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-5.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-6.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-7.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-8.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-9.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/venmo/twitter/image-10.webp",
            ratio: "portrait",
          },
        ],
      },
      // {
      //   title: "Twitter",
      //   layout: "staggered",
      //   media: [
      //     { type: "image", src: "assets/venmo/twitter/image-1.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-2.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-3.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-4.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-5.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-6.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-7.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-8.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-9.png" },
      //     { type: "image", src: "assets/venmo/twitter/image-10.png" },
      //   ],
      // },
    ],

    credits: [
      { role: "Agency", name: "Swift" },
      { role: "Creative Directors", name: "Annie Vieira\nKate Gates" },
      { role: "Senior Copywriter", name: "Me!" },
      { role: "Designers", name: "Ryan Michael\nTaylor Franklin " },
    ],
  },

  /* ======================================
       03. FANTA
    ====================================== */

  {
    slug: "fanta",
    brand: "Fanta",
    tagline: "Undeniably Fᶦᶻᶻing Delicious",
    title: "Undeniably Fᶦᶻᶻing Delicious",
    heroLayout: "split-text",

    // cover: "assets/fanta/landing/10.gif",
    cover: "assets/fanta/cover.webp",
    // hoverCover: "assets/fanta/landing/2.png",
    shape: "portrait",

    hoverImages: [
      "assets/fanta/cover-gif.webp",
      // "assets/fanta/cover-2.gif",
      // //   "assets/fanta/landing/1.jpg",
      // "assets/fanta/landing/2.png",
      // //   "assets/fanta/landing/3.png",
      // "assets/fanta/landing/1.gif",
      // //   "assets/fanta/landing/5.jpg",
      // "assets/fanta/landing/6.jpg",
      // "assets/fanta/landing/7.png",
      // "assets/fanta/landing/8.jpg",
      // // "assets/fanta/landing/3.png",
      // "assets/fanta/10.gif",
    ],

    intro:
      "The world is draining online and offline. But Gen Z is still craving ways to tap back into fun. Fanta’s role on social media? To infuse indulgent escapes into the scroll by being undeniably fᶦᶻᶻing delicious.\n\nI created always-on content, jumped on real-time trends, and experimented with new features to keep our fans hooked on everything Fanta.",

    heroBlocks: [
      {
        type: "text",
        content:
          "The world is draining online and offline. But Gen Z is still craving ways to tap back into fun. Fanta’s role on social media? To infuse indulgent escapes into the scroll by being undeniably fᶦᶻᶻing delicious.",
        col: 4,
        span: 3,
        row: 1,
      },
      {
        type: "text",
        content:
          "I created always-on content, jumped on real-time trends, and experimented with new features to keep our fans hooked on everything Fanta.",
        col: 7,
        span: 4,
        row: 2,
      },
    ],

    sections: [
      {
        title: "IG Posts",
        className: "gallery-tall",
        layout: "social",
        media: [
          {
            type: "video",
            src: "assets/fanta/instagram/video-1.mp4",
            label: "",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/fanta/instagram/video-2.mp4",
            label: "Imagination Station Video",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/fanta/instagram/video-3.mp4",
            label: "Imagination Station Image",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
        ],
      },
      {
        title: "TikTok Posts",
        className: "gallery-tall",
        layout: "social",
        media: [
          {
            type: "video",
            src: "assets/fanta/tiktok/video-1.mp4",
            label: "Imagination Station Image",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/fanta/tiktok/video-2.mp4",
            label: "Imagination Station Video",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/fanta/tiktok/video-3.mp4",
            label: "Imagination Station Image",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/fanta/tiktok/video-4.mp4",
            label: "Imagination Station Video",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/fanta/tiktok/video-5.mp4",
            label: "Imagination Station Image",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
        ],
      },
      {
        title: "Threads & Broadcast Posts",
        layout: "social",
        media: [
          {
            type: "image",
            src: "assets/fanta/threads/image-5.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/fanta/threads/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/fanta/threads/image-6.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/fanta/threads/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/fanta/threads/image-7.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/fanta/threads/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/fanta/threads/image-8.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/fanta/threads/image-4.webp",
            ratio: "portrait",
          },
        ],
      },
      // {
      //   title: "IG Broadcast & More",
      //   layout: "social",
      //   media: [
      //     {
      //       type: "image",
      //       src: "assets/fanta/more/image-1.png",
      //       ratio: "portrait",
      //     },
      //     {
      //       type: "video",
      //       src: "assets/fanta/more/video-1.mov",
      //       label: "Fanta Video",
      //       ratio: "portrait",
      //       autoplay: true,
      //       muted: true,
      //       loop: true,
      //     },
      //     {
      //       type: "image",
      //       src: "assets/fanta/more/image-2.png",
      //       ratio: "portrait",
      //     },
      //     {
      //       type: "image",
      //       src: "assets/fanta/landing/7.png",
      //       ratio: "portrait",
      //     },
      //     {
      //       type: "image",
      //       src: "assets/fanta/more/image-3.gif",
      //       ratio: "portrait",
      //     },
      //     {
      //       type: "image",
      //       src: "assets/fanta/more/image-5.png",
      //       ratio: "portrait",
      //     },
      //     {
      //       type: "image",
      //       src: "assets/fanta/more/image-4.png",
      //       ratio: "portrait",
      //     },
      //   ],
      // },
    ],

    credits: [
      { role: "Agency", name: "Ogilvy" },
      { role: "Creative Director", name: "Christa Felton" },
      { role: "ACD Art", name: "Sofia Rembalsky" },
      { role: "ACD Copy", name: "Allison Macintosh" },
      { role: "Sr. Content Creator (Copy)", name: "Me!" },
      {
        role: "Sr. Content Creators (Art)",
        name: "Helen Ratner\nSmitee Oberoi\nJamar Callender",
      },
    ],
  },

  /* ======================================
       10. FRESHPET
    ====================================== */
  {
    slug: "freshpet",
    brand: "Freshpet",
    tagline: "Paid Social",
    shape: "portrait",

    cover: "assets/freshpet/cover.png",

    hoverImages: ["assets/freshpet/cover.gif"],

    // intro:
    //   'Hate crimes on college campuses are rising, but administrators are not acting enough to fight against it. <a href="https://colorofchange.org/" target="_blank" rel="noopener noreferrer">Color of Change</a> asked us to find a solution in a two-week competition, <a href="https://www.linkedin.com/company/indoor-recess/about/" target="_blank" rel="noopener noreferrer">Indoor Recess</a> \n\n Our response as Team 9? To say Shame On U to universities who have sheltered hate crimes, and expose their true colors. \n\n Awarded  <a href="https://www.linkedin.com/posts/indoor-recess_indoorrecess-students-advertising-activity-6684970387660431360-s6f-?utm_source=share&utm_medium=member_desktop&rcm=ACoAACETLtgBbBMSmUAaNVVXg83V9BXMqKlmoxs" target="_blank" rel="noopener noreferrer">Overall Winning Campaign, Best Creative, and Recess Monitor’s Pick</a>.',

    heroBlocks: [
      {
        type: "text",
        content:
          "Does a real vet on camera build more trust with dog owners? To find out, we put Freshpet’s transparency to the ultimate A/B test—launching two campaigns at the exact same time.",
        // links: [
        //   {
        //     text: "Color of Change",
        //     url: "https://colorofchange.org/",
        //   },
        //   {
        //     text: "Indoor Recess",
        //     url: "https://www.indoorrecess.com/",
        //   },
        // ],
        col: 4,
        span: 3,
        row: 1,
      },
      {
        type: "text",
        content:
          "Introducing, 'That Freshpet Feeling' vs. 'Fur-quently Asked Question' \n \n A (best in) showdown between two paid social campaigns. ",
        link: {
          text: "Overall Winning Campaign, Best Creative, and Recess Monitor’s Pick.",
          url: "https://www.linkedin.com/posts/indoor-recess_indoorrecess-students-advertising-activity-6684970387660431360-s6f-?utm_source=share&utm_medium=member_desktop&rcm=ACoAACETLtgBbBMSmUAaNVVXg83V9BXMqKlmoxs",
        },
        col: 5,
        span: 3,
        row: 2,
      },
      // {
      //   type: "image",
      //   src: "assets/freshpet/gif-1.gif",
      //   col: 8,
      //   span: 2,
      //   row: 3,
      // },
      // {
      //   type: "image",
      //   src: "assets/freshpet/gif-2.gif",
      //   col: 10,
      //   span: 2,
      //   row: 3,
      // },
      {
        type: "image",
        src: "assets/freshpet/gif-1.gif",
        col: 8,
        span: 2,
        row: 1,
        className: "tall-media",
        // className: "gallery-large",
      },
      {
        type: "image",
        src: "assets/freshpet/gif-2.gif",
        col: 10,
        span: 2,
        row: 1,
        className: "tall-media",
      },
    ],

    hero: {
      type: "image",
      src: "assets/color-of-change/logo-2.webp",
    },

    sections: [
      {
        title: "That Freshpet Feeling",
        // className: "gallery-large",
        // layout: "editorial",
        description:
          "For our campaign without a vet, I wrote spots that flexes a dog's best features and his dream domestic life—all thanks to Freshpet and it’s vet-developed formula.",
        media: [
          {
            type: "video",
            src: "assets/freshpet/freshpet-feeling/video-1.mp4",
            label: "",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: true,
          },
          {
            type: "video",
            src: "assets/freshpet/freshpet-feeling/video-2.mp4",
            label: "",
            ratio: "portrait",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: true,
          },
          {
            type: "image",
            src: "assets/freshpet/freshpet-feeling/image-3.png",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "Fur-quently Asked Questions",
        className: "gallery-tall",
        description:
          "For our campaign with a vet, we asked Freshpet's Dr. Lisa Weeth common questions about Freshpet with the help of a furry BFF.",
        media: [
          {
            type: "video",
            src: "assets/freshpet/faq/video-1.mp4",
            label: "",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: true,
          },
          {
            type: "video",
            src: "assets/freshpet/faq/video-2.mp4",
            label: "",
            ratio: "portrait",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: true,
          },
          {
            type: "image",
            src: "assets/freshpet/faq/image-3.png",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "The Results",
        className: "gallery-tall",
        description: "Still callibrating. Please hold!",
        media: [
          {
            type: "image",
            // src: "assets/color-of-change/twitter/image-1.webp",
          },
          {
            type: "image",
            // src: "assets/color-of-change/twitter/image-2.webp",
          },
          {
            type: "image",
            // src: "assets/color-of-change/twitter/image-3.webp",
          },
        ],
      },
    ],

    credits: [
      { role: "Agency", name: "We Are Social" },
      { role: "Creative Director", name: "Karen King" },
      { role: "Art Director", name: "Jess Mendez" },
      { role: "Copywriter", name: "Me!" },
    ],
  },

  /* ======================================
       04. BASKIN-ROBBINS
    ====================================== */

  {
    slug: "baskin",
    brand: "Baskin-Robbins",
    tagline: "A World of Flavors",

    // cover: "assets/baskin/cover.gif",
    cover: "assets/baskin/cover.webp",
    shape: "landscape",

    hoverImages: [
      // "assets/baskin/cover.jpeg",
      "assets/baskin/cover-gif.webp",
      // "assets/baskin/cover.gif",
      // "assets/baskin/landing/1.png",
      // "assets/baskin/landing/2.png",
      // "assets/baskin/landing/3.png",
      // "assets/baskin/landing/4.png",
      // "assets/baskin/landing/5.png",
      // "assets/baskin/landing/6.png",
    ],

    intro:
      "As a flavor powerhouse, Baskin-Robbins needed flavor campaigns that matched their delicious craft. I developed flavor personas for new flavors every month and created social-first work to reach ice cream fans (and their cravings) nationwide.",

    heroBlocks: [
      {
        type: "text",
        content:
          "As a flavor powerhouse, Baskin-Robbins needed flavor campaigns that matched their delicious craft. I developed flavor personas for new flavors every month and created social-first work to reach ice cream fans (and their cravings) nationwide.",
        col: 5,
        span: 4,
        row: 1,
      },
      // {
      //   type: "image",
      //   src: "assets/your-existing-hero-image.jpg",
      //   col: 7,
      //   span: 6,
      //   row: 1,
      // },
    ],

    // press: [
    //   // put in
    //   {
    //     title: "Hollywood Reporter",
    //     url: "https://www.hollywoodreporter.com/lifestyle/lifestyle-news/sydney-sweeney-baskin-robbins-ice-cream-collaboration-1236300838/",
    //   },
    //   {
    //     title: "Hypebae",
    //     url: "https://hypebae.com/2025/7/laneige-sydney-sweeney-baskin-robbins-collaboration-rainbow-sherbet-lip-sleeping-mask-where-to-buy",
    //   },
    //   {
    //     title: " Sports Illustrated",
    //     url: "https://lifestyle.si.com/fashion-beauty/sydney-sweeney-pretty-in-pink-new-baskin-robbins-collab",
    //   },
    //   {
    //     title: "Daily Mail",
    //     url: "https://www.dailymail.com/yourmoney/consumer/article-14839951/ice-cream-chain-limited-edition-menu-sydney-sweeney-baskin-robbins.html",
    //   },
    //   {
    //     title: "Elite Daily",
    //     url: "https://www.elitedaily.com/lifestyle/baskin-robbins-sydney-sweeney-menu-review",
    //   },
    // ],
    sections: [
      {
        title: "Trolli Sour Blast",
        className: "gallery-tall",
        layout: "editorial",
        media: [
          {
            // type: "image",
            // src: "assets/baskin/trolli/image-1.png",
            // ratio: "portrait",
            type: "video",
            src: "assets/baskin//trolli/video-1.mp4",
            ratio: "portrait",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: true,
          },
          {
            type: "video",
            src: "assets/baskin//trolli/video-2.mp4",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/baskin//trolli/video-3.mp4",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          // {
          //   type: "image",
          //   src: "assets/baskin/trolli/image-2.png",
          //   ratio: "portrait",
          // },
          {
            type: "image",
            src: "assets/baskin/trolli/image-1.png",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "Sweet on Sydney",
        className: "gallery-tall",
        description: `Press:<br> 
        <a href="https://www.hollywoodreporter.com/lifestyle/lifestyle-news/sydney-sweeney-baskin-robbins-ice-cream-collaboration-1236300838/" target="_blank" rel="noopener noreferrer">Hollywood Reporter ⇢</a><br>
        <a href="https://hypebae.com/2025/7/laneige-sydney-sweeney-baskin-robbins-collaboration-rainbow-sherbet-lip-sleeping-mask-where-to-buy" target="_blank" rel="noopener noreferrer">Hypebae ⇢</a><br>
        <a href="https://lifestyle.si.com/fashion-beauty/sydney-sweeney-pretty-in-pink-new-baskin-robbins-collab" target="_blank" rel="noopener noreferrer">Sports Illustrated ⇢</a><br>
        <a href="https://www.dailymail.com/yourmoney/consumer/article-14839951/ice-cream-chain-limited-edition-menu-sydney-sweeney-baskin-robbins.html" target="_blank" rel="noopener noreferrer">Daily Mail ⇢</a><br>
        <a href="https://www.elitedaily.com/lifestyle/baskin-robbins-sydney-sweeney-menu-review" target="_blank" rel="noopener noreferrer">Elite Daily ⇢</a><br>`,
        layout: "editorial",
        media: [
          {
            type: "image",
            src: "assets/baskin/sydney/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/sydney/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/sydney/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/sydney/image-4.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/sydney/image-5.png",
            ratio: "portrait",
          },
          // {
          //   type: "image",
          //   src: "assets/baskin/sydney/image-6.png",
          //   ratio: "portrait",
          // },
          // {
          //   type: "image",
          //   src: "assets/baskin/sydney/image-5.png",
          //   ratio: "portrait",
          // },
        ],
      },
      {
        title: "Island Sips",
        className: "gallery-tall",
        layout: "editorial",
        media: [
          {
            type: "video",
            src: "assets/baskin//island/video-1.mp4",
            ratio: "portrait",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: true,
          },
          {
            type: "image",
            src: "assets/baskin/island/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/island/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/island/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/island/image-4.webp",
            ratio: "portrait",
          },
          {
            type: "video",
            src: "assets/baskin/island/video-3.mov",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/baskin/island/video-4.mov",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "image",
            src: "assets/baskin/island/image-5.png",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "Galactic Brownie",
        className: "gallery-tall",
        layout: "editorial",
        media: [
          {
            type: "image",
            src: "assets/baskin/galactic/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/galactic/image-4.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/galactic/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/baskin/galactic/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "video",
            src: "assets/baskin/galactic/video-1.mp4",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/baskin/galactic/video-2.mp4",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/baskin/galactic/video-3.mp4",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "image",
            src: "assets/baskin/galactic/image-5.png",
            ratio: "portrait",
          },
        ],
      },
    ],

    credits: [
      { role: "Agency", name: "22Squared" },
      { role: "ECD", name: "Della Mathew" },
      { role: "Senior Art Director", name: "Ryan Bailey" },
      { role: "Senior Copywriter", name: "Me!" },
      { role: "Senior Designer", name: "Chris Thompson" },
      { role: "Producer", name: "Lori Lawery " },
      { role: "Production House", name: "Yacht Club" },
      { role: "Director", name: "Matt Morgan" },
    ],
  },

  /* ======================================
       05. WALMART
    ====================================== */

  {
    slug: "walmart",
    brand: "Walmart",
    tagline: "Your Next Era",

    cover: "assets/walmart/cover.webp",
    shape: "portrait",

    hoverImages: [
      "assets/walmart/cover-gif.webp",
      // "assets/walmart/landing/1.png",
      // "assets/walmart/landing/2.png",
      // "assets/walmart/landing/3.png",
      // "assets/walmart/landing/4.png",
      // "assets/walmart/landing/5.png",
    ],

    intro:
      "Good bye winter hermitting. Hello to your next era. \n\n For Walmart’s spring campaign in 2024, we channeled big new year, new me energy through 6 paid social spots—all shot with an iPhone.\n\n Whether you’re becoming a pro pet parent or a proud homebody, we showed how Walmart can be your partner in your next era. ",

    // heroBlocks: [
    //   {
    //     type: "text",
    //     content:
    //       "Good bye winter hermitting. Hello to your next era.\n\nFor Walmart’s spring campaign in 2024, we channeled big new year, new me energy through 6 paid social spots—all shot with an iPhone.",
    //     col: 4,
    //     span: 3,
    //     row: 2,
    //   },
    //   {
    //     type: "text",
    //     content:
    //       "Whether you’re becoming a pro pet parent or a proud homebody, we showed how Walmart can be your partner in your next era. ",
    //     col: 8,
    //     span: 5,
    //     row: 1,
    //   },
    // ],

    // hero: {
    //   type: "video",
    //   src: "assets/walmart/video-1.mp4",
    //   label: "Hero Video",
    //   ratio: "wide",
    //   autoplay: true,
    //   loop: true,
    // },

    // heroBlocks: [
    //   {
    //     type: "intro",
    //     col: 1,
    //     span: 3,
    //     row: 1,
    //   },
    //   {
    //     type: "hero",
    //     col: 4,
    //     span: 9,
    //     row: 1,
    //   },
    // ],

    hero: {
      type: "video",
      src: "assets/walmart/video-1.mp4",
      ratio: "portrait",
      autoplay: true,
      muted: true,
      loop: true,
      controls: true,
      // ratio: "",
    },

    // heroBlocks: [
    //   {
    //     type: "text",
    //     content: "Good bye winter hermitting. Hello to your next era.",
    //     col: 1,
    //     span: 2,
    //     row: 1,
    //   },
    //   {
    //     type: "text",
    //     content:
    //       "For Walmart’s spring campaign in 2024, we channeled big new year, new me energy through 6 paid social spots–all shot with an iPhone.",
    //     col: 1,
    //     span: 2,
    //     row: 2,
    //   },
    //   {
    //     type: "text",
    //     content:
    //       "Whether you’re becoming a pro pet parent or a proud homebody, we showed how Walmart can be your partner in your next era.",
    //     col: 2,
    //     span: 3,
    //     row: 3,
    //   },
    //   {
    //     type: "hero",
    //     col: 6,
    //     span: 3,
    //     row: 1,
    //     className: "portrait-hero",
    //   },
    // ],

    heroBlocks: [
      {
        type: "text",
        content:
          "Good bye winter hermitting. Hello to your next era.\n\nFor Walmart’s spring campaign in 2024, we channeled big new year, new me energy through 6 paid social spots–all shot with an iPhone.",
        col: 2,
        span: 2,
        row: 1,
      },
      {
        type: "text",
        content:
          "Whether you’re becoming a pro pet parent or a proud homebody, we showed how Walmart can be your partner in your next era.",
        col: 3,
        span: 2,
        row: 2,
      },
      {
        type: "hero",
        col: 6,
        span: 3,
        row: 1,
        className: "tall-media portrait-hero",
      },
    ],

    sections: [
      {
        title: "Campaign Films",
        className: "gallery-large",
        layout: "media",
        media: [
          {
            type: "video",
            src: "assets/walmart/video-3.mp4",
            label: "Walmart Video 3",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: "true",
          },
          {
            type: "video",
            src: "assets/walmart/video-5.mp4",
            label: "Walmart Video 5",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: "true",
          },
        ],
      },
      {
        title: "",
        hideHeading: true,
        className: "gallery-large",
        layout: "media",
        media: [
          {
            type: "video",
            src: "assets/walmart/video-4.mp4",
            label: "Walmart Video 4",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: "true",
          },
          {
            type: "video",
            src: "assets/walmart/video-2.mp4",
            label: "Walmart Video 2",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: "true",
          },
        ],
      },
      {
        title: "",
        hideHeading: true,
        className: "gallery-large",
        layout: "media",
        media: [
          {
            type: "video",
            src: "assets/walmart/video-6.mp4",
            label: "Walmart Video 6",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
            controls: "true",
          },
        ],
      },
    ],

    credits: [
      { role: "Agency", name: "DeptW\n(Digitas, Publicis NY)" },
      { role: "Creative Directors", name: "Mark Snow\nMai Nakamura" },
      { role: "Art Director", name: " Alessandra Divizia" },
      { role: "Copywriter", name: "Me!" },
      { role: "Producer", name: "Peter McCann" },
      { role: "Production House", name: "Station Film" },
      { role: "Director", name: "Lena Beug" },
    ],
  },

  /* ======================================
       06. MERRILL
    ====================================== */

  {
    slug: "merrill",
    brand: "Merrill",
    tagline: "Can't Stop Banking",

    cover: "assets/merrill/cover.webp",
    shape: "landscape",

    hoverImages: [
      // "assets/merrill/cover.jpg",
      "assets/merrill/cover-gif.webp",
      // "assets/merrill/landing/1.png",
      // "assets/merrill/landing/2.png",
      // "assets/merrill/landing/3.png",
      // "assets/merrill/landing/4.jpg",
      // "assets/merrill/landing/5.png",
    ],

    intro:
      "In the sea of shiny investment banks, Merrill might be seen as the stodgy option. But in reality, their digital tools are way ahead of the curve. \n\n To show just how powerful their digital tools are, I wrote three spots that tapped into everyone's habit of being on their phones, yet doing what you least expect—banking.",

    heroBlocks: [
      {
        type: "text",
        content:
          "In the sea of shiny investment banks, Merrill might be seen as the stodgy option. But in reality, their digital tools are way ahead of the curve.",
        col: 4,
        span: 4,
        row: 1,
      },
      {
        type: "text",
        content:
          "To show just how powerful their digital tools are, I wrote three spots that tapped into everyone's habit of being on their phones, yet doing what you least expect—banking.",
        col: 8,
        span: 3,
        row: 2,
      },
    ],

    sections: [
      {
        title: "Campaign Film",
        className: "gallery-tall",
        layout: "media",
        media: [
          {
            type: "video",
            src: "assets/merrill/video-1.mp4",
            label: "Imagination Station Image",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
          },
        ],
      },
      {
        title: "Campaign Film",
        className: "gallery-tall",
        layout: "media",
        media: [
          {
            type: "video",
            src: "assets/merrill/video-2.mp4",
            label: "Imagination Station Video",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
          },
        ],
      },
      {
        title: "Campaign Film",
        className: "gallery-tall",
        layout: "media",
        media: [
          {
            type: "video",
            src: "assets/merrill/video-3.mp4",
            label: "Imagination Station Image",
            ratio: "wide",
            // autoplay: true,
            muted: true,
            loop: true,
          },
        ],
      },
    ],

    credits: [
      { role: "Agency", name: "GroupeConnect\n(A Publicis Company)" },
      {
        role: "Creative Directors",
        name: "George Apfelbach\nHache Hernandez",
      },
      { role: "ACDs", name: "Carly Drown\nTanya Saliba" },
      { role: "Copywriter", name: "Me!" },
      { role: "Art Director", name: "Aarti Thamma" },
    ],
  },

  /* ======================================
       07. CIRCLE
    ====================================== */

  {
    slug: "circle",
    brand: "Circle",
    tagline: "Meet Circle",

    cover: "assets/circle/cover.webp",
    shape: "portrait",

    hoverImages: [
      "assets/circle/cover.webp",
      "assets/circle/landing/image-1.webp",
      "assets/circle/landing/image-2.webp",
      "assets/circle/landing/image-3.webp",
      "assets/circle/landing/image-4.webp",
      "assets/circle/landing/image-5.webp",
      "assets/circle/landing/image-6.webp",
      "assets/circle/landing/image-7.webp",
    ],

    heroBlocks: [
      {
        type: "text",
        content:
          "To build a more inclusive financial future, Circle is the bridge that brings two incompatible things together.\n\nBetween traditional and digital currencies. Between banking and blockchain. Between today and tomorrow.",
        col: 4,
        span: 4,
        row: 1,
      },
      // {
      //   type: "text",
      //   content:
      //     "Between traditional and digital currencies. Between banking and blockchain. Between today and tomorrow.",
      //   col: 5,
      //   span: 2,
      //   row: 1,
      // },
      {
        type: "text",
        content:
          "I helped build an awareness campaign that took place in the space between, because that's where Circle lives. For entrepreneurs, developers, and creators to build for the future. ",
        col: 7,
        span: 4,
        row: 2,
      },
    ],

    intro:
      "To build a more inclusive financial future, Circle is the bridge that brings two incompatible things together. \n\n Between traditional and digital currencies. Between banking and blockchain. Between today and tomorrow. \n\n I helped build an awareness campaign that took place in the space between, because that's where Circle lives. For entrepreneurs, developers, and creators to build for the future.",

    sections: [
      {
        title: "Main Look & Feel",
        layout: "editorial",
        media: [
          {
            type: "video",
            src: "assets/circle/main/video-1.mp4",
            label: "",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/circle/main/video-2.mp4",
            label: "",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/circle/main/video-3.mp4",
            label: "",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          {
            type: "video",
            src: "assets/circle/main/video-4.mp4",
            label: "",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
        ],
      },
      {
        title: "Main Look & Feel",
        layout: "editorial",
        media: [
          {
            type: "image",
            src: "assets/circle/main/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/circle/main/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/circle/main/image-3.webp",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "OOH Placements",
        className: "gallery-tall",
        layout: "editorial",
        media: [
          {
            type: "image",
            src: "assets/circle/ooh/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/circle/ooh/image-2.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/circle/ooh/image-3.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/circle/ooh/image-4.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/circle/ooh/image-5.webp",
            ratio: "portrait",
          },
        ],
      },
      {
        title: "Print Ads",
        className: "gallery-tall",
        layout: "editorial",
        media: [
          {
            type: "image",
            src: "assets/circle/print/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/circle/print/image-2.webp",
            ratio: "portrait",
          },
        ],
      },
    ],

    credits: [
      { role: "Agency", name: "Performance Art" },
      {
        role: "Creative Directors",
        name: "Paul Fung\nOmar Dbeis",
      },
      { role: "Art Director", name: "Benny Brickner" },
      { role: "Copywriter", name: "Me!" },
      { role: "Production Company", name: "Preymaker" },
    ],
  },

  /* ======================================
       08. PROTEST POSTER
    ====================================== */

  {
    slug: "protest-poster",
    brand: "Protest Poster",
    tagline: "Affordable. But Unlivable.",

    cover: "assets/protest/cover.webp",
    shape: "portrait",

    hoverImages: [
      "assets/protest/cover.webp",
      "assets/protest/landing/image-1.webp",
    ],

    intro:
      'To address the issue of homelessness in the United States, we designed a poster that replicates the essence and style of furniture ads, yet "selling" the lifestyle that no one would dream of living. \n\n Because living unhoused is affordable, but unlivable.\n\n Won a <a href="https://graphis.com/account/login?redirect=%2Fcompetitions%2Fawards&search=maura+munaf/" target="_blank" rel="noopener noreferrer">Graphis Silver Award</a>.',

    heroBlocks: [
      {
        type: "text",
        content:
          "To address the issue of homelessness in the United States, we designed a poster that replicates the essence and style of furniture ads, yet 'selling' the lifestyle that no one would dream of living.\n\nBecause living unhoused is affordable, but unlivable.",
        col: 5,
        span: 4,
        row: 1,
      },
      {
        type: "text",
        content: "Won a Graphis Silver Award.",
        link: {
          text: "Graphis Silver Award",
          url: "https://graphis.com/account/login?redirect=%2Fcompetitions%2Fawards&search=maura+munaf",
        },
        col: 9,
        span: 3,
        row: 2,
      },
    ],

    press: [
      {
        title: "Campaigns Of The World",
        url: "https://campaignsoftheworld.com/creative-print-ads/homelessness-awareness-unlivable/",
      },
      {
        title: "AdStasher",
        url: "https://www.adstasher.com/2021/12/affordable-but-unlivable-campaign-wins.html",
      },
      {
        title: "Voice of America",
        url: "https://www.voaindonesia.com/a/angkat-isu-tuna-wisma-maura-munaf-menang-kompetisi-desain-poster-di-as/6410622.html",
      },
    ],
    sections: [
      {
        title: "Poster Design",
        className: "gallery-large",
        layout: "editorial",
        media: [
          {
            type: "image",
            src: "assets/protest/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/protest/image-2.webp",
            ratio: "portrait",
          },
          // {
          //   type: "image",
          //   src: "assets/protest/image-3.png",
          //   ratio: "portrait",
          // },
        ],
      },
    ],
    credits: [
      { role: "Art Director", name: "Allie Phelan" },
      { role: "Copywriter", name: "Me!" },
    ],
  },
  /* ======================================
       09. COLOR OF CHANGE
    ====================================== */
  {
    slug: "color-of-change",
    brand: "Color of Change",
    tagline: "Shame On U",
    shape: "landscape",

    cover: "assets/color-of-change/image-1.webp",

    hoverImages: [
      "assets/color-of-change/image-1.webp",
      "assets/color-of-change/image-2.webp",
      "assets/color-of-change/image-3.webp",
      "assets/color-of-change/image-4.webp",
    ],

    // intro:
    //   'Hate crimes on college campuses are rising, but administrators are not acting enough to fight against it. <a href="https://colorofchange.org/" target="_blank" rel="noopener noreferrer">Color of Change</a> asked us to find a solution in a two-week competition, <a href="https://www.linkedin.com/company/indoor-recess/about/" target="_blank" rel="noopener noreferrer">Indoor Recess</a> \n\n Our response as Team 9? To say Shame On U to universities who have sheltered hate crimes, and expose their true colors. \n\n Awarded  <a href="https://www.linkedin.com/posts/indoor-recess_indoorrecess-students-advertising-activity-6684970387660431360-s6f-?utm_source=share&utm_medium=member_desktop&rcm=ACoAACETLtgBbBMSmUAaNVVXg83V9BXMqKlmoxs" target="_blank" rel="noopener noreferrer">Overall Winning Campaign, Best Creative, and Recess Monitor’s Pick</a>.',

    heroBlocks: [
      {
        type: "text",
        content:
          "Hate crimes on college campuses are rising, but administrators are not acting enough to fight against it. Color of Change asked us to find a solution in a two-week competition, Indoor Recess.",
        links: [
          {
            text: "Color of Change",
            url: "https://colorofchange.org/",
          },
          {
            text: "Indoor Recess",
            url: "https://www.indoorrecess.com/",
          },
        ],
        col: 4,
        span: 3,
        row: 1,
      },
      {
        type: "text",
        content:
          "Our response as Team 9? To say Shame On U to universities who have sheltered hate crimes, and expose their true colors. \n\n Awarded Overall Winning Campaign, Best Creative, and Recess Monitor’s Pick.",
        link: {
          text: "Overall Winning Campaign, Best Creative, and Recess Monitor’s Pick.",
          url: "https://www.linkedin.com/posts/indoor-recess_indoorrecess-students-advertising-activity-6684970387660431360-s6f-?utm_source=share&utm_medium=member_desktop&rcm=ACoAACETLtgBbBMSmUAaNVVXg83V9BXMqKlmoxs",
        },
        col: 5,
        span: 4,
        row: 2,
      },
      {
        type: "image",
        src: "assets/color-of-change/logo-2.webp",
        col: 9,
        span: 4,
        row: 1,
      },
    ],

    hero: {
      type: "image",
      src: "assets/color-of-change/logo-2.webp",
    },

    sections: [
      // {
      //   title: "ShameOnU Badge & Manifesto",
      //   className: "gallery-tall",
      //   description: "",
      //   media: [
      //     {
      //       type: "image",
      //       // src: "assets/color-of-change/badge/image-1.png",
      //       src: "assets/color-of-change/twitter/image-1.png",
      //       type: "portrait",
      //     },
      //     {
      //       type: "image",
      //       src: "assets/color-of-change/badge/image-2.png",
      //       type: "wide",
      //     },
      //   ],
      // },
      {
        title: "ShameOnU Badge & Manifesto",
        className: "gallery-large",
        layout: "editorial",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/badge/image-1.webp",
            ratio: "portrait",
          },
          {
            type: "image",
            src: "assets/color-of-change/badge/image-2.png",
            ratio: "portrait",
            clickUrl:
              "https://static1.squarespace.com/static/5e2b589288711351fde60314/t/5f84862b39d96a26785e672d/1602520619617/ShameOnU_Manifesto.pdf",
          },
        ],
      },
      {
        title: "ShameOnU.com",
        className: "gallery-tall",
        description:
          "All of our ads have a call to action to our main website, where we have a “Hall of Shame” to feature universities with many race-related issues. Users can also voice their concerns on social media and sign university-specific petitions to demand change.",
        media: [
          {
            type: "video",
            src: "assets/color-of-change/shameonu.com/video-1.mp4",
            label: "",
            ratio: "portrait",
            autoplay: true,
            muted: true,
            loop: true,
          },
          // {
          //   type: "image",
          //   src: "assets/new-project/02.jpg",
          // },
        ],
      },
      {
        title: "Twitter Takeover",
        className: "gallery-tall",
        description:
          "Incoming and current students often have questions about their schools on Twitter. We reply to them with the truth.",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/twitter/image-1.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/twitter/image-2.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/twitter/image-3.webp",
          },
        ],
      },
      {
        title: "Instagram Intervention",
        className: "gallery-tall",
        description:
          "We partner with famous alumni and student influencers to challenge their alma mater or current school with the #ShameOnU.",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/instagram-1/image-1.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/instagram-1/image-2.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/instagram-1/image-3.webp",
          },
        ],
      },
      {
        title: "Instagram Intervention",
        className: "gallery-tall",
        description:
          "This sparks a movement against universities that have not been acting enough against hate crime.",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/instagram-2/image-1.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/instagram-2/image-2.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/instagram-2/image-3.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/instagram-2/image-4.webp",
          },
        ],
      },
      {
        title: "@ColorOfChange Posts",
        className: "gallery-tall",
        description:
          "Graphics will populate @ColorOfChange's sponsored ads, which takes people directly to the petition page on ShameOnU.com",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/posts/image-1.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/posts/image-2.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/posts/image-3.webp",
          },
        ],
      },
      {
        title: "YouTube Bumpers",
        className: "gallery-tall",
        description:
          "Everyone gets excited when it's college decision day. But what if you find out that your dream school is home to hate crime? Before you choose, best to peruse.",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/youtube/image-1.webp",
          },
        ],
      },
      {
        title: "Out Of Home",
        className: "gallery-tall",
        description: "",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/ooh/image-1.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/ooh/image-2.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/ooh/image-3.webp",
          },
        ],
      },
      {
        title: "Experiential",
        className: "gallery-tall",
        description:
          "People can “apply” to any university featured in the Hall of Shame and receive an admissions package. Instead of receiving a bundle of pride, people will find shameful stats about that university — all delivered to their doorstep.",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/experiential/image-1.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/experiential/image-2.webp",
          },
          {
            type: "image",
            src: "assets/color-of-change/experiential/image-3.webp",
          },
        ],
      },
      {
        title: "ShameOnU.com / Graduates",
        className: "gallery-tall",
        description:
          "How about the universities that do change? We take their ShameOnU badge away, and replace it with a GoodOnU badge.",
        media: [
          {
            type: "image",
            src: "assets/color-of-change/good-on-u/image-1.webp",
          },
        ],
      },
    ],

    credits: [
      { role: "Art Director", name: "Elizabeth Ustinov\nJennifer LaTorraca" },
      { role: "Copywriter", name: "Isabella Ciardelli\nMe!" },
    ],
  },
];
