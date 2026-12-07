// content/projects/water-synthesizer.js developed by Bob Tianqi Wei
module.exports = {
  slug: "water-synthesizer",
  content: {
    title: "Water Synthesizer",
    description: "A musical instrument played with one hand on a keyboard and the other in water.",
    hero: {
      headline: "A musical instrument played with one hand on a keyboard and the other in water.",
      metaLines: [
        "Role: Interaction Design, Sensor Integration & Audio Software",
        "Team: Bob Tianqi Wei, Junjie Li, Kanchan Pathak · UC Berkeley · 2023",
        "Advisors: Jeffrey Lubow, Thomas McLeish, Sudhu Tewari, Shm Almeda"
      ],
      video: {
        src: "https://www.youtube.com/embed/uKELzy_5S88?si=F1zaUExyEzjK2R-c",
        title: "Water Synthesizer demo",
        caption: "Demo"
      }
    },
    sections: [
      {
        title: "Playing the Water",
        bodyHtml: "<p>The keyboard sets the notes. The water shapes their sound. A performer can hold a note and tap the surface, stir the water, or dip a hand into the tank. As the ripples travel and settle, the timbre continues to change.</p>"
      },
      {
        title: "Sensing the Waves",
        bodyHtml: "<p>We built a tank from laser-cut acrylic and fitted it with four photoresistors and an ultrasonic distance sensor. Together they register changes in light and surface height as the water moves.</p>"
      },
      {
        title: "From Motion to Sound",
        bodyHtml: "<p>A Particle Photon P2 reads the sensors and streams their values to a computer. Our p5.js application combines this stream with MIDI input from the keyboard and continuously adjusts the synthesizer parameters.</p>"
      },
      {
        title: "Gallery",
        slides: [
          "/images/IMG_1826.JPG",
          "/images/water-synth.jpg",
          "/images/IMG_6436.jpg",
          "/images/IMG_6359.jpg",
          "/images/257938840caba5cf8301f21f55847abd-2_1.jpg"
        ]
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/water-synthesizer/index.html",
      metaTitle: "Water Synthesizer",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/water-synthesizer/index.html",
      metaTitle: "Water Synthesizer - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/water-synthesizer/index.html",
      metaTitle: "Water Synthesizer - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  }
};
