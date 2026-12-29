/*
 * Public mod catalog. Add only publicly released mods and versions.
 * The first release is the latest. Place new images in assets/.
 */
window.MOD_CATALOG = [
  {
    id: 'a330-realism',
    name: 'A330 Realism',
    headline: ['A330', 'Realism'],
    aircraft: 'Airbus A330-300',
    simulator: 'Aerofly FS Global',
    category: 'Realism',
    format: '.TME',
    featured: true,
    description: 'Bring the Airbus A330-300 to life in Aerofly FS Global. Atmospheric effects, dynamic aircraft visuals and a more immersive flying experience.',
    summary: 'Atmospheric effects and a more immersive A330 flying experience.',
    hero: { src: 'assets/hero.jpg', alt: 'Airbus A330-300 in flight with visible contrails in Aerofly FS Global', position: '55% 49%' },
    gallery: [
      { src: 'assets/shot2.jpg', title: 'Wing condensation', detail: 'Atmospheric vapor on approach', context: 'Approach', alt: 'Qatar A330 with landing gear extended and vapor trailing from both wings', position: '50% 65%' },
      { src: 'assets/shot3.jpg', title: 'Wing-contact sparks', detail: 'Visual effects during runway contact', context: 'Runway contact', alt: 'A330 wingtip contacting the runway with visible sparks', position: '50% 75%' },
      { src: 'assets/hero.jpg', title: 'Contrails', detail: 'Contrails visible behind the A330 in flight', context: 'In flight', alt: 'A330 seen from below in flight, with contrails trailing behind the aircraft', position: '50% 48%' }
    ],
    releases: [
      {
        version: '1.0',
        folder: 'https://drive.google.com/drive/folders/1z52xUKWZvGcBfhDtXd5d48euppTm2hek',
        description: 'Choose your TME edition and download it directly from the official release folder on Google Drive.',
        editions: [
          { name: 'Full', description: 'The all-in-one edition of the A330 realism mod.', size: '371 KB', format: 'TME', recommended: true, symbol: 'full', url: 'https://drive.google.com/file/d/12RqQkTSyY9AHhKL7aeg_ULBV9SUG4-kY/view?usp=drive_link' },
          { name: 'Interior', description: 'For pilots who prefer an interior-focused realism package.', size: '372 KB', format: 'TME', symbol: 'interior', url: 'https://drive.google.com/file/d/1cYmtG9gqWRFAcMEdNi4QM5mgWm0tqdpe/view?usp=drive_link' },
          { name: 'Visual', description: 'For simmers who prefer an exterior visual-effects focused package.', size: '370 KB', format: 'TME', symbol: 'visual', url: 'https://drive.google.com/file/d/1xqgrYErie1K9jrgkEUxPBl62-cuZumsh/view?usp=drive_link' }
        ]
      }
    ],
    faq: [
      { question: 'How do I install the mod?', answer: ['Download your chosen TME edition. Back up your original files before applying the mod. Follow the installation method appropriate to your device and simulator build, then test the A330-300.', 'If you encounter an issue, restore your original files.'] },
      { question: 'Which aircraft is supported?', answer: ['This mod is intended for the Airbus A330-300 in Aerofly FS Global. Other aircraft and simulator variants are not listed as supported.'] },
      { question: 'Is Vulkan supported?', answer: ['Vulkan-related crashes and performance problems have been reported during realism-mod testing. Compatibility is not guaranteed. If you have problems loading the aircraft or experience severe performance drops, remove the mod and restore your original files.'] }
    ]
  }
];
