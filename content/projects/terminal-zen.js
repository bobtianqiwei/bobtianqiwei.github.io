// content/projects/terminal-zen.js developed by Bob Tianqi Wei
module.exports = {
  slug: "terminal-zen",
  content: {
    title: "Terminal Zen",
    description: "A breathing guide that looks like an ordinary command running in the terminal.",
    hero: {
      headline: "A breathing guide that looks like an ordinary command running in the terminal.",
      metaLines: [
        "Role: Creator & Engineer",
        "Stack: Python · Standard Library Only · macOS / Linux / Windows · July 2025"
      ],
      image: "/images/terminal-zen-cover.png"
    },
    sections: [
      {
        title: "Overview",
        bodyHtml: "<p>I wanted to take a short breathing break without opening another app. A terminal progress bar already tells you how long to wait. I used that familiar rhythm to guide a breath.</p>"
      },
      {
        title: "A Session",
        bodyHtml: "<p>Choose a routine or set the length of each phase with command line flags. The bar fills as you inhale, holds still, and empties as you exhale. After the final pause, the program displays a short reflection drawn from a philosophical text.</p>",
        figure: {
          src: "/images/terminal-zen-cover.png",
          caption: "Terminal Zen uses ASCII progress bars and a command-line interface to turn terminal output into a guided breathing rhythm."
        }
      },
      {
        title: "Timing and Keyboard Input",
        bodyHtml: "<p>I built the tool with the Python standard library so it runs on macOS, Linux, and Windows without extra packages. The display keeps time while the program checks for keystrokes. Pressing Ctrl+C interrupts the session and returns control to the shell.</p>"
      },
      {
        title: "Project Links",
        bodyHtml: "<p><a href=\"https://github.com/bobtianqiwei/terminal-zen\" target=\"_blank\" class=\"link-in-paragraph\">GitHub repository</a></p>"
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/terminal-zen/index.html",
      metaTitle: "Terminal Zen",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/terminal-zen/index.html",
      metaTitle: "Terminal Zen - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/terminal-zen/index.html",
      metaTitle: "Terminal Zen - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  }
};
