// content/projects/anything.js developed by Bob Tianqi Wei
module.exports = {
  slug: "anything",
  content: {
    title: "Anything (Create, Inc.)",
    description: "I built a pipeline that turns screenshots into UI code and shipped React pages for the launch of Anything.",
    hero: {
      headline: "I built a pipeline that turns screenshots into UI code and shipped React pages for the launch of Anything.",
      metaLines: [
        "Role: Frontend Engineer (Contract)",
        "Company: Anything (Create, Inc.) · Jul – Sep 2025",
        "Focus: Applied AI Pipeline · Computer Vision / Typography · React & Production Frontend"
      ],
      video: {
        youtubeId: "wsR_YeWuIGw",
        title: "Anything demo",
        caption: "Video"
      }
    },
    sections: [
      {
        title: "Product Demo",
        video: {
          youtubeId: "rVz6Pc1rhxQ",
          title: "Anything product demo",
          caption: "Product Demo"
        }
      },
      {
        title: "My Role",
        bodyHtml: "<p>Anything lets people build web and mobile apps by describing what they want in everyday language. During my contract at Create, I worked on how the coding agent interprets visual references. I also worked with the founders and designers on the public launch.</p>"
      },
      {
        title: "From Screenshot to Code",
        bodyHtml: "<p>A screenshot shows the finished page, but it leaves the underlying layout open to interpretation. I broke generation into stages so the agent could establish the page structure before styling individual components.</p><p>The pipeline groups elements into sections, identifies grids and recurring components, and generates a layout. It then maps spacing and styles to shared design tokens. For typography, I built and released a classifier that identifies fonts from screenshots.</p><p>I added checks that let the pipeline retry a failed step or return to an earlier version when a change breaks the layout.</p><p><a href=\"https://huggingface.co/AnythingAI/font-classifier-v4\" target=\"_blank\">Anything AI: Open Source Font Classifier (Hugging Face)</a></p>"
      },
      {
        title: "Launch Pages",
        bodyHtml: "<p>I translated the team’s Figma designs into responsive React pages for the main site, the affiliate program, and the public brand library. I built reusable components and matched spacing and typography across screen sizes.</p>",
        cardGroup: "website",
        cardColumns: 3
      }
    ],
    cardGroups: {
      website: [
        {
          href: "https://www.createanything.com/",
          title: "Site: createanything.com",
          image: "/images/createanything.com.jpg"
        },
        {
          href: "https://anythingmarketing.created.app/affiliate",
          title: "Anything Affiliate Program Page",
          image: "/images/anything-affiliate-program.jpg"
        },
        {
          href: "https://brandresources.created.app/",
          title: "Anything Brand Resources Page",
          image: "/images/brandresources.created.app_.png"
        }
      ]
    }
  },
  views: {
    works: {
      outputPath: "works/anything/index.html",
      metaTitle: "Anything (Create, Inc.)",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/anything/index.html",
      metaTitle: "Anything (Create, Inc.) - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO",
      focusNote: "This is the design-oriented version of the same shared project content."
    },
    swe: {
      outputPath: "swe/classic/anything/index.html",
      metaTitle: "Anything (Create, Inc.) - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO",
      focusNote: "This is the software-engineering-oriented version of the same shared project content."
    }
  }
};
