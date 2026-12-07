// content/projects/illuminatio.js developed by Bob Tianqi Wei
module.exports = {
  slug: "illuminatio",
  content: {
    title: "ILLUMINATIO",
    description: "A desk lamp that aims light at the work in front of you and learns from your adjustments.",
    hero: {
      headline: "A desk lamp that aims light at the work in front of you and learns from your adjustments.",
      metaLines: [
        "Role: Lead Designer & Engineer",
        "Team: Bob Tianqi Wei, Shm Almeda, Zhendong Xiao, Lintao Tang · UC Berkeley & Tsinghua University · 2022–2024"
      ],
      image: "/images/Illuminating-Product.jpg"
    },
    sections: [
      {
        title: "Lighting a Changing Workspace",
        figure: {
          src: "/images/ILLUMINATIO_bg.png",
          caption: "Biological and environmental lighting considerations that informed the system concept."
        },
        bodyHtml: "<p>A laptop and an open book can occupy the same spot on a desk and need quite different lighting. A timer can follow the time of day, but it cannot tell when someone has put the laptop away. I designed a lamp that responds to both changes.</p>"
      },
      {
        title: "A Day at the Desk",
        bodyHtml: "<p>In the morning, the lamp provides cooler, brighter light for screen work. When the camera detects a book, the head turns to light the page. Toward evening, the light gradually grows warmer and dimmer.</p>",
        images: [
          "/images/usage1.png",
          "/images/usage2.png",
          "/images/usage3.png",
          "/images/usage4.png"
        ]
      },
      {
        title: "Building the Lamp",
        blocks: [
          {
            title: "Mechanism",
            bodyHtml: "<p>I built the prototype around a Raspberry Pi 4, a camera, and separate LEDs for task and ambient light. Four servos position the light head so the beam can move while the base stays in place.</p>",
            figures: [
              {
                src: "/images/Screenshot-2024-12-04-at-20.31.30.png",
                caption: "CAD planning and the functional hardware prototype."
              },
              {
                src: "/images/Screenshot-2024-12-04-at-20.27.56.png",
                caption: "Modeling, printing, and assembling the physical prototype."
              }
            ]
          },
          {
            title: "Form",
            bodyHtml: "<p>I drew the structure in AutoCAD and modeled the enclosure in Rhino. The supports connect a square base to a circular head and leave room to route the wiring inside.</p>",
            images: [
              "/images/sketches.png",
              "/images/Lighting-Robot-Render-67.jpg"
            ]
          }
        ]
      },
      {
        title: "How the Lamp Adapts",
        blocks: [
          {
            title: "Detecting a change of task",
            figure: {
              src: "/images/Screenshot-2024-12-04-at-20.28.12.png",
              caption: "Focus mode uses computer vision to detect reading material and redirect the light projection."
            },
            bodyHtml: "<p>The camera looks down at the desk. I used OpenCV to distinguish setups such as a laptop and an open book. The detected task guides where the lamp aims the beam.</p>"
          },
          {
            title: "Learning from adjustments",
            bodyHtml: "<p>Two people reading at the same desk may prefer different light levels. When someone changes the brightness or angle, the lamp records the adjustment. A k-nearest neighbors model uses similar past settings to predict the next one. The plots show how the prediction error changed as the model collected examples.</p>",
            images: [
              "/images/Screenshot-2024-12-04-at-20.28.25.png",
              "/images/calculation.png"
            ]
          }
        ]
      },
      {
        title: "Project Links",
        bodyHtml: "<p><a href=\"/works/illuminatio-full-text/\" class=\"link-in-paragraph\">Full research text</a><br><a href=\"https://bobtianqiwei.github.io/website_files/PDF/ILLUMINATIO/Illuminating%20Product%20-%20Tianqi%20(Bob)%20Wei.pdf\" target=\"_blank\" class=\"link-in-paragraph\">Original project PDF</a></p>"
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/illuminatio/index.html",
      metaTitle: "ILLUMINATIO",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/illuminatio/index.html",
      metaTitle: "ILLUMINATIO - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/illuminatio/index.html",
      metaTitle: "ILLUMINATIO - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  }
};
