window.PORTFOLIO_PROJECTS = [
  // =========================================================
  // 01–07: HAPPY LEMON GAMES (2025 – 2026)
  // =========================================================
  {
    id: "picsaw",
    category: "happylemon",
    num: "01",
    year: "2025 – 2026",
    title: "Picsaw",
    subtitle: "Puzzle • Android & iOS • Game Programmer & Artist",
    summary: "Tactile jigsaw puzzle where matched pieces physically merge into unified clusters.",
    thumb: "images/projects/happylemon/picsaw/1.jpg",
    tags: ["Unity", "Puzzle", "Android & iOS", "2D Art"],
    youtubeId: "25uhh2CeC2A",
    overview:
      "A tactile twist on the classic jigsaw puzzle where matched pieces physically merge into unified clusters. Instead of placing isolated pieces onto a static board, players manipulate growing interconnected shapes—turning simple matching into spatial puzzle-solving as clusters shift and lock together.",
    mechanics: [
      {
        title: "Dynamic Piece Merging",
        text: "Matching adjacent pieces fuse together and move as a single cohesive unit."
      },
      {
        title: "Evolving Spatial Complexity",
        text: "As pieces combine into larger multi-piece shapes, maneuvering and aligning remaining pieces requires forward planning and spatial awareness."
      }
    ],
    highlights: [
      {
        title: "Modular Sprite & Shape Architecture",
        text: "Authored distinct sprite variations for corners, edges, and possible piece configurations to support clean visual alignment and merging."
      },
      {
        title: "Rule-Driven Match Validation",
        text: "Built each piece as an individual sprite GameObject that validates adjacency and connection rules against a structured configuration list before merging."
      },
      {
        title: "End-to-End Ownership",
        text: "Handled both gameplay programming and 2D art assets, keeping visual feedback tightly coupled with the merge mechanics."
      }
    ],
    images: [
      "images/projects/happylemon/picsaw/1.jpg",
      "images/projects/happylemon/picsaw/2.jpg",
      "images/projects/happylemon/picsaw/3.jpg",
      "images/projects/happylemon/picsaw/4.jpg"
    ]
  },
  {
    id: "cannon-man",
    category: "happylemon",
    num: "02",
    year: "2025 – 2026",
    title: "Cannon Man",
    subtitle: "Arcade • Mobile • Game Developer",
    summary: "High-velocity physics launch arcade game with skateboard momentum and ragdoll wipeouts.",
    thumb: "images/projects/happylemon/cannonman/1.jpg",
    tags: ["Unity", "Arcade", "Physics", "Mobile"],
    youtubeId: "RnGkJ-cFc-8",
    overview:
      "A high-velocity physics launch arcade game where players blast out of a cannon onto a skateboard and ride momentum as far as possible. Each run challenges players to dodge hazards, hit speed ramps, collect coins, and invest in upgrades to push farther down the course until reaching the finish line.",
    mechanics: [
      {
        title: "Cannon Launch & Momentum Loop",
        text: "Players fire from a cannon to build initial velocity, riding a skateboard across dynamic terrain in a single continuous run."
      },
      {
        title: "Hazards, Boosts & Ragdoll Wipeouts",
        text: "Navigate around pedestrians and obstacles, hit ramps for mid-run speed boosts, and trigger reactive ragdoll physics upon collision."
      },
      {
        title: "Upgrade Progression",
        text: "Collect coins on every run to upgrade skateboard performance and boost power, turning incremental distance gains into a rewarding progression loop."
      }
    ],
    highlights: [
      {
        title: "Physics-Driven Movement & Ragdoll Transitions",
        text: "Engineered responsive skateboard momentum and slope handling paired with seamless transitions into ragdoll physics upon impact."
      },
      {
        title: "Progression & Upgrade Tuning",
        text: "Built a modular upgrade system scaling launch power, boost efficiency, and speed to balance run pacing and player progression."
      },
      {
        title: "Course Hazards & Boost Ramps",
        text: "Implemented obstacle placement, pedestrian hazards, and boost ramps tuned for mobile readability and quick reflex gameplay."
      }
    ],
    images: [
      "images/projects/happylemon/cannonman/1.jpg",
      "images/projects/happylemon/cannonman/2.jpg",
      "images/projects/happylemon/cannonman/3.jpg",
      "images/projects/happylemon/cannonman/4.jpg"
    ]
  },
  {
    id: "arrow-out",
    category: "happylemon",
    num: "03",
    year: "2025 – 2026",
    title: "Arrow Out",
    subtitle: "Puzzle • Mobile • Unity",
    summary: "Logic puzzle centered on untangling arrows into color-matched three-spool slots.",
    thumb: "images/projects/happylemon/arrowout/1.jpg",
    tags: ["Unity", "Puzzle", "Editor Tool", "Mobile"],
    youtubeId: "dNOBVWrqIHE",
    overview:
      "A logic puzzle game centered on untangling and freeing arrows from picture formations while managing limited spool slots above the board. Arrows feed onto color-matched spools and clear out once matching spools merge across three-spool slots, turning directional pathing into a resource and slot-management puzzle.",
    mechanics: [
      {
        title: "Arrow Extraction & Spool Routing",
        text: "Clear arrows out of the picture layout by routing them into top collection slots onto corresponding spools."
      },
      {
        title: "Three-Spool Merge Loop",
        text: "Manage slot capacity as same-color spools merge across three-spool slots to free and clear collected arrows without clogging."
      }
    ],
    highlights: [
      {
        title: "Custom Level Creation Tool",
        text: "Built a dedicated editor tool to design, author, and iterate on arrow layouts and puzzle configurations quickly."
      },
      {
        title: "Spline-Driven Picture Generation",
        text: "Used splines to dynamically shape and construct picture formations out of arrow paths."
      },
      {
        title: "Mobile Performance Optimization",
        text: "Profiled and heavily optimized rendering, geometry, and runtime overhead for smooth performance on mobile devices."
      }
    ],
    images: [
      "images/projects/happylemon/arrowout/1.jpg",
      "images/projects/happylemon/arrowout/2.jpg",
      "images/projects/happylemon/arrowout/3.jpg",
      "images/projects/happylemon/arrowout/4.jpg"
    ]
  },
  {
    id: "tape-out",
    category: "happylemon",
    num: "04",
    year: "2025 – 2026",
    title: "Tape Out",
    subtitle: "Puzzle • Mobile • Unity",
    summary: "Color-sorting arrow puzzle routing paths into expandable three-slot tape boxes.",
    thumb: "images/projects/happylemon/tapeout/1.jpg",
    tags: ["Unity", "Puzzle", "Splines", "Mobile"],
    youtubeId: "o59yOLNrIVU",
    overview:
      "A logic puzzle game where players free arrows from picture formations and route them into color-matched tape boxes. Each tape box features three color-matching slots that need to be filled—turning directional pathing into a tight capacity and color-sorting puzzle with level progress tracking and expandable box slots.",
    mechanics: [
      {
        title: "Arrow Extraction & Color Matching",
        text: "Free arrows from the picture formation and route them toward matching color-coded tape boxes."
      },
      {
        title: "Three-Slot Tape Box Filling",
        text: "Fill the three matching slots inside each tape box in the right sequence to complete boxes, track level progress, and manage locked or expandable slots."
      }
    ],
    highlights: [
      {
        title: "Tape Box & Slot State System",
        text: "Built a three-slot tape box mechanic supporting color validation, slot states, and additional slot unlocks."
      },
      {
        title: "Spline-Driven Level Pipeline & Optimization",
        text: "Leveraged spline-based picture layouts, a custom level creation workflow, and mobile performance optimizations for smooth runtime execution."
      }
    ],
    images: [
      "images/projects/happylemon/tapeout/1.jpg",
      "images/projects/happylemon/tapeout/2.jpg",
      "images/projects/happylemon/tapeout/3.jpg",
      "images/projects/happylemon/tapeout/4.jpg"
    ]
  },
  {
    id: "train-crowd",
    category: "happylemon",
    num: "05",
    year: "2025 – 2026",
    title: "TrainCrowd",
    subtitle: "Puzzle • Mobile • Unity",
    summary: "Crowd-sorting transit puzzle boarding color-matched passengers onto arriving trains.",
    thumb: "images/projects/happylemon/traincrowd/1.jpg",
    tags: ["Unity", "Puzzle", "Optimization", "Mobile"],
    youtubeId: "d-4urpPTiD8",
    overview:
      "A crowd-sorting and transit puzzle game where passengers wait in the lower staging area while trains arrive along the tracks above. Players release groups from the crowd into holding slots and board them onto matching trains, clearing the entire station before slots fill up.",
    mechanics: [
      {
        title: "Crowd Release & Slot Management",
        text: "Free passengers from the bottom crowd area into upper holding slots without overflowing limited slot capacity."
      },
      {
        title: "Color-Matched Train Boarding",
        text: "Match waiting passengers in the slots to incoming trains above so they board automatically, clearing the crowd wave by wave."
      }
    ],
    highlights: [
      {
        title: "Custom Level Creation Tool",
        text: "Built a dedicated editor tool to design, configure, and balance crowd layouts, color distributions, and train waves efficiently."
      },
      {
        title: "High-Density Crowd Optimization",
        text: "Heavily optimized crowd movement, pathing, and animations to keep large numbers of active characters running smoothly on mobile hardware."
      }
    ],
    images: [
      "images/projects/happylemon/traincrowd/1.jpg",
      "images/projects/happylemon/traincrowd/2.jpg",
      "images/projects/happylemon/traincrowd/3.jpg",
      "images/projects/happylemon/traincrowd/4.jpg"
    ]
  },
  {
    id: "bubble-gecko",
    category: "happylemon",
    num: "06",
    year: "2025 – 2026",
    title: "BubbleGecko",
    subtitle: "Puzzle • Mobile • Unity",
    summary: "Spatial sequencing puzzle where staged geckos clear matching colored bubbles.",
    thumb: "images/projects/happylemon/bubblegecko/1.png",
    tags: ["Unity", "Puzzle", "Editor Tool", "Mobile"],
    youtubeId: "15eVXz5ey5o",
    overview:
      "A color-sorting puzzle game where players free geckos from crowded layouts below, stage them into holding slots, and clear matching bubbles from the picture grid above. Balancing slot space, VIP/locked slots, and move order turns every stage into a crisp spatial sequencing puzzle.",
    mechanics: [
      {
        title: "Freeing Geckos & Slot Staging",
        text: "Release geckos from congested formations at the bottom into holding slots (including special VIP or locked slot states) without stalling."
      },
      {
        title: "Reaching Slots & Eating Bubbles",
        text: "Once a gecko reaches an open slot, it targets and eats matching colored bubbles from the grid above—clearing picture patterns piece by piece."
      }
    ],
    highlights: [
      {
        title: "Custom Level Creation Tool",
        text: "Built a dedicated editor tool to rapidly author, validate, and balance gecko layouts, slot rules, and top-grid bubble color patterns."
      },
      {
        title: "Slot, Pathing & Bubble-Clear State Logic",
        text: "Implemented smooth gecko movement into holding slots, slot state handling, and matching bubble-consumption mechanics."
      },
      {
        title: "Mobile Performance Optimization",
        text: "Streamlined rendering, large bubble-grid updates, animation overhead, and memory usage for consistent mobile frame rates."
      }
    ],
    images: [
      "images/projects/happylemon/bubblegecko/1.png",
      "images/projects/happylemon/bubblegecko/2.png",
      "images/projects/happylemon/bubblegecko/3.png",
      "images/projects/happylemon/bubblegecko/4.png"
    ]
  },
  {
    id: "ant-loop",
    category: "happylemon",
    num: "07",
    year: "2025 – 2026",
    title: "Ant Loop",
    subtitle: "Puzzle • Mobile • Unity",
    summary: "Dual-board puzzle routing ants through a capacity-limited loop to clear pixel-art.",
    thumb: "images/projects/happylemon/antloop/1.jpg",
    tags: ["Unity", "Puzzle", "Tooling", "Mobile"],
    youtubeId: "ZNZRA_be3wA",
    overview:
      "A dual-board puzzle game where players release ants from a bottom grid into a top pixel-art board to clear matching colored cubes and reveal the full picture. Ants without an active matching target or open path cycle into a capacity-limited loop to wait, turning every release into a balancing act of timing, routing, and loop space.",
    mechanics: [
      {
        title: "Freeing Ants & Cube Clearing",
        text: "Release ants from the bottom grid so they travel up to the top pixel-art board and consume cubes matching their color."
      },
      {
        title: "Limited-Capacity Loop Waiting",
        text: "Ants that lack a matching color or clear path enter the loop to wait—requiring careful pacing so the loop never fills completely."
      },
      {
        title: "Picture Completion Goal",
        text: "Clear cubes across the board to complete the pixel-art image while keeping loop traffic flowing."
      }
    ],
    highlights: [
      {
        title: "Custom Level Creator & Image-to-Pixel-Art Converter",
        text: "Built editor tooling to author levels and convert source images into pixel-art grids for rapid puzzle production."
      },
      {
        title: "High-Scale Ant & Pixel-Art Optimization",
        text: "Engineered pathfinding, animation updates, rendering, and code execution to handle large swarms of ants and dense pixel-art boards smoothly."
      }
    ],
    images: [
      "images/projects/happylemon/antloop/1.jpg",
      "images/projects/happylemon/antloop/2.jpg",
      "images/projects/happylemon/antloop/3.jpg",
      "images/projects/happylemon/antloop/4.jpg"
    ]
  },

  // =========================================================
  // 08–16: FREELANCE & PERSONAL PROJECTS (2020 – 2024)
  // =========================================================
  {
    id: "nexus",
    category: "freelance",
    num: "08",
    year: "2024",
    title: "Nexus — PCG Survival Multiplayer",
    subtitle: "3D • PC & Android • Cross-Platform Multiplayer",
    summary: "Procedurally generated survival game with real-time FishNet multiplayer.",
    thumb: "images/projects/nexus/thumb.png",
    tags: ["Unity", "3D", "PC & Android", "Multiplayer"],
    localVideo: "videos/projects/nexus/Nexusbasegameplay.mp4",
    overview:
      "Built a procedurally generated survival game with real-time multiplayer support using FishNet Networking, deployed across Windows and Android cross-platform.",
    mechanics: [
      {
        title: "Procedural Chunk Generation",
        text: "3D noise-driven terrain and chunk streaming seeded deterministically across clients."
      },
      {
        title: "Cross-Platform Multiplayer",
        text: "Real-time player synchronization, world state replication, and shared survival mechanics."
      }
    ],
    highlights: [
      {
        title: "FishNet Networking",
        text: "Implemented server-authoritative movement, world seed sharing, and synced interactions."
      }
    ],
    images: [
      "images/projects/nexus/thumb.png",
      "images/projects/nexus/multiplayer1.png",
      "images/projects/nexus/multiplayer2.png",
      "images/projects/nexus/chunk1.png",
      "images/projects/nexus/chunk2.png",
      "images/projects/nexus/3dNoise.png",
      "images/projects/nexus/seed1.png",
      "images/projects/nexus/seed2.png"
    ]
  },
  {
    id: "harmony-in-the-world",
    category: "freelance",
    num: "09",
    year: "2023 – 2024",
    title: "Harmony in the World",
    subtitle: "3D • PC • Open World Survival",
    summary: "Open-world survival game featuring crafting, farming, cooking, and inventory systems.",
    thumb: "images/projects/harmonyInTheWorld/thumb.png",
    tags: ["Unity", "3D", "PC", "Open World"],
    localVideo: "videos/projects/harmonyInTheWorld/harmonyintheworldbasegameplay.mp4",
    overview:
      "Developed a survival game in Unity implementing core gameplay loops, environment systems, farming, cooking, crafting, and modular inventory management.",
    mechanics: [
      {
        title: "Core Survival Loops",
        text: "Implemented resource gathering, farming, cooking, and crafting stations."
      },
      {
        title: "Inventory & Item System",
        text: "Built a flexible slot-based inventory supporting stackable items, tools, and consumables."
      }
    ],
    highlights: [
      {
        title: "Modular Gameplay Systems",
        text: "Separated crafting recipes, farming growth states, and cooking timers into data-driven ScriptableObjects."
      }
    ],
    videos: [
      { src: "videos/projects/harmonyInTheWorld/Inventory.mp4", caption: "Inventory System" },
      { src: "videos/projects/harmonyInTheWorld/Crafting.mp4", caption: "Crafting System" },
      { src: "videos/projects/harmonyInTheWorld/Farming.mp4", caption: "Farming Mechanics" },
      { src: "videos/projects/harmonyInTheWorld/Cooking.mp4", caption: "Cooking Mechanics" }
    ],
    images: ["images/projects/harmonyInTheWorld/thumb.png"]
  },
  {
    id: "ultra-bots",
    category: "freelance",
    num: "10",
    year: "2022",
    title: "Ultra Bots",
    subtitle: "3D • Android • AR & Firebase",
    summary: "Location-based AR mobile game integrating real-world GPS mechanics and Firebase.",
    thumb: "images/projects/ultrabots/thumb.png",
    tags: ["Unity", "3D", "Android", "AR", "Firebase"],
    overview:
      "Created an AR, location-based mobile game inspired by Pokémon GO, integrating real-world GPS mechanics with augmented reality rendering and Firebase backend services.",
    mechanics: [
      {
        title: "GPS Map & AR Encounters",
        text: "Real-world location tracking paired with AR camera battles and collectible bots."
      }
    ],
    highlights: [
      {
        title: "Firebase Integration",
        text: "Synced player progression, inventory, and authentication via Firebase."
      }
    ],
    images: ["images/projects/ultrabots/thumb.png"]
  },
  {
    id: "sloppy-sandwich",
    category: "freelance",
    num: "11",
    year: "2020",
    title: "Sloppy Sandwich",
    subtitle: "2D • PC • Arcade Cabinet",
    summary: "Custom 2D arcade game built for a dedicated Windows-based arcade machine.",
    thumb: "images/projects/sloppySandwich/thumb.png",
    tags: ["Unity", "2D", "PC", "Art Work"],
    localVideo: "videos/projects/sloppySandwich/Sloppy1.mp4",
    overview:
      "A custom 2D arcade game built for a dedicated Windows-based arcade machine, including gameplay programming and original 2D artwork.",
    mechanics: [
      {
        title: "Arcade Cabinet Controls",
        text: "Tuned for physical joystick/button arcade inputs and fast pick-up-and-play sessions."
      }
    ],
    highlights: [
      {
        title: "2D Art & Gameplay",
        text: "Created custom 2D sprites, animations, and arcade scoring loops."
      }
    ],
    videos: [
      { src: "videos/projects/sloppySandwich/Sloppy2.mp4", caption: "Gameplay Clip 2" },
      { src: "videos/projects/sloppySandwich/Sloppy3.mp4", caption: "Gameplay Clip 3" },
      { src: "videos/projects/sloppySandwich/Sloppy4.mp4", caption: "Gameplay Clip 4" },
      { src: "videos/projects/sloppySandwich/Sloppy5.mp4", caption: "Gameplay Clip 5" }
    ],
    images: ["images/projects/sloppySandwich/thumb.png"]
  },
  {
    id: "fps-weapon-system",
    category: "freelance",
    num: "12",
    year: "2024",
    title: "Modular FPS Weapon System",
    subtitle: "3D • PC • Unity HDRP",
    summary: "Reusable FPS firearm framework with material-based bullet penetration and falloff.",
    thumb: "images/projects/fpsweapon/thumb.png",
    tags: ["Unity", "3D", "PC", "HDRP"],
    youtubeId: "_HskQuHiWVQ",
    externalLink: {
      label: "Download Demo",
      url: "https://drive.google.com/uc?export=download&id=1TmZrXSko9xGXhxWMmvczj6r7RQ3T4wqe"
    },
    overview:
      "This project is a custom-built First-Person Shooter (FPS) weapon system developed in Unity, focused on replicating realistic and flexible gun mechanics commonly found in modern shooters. Designed as a modular, reusable weapon framework for rapid firearm creation.",
    mechanics: [
      {
        title: "Modular Weapon Architecture",
        text: "Easily create new weapon types by adjusting configurable parameters (fire rate, recoil, ammo type, spread)."
      },
      {
        title: "Penetration Damage System",
        text: "Simulates bullet penetration through objects with damage reduction based on material and thickness."
      },
      {
        title: "Distance-Based Damage Falloff",
        text: "Implements realistic damage scaling based on how far the bullet travels."
      }
    ],
    highlights: [
      {
        title: "Dual-Raycast Penetration",
        text: "Performs a secondary raycast from impact points through penetrable surfaces to apply reduced damage to targets behind cover."
      },
      {
        title: "HDRP Rendering",
        text: "Explored Unity's High Definition Render Pipeline for weapon materials and lighting fidelity."
      }
    ],
    videos: [
      { src: "videos/projects/fpsshooter/breakdown.mp4", caption: "Object Penetration Damage Breakdown" }
    ],
    images: ["images/projects/fpsweapon/thumb.png"]
  },
  {
    id: "aircraft-simulator",
    category: "freelance",
    num: "13",
    year: "2023",
    title: "Aircraft Simulator",
    subtitle: "3D • PC & WebGL • Flight Physics",
    summary: "3D flight simulation prototype built for PC and WebGL.",
    thumb: "images/projects/aircraftSimulator/thumb.png",
    tags: ["Unity", "3D", "PC", "WebGL"],
    localVideo: "videos/projects/aircraftSimulator/1.mp4",
    overview:
      "A 3D flight simulation prototype developed in Unity for PC and WebGL, focusing on responsive aircraft handling, pitch/roll/yaw physics, and camera tracking.",
    mechanics: [
      {
        title: "Flight Physics & Controls",
        text: "Simulated lift, drag, thrust, and attitude control tuned for accessible flight handling."
      }
    ],
    highlights: [
      {
        title: "WebGL Deployment",
        text: "Optimized assets and physics step rates for smooth browser playback."
      }
    ],
    images: ["images/projects/aircraftSimulator/thumb.png"]
  },
  {
    id: "galaxy-break",
    category: "freelance",
    num: "14",
    year: "2022",
    title: "Galaxy Break",
    subtitle: "2D • Android & iOS • Freelance",
    summary: "Fast-paced pixel-art space shooter with AdMob monetization for Android and iOS.",
    thumb: "images/projects/galaxyBreak/thumb.png",
    tags: ["Unity", "2D", "AdMob", "Android & iOS"],
    localVideo: "videos/projects/galaxyBreak/1.mp4",
    overview:
      "Galaxy Break is a fast-paced pixel art space shooter developed as a freelance project for both Android and iOS platforms, featuring classic arcade-inspired wave combat and mobile ad integration.",
    mechanics: [
      {
        title: "Arcade Space Combat",
        text: "Wave-based enemy patterns, power-ups, and boss encounters tuned for touch controls."
      }
    ],
    highlights: [
      {
        title: "Cross-Platform Mobile Release",
        text: "Integrated AdMob SDK and shipped builds for both Android and iOS."
      }
    ],
    videos: [
      { src: "videos/projects/galaxyBreak/2.mp4", caption: "Gameplay Clip 2" },
      { src: "videos/projects/galaxyBreak/3.mp4", caption: "Gameplay Clip 3" },
      { src: "videos/projects/galaxyBreak/4.mp4", caption: "Gameplay Clip 4" },
      { src: "videos/projects/galaxyBreak/5.mp4", caption: "Gameplay Clip 5" },
      { src: "videos/projects/galaxyBreak/6.mp4", caption: "Gameplay Clip 6" }
    ],
    images: ["images/projects/galaxyBreak/thumb.png"]
  },
  {
    id: "discover-desolates",
    category: "freelance",
    num: "15",
    year: "2021",
    title: "Discover Desolates",
    subtitle: "2D • WebGL, Android & iOS",
    summary: "Retro-style arcade asteroid shooter built for WebGL, Android, and iOS.",
    thumb: "images/projects/discoverDesolates/thumb.png",
    tags: ["Unity", "2D", "WebGL", "Mobile"],
    overview:
      "A simple retro-style asteroid shooter made for WebGL, Android, and iOS. Inspired by classic arcade games, players navigate through desolate space, dodging and destroying asteroids in fast-paced action.",
    mechanics: [
      {
        title: "Classic Arcade Movement",
        text: "Responsive thrust, rotation, and asteroid splitting mechanics."
      }
    ],
    highlights: [
      {
        title: "Multi-Platform Build",
        text: "Shipped across WebGL and mobile with adaptive input handling."
      }
    ],
    images: [
      "images/projects/discoverDesolates/1.png",
      "images/projects/discoverDesolates/2.png",
      "images/projects/discoverDesolates/3.png",
      "images/projects/discoverDesolates/4.png"
    ]
  },
  {
    id: "hypercasual",
    category: "freelance",
    num: "16",
    year: "2021 – 2023",
    title: "Hyper-Casual Games — CodeCanyon",
    subtitle: "3D • Android • Marketplace Templates",
    summary: "Production-ready hyper-casual mobile templates with SDK and ad integrations.",
    thumb: "images/projects/hypercasual/thumb.png",
    tags: ["Unity", "3D", "Android", "SDKs"],
    externalLink: {
      label: "View CodeCanyon Portfolio",
      url: "https://codecanyon.net/user/multidrift_studios/portfolio"
    },
    overview:
      "Specialized in developing and publishing hyper-casual games for mobile platforms crafted for online marketplaces. Featured lightweight design, smooth gameplay loops, and clean reskin-ready codebases with ad SDK integrations.",
    mechanics: [
      {
        title: "Pick-Up-and-Play Loops",
        text: "One-tap and swipe mechanics designed for immediate player onboarding."
      }
    ],
    highlights: [
      {
        title: "Marketplace-Ready Architecture",
        text: "Documented, modular Unity projects with integrated ad networks and store compliance."
      }
    ],
    images: [
      "images/projects/hypercasual/1.png",
      "images/projects/hypercasual/2.png",
      "images/projects/hypercasual/3.png",
      "images/projects/hypercasual/4.png",
      "images/projects/hypercasual/5.png",
      "images/projects/hypercasual/6.png",
      "images/projects/hypercasual/7.png",
      "images/projects/hypercasual/8.png",
      "images/projects/hypercasual/9.png"
    ]
  }
];
