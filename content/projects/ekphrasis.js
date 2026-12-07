// content/projects/ekphrasis.js developed by Bob Tianqi Wei
module.exports = {
  slug: "ekphrasis",
  content: {
    title: "EKPHRASIS",
    description: "Students explore graphic design concepts by comparing variations of their own layouts and taking turns with an AI partner.",
    hero: {
      headline: "Students explore graphic design concepts by comparing variations of their own layouts and taking turns with an AI partner.",
      metaLines: [
        "Role: Lead Researcher, Interaction Design & System Implementation (co-first author with Shayne Shen)",
        "Team: Bob Tianqi Wei, Shayne Shen, Shm Almeda, Dor Abrahamson, Bjoern Hartmann · UC Berkeley",
        "Venues: CHI 2025 Poster · Full Paper in Progress · UIST 2026 Demo"
      ],
      image: {
        src: "/images/teaser.png"
      }
    },
    sections: [
      {
        title: "Motivation",
        bodyHtml: "<p>What would you change if a teacher asked you to make a layout more harmonious? Even a student who recognizes harmony in a finished poster may have trouble deciding what to move.</p><p>We interviewed 11 design educators and practitioners about the language of critique. Some terms were unfamiliar to students, especially across languages. Others had several meanings. A request for more contrast, for example, could refer to size, color, or spacing. Even when everyone understood a term, it could be difficult to explain how it applied to the layout in front of them.</p>"
      },
      {
        title: "Learning Through Comparison",
        blocks: [
          {
            title: "Visual Aids",
            bodyHtml: "<p>A student arranges blocks on a canvas and chooses a concept to explore. We keep the original layout in the middle and show two variations beside it. The model rates one as a weaker example of the concept and the other as a stronger one. Students can see which blocks moved or changed size and decide which changes they want to try.</p>",
            video: {
              youtubeId: "z9hrltHGZ-E",
              title: "EKPHRASIS LBW video",
              caption: "Video"
            },
            figure: {
              src: "/images/ekphrasis-visual-aids.png",
              caption: "Visual Aids mode: the learner's composition is contextualized by less aligned and more aligned examples for the target vocabulary."
            }
          },
          {
            title: "EKPHRASIS Chess",
            bodyHtml: "<p>In Chess, the student and the AI take turns adding blocks to the same canvas. The student can choose among three ways to play.</p><ul><li><strong>Help.</strong> The AI tries to make the chosen concept more apparent.</li><li><strong>Oppose.</strong> The AI works against the concept. The student decides how to recover it on the next turn.</li><li><strong>Random.</strong> The AI places a block at random.</li></ul><p>When the model reaches a confidence threshold, play pauses. The student looks at the composition and explains whether they agree with the model.</p>",
            video: {
              src: "https://www.youtube.com/embed/0tgsTTini3w?si=Fkp1sO06eVpoWSRY",
              title: "EKPHRASIS Chess video",
              allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            },
            figure: {
              src: "/images/ekphrasis-chess.png",
              caption: "EKPHRASIS Chess supports turn-taking practice through Help, Oppose, and Random modes."
            }
          }
        ]
      },
      {
        title: "How the System Works",
        blocks: [
          {
            title: "Generating comparisons",
            bodyHtml: "<p>The system moves and resizes blocks to generate alternatives from the current canvas. A classifier trained for the selected concept ranks the alternatives so the interface can show examples on either side of the original.</p>",
            figure: {
              src: "/images/ekphrasis-system.png",
              caption: "System overview from the current full-paper draft: user composition, generated variations, classifier-assisted ranking, and comparative feedback."
            }
          },
          {
            title: "Following a revision",
            bodyHtml: "<p>For the study, we needed to see what feedback a student received before making a change. Study Mode records each composition, the feedback, and the actions that follow. In Analytics Mode we can filter the session timeline and replay the work.</p>",
            figures: [
              {
                src: "/images/ekphrasis-analytics.png",
                caption: "Analytics mode: filtered timelines, event summaries, and artifact inspection support study analysis."
              }
            ]
          },
          {
            title: "Checking the model",
            bodyHtml: "<p>Two tools let us inspect predictions on individual layouts and label new examples for the training set.</p>",
            images: [
              "/images/ekphrasis-test-model.png",
              "/images/ekphrasis-label-data.png"
            ],
            imageColumns: 2
          }
        ]
      },
      {
        title: "What We Learned",
        bodyHtml: "<p>In the pilot reported at CHI 2025, two people with little or no design experience worked on visual harmony and talked through their revisions. One described harmony in terms of how evenly a layout draws attention. The other wondered whether lower contrast might explain it. The same exercise gave them different ways to reason about their choices.</p><p>We used these sessions to refine the interface and plan a controlled study. Our UIST 2026 demo presents Chess, which lets us study how students respond when the AI also makes design decisions.</p>"
      },
      {
        title: "Project Links",
        bodyHtml: "<p><a href=\"https://bobtianqiwei.github.io/website_files/PDF/ekphrasis/ekphrasis_wei_shen.pdf\" target=\"_blank\" class=\"link-in-paragraph\">Presentation slides</a></p><p><a href=\"https://github.com/bobtianqiwei/EKPHRASIS\" target=\"_blank\" class=\"link-in-paragraph\">github.com/bobtianqiwei/EKPHRASIS</a></p>"
      },
      {
        title: "Publications",
        publications: [
          {
            title: "Generating Visual Aids to Help Students Understand Graphic Design with EKPHRASIS",
            href: "https://dl.acm.org/doi/10.1145/3706599.3719807",
            authors: "Bob Tianqi Wei and Shayne Shen, Shm Almeda, Bjoern Hartmann",
            venue: "CHI 2025",
            links: [
              {
                href: "https://doi.org/10.1145/3706599.3719807",
                label: "https://doi.org/10.1145/3706599.3719807"
              },
              {
                href: "https://bobtianqiwei.github.io/website_files/PDF/ekphrasis/chiea25-326.pdf",
                label: "PDF"
              }
            ],
            abstract: "Graphic design relies on complex language that creates significant barriers in design education, especially for students from non-design backgrounds or those with language barriers. Our interview with 11 design educators and professional designers confirmed that this specialized language, characterized by jargon, ambiguous terminology, and underspecified words, operates within insular communities, making it challenging for learners to decode and internalize its meaning. To address this challenge, we developed EKPHRASIS, an interactive educational system powered by a machine-learning model that provides real-time and actionable visual aids to support students' subjective understanding of design language. Preliminary user testing with novice participants suggests that EKPHRASIS enhances intuitive, multi-modal learning and teaching in graphic design. Through EKPHRASIS, we explore the potential for AI technologies to democratize design pedagogy with real-time, context-aware multi-modal learning support."
          },
          {
            title: "EKPHRASIS: Comparative Visual Feedback for Learning Tacit Graphic Design Vocabulary",
            authors: "Bob Tianqi Wei and Shayne Shen, Shm Almeda, Bjoern Hartmann",
            venue: "Full paper",
            status: "IN PROGRESS",
            abstract: "Graphic design critique relies on tacit and ambiguous vocabulary that novices often struggle to translate into concrete visual decisions, especially outside established design communities or across language backgrounds. To better understand this barrier, we interviewed 11 graphic design educators and professionals and identified three recurring linguistic challenges in design critique: jargon, ambiguity, and vagueness. In response, we developed EKPHRASIS, an AI-mediated visual feedback system that helps learners build subjective understanding of graphic design vocabulary through comparative visual aids grounded in their own compositions. Rather than presenting a single ideal answer, the system juxtaposes less aligned and more aligned variations to support interpretation, reflection, and iteration. This paper reports the formative study, describes the system design, and summarizes pilot observations with two novice participants that establish feasibility and motivate a larger controlled study. Together, these elements position comparative visual feedback as a promising interface for learning tacit graphic design vocabulary."
          },
          {
            title: "EKPHRASIS Chess: A Turn-Taking AI Canvas for Graphic Design Concept Learning",
            href: "https://dl.acm.org/doi/10.1145/3830397.3842440",
            authors: "Bob Tianqi Wei and Shayne Shen, Shm Almeda, Dor Abrahamson, Bjoern Hartmann",
            venue: "UIST 2026 demo",
            links: [
              {
                href: "https://doi.org/10.1145/3830397.3842440",
                label: "https://doi.org/10.1145/3830397.3842440"
              }
            ],
            abstract: "Graphic design education often relies on examples and critique to teach abstract visual concepts such as balance and hierarchy. However, novices may struggle to translate these vague concepts into concrete visual actions, especially because the reasoning behind visual decisions is often tacit. We present a demonstration of EKPHRASIS Chess, an interactive design learning system that uses a simplified shared canvas to help learners explore the relationship between visual concepts and compositional changes. A user first places a basic visual element, such as a block, and an AI agent responds by adding another element according to a selected target concept. The system supports three response modes: Help, in which the AI moves the composition toward the concept; Oppose, in which the AI acts as a contrastive opponent that tries to destabilize the target concept while the learner attempts to maintain or recover it; and Random, in which it produces an unrelated alternative. By comparing these contrasting responses, learners can observe how specific changes in position, scale, color, and visual relation affect the expression of an abstract design concept. This demonstration invites attendees to explore how human-AI turn-taking can make tacit design knowledge visible and support reflection, experimentation, and concept learning in graphic design education."
          }
        ]
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/ekphrasis/index.html",
      metaTitle: "EKPHRASIS",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study",
      participationLink: {
        href: "https://forms.gle/rXftURQJgmEpbges5",
        label: "Participate in Our Research"
      }
    },
    design: {
      outputPath: "design/ekphrasis/index.html",
      metaTitle: "EKPHRASIS - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/ekphrasis/index.html",
      metaTitle: "EKPHRASIS - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  }
};
