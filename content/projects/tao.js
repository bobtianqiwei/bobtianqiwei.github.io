// content/projects/tao.js developed by Bob Tianqi Wei
module.exports = {
  slug: "tao",
  content: {
    title: "Tao",
    description: "A sliding tile puzzle based on the Five Elements, with six automated players you can watch and compare.",
    hero: {
      headline: "A sliding tile puzzle based on the Five Elements, with six automated players you can watch and compare.",
      metaLines: [
        "Role: Designer & Software Engineer",
        "Stack: Flutter · Dart · Provider · June 2025"
      ],
      image: "/images/Tao-beta-2.png"
    },
    sections: [
      {
        title: "Overview",
        bodyHtml: "<p>I adapted the merging rule from 2048 into a sequence of Chinese characters. Matching tiles combine and advance through the Five Elements (五行). The goal is to reach 道.</p>"
      },
      {
        title: "Playing and Comparing Strategies",
        bodyHtml: "<p>You can play with the keyboard, change the board size, and switch between Chinese and English or light and dark themes. I kept the grid monochrome so the characters and their movement carry the game.</p><p>You can also hand the board to one of six players. Random provides a baseline. Corner, Snake, Greedy, Conservative, and Advanced follow different rules for choosing a move. Switching strategies lets you see what each one does with the position you have built.</p>"
      },
      {
        title: "One Board for Human and Automated Play",
        bodyHtml: "<p>I wrote the game in Dart and used Provider to share the board state across Flutter widgets. Keyboard input and automated moves go through the same rules for merging tiles, spawning new ones, and detecting a win. The widgets handle layout and animation, so I can change a strategy without touching the display.</p>"
      },
      {
        title: "Project Links",
        bodyHtml: "<p><a href=\"https://github.com/bobtianqiwei/Tao\" target=\"_blank\" class=\"link-in-paragraph\">GitHub repository</a></p>"
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/tao/index.html",
      metaTitle: "Tao",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/tao/index.html",
      metaTitle: "Tao - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/tao/index.html",
      metaTitle: "Tao - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  }
};
