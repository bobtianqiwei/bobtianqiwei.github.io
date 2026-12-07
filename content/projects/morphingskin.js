// content/projects/morphingskin.js developed by Bob Tianqi Wei
module.exports = {
  slug: "morphingskin",
  content: {
    title: "MorphingSkin",
    description: "A stretchable hydraulic skin that can change shape, exert force, redirect light, and shift its center of gravity.",
    hero: {
      headline: "A stretchable hydraulic skin that can change shape, exert force, redirect light, and shift its center of gravity.",
      metaLines: [
        "Role: Co-Author (3rd Author) — Structural Design & Application Prototyping",
        "Lab: Morphing Matter Lab, UC Berkeley · 2024–2025",
        "Recognition: ACM UIST 2025 Best Paper Award"
      ],
      video: {
        youtubeId: "p1xUDjtR8d4",
        title: "MorphingSkin UIST2025 video figure",
        caption: "Video"
      }
    },
    sections: [
      {
        figure: {
          src: "/images/Figure-1.jpg",
          caption: "MorphingSkin is a soft, skin-like interface that changes shape, weight, light, and force for future wearables and robotics."
        },
        title: "Overview",
        bodyHtml: "<p>A soft actuator can fit around a wrist or a robot finger, but the pump that drives it often takes up much more space. We built thin electroosmotic pumps into the skin itself. Each pump moves fluid between a reservoir and an output chamber, allowing several parts of the same sheet to move independently.</p><p>At the Morphing Matter Lab, I led the design of the layer stack and enclosure, developed assembly fixtures, and prototyped applications. I also wrote the design space and applications sections of the paper.</p>"
      },
      {
        title: "System Architecture",
        blocks: [
          {
            bodyHtml: "<p>The diagram shows the four layers of a device. All four can bend with the surface beneath them.</p><ul><li><strong>EOP Layer (Center)</strong>: Electrically driven core that pumps working fluid when voltage is applied.</li><li><strong>Output Layer (Pink)</strong>: Active surface that inflates, moves, or changes geometry.</li><li><strong>Reservoir Layer (Blue)</strong>: Compliant chamber storing working fluid.</li><li><strong>Connection Layer</strong>: Micro-channels routing fluid between layers.</li></ul>",
            figure: {
              src: "/images/structure-composition.png"
            }
          },
          {
            title: "Fluid Flow Configurations",
            bodyHtml: "<p>In the collinear configuration, the layers sit directly above one another. The two coplanar layouts place the output and reservoir on the same face or on opposite faces.</p>"
          }
        ]
      },
      {
        figure: {
          src: "/images/Multimodal-Interaction-Design-Space.jpg"
        },
        title: "What the Skin Can Do",
        bodyHtml: "<p>Moving fluid into a chamber can push against a surface. Drawing it back can create suction. The geometry of the chamber determines whether the skin bends, opens a cut pattern, or forms a lens that redirects light. Moving fluid between chambers also shifts the device’s center of gravity.</p>"
      },
      {
        title: "Applications",
        blocks: [
          {
            title: "Adaptive Robot Gripper Skin",
            bodyHtml: "<p>Four actuators on each finger let the gripper cradle fragile objects, use suction on smooth surfaces, or make firmer contact with heavier objects.</p>",
            figure: {
              src: "/images/application-gripper.jpg"
            }
          },
          {
            title: "Desktop Companion Robot",
            bodyHtml: "<p>The robot’s outer shell changes how it appears to behave. Slow inflation looks like breathing. A sudden contraction makes the robot appear startled. It can also roll and play with nearby objects.</p>",
            figure: {
              src: "/images/application-robots.jpg"
            }
          },
          {
            title: "Multimodal Wearable Wristband",
            bodyHtml: "<p>The wristband combines pressure patterns, visible changes in the fluid chambers, and embedded sensors. We explored how these cues could support yoga, meditation, and cycling.</p>",
            figure: {
              src: "/images/application-glove.jpg"
            }
          },
          {
            title: "Interactive Magic Page",
            bodyHtml: "<p>A flexible insert adds movement and shifting highlights to an anatomy illustration as the reader looks at the page.</p>",
            figure: {
              src: "/images/application-book.jpg"
            }
          },
          {
            title: "Dynamic Light-Shaping Lampshade",
            bodyHtml: "<p>Inflatable lenses around a light source change the projected pattern. We also explored how a moving diffuser and a cut surface could change the texture of the light.</p>",
            figure: {
              src: "/images/application-lamp.jpg"
            }
          }
        ]
      },
      {
        title: "Fabrication, Hardware & Evaluation",
        blocks: [
          {
            title: "Fabrication",
            bodyHtml: "<p>We assembled the flexible electrodes, coated the pump layer with silicone and VHB tape, and bonded the elastic shells. We then filled the sealed chambers with working fluid.</p><div class=\"_3-columns w-row\"><div class=\"w-col w-col-4\"><figure class=\"project-inline-figure\"><img src=\"/images/fab1.jpg\" loading=\"lazy\" alt=\"(a-c) Assembling the flexible EOP circuit. (d) Cross-section photography of the coated EOP layer. (e) Cross-section illustration of a single layer of EOP electrode.\" class=\"image-100\"><figcaption class=\"image-description\">(a-c) Assembling the flexible EOP circuit. (d) Cross-section photography of the coated EOP layer. (e) Cross-section illustration of a single layer of EOP electrode.</figcaption></figure><figure class=\"project-inline-figure\"><img src=\"/images/fab2.jpg\" loading=\"lazy\" alt=\"Coating the EOP layer with (a-f) silicone material and (g-i) VHB tape.\" class=\"image-100\"><figcaption class=\"image-description\">Coating the EOP layer with (a-f) silicone material and (g-i) VHB tape.</figcaption></figure></div><div class=\"w-col w-col-4\"><figure class=\"project-inline-figure\"><img src=\"/images/fab3.1.jpg\" loading=\"lazy\" alt=\"Design and fabrication of the elastic shells.\" class=\"image-100\"><figcaption class=\"image-description\">Design and fabrication of the elastic shells.</figcaption></figure><figure class=\"project-inline-figure\"><img src=\"/images/fab3.2.jpg\" loading=\"lazy\" alt=\"Bonding of the elastic shells.\" class=\"image-100\"><figcaption class=\"image-description\">Bonding of the elastic shells.</figcaption></figure></div><div class=\"w-col w-col-4\"><figure class=\"project-inline-figure\"><img src=\"/images/fab4.jpg\" loading=\"lazy\" alt=\"Injecting working fluid and demonstrating bending, twisting, and stretching of the assembled device.\" class=\"image-100\"><figcaption class=\"image-description\">Injecting working fluid and demonstrating bending, twisting, and stretching of the assembled device.</figcaption></figure><p class=\"big-title-3\"><strong>Untethered Driving System</strong></p><p>A portable controller drives up to 16 outputs independently.</p><figure class=\"project-inline-figure\"><img src=\"/images/hardware.jpg\" loading=\"lazy\" alt=\"Driving hardware system that contains 16 programmable output ports with pre-set output voltages ranging from 150V to 250V, enabling untethered operation of MorphingSkin devices.\" class=\"image-100\"><figcaption class=\"image-description\">Driving hardware system that contains 16 programmable output ports with pre-set output voltages ranging from 150V to 250V, enabling untethered operation of MorphingSkin devices.</figcaption></figure></div></div>"
          },
          {
            title: "Technical Evaluation",
            bodyHtml: "<p>We measured flow with the outlet open and pressure with the outlet blocked. We also measured power use and heat, tested durability over time, and stretched samples until they failed.</p><div class=\"_3-columns w-row\"><div class=\"w-col w-col-4\"><figure class=\"project-inline-figure\"><img src=\"/images/technical-evaluation-1.jpg\" loading=\"lazy\" alt=\"The open flow rate and the blocked pressure of the EOP device.\" class=\"image-100\"><figcaption class=\"image-description\">The open flow rate and the blocked pressure of the EOP device.</figcaption></figure></div><div class=\"w-col w-col-4\"><figure class=\"project-inline-figure\"><img src=\"/images/technical-evaluation-2.jpg\" loading=\"lazy\" alt=\"The power consumption, heat generation, and durability of a typical and simple MorphingSkin test device.\" class=\"image-100\"><figcaption class=\"image-description\">The power consumption, heat generation, and durability of a typical and simple MorphingSkin test device.</figcaption></figure></div><div class=\"w-col w-col-4\"><figure class=\"project-inline-figure\"><img src=\"/images/technical-evaluation-3.jpg\" loading=\"lazy\" alt=\"The stretchability and the failure test of a typical MorphingSkin test device.\" class=\"image-100\"><figcaption class=\"image-description\">The stretchability and the failure test of a typical MorphingSkin test device.</figcaption></figure></div></div><div class=\"_2-columns w-row\"><div class=\"w-col w-col-6\"><img src=\"/images/morphingskin-group-pic.jpg\" loading=\"lazy\" alt=\"\" class=\"image-100\"></div><div class=\"w-col w-col-6\"><img src=\"/images/MorphingSkin-Award.jpg\" loading=\"lazy\" alt=\"\" class=\"image-100\"></div></div>"
          }
        ]
      },
      {
        title: "Publication",
        publications: [
          {
            title: "MorphingSkin: A skin-like platform that integrates multimodal hydraulic actuators based on flexible electroosmotic pumps",
            href: "https://dl.acm.org/doi/10.1145/3746059.3747685",
            authors: "Tianyu Yu, Peisheng He, Bob Tianqi Wei, Chenyuheng Wang, Xueqing Li, Xuezhu Wang, Yao Lu, Wei Yue, Megan Teng, Zihan Wang, Liwei Lin, Haipeng Mi, Qi Lu, Lining Yao",
            venue: "ACM UIST 2025",
            bestPaper: true,
            links: [
              {
                href: "https://doi.org/10.1145/3746059.3747685",
                label: "https://doi.org/10.1145/3746059.3747685"
              },
              {
                href: "https://bobtianqiwei.github.io/website_files/PDF/other_papers/MprphingSkin.pdf",
                label: "PDF"
              }
            ],
            abstract: "Interactive surfaces have garnered significant attention in Human-Computer Interaction, with fluid-driven actuators being a promising actuation technology due to their flexible form factors and multimodal interactivities. However, traditional fluid-driven systems typically rely on bulky and noisy electromechanical hardware, limiting their portability and practicality. In this work, we present MorphingSkin, a skin-like platform that integrates multiple, multimodal hydraulic actuators using flexible EOPs as lightweight and self-contained fluidic actuators. We introduce the architecture of MorphingSkin and its versatile design space for multimodal actuation in force, shape, and optical domains, and demonstrate interactive and robotic applications that integrate multiple actuators working collectively within a single MorphingSkin device."
          }
        ]
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/morphingskin/index.html",
      metaTitle: "MorphingSkin",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/morphingskin/index.html",
      metaTitle: "MorphingSkin - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    }
  }
};
