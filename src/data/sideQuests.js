
export const sideQuests = [
  // ==========================================
  // 01. ILLUSTRATION
  // ==========================================

  {
    id: 1,
    slug: "illustration",
    title: "Beyond the Circle",
    category: "Digital Art",
    type: "image",

    description:
      "An experimental visual composition combining hand illustrations, geometric shapes, and colourful textures.",

    tools: ["Adobe Photoshop"],

    thumbnail: "/side-quests/images/illustration.jpg",

    media: [
      {
        type: "image",
        src: "/side-quests/images/illustration.jpg",
        caption: "Illustration and visual composition",
      },
    ],

    orientation: "landscape",
    featured: true,
  },

  // ==========================================
  // 02. SALAD FACTORY
  // ==========================================

  {
    id: 2,
    slug: "salad-factory",
    title: "Salad Factory",
    category: "Graphic Design",
    type: "image",

    description:
      "A restaurant menu design featuring structured layouts, food imagery, typography, and a consistent visual identity.",

    tools: ["Adobe Photoshop"],

    thumbnail:
      "/side-quests/images/salad-factory-outside.png",

    media: [
      {
        type: "image",
        src: "/side-quests/images/salad-factory-outside.png",
        caption: "Outside menu design",
      },
      {
        type: "image",
        src: "/side-quests/images/salad-factory-inside.png",
        caption: "Inside menu design",
      },
    ],

    orientation: "landscape",
    featured: true,
  },

  // ==========================================
  // 03. TRAVIS IN VIRAMAYA
  // ==========================================

  {
    id: 3,
    slug: "travis-in-viramaya",
    title: "Travis in Viramaya",
    category: "Photo Manipulation",
    type: "image",

    description:
      "A creative fan-art composition exploring photo manipulation, visual storytelling, and poster design.",

    tools: ["Adobe Photoshop"],

    thumbnail:
      "/side-quests/images/travis-in-viramaya.png",

    media: [
      {
        type: "image",
        src: "/side-quests/images/travis-in-viramaya.png",
        caption: "Creative fan-art composition",
      },
    ],

    orientation: "landscape",
    featured: true,
  },

  // ==========================================
  // 04. OCEAN TYPOGRAPHY
  // ==========================================

  {
    id: 4,
    slug: "ocean-typography",
    title: "Ocean — Beyond the Horizon",
    category: "Typography",
    type: "image",

    description:
      "A minimalist ocean-inspired poster combining monochromatic photography, vertical typography, and reflective storytelling.",

    tools: ["Adobe Photoshop"],

    thumbnail:
      "/side-quests/images/ocean-typography.png",

    media: [
      {
        type: "image",
        src: "/side-quests/images/ocean-typography.png",
        caption: "Minimalist ocean typography poster",
      },
    ],

    orientation: "portrait",
    featured: true,
  },


{
  id: 5,
  slug: "ai-short-film-01",
  title: "AI Animated Short Film",
  category: "AI Animation",
  type: "video",

  description:
    "An AI-generated short film exploring visual storytelling and cinematic animation.",

  tools: ["Google Flow"],

  thumbnail:
    "https://res.cloudinary.com/pmshynxr/video/upload/so_3,w_500,q_auto/v1796455554/Untitled_Scene_11-05_10_36_32_20261105220310.jpg",

  media: [
    {
      type: "video",

      src: "https://res.cloudinary.com/pmshynxr/video/upload/v1796455554/Untitled_Scene_11-05_10_36_32_20261105220310.mp4",

      caption: "AI-generated cinematic short film",
    },
  ],

  orientation: "portrait",
  featured: true,
},


{
  id: 6,
  slug: "soldier-farmer-and-emu",
  title: "The Soldier, Farmer and Emu",
  category: "AI Animation",
  type: "video",

  description:
    "An AI-generated stickman animation exploring historical storytelling through animated characters and creative visual sequences.",

  tools: ["Google Flow"],

  thumbnail:
    "https://res.cloudinary.com/pmshynxr/video/upload/so_3,w_500,q_auto/v1796455524/Soldier_Farmer_And_Emu_Animation_47247C19.jpg",

  media: [
    {
      type: "video",
      src: "https://res.cloudinary.com/pmshynxr/video/upload/v1796455524/Soldier_Farmer_And_Emu_Animation_47247C19.mp4",
      caption: "AI-generated stickman animation",
    },
  ],

  orientation: "landscape",
  featured: true,
},

{
  id: 7,
  slug: "stickman-brewery-vat",
  title: "The Brewery Vat Story",
  category: "AI Animation",
  type: "video",

  description:
    "An AI-generated stickman animated story combining visual storytelling, character animation, and English-language presentation.",

  tools: ["Google Flow"],

  thumbnail:
    "https://res.cloudinary.com/pmshynxr/video/upload/so_3,w_500,q_auto/v1796455452/Animate_Stickman_Brewery_Vat_Video_English.jpg",

  media: [
    {
      type: "video",
      src: "https://res.cloudinary.com/pmshynxr/video/upload/v1796455452/Animate_Stickman_Brewery_Vat_Video_English.mp4",
      caption: "Stickman animated story — English version",
    },
  ],

  orientation: "landscape",
  featured: true,
},




];

// ==========================================
// DYNAMIC CATEGORIES
// ==========================================

export const sideQuestCategories = [
  "All",
  ...new Set(
    sideQuests.map((quest) => quest.category)
  ),
];

// ==========================================
// FEATURED CREATIVE PROJECTS
// ==========================================

export const featuredSideQuests = sideQuests.filter(
  (quest) => quest.featured
);

// ==========================================
// FIND PROJECT BY SLUG
// ==========================================

export const getSideQuestBySlug = (slug) =>
  sideQuests.find((quest) => quest.slug === slug);
