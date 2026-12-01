// Media slots for the redesigned pages. Each slot starts as a Higgsfield placeholder
// (the brief below is the prompt to run). When the visual exists, add `src` (and
// `poster` for video) and the page shows the media instead of the placeholder.
//
// Rules for generated visuals: atmospheric or conceptual only. No real buildings,
// no real people, no readable text, no logos. Real communities keep real photos,
// and no 3D render appears on a public page.

export type Slot = {
  medium: string;
  ratio: string;
  subject?: string;
  brief: string;
  kind: "still" | "video";
  src?: string;
  poster?: string;
  alt?: string;
};

export const slots = {
  "HF-01": {
    kind: "video",
    medium: "Hero film · Video loop, 8–10 s",
    ratio: "21:9",
    subject: "The studio at blue hour",
    brief:
      "Slow push-in across a quiet desk at blue hour. Three monitors show abstract routing lines, a phone lights up with an incoming call, a window behind holds soft river-town lights. Cool ambient light with one warm lamp. No readable text, no faces, no logos, no real buildings.",
    src: "/films/hf-01.mp4",
    poster: "/films/hf-01.jpg",
    alt: "A hand writes \"What if it ran itself\" in a notebook, a developer codes late at night, and a glowing strand of DNA resolves into the ACP Designs logo.",
  },
  "HF-02": {
    kind: "still",
    medium: "Still",
    ratio: "4:5",
    brief:
      "A leasing office after hours. A desk phone glows and a thin line of light runs from it across the room to one lit doorway. Shallow focus, no text, no people.",
    src: "/films/hf-02.jpg",
    alt: "A quiet dark leasing office after hours with a matte-black desk phone and a thin line of light running across the floor to a cracked doorway glowing warm amber.",
  },
  "HF-03": {
    kind: "still",
    medium: "Still",
    ratio: "4:5",
    brief:
      "A laptop and a phone seen edge-on on a dark desk, screens lighting a hand about to press a key. Interfaces abstract and unreadable.",
    src: "/films/hf-03.jpg",
    alt: "A matte-black laptop and smartphone seen edge-on on a dark walnut desk, their soft screen glow lighting a hand poised above a key.",
  },
  "HF-04": {
    kind: "still",
    medium: "Still",
    ratio: "4:5",
    brief:
      "A dusk aerial of an invented river-town street grid drawn as glowing lines, with six separate points of light. Abstract, not a real map.",
    src: "/films/hf-04.jpg",
    alt: "A dusk aerial view of an abstract river-town street grid drawn in fine silver-white lines with warm amber points of light.",
  },
  "HF-05": {
    kind: "still",
    medium: "Still",
    ratio: "4:5",
    brief:
      "One simple building as a glowing wireframe on a dark ground plane, dimension lines fading into fog. Conceptual, not a real project or render.",
    src: "/films/hf-05.jpg",
    alt: "A minimalist house rendered as a glowing bone-white wireframe on a dark ground plane with dimension lines fading into fog.",
  },
  "HF-06": {
    kind: "video",
    medium: "Video loop, 6 s",
    ratio: "4:5",
    subject: "A call becomes a work order",
    brief:
      "A sound wave made of light crosses a dark room and settles into a neat stack of paper cards on a desk. Abstract, slow, no text, no people.",
    src: "/films/hf-06.mp4",
    poster: "/films/hf-06.jpg",
    alt: "A wave of light crosses a dark room and settles into a neat stack of paper cards on a desk.",
  },
  "HF-07": {
    kind: "still",
    medium: "Still",
    ratio: "3:1",
    brief:
      "A long dark hallway of identical doors at night, one thin line of light running along the floor past every door. Wide, quiet, no people, no text.",
    src: "/films/hf-07.jpg",
    alt: "A long dark hallway of identical wooden doors at night with one thin line of light running down the center of the floor toward a distant threshold.",
  },
  "HF-08": {
    kind: "still",
    medium: "Still",
    ratio: "3:1",
    brief:
      "A row of dark glass slabs of different sizes standing on a desk like a phone, a laptop and a monitor, each catching one edge of light. Abstract, no interfaces, no logos.",
    src: "/films/hf-08.jpg",
    alt: "Three dark smoked-glass slabs of graduated phone, laptop, and monitor proportions standing side by side on a dark desk, each catching a thin edge of light.",
  },
  "HF-09": {
    kind: "still",
    medium: "Still",
    ratio: "3:1",
    brief:
      "Six separate lanes of light running side by side across dark ground toward a horizon, never crossing. Abstract, no map, no text.",
    src: "/films/hf-09.jpg",
    alt: "Six separate parallel lanes of cool-white and warm-amber light running across a dark slate ground toward a quiet horizon.",
  },
  "HF-10": {
    kind: "still",
    medium: "Still",
    ratio: "3:1",
    brief:
      "A drafting table in the dark with a glowing wireframe volume hovering just above the paper. Conceptual, not a real project or render.",
    src: "/films/hf-10.jpg",
    alt: "A dark drafting table with a sheet of cream paper and a glowing geometric wireframe volume hovering just above it.",
  },
  "HF-11": {
    kind: "video",
    medium: "Case film · Video loop, 8–10 s",
    ratio: "21:9",
    subject: "The line that never sleeps",
    brief:
      "Night, an empty leasing desk. A desk phone lights up and a soft waveform of light rises from it and drifts across the room, passing a wall clock and a window with rain. Slow, calm, no people, no readable text, no real building.",
    src: "/films/hf-11.mp4",
    poster: "/films/hf-11.jpg",
    alt: "An empty leasing desk at night: a phone lights up and a ribbon of light drifts past a wall clock and a rain-streaked window.",
  },
  "HF-12": {
    kind: "still",
    medium: "Still",
    ratio: "4:5",
    subject: "The answers sheet",
    brief:
      "A single sheet of ruled paper lit from above on a dark desk, its rows lifting off as thin threads of light toward a headset. Abstract, no readable writing.",
    src: "/films/hf-12.jpg",
    alt: "A single sheet of ruled paper lit from above on a dark desk, with fine threads of light lifting off its lines toward a matte-black headset.",
  },
  "HF-13": {
    kind: "video",
    medium: "Systems film · Video loop, 8–10 s",
    ratio: "21:9",
    subject: "Eight lines, one switchboard",
    brief:
      "Eight thin lines of light travel across a dark table from different edges and meet at one small lit console in the center, pause, then continue outward. Top-down, slow, abstract. No text, no screens, no people.",
    src: "/films/hf-13.mp4",
    poster: "/films/hf-13.jpg",
    alt: "Thin lines of light cross a dark table from every edge and meet at one small lit console in the center.",
  },
  "HF-14": {
    kind: "still",
    medium: "Still",
    ratio: "1:1",
    brief:
      "One worn paper notebook open on a dark desk, four different desk lamps from four directions all lighting the same page. No readable writing.",
    src: "/films/hf-14.jpg",
    alt: "A worn cloth-bound notebook lying open at the center of a dark walnut desk, lit from all four corners by four architect desk lamps.",
  },
  "HF-20": {
    kind: "still",
    medium: "Still",
    ratio: "3:1",
    subject: "A first small automation at dawn",
    brief:
      "First light across a plain desk by a window. A phone rests face-down beside one small lamp, its edge just beginning to glow as a single thin line of light leaves it and runs across the wood. Quiet, patient, shallow focus. No readable text, no people, no logos.",
    src: "/films/hf-20.jpg",
    alt: "First light across a dark wooden desk by a window, with a face-down phone beside a small lamp and a single thin golden line of light leaving its edge.",
  },
  "HF-21": {
    kind: "still",
    medium: "Still",
    ratio: "3:1",
    subject: "A workbench of parts laid out in order",
    brief:
      "An overhead view of a dark workbench with small parts set out left to right in a neat line: connectors, a switch, a card, a tiny circuit board, each on its own spot with a thin guide line between them. Calm, ordered, shallow focus. No readable text, no people, no logos, no real products.",
    src: "/films/hf-21.jpg",
    alt: "An overhead view of a dark slate workbench with brass connectors, a black toggle switch, a blank cream card, a small circuit board, and a glass prism arranged along one thin white guide line.",
  },
  "HF-22": {
    kind: "still",
    medium: "Still",
    ratio: "3:1",
    subject: "A ledger and a clock in low light",
    brief:
      "A closed ledger and a small desk clock on a dark wooden desk, lit by one low warm lamp, shallow focus, a little dust in the air. No readable text, no people, no logos.",
    src: "/films/hf-22.jpg",
    alt: "A closed charcoal-linen ledger beside a small matte-black and brushed-brass desk clock on a dark wooden desk in low warm lamplight.",
  },
  "HF-23": {
    kind: "still",
    medium: "Still",
    ratio: "3:1",
    subject: "A worn field notebook open on a desk",
    brief:
      "A worn field notebook lying open on a dark desk beside a pencil, pages filled with loose handwriting that cannot be read, one low warm lamp, shallow focus. No readable text, no people, no logos.",
    src: "/films/hf-23.jpg",
    alt: "A worn leather-bound field notebook lying open on a dark wooden desk beside a matte-black pencil under warm side lamplight.",
  },
  "HF-30": {
    kind: "still",
    medium: "Still",
    ratio: "16:10",
    brief:
      "A translucent anatomical figure made of thin light lines, rotating slowly in a dark room. Faint particles drift in the beam of a single overhead light.",
    src: "/films/hf-30.jpg",
    alt: "A translucent anatomical torso formed from thin glowing white light lines suspended in a dark room beneath a single dusty overhead beam.",
  },
  "HF-31": {
    kind: "still",
    medium: "Still",
    ratio: "16:10",
    brief:
      "A dark bedroom desk seen from above, the whole scene lit in deep monochrome red, a lone monitor glowing as a soft red rectangle in the dark.",
    src: "/films/hf-31.jpg",
    alt: "An overhead view of a minimal dark wooden desk lit in deep monochrome red with a lone monitor glowing as a smooth red rectangle.",
  },
  "HF-32": {
    kind: "still",
    medium: "Still",
    ratio: "16:10",
    brief:
      "A phone propped on a quiet kitchen counter at first light, its screen an abstract soft glow, steam rising from a cup beside it. No readable text.",
    src: "/films/hf-32.jpg",
    alt: "A matte-black phone propped upright with a soft ambient glow beside a steaming dark ceramic mug on a stone kitchen counter at dawn.",
  },
  "HF-33": {
    kind: "still",
    medium: "Still",
    ratio: "16:10",
    brief:
      "Playing cards fanned on dark green-black felt under a narrow pool of light, a few chips stacked at the edge. Cards show no readable faces.",
    src: "/films/hf-33.jpg",
    alt: "Face-down dark geometric playing cards fanned across deep green-black felt beside two small stacks of clay chips under a narrow pool of light.",
  },
  "HF-34": {
    kind: "still",
    medium: "Still",
    ratio: "16:10",
    brief:
      "A game controller on a dark desk with thin light lines running from its buttons across the table to a glowing keyboard silhouette, a quiet signal path.",
    src: "/films/hf-34.jpg",
    alt: "A matte-black game controller on a dark wooden desk with three thin ice-blue light lines running from its buttons across the table to a backlit mechanical keyboard.",
  },
  "HF-35": {
    kind: "still",
    medium: "Still",
    ratio: "16:10",
    brief:
      "A bare, sunlit room on move-in day: an open cardboard box, a single plant, long window light across the floor. No real building, no people, no signage.",
    src: "/films/hf-35.jpg",
    alt: "A bare dark-toned room on move-in day with long golden window sunlight falling across an open plain cardboard box and a potted rubber plant.",
  },
  "HF-36": {
    kind: "still",
    medium: "Still",
    ratio: "16:10",
    brief:
      "Abstract floor-plan outlines drawn in thin light lines on a dark ground, a few shapes sliding and aligning into one fitted layout. No text.",
    src: "/films/hf-36.jpg",
    alt: "Top-down glowing floor-plan outlines on a matte obsidian ground, with geometric room modules sliding and aligning into a fitted layout.",
  },
} satisfies Record<string, Slot>;

export type SlotId = keyof typeof slots;
