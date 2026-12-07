// content/projects/artifactor.js developed by Bob Tianqi Wei
module.exports = {
  slug: "artifactor",
  content: {
    title: "ArtiFactor",
    description: "A shared canvas where artists can combine historical artworks, notes, and AI images and trace how each idea developed.",
    hero: {
      headline: "A shared canvas where artists can combine historical artworks, notes, and AI images and trace how each idea developed.",
      metaLines: [
        "Role: Co-Author & Research Engineer",
        "Team: Shm Almeda, Bob Tianqi Wei, Ethan Tam, Sophia Liu, Bjoern Hartmann · UC Berkeley · 2024–2025"
      ],
      image: "/images/artifactor-cover.png"
    },
    sections: [
      {
        title: "Keeping Track of References",
        bodyHtml: "<p>A writer and an illustrator in our pilot were designing a world of heroic mouse soldiers for a graphic novel. They searched historical paintings, pulled details into notes, and combined those references with generated images. As they worked, they could go back to the paintings behind a particular idea.</p>"
      },
      {
        title: "Working on the Canvas",
        figure: "/images/uist25_teaser.jpg",
        bodyHtml: "<p>We wanted collaborators to be able to point to an image and see which references and decisions led to it.</p><p>An artist can start with a phrase or an image, find related works in an art history collection, and bring them onto the canvas. Connecting several items to a synthesis node creates a new image. Each result stays linked to its sources, so collaborators can follow a branch back or try another combination.</p>"
      },
      {
        title: "Implementation",
        bodyHtml: "<p>I worked on the React and TypeScript canvas and the services that connect it to the art collection and image models. Text, images, and synthesis operations each have their own node type. The graph records which inputs produced each result.</p><p>Node.js and Flask services handle search and generation. The system can describe an image, retrieve works by visual similarity using embeddings, or search by meaning. This lets an artist move from a generated sketch back into the historical collection.</p>"
      },
      {
        title: "Publication & Links",
        bodyHtml: "<p><strong>Demonstration of ArtiFactor: AI as a Creative Medium for Material Interactions with Art History</strong><br>Shm Almeda, Bob Tianqi Wei, Ethan Tam, Sophia Liu, Bjoern Hartmann<br>In Progress</p><p><a href=\"https://github.com/s-almeda/ArtiFactor\" target=\"_blank\" class=\"link-in-paragraph\">Source Code</a><br><a href=\"https://arti-factor.vercel.app/\" target=\"_blank\" class=\"link-in-paragraph\">Live Demo</a></p>"
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/artifactor/index.html",
      metaTitle: "ArtiFactor",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/artifactor/index.html",
      metaTitle: "ArtiFactor - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/artifactor/index.html",
      metaTitle: "ArtiFactor - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  }
};
