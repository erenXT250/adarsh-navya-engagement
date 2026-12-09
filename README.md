# Luxury Engagement Invitation — Interactive 3D Entrance & Editorial Showcase

An interactive, full-viewport luxury engagement invitation built from `Opulent Rose-Gold Marble Double Doors.psd` (`941 × 1670`, sRGB) and the couple's original photographs using React, TypeScript, Vite, CSS 3D transforms, and HTML5 Canvas.

## Project Structure

```text
.
├── Opulent Rose-Gold Marble Double Doors.psd   # Original master PSD (untouched)
├── index.html                                  # Preloaded doors, first couple photo (a.webp) & fonts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .github/
│   └── workflows/
│       └── deploy.yml                            # GitHub Actions build & deploy to GitHub Pages
├── public/
│   ├── .nojekyll
│   └── assets/
│       ├── audio/
│       │   └── background-music.mp3              # Background music track (HTML5 <audio> loop)
│       ├── background/
│       │   └── arch-frame.png                  # 941×1670 arched doorframe (transparent center)
│       ├── doors/
│       │   ├── left-door.png                   # 455×1625 left marble door + handle
│       │   └── right-door.png                  # 457×1625 right marble door + handle
│       ├── decorations/
│       │   ├── top-flower-ornament.png         # Top-left floral branch
│       │   ├── top-right-flower-ornament.png   # Top-right floral branch
│       │   ├── bottom-left-flower-ornament.png # Bottom-left lily & baby's breath
│       │   ├── bottom-right-flower-ornament.png# Bottom-right lily & baby's breath
│       │   ├── engagement-glow.png             # Luminous backdrop behind title
│       │   ├── top-rings-ornament.png          # Intertwined rings & divider line
│       │   ├── engagement-title.png            # "You are cordially invited to our Engagement"
│       │   ├── bottom-divider-ornament.png     # Lower rose-gold diamond divider
│       │   └── open-invitation-plaque.png      # Reference button plaque from PSD
│       └── couple/
│           ├── a.webp                          # Lossless RGBA hero portrait (768×1024, preloaded)
│           ├── b.webp                          # Lossless RGBA full-length walking cutout (lazy)
│           ├── c.webp                          # Lossless RGBA close-up portrait (lazy)
│           └── d.webp                          # Lossless RGBA saree portrait (lazy)
└── src/
    ├── main.tsx                                # React entry point
    ├── App.tsx                                 # Preloading & coordinated 3D + reveal timeline
    ├── vite-env.d.ts
    ├── hooks/
    │   └── useBackgroundMusic.ts               # Native HTML5 <audio> playback & loop controller
    ├── components/
    │   ├── WelcomeScreen.tsx                   # Camera dolly rig & front ambient atmosphere
    │   ├── DoubleDoors.tsx                     # 3D hinged door leaves, edge thickness & arch frame
    │   ├── OpenInvitationButton.tsx            # Interactive rose-gold invitation button
    │   ├── MusicToggle.tsx                     # Corner rose-gold music play/pause control
    │   ├── RevealScreen.tsx                    # Layered sanctuary, names & hero photograph (a.webp)
    │   ├── CoupleShowcase.tsx                  # Lazy-loaded editorial composition (c, b, d.webp)
    │   ├── EngagementDetails.tsx               # Date, Lourde Matha Church & Google Maps CTA
    │   ├── CinematicLighting.tsx               # Warm light rays, ambient glow & lens flare
    │   ├── FloralCorners.tsx                   # 4-corner swaying, blooming & parallax florals
    │   ├── FloatingPetalsCanvas.tsx            # Continuous translucent petal system
    │   └── RoseGoldParticlesCanvas.tsx         # Glowing rose-gold dust & subtle sparkles
    └── styles/
        ├── global.css                          # Theme tokens & sanctuary backdrop
        ├── doors.css                           # CSS 3D hinge mechanics, camera push & front rays
        ├── effects.css                         # Floral, lighting & canvas layering
        ├── couple.css                          # Phase 4 editorial framing, parallax & hover styles
        ├── details.css                         # Phase 5 date, venue & VIEW LOCATION button styles
        └── music.css                           # Phase 6 music toggle & sound-wave animations
```

## How to Run

```bash
npm install
npm run dev
```

Or build and preview the production bundle:

```bash
npm run build
npm run preview
```
