/*
 * Public mod catalog. Add only public or explicitly approved scheduled mods and versions.
 * The first release is the latest. Place new images in assets/.
 */
window.MOD_CATALOG = [
  {
    "id": "fleetfx",
    "name": "FleetFX",
    "headline": [
      "FleetFX",
      "Visual realism"
    ],
    "aircraft": "19 aircraft",
    "simulator": "Aerofly FS Global",
    "category": "Realism",
    "format": ".TME",
    "featured": true,
    "description": "Fleet-wide atmospheric and contact visual effects for 19 Airbus, Boeing and Bombardier aircraft in one TME. The latest version focuses on Android stability and retains original aircraft lighting.",
    "summary": "Visual effects for 19 aircraft, three performance profiles and original aircraft lighting in v2.1.",
    "hero": {
      "src": "assets/IMG_20261231_175854.jpg",
      "alt": "Korean Air Boeing 787 on approach with visible wing vapor",
      "position": "50% 58%"
    },
    "gallery": [
      {
        "src": "assets/IMG_20261231_175854.jpg",
        "title": "Wing condensation",
        "context": "Boeing 787",
        "detail": "Wing vapor on final approach",
        "alt": "Korean Air Boeing 787 on approach with visible wing vapor",
        "position": "50% 58%"
      },
      {
        "src": "assets/IMG_20261231_175939.jpg",
        "title": "Tail-strike sparks",
        "context": "Airbus A380",
        "detail": "Sparks at the tail during runway contact",
        "alt": "Qatar Airways Airbus A380 with sparks beneath its tail on the runway",
        "position": "50% 75%"
      },
      {
        "src": "assets/IMG_20261231_180006.jpg",
        "title": "Four-engine contrails",
        "context": "Airbus A380",
        "detail": "Four individual trails seen from below",
        "alt": "Four-engine Qatar aircraft from below with four parallel contrails",
        "position": "50% 52%"
      },
      {
        "src": "assets/IMG_20261231_180205.jpg",
        "title": "Dusk wing vapor",
        "context": "Boeing 747",
        "detail": "Atmospheric vapor in the evening light",
        "alt": "Delta Boeing 747 seen from below with landing gear extended and wing vapor at dusk",
        "position": "62% 55%"
      }
    ],
    "releases": [
      {
        "version": "2.1",
        "folder": "https://github.com/dayanisek457/aerofly-mods/tree/main/mods/realism-mods/FleetFX/v2.1",
        "description": "Android-focused stability and visual effects update. Choose one free edition. Each TME contains 19 aircraft definitions and all visual effect families.",
        "compatibility": "Aerofly FS Global on Android. Original exterior lighting is retained. Remove previous FleetFX and standalone A330 Realism packs before installing. All 57 packaged systems passed offline checks. The earlier RC2 A350 test succeeded on Vulkan; v2.1 itself has not been runtime-tested across the fleet. A320ceo and Learjet 45 effect loading remains unconfirmed. PC/Mac unsupported.",
        "changelog": [
          "Stability: Fleet-wide wing vapor sampling and shared animation calculations, based on the A350 Vulkan orbit test. Fewer overlapping emitters on heavy aircraft and optimized multi-bogie touchdown smoke and startup haze.",
          "Stock exterior lighting: Removed all FleetFX exterior lighting overrides and 150 added lighting cones per edition. Smoke, vapor, sparks, startup haze, brake glow and skidding smoke remain.",
          "Contrails: Independent engine N1 activation. Power ramps from zero through 45% N1 to full at 60%; delayed trail zones stop at or below 45%. Existing atmospheric conditions and trail lengths remain.",
          "Detail: Sheet and main wing-vapor size increased by 7.5% to compensate for sparser sampling. Visual density and Vulkan stability require further device validation.",
          "Aircraft loading: A320ceo and Learjet 45 moved to the front of the archive and lighting dependencies removed. Both are included; device confirmation is pending.",
          "All three editions retain 42 engine trail channels, 177 wheel origins and 60 startup outlets across the 19 aircraft definitions."
        ],
        "resources": [
          {
            "label": "Full changelog",
            "url": "mods/realism-mods/FleetFX/v2.1/README.md"
          },
          {
            "label": "Verify file checksums",
            "url": "mods/realism-mods/FleetFX/v2.1/SHA256SUMS"
          }
        ],
        "editions": [
          {
            "name": "Lite",
            "description": "Lower visual complexity for performance-sensitive devices. All visual effect families included.",
            "size": "1.05 MB",
            "format": "TME",
            "recommended": false,
            "symbol": "visual",
            "url": "mods/realism-mods/FleetFX/v2.1/FleetFX-v2.1-Lite.tme",
            "direct": true
          },
          {
            "name": "Performance",
            "description": "Balanced visual complexity — suggested starting point. All visual effect families included.",
            "size": "1.23 MB",
            "format": "TME",
            "recommended": true,
            "symbol": "visual",
            "url": "mods/realism-mods/FleetFX/v2.1/FleetFX-v2.1-Performance.tme",
            "direct": true
          },
          {
            "name": "Detail",
            "description": "Highest visual complexity, with greater potential FPS impact. All visual effect families included.",
            "size": "1.49 MB",
            "format": "TME",
            "recommended": false,
            "symbol": "visual",
            "url": "mods/realism-mods/FleetFX/v2.1/FleetFX-v2.1-Detail.tme",
            "direct": true
          }
        ]
      },
      {
        "version": "2",
        "availableFrom": "2027-01-01T10:00:00Z",
        "folder": "https://github.com/dayanisek457/aerofly-mods/tree/main/mods/realism-mods/FleetFX/v2",
        "description": "Choose one free edition. Each TME contains the entire fleet and all visual effect families; the editions vary only in visual complexity.",
        "compatibility": "Visual effects and lighting only. Remove previous FleetFX and standalone A330 Realism packs before installing. All 57 packaged systems passed offline checks; device performance and simulator compatibility may vary. Automatic split-scimitar selection is experimental.",
        "changelog": [
          "Fleet-wide expansion: Expanded support from 1 to 19 aircraft. All aircraft included in a single TME. Aircraft-specific visual effects adapted to individual geometries, engine configurations and landing gear assemblies. Support for 42 individual engine contrails and 177 mapped wheel positions.",
          "Contrails: Extended contrails up to 390 metres. Thinner initial trails with progressive expansion and more natural dispersion. Added irregularities for a more realistic, cloud-like appearance. Improved directional visibility and reduced glare from frontal and orbit views. Independent engine response, including four-engine configurations on the A380 and B747. Refined aerodynamic movement and temperature-dependent formation.",
          "Wing condensation: Refined curved and rolling condensation effects. Aircraft-specific wing geometry and vapor distribution. Adjusted density, brightness and viewing angles to reduce excessive glare. Improved daytime, dusk and nighttime appearance.",
          "Touchdown smoke: Reworked three-stage smoke generation for main and nose landing gear. Softer, grayer and more dispersed smoke with reduced initial flashes. Aircraft-specific brightness compensation, particularly for the A380 and B747. Corrected nose-wheel smoke positions on seven aircraft. Refined nighttime smoke intensity.",
          "Strike effects: Revised tail, engine and wing strike detection. Independent contact detection for individual spark groups. Dedicated 737 MAX lower-winglet strike points. Blended and split-scimitar winglet configurations for the 737NG. Aircraft-specific wingtip strike positions for the A319, A320ceo and A321. Improved tail-skid positioning and deployment-sensitive effects where supported.",
          "Lighting and additional effects: Engine startup haze across the fleet, with APU haze where installed. The Learjet 45 has no installed APU. Hot brake glow and skidding smoke available in all editions. Aircraft-specific exterior lighting adjustments. Reduced excessive landing-light glare and wing illumination.",
          "Performance: Optimized emitter distribution and shared animation calculations. Three editions — Lite, Performance and Detail. All editions retain every visual effect family."
        ],
        "resources": [
          {
            "label": "Full changelog",
            "url": "mods/realism-mods/FleetFX/v2/README.md"
          },
          {
            "label": "Verify file checksums",
            "url": "mods/realism-mods/FleetFX/v2/SHA256SUMS"
          }
        ],
        "editions": [
          {
            "name": "Lite",
            "description": "Lower visual complexity for performance-sensitive devices. All visual effect families included.",
            "size": "1.14 MB",
            "format": "TME",
            "recommended": false,
            "symbol": "visual",
            "url": "mods/realism-mods/FleetFX/v2/FleetFX-v2-Lite.tme",
            "direct": true
          },
          {
            "name": "Performance",
            "description": "Balanced visual complexity — suggested starting point. All visual effect families included.",
            "size": "1.38 MB",
            "format": "TME",
            "recommended": true,
            "symbol": "visual",
            "url": "mods/realism-mods/FleetFX/v2/FleetFX-v2-Performance.tme",
            "direct": true
          },
          {
            "name": "Detail",
            "description": "Highest visual complexity, with greater potential FPS impact. All visual effect families included.",
            "size": "1.83 MB",
            "format": "TME",
            "recommended": false,
            "symbol": "visual",
            "url": "mods/realism-mods/FleetFX/v2/FleetFX-v2-Detail.tme",
            "direct": true
          }
        ]
      }
    ],
    "faq": [
      {
        "question": "Which aircraft are supported?",
        "answer": [
          "Airbus — A319, A320ceo, A320neo, A321, A321XLR, A330-300, A350-1000, A380.",
          "Boeing — B737 Classic, B737-800, B737-900, B737 MAX 9, B747-400, B777-300ER, B777F, B787-8, B787-9.",
          "Bombardier — CRJ900 and Learjet 45."
        ]
      },
      {
        "question": "How do I install FleetFX?",
        "answer": [
          "Back up your original files. Remove previous FleetFX versions and the standalone A330 Realism Pack. Download one edition and use the installation method appropriate to your device and simulator build. Restart Aerofly FS Global. If you have problems, remove the mod and restore your backup.",
          "Do not install multiple editions simultaneously."
        ]
      },
      {
        "question": "Does FleetFX change flight physics or aircraft systems?",
        "answer": [
          "No. FleetFX v2.1 adds visual effects while retaining stock exterior lighting. Aircraft physics, systems, cameras and audio remain unchanged. The older v2 also included lighting overrides."
        ]
      },
      {
        "question": "Which edition should I choose?",
        "answer": [
          "Lite is intended for performance-sensitive devices, Performance balances visual complexity and performance, and Detail offers higher visual complexity. All three cover the same aircraft and effect families. Actual frame rates depend on your device and renderer."
        ]
      },
      {
        "question": "Does FleetFX v2.1 support Vulkan?",
        "answer": [
          "Optimized for Android. The earlier RC2 A350 landing orbit test succeeded under Vulkan on one device; universal compatibility is not established. Try Performance or Lite if Detail causes issues. Report your aircraft, edition, simulator build and renderer."
        ]
      }
    ]
  },
  {
    id: 'a330-realism',
    name: 'A330 Realism',
    headline: ['A330', 'Realism'],
    aircraft: 'Airbus A330-300',
    simulator: 'Aerofly FS Global',
    category: 'Realism',
    format: '.TME',
    featured: false,
    description: 'Bring the Airbus A330-300 to life in Aerofly FS Global. Atmospheric effects, dynamic aircraft visuals and a more immersive flying experience.',
    summary: 'Standalone legacy release for the A330. FleetFX v2 succeeds its visual editions; older Full editions remain available.',
    hero: { src: 'assets/hero.jpg', alt: 'Airbus A330-300 in flight with visible contrails in Aerofly FS Global', position: '55% 49%' },
    gallery: [
      { src: 'assets/shot2.jpg', title: 'Wing condensation', detail: 'Atmospheric vapor on approach', context: 'Approach', alt: 'Qatar A330 with landing gear extended and vapor trailing from both wings', position: '50% 65%' },
      { src: 'assets/shot3.jpg', title: 'Wing-contact sparks', detail: 'Visual effects during runway contact', context: 'Runway contact', alt: 'A330 wingtip contacting the runway with visible sparks', position: '50% 75%' },
      { src: 'assets/hero.jpg', title: 'Contrails', detail: 'Contrails visible behind the A330 in flight', context: 'In flight', alt: 'A330 seen from below in flight, with contrails trailing behind the aircraft', position: '50% 48%' }
    ],
    releases: [
      {
  "version": "1.1",
  "folder": "https://github.com/dayanisek457/aerofly-mods/tree/main/mods/realism-mods/A330/v1.1",
  "hosting": "Files are hosted directly on GitHub Pages.",
  "description": "Six free editions. Choose your performance profile, then Visual (visual effects only) or Full (visual effects plus physics and camera changes).",
  "changelog": [
    "Curved, rolling wing condensation with progressive dissipation.",
    "Contrails responding independently to each engine’s power.",
    "Revised touchdown smoke with individual wheel contact detection.",
    "Engine and APU startup haze.",
    "Animated tail, wing and engine strike sparks.",
    "Hot brake glow and sustained-skidding smoke on Performance and Detail.",
    "Revised cockpit camera damping in Full.",
    "Three additional camera views and revised ground-roll audio on Detail Full.",
    "Contrails begin approximately 26 metres farther behind the aircraft",
    "Gradual transition from faint vapor to dense contrails.",
    "Temperature-dependent formation distance.",
    "Preserved curved movement and aerodynamic drift.",
    "No additional graphics objects or emitters for the contrail revision."
  ],
  "compatibility": "Vulkan compatibility confirmed by Yanis on Oppo Pad 3 Pro, Snapdragon 8 Gen 3, 12 GB RAM, Android 17. Other devices are not guaranteed compatible.",
  "editions": [
    {
      "name": "Lite Full",
      "description": "Smooth performance. Visual effects, physics and camera changes.",
      "size": "36 KB",
      "format": "TME",
      "recommended": false,
      "symbol": "full",
      "url": "mods/realism-mods/A330/v1.1/A330_Realism_v1.1_Lite_Full.tme",
      "direct": true
    },
    {
      "name": "Lite Visual",
      "description": "Smooth performance. Visual effects only.",
      "size": "36 KB",
      "format": "TME",
      "recommended": false,
      "symbol": "visual",
      "url": "mods/realism-mods/A330/v1.1/A330_Realism_v1.1_Lite_Visual.tme",
      "direct": true
    },
    {
      "name": "Performance Full",
      "description": "Very slight FPS drop — recommended. Visual effects, physics and camera changes.",
      "size": "59 KB",
      "format": "TME",
      "recommended": true,
      "symbol": "full",
      "url": "mods/realism-mods/A330/v1.1/A330_Realism_v1.1_Perf_Full.tme",
      "direct": true
    },
    {
      "name": "Performance Visual",
      "description": "Very slight FPS drop — recommended. Visual effects only.",
      "size": "58 KB",
      "format": "TME",
      "recommended": true,
      "symbol": "visual",
      "url": "mods/realism-mods/A330/v1.1/A330_Realism_v1.1_Perf_Visual.tme",
      "direct": true
    },
    {
      "name": "Detail Full",
      "description": "More noticeable FPS drop, significantly improved. Visual effects, physics and camera changes.",
      "size": "81 KB",
      "format": "TME",
      "recommended": false,
      "symbol": "full",
      "url": "mods/realism-mods/A330/v1.1/A330_Realism_v1.1_Detail_Full.tme",
      "direct": true
    },
    {
      "name": "Detail Visual",
      "description": "More noticeable FPS drop, significantly improved. Visual effects only.",
      "size": "81 KB",
      "format": "TME",
      "recommended": false,
      "symbol": "visual",
      "url": "mods/realism-mods/A330/v1.1/A330_Realism_v1.1_Detail_Visual.tme",
      "direct": true
    }
  ]
},
      {
        version: '1.0',
        folder: 'https://github.com/dayanisek457/aerofly-mods/tree/main/mods/realism-mods/A330/v1.0',
        hosting: 'Files are hosted directly on GitHub Pages.',
        description: 'Archived release. Choose your free TME edition and download directly.',
        editions: [
          { name: 'Full', description: 'The all-in-one edition of the A330 realism mod.', size: '371 KB', format: 'TME', recommended: true, symbol: 'full', url: 'mods/realism-mods/A330/v1.0/A330_Realism_v1.0_Full.tme', direct: true },
          { name: 'Interior', description: 'For pilots who prefer an interior-focused realism package.', size: '372 KB', format: 'TME', symbol: 'interior', url: 'mods/realism-mods/A330/v1.0/A330_Realism_v1.0_Interior.tme', direct: true },
          { name: 'Visual', description: 'For simmers who prefer an exterior visual-effects focused package.', size: '370 KB', format: 'TME', symbol: 'visual', url: 'mods/realism-mods/A330/v1.0/A330_Realism_v1.0_Visual.tme', direct: true }
        ]
      }
    ],
    faq: [
      { question: 'How do I install the mod?', answer: ['Download your chosen TME edition. Back up your original files before applying the mod. Follow the installation method appropriate to your device and simulator build, then test the A330-300.', 'If you encounter an issue, restore your original files.'] },
      { question: 'Which aircraft is supported?', answer: ['This mod is intended for the Airbus A330-300 in Aerofly FS Global. Other aircraft and simulator variants are not listed as supported.'] },
      { question: 'Is Vulkan supported?', answer: ['Vulkan compatibility confirmed by Yanis on Oppo Pad 3 Pro, Snapdragon 8 Gen 3, 12 GB RAM, Android 17. Other devices are not guaranteed compatible. Earlier v1.0 builds had reported Vulkan issues. Restore original files if problems occur.'] }
    ]
  }
];
