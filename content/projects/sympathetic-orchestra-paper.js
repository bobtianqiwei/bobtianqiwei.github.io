// content/projects/sympathetic-orchestra-paper.js developed by Bob Tianqi Wei
module.exports = {
  slug: "sympathetic-orchestra-paper",
  content: {
    title: "Sympathetic Orchestra",
    description: "A virtual orchestra that responds to a conductor’s hands, so students can hear how their gestures shape a performance.",
    hero: {
      headline: "A virtual orchestra that responds to a conductor’s hands, so students can hear how their gestures shape a performance.",
      metaLines: [
        "Role: First Author — Formative Study, Interaction Design & System Prototyping",
        "Team: Bob Tianqi Wei, Shm Almeda, Shayne Shen, Ethan Tam, Dor Abrahamson · UC Berkeley",
        "Venues: CHI EA 2026 (Barcelona) · UIST 2024 Demo"
      ],
      image: "/images/Sympathetic-Orchestra-new_1.jpg"
    },
    sections: [
      {
        title: "Practicing Without an Ensemble",
        bodyHtml: "<p>A student can practice cueing the violins along with a recording. The violins will come in at the same moment every time, however the student moves. How can a conductor practicing alone learn to adjust a gesture in response to what they hear?</p>"
      },
      {
        title: "Conducting the Virtual Orchestra",
        bodyHtml: "<p>I developed Sympathetic Orchestra with my collaborators at UC Berkeley. A webcam tracks the conductor’s hands, and the system changes the sound of individual sections as the conductor moves.</p>",
        blocks: [
          {
            title: "Where to cue",
            bodyHtml: "<p>We arranged the instrument groups as they would sit on stage. Two cursors follow the conductor’s hands. Each section shows its response in place, so students can follow an entrance or a change in volume while looking toward the players they are cueing.</p>",
            images: [
              {
                src: "/images/Conducting_-Orchestra-Stage.jpg"
              },
              {
                src: "/images/Sympathetic-Orchestra-layout.jpg"
              }
            ]
          },
          {
            title: "What the hands control",
            bodyHtml: "<p>We chose a small set of gestures that students could connect to changes they hear. They can select a section, shape its expression, control playback, and stop the ensemble.</p>",
            figure: {
              src: "/images/Sympathetic-Orchestra-gestures.png",
              caption: "Gesture states used in the prototype, including expression, section selection, playback, and stop."
            }
          }
        ]
      },
      {
        title: "Study and Findings",
        blocks: [
          {
            bodyHtml: "<p>Interviews with conducting educators and students guided our prototypes. In the CHI 2026 study, seven participants with different levels of musical experience practiced an annotated orchestral excerpt with both a recording and the responsive system. We reviewed session videos and participants’ accounts to understand how they adjusted their gestures.</p>",
            figure: {
              src: "/images/Sympathetic-Orchestra-study-setup.jpg",
              caption: "Study setup used for the comparative practice sessions."
            }
          },
          {
            bodyHtml: "<p>One novice repeated gestures with the recording and imagined how the players might respond. With the virtual orchestra, the same participant began looking ahead to the next entrance and moving their hands toward the section about to play.</p><p>An experienced conductor used the recording to get familiar with the score, then tried bringing different sections forward in successive phrases. The conductor also found it difficult to control several dynamics at once. That exposed a limit of the simple gesture set we had chosen.</p>"
          }
        ]
      },
      {
        title: "Project Links",
        bodyHtml: "<p><a href=\"/works/sympathetic-orchestra/\" class=\"link-in-paragraph\"><strong>Sympathetic Orchestra (beta system page)</strong></a></p><p><a href=\"https://github.com/bobtianqiwei/sympathetic-orchestra\" target=\"_blank\" class=\"link-in-paragraph\"><strong>Open-source repository</strong></a></p>"
      },
      {
        title: "Publications",
        publications: [
          {
            title: "Sympathetic Orchestra: A Responsive Virtual Orchestra for Embodied Interpretive Practice in Conducting",
            authors: "Bob Tianqi Wei, Shm Almeda, Shayne Shen, Ethan Tam, and Dor Abrahamson.",
            venue: "CHI EA 2026, Barcelona",
            links: [
              {
                href: "https://doi.org/10.1145/3772363.3798418",
                label: "10.1145/3772363.3798418"
              },
              {
                href: "/website_files/PDF/other_papers/SympatheticOrchestra_CHI2026.pdf",
                label: "PDF"
              }
            ],
            abstract: "Learning to conduct effectively depends on a tight loop between perception and action, in which students' hand gestures are continuously shaped by audible and situational feedback. However, students often rehearse with static recordings that cannot respond to their physical actions or interpretive intentions. This breaks the feedback needed to develop tacit musical knowledge, such as how timing, cueing, balance, and phrasing are communicated through embodied motion. We present Sympathetic Orchestra, a real time interactive system that maps conducting gestures to dynamically responsive orchestral play, making the consequences of actions immediately perceivable. The system reveals higher engagement and distinct interaction patterns that show how responsive feedback supports the development of tacit musical understanding through embodied practice."
          },
          {
            title: "Demonstration of Sympathetic Orchestra: An Interactive Conducting Education System for Responsive, Tacit Skill Development",
            authors: "Bob Tianqi Wei, Shm Almeda, Ethan Tam, and Dor Abrahamson.",
            venue: "UIST 2024",
            links: [
              {
                href: "https://doi.org/10.1145/3672539.3686783",
                label: "10.1145/3672539.3686783"
              },
              {
                href: "/website_files/PDF/other_papers/DemoSympatheticOrchestra.pdf",
                label: "PDF"
              }
            ],
            abstract: "Students learning musical conducting often practice along to static recordings, which do not provide real-time feedback similar to that of a live orchestra during rehearsals. Novice conductors need better solutions for practicing with feedback that mimics the experience of conducting a live orchestra. We can leverage emergent multimodal and spatial interaction technologies to support a virtual orchestra practice experience that allows students to develop tacit, live-practice knowledge. Through formative interviews with conducting experts and students, we designed and developed a dynamic, multimodal interaction system that targets key goals held by students developing their orchestral conducting skills, and that traditional practicing methods lack support for."
          }
        ]
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/sympathetic-orchestra-paper/index.html",
      metaTitle: "Sympathetic Orchestra Paper",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/sympathetic-orchestra-paper/index.html",
      metaTitle: "Sympathetic Orchestra - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/sympathetic-orchestra-paper/index.html",
      metaTitle: "Sympathetic Orchestra - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  }
};
