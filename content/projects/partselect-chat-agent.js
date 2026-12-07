// content/projects/partselect-chat-agent.js developed by Bob Tianqi Wei
module.exports = {
  slug: "partselect-chat-agent",
  content: {
    title: "PartSelect Chat Agent",
    description: "A shopping assistant that checks appliance parts against a model number and walks customers through repairs.",
    hero: {
      headline: "A shopping assistant that checks appliance parts against a model number and walks customers through repairs.",
      metaLines: [
        "Role: Full-Stack Software Engineer (Solo Project)",
        "Stack: React 18 · Express.js · DeepSeek API · Vector Retrieval · June 2025"
      ],
      image: "/images/PartSelect-Agent-cover-image.jpeg"
    },
    sections: [
      {
        title: "Overview",
        bodyHtml: "<p>A customer might know only that their dishwasher is leaking. Before they can order a part, they need to narrow down the cause, check that the part fits their model, and understand how to install it. I built a chat interface that keeps those steps in one conversation for dishwasher and refrigerator parts.</p>"
      },
      {
        title: "From a Question to a Part",
        blocks: [
          {
            title: "Showing the result",
            bodyHtml: "<p>I built the interface in React 18. Product cards keep the part number, price, and compatibility check together. Installation steps appear in the same thread, so the customer can refer back to the part while following the instructions.</p>",
            figure: {
              src: "/images/partselect-chat-agent-ui.png",
              caption: "Main interface for the PartSelect Chat Agent, combining conversational support with product and repair information."
            }
          },
          {
            title: "Checking compatibility",
            bodyHtml: "<p>The Express API routes catalog searches, model checks, installation requests, and troubleshooting to separate handlers. This keeps the rules for checking a part independent of the chat interface.</p>"
          },
          {
            title: "Using the catalog",
            bodyHtml: "<p>Vector search retrieves relevant catalog records for the question. The service passes those records to DeepSeek so it can explain the available parts using their specifications. The search and model calls sit behind separate interfaces.</p>",
            figure: {
              src: "/images/partselect-chat-agent-flow.png",
              caption: "System flow for the PartSelect Chat Agent, connecting frontend interaction, business rules, retrieval, and AI response generation."
            }
          }
        ]
      },
      {
        title: "Handling Unsupported Questions and Timeouts",
        bodyHtml: "<p>I limited the assistant to the two appliance categories covered by the catalog. If the model request fails or times out, local rules can still handle common compatibility checks, installation questions, and troubleshooting steps.</p>"
      },
      {
        title: "Project Links",
        bodyHtml: "<p><a href=\"https://github.com/bobtianqiwei/ChatAgent_PartSelect?tab=readme-ov-file\" target=\"_blank\" class=\"link-in-paragraph\">GitHub repository</a></p>"
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/partselect-chat-agent/index.html",
      metaTitle: "PartSelect Chat Agent",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/partselect-chat-agent/index.html",
      metaTitle: "PartSelect Chat Agent - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/partselect-chat-agent/index.html",
      metaTitle: "PartSelect Chat Agent - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  }
};
