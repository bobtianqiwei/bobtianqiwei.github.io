// content/projects/dear___.js developed by Bob Tianqi Wei
module.exports = {
  slug: "dear___",
  content: {
    title: "dear___",
    description: "A private photo album where you can uncover a memory by touch and let it fade from view again.",
    hero: {
      headline: "A private photo album where you can uncover a memory by touch and let it fade from view again.",
      metaLines: [
        "Role: Lead Researcher, Designer & iOS Engineer",
        "Collaborator: Hiroshi Ishii · Tangible Media Group, MIT Media Lab · 2026",
        "Venue: ACM UIST 2026 Demo"
      ]
    },
    sections: [
      {
        title: "Origin",
        bodyHtml: "<p>In April 2026, I learned I was moving to Boston for MIT. My partner and I decided to part ways. The distance and the years ahead were too much to ask of each other.</p><p>In the months that followed, I found myself living inside what Hiroshi Ishii calls TeleAbsence: picking up objects my partner had touched, looking at old photographs, feeling a presence slowly becoming absence.</p><p>I made a private album of 48 photographs from our years together. I covered each person in white and paired the photographs with short letters and songs my partner had sent me. When I opened the album, I could still see the places we had been. I could trace a figure with my finger to see them again. A letter appeared and the music began. After a pause, the white slowly returned.</p><p>I hadn't set out to build an app. I was trying to hold something I didn't yet have words for, talking to someone I loved across time, and through that, to an earlier version of myself.</p><p>I showed it to a close friend once. She watched the figures fade from the photographs, and she cried. So did I.</p><p>I began to wonder what other people might want to revisit in their own time. That was the beginning of dear___.</p><div class=\"project-app-store-cta\"><a href=\"https://apps.apple.com/app/id6784424211\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"project-app-store-button\" aria-label=\"Download dear___ on the App Store\"><svg viewBox=\"0 0 384 512\" aria-hidden=\"true\" class=\"project-app-store-icon\"><path d=\"M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-77.7-19.7C63.3 141.2 4 183.5 4 269.5c0 25.5 4.6 51.6 13.9 78.3 12.4 35.5 57.1 122.5 103.8 121.1 24.4-.6 41.7-17.3 73.5-17.3 30.8 0 46.9 17.3 74.1 17.3 47.1-.7 87.7-79.8 99.5-115.4-63.1-29.7-59.8-83-50.1-84.8zM260.5 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 68.6-34.3z\"></path></svg><span>Download on the App Store</span></a></div>"
      },
      {
        title: "Why the Cover Returns",
        bodyHtml: "<p>I wanted to keep a photograph and still have a choice about when to see the person in it. The cover makes that choice possible each time I open the album. I can stay with the setting, uncover part of a face, or let the image disappear again. In our research we call this interaction <em>ephemeral reveal</em>.</p>",
        video: {
          src: "https://www.youtube.com/embed/14eB58wFWzY?si=X3-3JlwSsG753eYK",
          title: "dear___ demo video",
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        }
      },
      {
        title: "Using the Album",
        bodyHtml: "<div class=\"dear-interaction-flow\"><img src=\"/images/dear-interaction-desktop.png\" loading=\"lazy\" alt=\"Five stages of the dear___ interaction shown across five iPhone screens\" class=\"dear-interaction-desktop-image\"><div class=\"dear-interaction-grid\"><article class=\"dear-interaction-item\"><img src=\"/images/dear-interaction-approach.png\" loading=\"lazy\" alt=\"A covered memory in dear___\" class=\"dear-interaction-mobile-image\"><h3 class=\"dear-interaction-title\">Open a photograph</h3><p class=\"dear-interaction-description\">A white cover hides the people or details you chose. The rest of the scene stays visible.</p></article><article class=\"dear-interaction-item\"><img src=\"/images/dear-interaction-reveal.png\" loading=\"lazy\" alt=\"A person revealing a covered photograph through touch\" class=\"dear-interaction-mobile-image\"><h3 class=\"dear-interaction-title\">Touch to reveal</h3><p class=\"dear-interaction-description\">Move your finger across the cover. As the image appears, you can read the letter and hear the song saved with it.</p></article><article class=\"dear-interaction-item\"><img src=\"/images/dear-interaction-layer.png\" loading=\"lazy\" alt=\"Editing a memory with a photograph, diary, and music\" class=\"dear-interaction-mobile-image\"><h3 class=\"dear-interaction-title\">Edit a memory</h3><p class=\"dear-interaction-description\">Add a date, a letter, or a song. You can redraw the cover by hand.</p></article><article class=\"dear-interaction-item\"><img src=\"/images/dear-interaction-return.png\" loading=\"lazy\" alt=\"The white cover gradually returning over a photograph\" class=\"dear-interaction-mobile-image\"><h3 class=\"dear-interaction-title\">Let the image fade</h3><p class=\"dear-interaction-description\">Lift your finger and wait. The cover slowly returns.</p></article><article class=\"dear-interaction-item\"><img src=\"/images/dear-interaction-share.png\" loading=\"lazy\" alt=\"Choosing which parts of a memory to share\" class=\"dear-interaction-mobile-image\"><h3 class=\"dear-interaction-title\">Choose what to share</h3><p class=\"dear-interaction-description\">Choose how much of the photo to show and whether to include the text and date.</p></article></div></div>"
      },
      {
        title: "Building the iOS App",
        bodyHtml: "<p>I built dear___ in SwiftUI for iOS 17 and later. Vision and Core Image prepare a person mask in the background. People can correct its edges by hand. A SwiftUI Canvas handles both the touch gesture and the gradual return of the cover, with AVFoundation and MusicKit handling audio.</p><p>The album and its media live on the device. I used atomic writes to protect edits and content hashes to avoid duplicating files in ZIP backups. People can opt into private iCloud sync and date reminders. When they share a card or prepare an exhibition submission, they choose which parts of the memory leave the album.</p>"
      },
      {
        title: "Project Links",
        bodyHtml: "<p><a href=\"/works/dear___/privacy/\" class=\"link-in-paragraph\">Privacy Policy</a></p><p><a href=\"/works/dear___/support/\" class=\"link-in-paragraph\">Support</a></p>"
      },
      {
        title: "Publication",
        publications: [
          {
            title: "dear___: Ephemeral Reveal for Interactive Absence in Personal Photo Archives",
            href: "https://dl.acm.org/doi/10.1145/3830397.3842443",
            authors: "Bob Tianqi Wei and Hiroshi Ishii",
            venue: "ACM UIST 2026 Demo",
            links: [
              {
                href: "https://doi.org/10.1145/3830397.3842443",
                label: "https://doi.org/10.1145/3830397.3842443"
              }
            ],
            abstract: "Personal photo archives preserve traces of people, places, and moments, but they often make memory access fast, flat, and fully visible. For emotionally charged memories, immediate visibility may not always be the desired mode of interaction. We present dear___, a mobile memory album that explores ephemeral reveal as an interaction pattern for TeleAbsence. In dear___, users compose personal photos with editable white masks, diary text, music, and temporal metadata. A user can erase the mask through touch to reveal the photograph and its associated layers; after a short interval, the mask gradually returns, making the encounter partial, temporary, and reversible. The system also supports computer-vision-assisted mask generation, manual cover editing, memory notifications, share cards, and consent-aware export. Rather than simulating an absent person, dear___ works with existing traces and lets users decide how presence should briefly appear, fade, and return to absence. This demo contributes a working mobile system and interaction concept for designing absence as an interactive material in personal photo archives."
          }
        ]
      },
      {
        bodyHtml: "<p>We all come to accept the absence of those we have loved, but we can still talk to them across time.</p>"
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/dear___/index.html",
      metaTitle: "dear___",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    },
    design: {
      outputPath: "design/dear___/index.html",
      metaTitle: "dear___ - Design Portfolio",
      backHref: "/design/",
      backLabel: "BACK TO DESIGN",
      layout: "design-case-study",
      eyebrow: "DESIGN PORTFOLIO"
    },
    swe: {
      outputPath: "swe/classic/dear___/index.html",
      metaTitle: "dear___ - Software Engineering Portfolio",
      backHref: "/swe/classic/",
      backLabel: "BACK TO SOFTWARE ENGINEERING",
      layout: "swe-classic-case-study",
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO"
    }
  },
  childPages: [
    {
      slug: "privacy",
      content: {
        title: "dear___ Privacy Policy",
        description: "Privacy Policy for dear___.",
        hero: {
          headline: "",
          metaLines: ["Last updated: June 11, 2026"]
        },
        sections: [
          {
            bodyHtml: "<p>dear___ is a private memory journaling app. This Privacy Policy explains how the app handles your photos, writings, music information, dates, and optional exhibition submissions.</p>"
          },
          {
            title: "1. Local memories",
            bodyHtml: "<p>By default, dear___ stores your memories locally on your device. These memories may include:</p><ul><li>Imported photos</li><li>Masks drawn over photos</li><li>Diary text</li><li>Photo dates and writing dates</li><li>Music titles or music-related notes</li><li>Exported memory cards</li></ul><p>We do not upload these memories to our server by default. We do not sell your data. We do not use your memories for advertising.</p>"
          },
          {
            title: "2. Photos and media access",
            bodyHtml: "<p>dear___ may ask for permission to access photos so you can import images into the app or save exported memory cards. The app uses this access only for features you choose to use.</p>"
          },
          {
            title: "3. Notifications",
            bodyHtml: "<p>dear___ may send optional reminders, such as on this day memories or weekly memory reminders. These notifications are based on your memories and settings. Notification content is designed to avoid showing private photo or diary details on the lock screen.</p><p>You can turn off notifications at any time in the app or in iOS Settings.</p>"
          },
          {
            title: "4. Exhibition submissions",
            bodyHtml: "<p>If you choose to submit memories to a dear___ exhibition, the app may prepare a local submission package as a .zip file. You choose which memories to include, save the .zip file, and manually upload it through a Google Form.</p><p>The package may include selected materials, such as:</p><ul><li>Exported memory cards</li><li>Masked images or cover masks</li><li>Optional original photos</li><li>Diary text</li><li>Date information</li><li>Music information or audio files</li><li>Consent information</li><li>A metadata JSON file describing the submission</li></ul><p>Submission is optional. Before creating the package, you will be shown what materials may be included. Original photos should not be submitted unless you explicitly choose to include them. If you choose to let viewers erase the cover, the package may include both the original photo and its cover mask. If you choose not to include the original photo, the app may include a covered image instead.</p><p>Exhibition submissions may be reviewed, stored, and displayed as part of the dear___ exhibition only according to the permissions you provide in the submission form.</p>"
          },
          {
            title: "5. Third-party services",
            bodyHtml: "<p>If you submit memories through a Google Form, email, or another external service, your submitted materials may also be handled according to that service's privacy policy. If the Google Form asks for contact information, such as your name or email address, that information is provided by you through Google Form.</p><p>If you connect Apple Music, dear___ may store Apple Music song information, such as song IDs, titles, and artist names, as memory metadata. Apple Music search and playback are handled by Apple MusicKit. dear___ does not receive your Apple Music account credentials.</p><p>dear___ does not use advertising SDKs and does not track you across apps or websites.</p>"
          },
          {
            title: "6. iCloud sync",
            bodyHtml: "<p>If you turn on iCloud sync, your album data may be copied to your own iCloud account so it can sync through Apple's services. This sync is controlled by your Apple ID, iCloud settings, and Apple's privacy practices. dear___ does not operate its own iCloud server and does not directly access the contents of your iCloud account.</p>"
          },
          {
            title: "7. In-app purchases",
            bodyHtml: "<p>dear___ may offer optional consumable in-app purchases to support the project. Purchases are processed by Apple. dear___ does not receive your payment card details.</p>"
          },
          {
            title: "8. Data deletion",
            bodyHtml: "<p>You can delete local memories inside the app by deleting the relevant memory or removing the app from your device.</p><p>If you submitted materials to an exhibition and want to request deletion, contact us at <a href=\"mailto:roberttqwei@gmail.com\" class=\"link-in-paragraph\">roberttqwei@gmail.com</a>.</p>"
          },
          {
            title: "9. Changes to this policy",
            bodyHtml: "<p>We may update this Privacy Policy if the app changes. The updated version will be posted on this page with a new Last updated date.</p>"
          },
          {
            title: "10. Contact",
            bodyHtml: "<p>For privacy questions, deletion requests, or support, contact:</p><p><a href=\"mailto:roberttqwei@gmail.com\" class=\"link-in-paragraph\">roberttqwei@gmail.com</a></p>"
          }
        ]
      },
      views: {
        works: {
          outputPath: "works/dear___/privacy/index.html",
          metaTitle: "dear___ - Privacy",
          layout: "plain-text-page"
        }
      }
    },
    {
      slug: "support",
      content: {
        title: "Support",
        description: "Support for dear___.",
        hero: {
          headline: "",
          metaLines: []
        },
        sections: [
          {
            bodyHtml: "<p>For support, questions, feedback, privacy requests, or exhibition submission issues, contact:</p><p><a href=\"mailto:roberttqwei@gmail.com\" class=\"link-in-paragraph\">roberttqwei@gmail.com</a></p>"
          },
          {
            title: "Common questions",
            blocks: [
              {
                title: "Where are my memories stored?",
                bodyHtml: "<p>By default, memories are stored locally on your device.</p>"
              },
              {
                title: "Does dear___ upload my photos or diary text?",
                bodyHtml: "<p>Not by default. Your memories are only shared if you choose to export them or submit them to an exhibition.</p>"
              },
              {
                title: "How do I delete a memory?",
                bodyHtml: "<p>Open the memory in the app and delete it from your local library. You can also remove all local app data by deleting the app from your device.</p>"
              },
              {
                title: "How do exhibition submissions work?",
                bodyHtml: "<p>If you choose to submit to an exhibition, dear___ may create a .zip submission package containing selected memory materials. You choose which memories and materials to include, save the .zip file, and manually upload it through the Google Form.</p>"
              },
              {
                title: "How does iCloud sync work?",
                bodyHtml: "<p>If you turn on iCloud sync, your album data may sync through your own iCloud account. You can turn this off in the app settings.</p>"
              },
              {
                title: "How do support purchases work?",
                bodyHtml: "<p>Optional support purchases are processed by Apple. dear___ does not receive your payment card details.</p>"
              },
              {
                title: "How do I request removal of an exhibition submission?",
                bodyHtml: "<p>Email <a href=\"mailto:roberttqwei@gmail.com\" class=\"link-in-paragraph\">roberttqwei@gmail.com</a> with the submission information you want removed.</p>"
              },
              {
                title: "How do I turn off notifications?",
                bodyHtml: "<p>You can turn off memory reminders in the app settings or disable notifications for dear___ in iOS Settings.</p>"
              }
            ]
          }
        ]
      },
      views: {
        works: {
          outputPath: "works/dear___/support/index.html",
          metaTitle: "dear___ - Support",
          layout: "plain-text-page"
        }
      }
    }
  ]
};
