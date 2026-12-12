// content/projects/nudge.js developed by Bob Tianqi Wei
const authors = "Bob Tianqi Wei, Ken Browder, Han Lee, Jenn Yu, Chengjie Liu, Hiroshi Ishii";

module.exports = {
  slug: "nudge",
  content: {
    title: "nudge",
    description: "A tabletop device that lets you follow a pianist’s left hand, right hand, or pedals by touch while a player piano plays the entire piece.",
    hero: {
      headline: "Feel the music through someone else’s hands.",
      metaLines: [
        authors,
        "My role: Research and interaction design",
        "MAS.834 Tangible Interfaces · MIT Media Lab · Fall 2026"
      ],
      image: {
        src: "/images/nudge/cover.png",
        alt: "A listener rests a forearm under the angled face of nudge above the piano keyboard.",
        caption: "Listening to Bach on a Yamaha Disklavier. As the piano plays, five small arms press through the fabric against the listener’s forearm."
      }
    },
    sections: [
      {
        bodyHtml: `<p>nudge began with a piano lesson. To show a student how to play a note, the teacher pressed against the student’s hand.</p>
        <p>A player piano can repeat the performance years later. You can hear the note and watch the key go down. <em>What would it take to feel the teacher’s touch again?</em></p>
        <p>We built a device that lets you follow a pianist’s hands and feet by touch. Rest your hand or forearm against the fabric and choose which part of the performance you want to feel.</p>`,
        figure: {
          src: "/images/nudge/prototype.jpg",
          href: "/images/nudge/prototype.jpg",
          alt: "A Disklavier with nudge and a laptop, the fabric surface, the piano roll, and a forearm resting against the device.",
          caption: `(a) The Disklavier, nudge, and a laptop. (b) Five contact points under the fabric. (c) The <a href="/images/nudge/interface.png" target="_blank" rel="noopener" class="link-in-paragraph">piano roll</a> with the right hand selected. (d) A listener feeling the notes on their forearm.`
        }
      },
      {
        title: "Listening by Touch",
        bodyHtml: `<p>Suppose you want to hear how a pianist brings out a melody over a quiet accompaniment. You could mute the left hand, but then you would lose the balance between the two.</p>
        <p>With nudge, you can follow the melody on your arm, switch to the accompaniment, then feel the movement of the pedals. All the while, you hear the two hands playing together.</p>`,
        figure: {
          src: "/images/nudge/overview.png",
          href: "/images/nudge/overview.png",
          alt: "A MIDI recording drives both a player piano and five tactile contacts. The right hand is selected.",
          caption: "The piano and nudge share one MIDI recording. Changing the selection affects only what you feel."
        }
      },
      {
        title: "One Second in Bach’s Aria",
        bodyHtml: `<p>I recorded the Aria from Bach’s <em>Goldberg Variations</em> on the Disklavier. At 2:22, I’m holding a C and an F♯ with my left hand while my right hand plays five ascending notes, A through E.</p>
        <p>Listen once with the right hand selected. You feel the five notes travel across your arm. Loop the phrase and switch to the pedals. This time, just before the E, you feel a single, gradual press.</p>
        <p>That’s when I lift my finger from the F♯. The sustain pedal takes over, and the note keeps ringing.</p>`,
        figure: {
          src: "/images/nudge/aria.png",
          href: "/images/nudge/aria.png",
          alt: "The sustain pedal begins to move as F sharp ends, just before E begins. Five traces below show the motions for the ascending notes.",
          caption: "In the MIDI recording, the pedal begins to move at 142.854 seconds. I release F♯ about 2 milliseconds later and play E another 15 milliseconds after that. Below, the five curves show how nudge translates each keystroke into motion."
        }
      },
      {
        title: "From a Keystroke to a Touch",
        bodyHtml: `<p>The Disklavier records which keys I play, how fast they move, and when I release them. It doesn’t tell us which finger I used. We estimate the fingering from the notes around each keystroke. I can correct it by clicking a note in the piano roll.</p>
        <p>Each finger corresponds to one of five small arms. The faster a key goes down, the faster its arm presses against the fabric. Several arms can move together to play a chord. In pedal mode, the first three arms follow the soft, sostenuto, and sustain pedals.</p>
        <p>We explored a glove and a wrist wrap before moving the mechanism onto the piano. With the open design, you can lift your hand away from nudge and go straight back to the keys.</p>`,
        figure: {
          src: "/images/nudge/mechanism.jpg",
          href: "/images/nudge/mechanism.jpg",
          alt: "Top view of the five servo mounts, a photograph of the assembled mechanism, and a side view of the angled housing.",
          caption: "(a) Five arms and their motor mounts inside the 3D-printed housing. (b) The assembled mechanism with the fabric removed. (c) The angled surface leaves room underneath for a hand or forearm."
        }
      },
      {
        bodyHtml: `<p>Back at the keyboard, I can try the same phrase again. If I wait until I play the E to press the pedal, can I still hear the F♯ underneath it?</p>`
      },
      {
        title: "Publication",
        publications: [
          {
            title: "Nudge: Haptic Exploration of Tacit Knowledge in Piano Performance",
            authors,
            status: "IN PROGRESS",
            abstract: "Learning expressive piano performance involves bodily knowledge that can be difficult to communicate through notation, sound, and verbal instruction alone. In piano lessons, a teacher may demonstrate the quality of a keystroke by pressing against a student's hand. Inspired by this practice, we present Nudge, a system that renders recorded piano performances as dynamic on-body touch cues alongside acoustic playback on a player piano. Nudge maps MIDI note events and pedal data to five independently controlled servo-driven channels. Learners can selectively experience either hand or the pedals while listening to the complete performance, shifting their tactile attention without interrupting the music. We demonstrate this interaction with a recording of the Aria from Bach's Goldberg Variations, tracing how the pianist coordinates a rising melody with the sustain pedal."
          }
        ]
      }
    ]
  },
  views: {
    works: {
      outputPath: "works/nudge/index.html",
      backHref: "/works/",
      backLabel: "ALL WORKS",
      layout: "works-case-study"
    }
  }
};
