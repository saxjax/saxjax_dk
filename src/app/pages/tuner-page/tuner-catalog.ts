/**
 * saxjax tuner — what the website shows.
 *
 * Only list what is in the current App Store version (3.14), plus features
 * explicitly marked `comingSoon` (merged in the app, not yet released).
 * `newIn` shows a "New in x" badge.
 * Drill texts follow the app's own pedagogy catalog
 * (saxjaxTuner: ExercisePedagogyCatalog+CoreContent.swift).
 * Never use the word "chord" for BLEND. Never show a price (the App Store controls it).
 */

export type DrillStatus = 'verified' | 'experimental'

export interface Shot {
  src: string
  alt: string
  caption: string
}

export interface Drill {
  id: string
  name: string
  icon: string
  /** One line shown on the card. */
  oneLiner: string
  status: DrillStatus
  /** Shown only in the detail panel. */
  builds: string
  steps: string[]
  listenFor: string[]
  mastered: string
  shot?: Shot
}

export interface Example {
  ask: string
  result: string
}

export interface Feature {
  id: string
  name: string
  icon: string
  oneLiner: string
  /** Shown only in the detail panel. */
  details: string[]
  examples?: Example[]
  comingSoon?: boolean
  newIn?: string
  shot?: Shot
}

const IMG = 'assets/images/app-313'

export const SHOTS = {
  tuner: {
    src: `${IMG}/tuner.jpg`,
    alt: 'Tuner screen with twelve note lanes showing live pitch traces',
    caption: 'See every note you play: live pitch lanes, big enough to read from the stand.',
  },
  drills: {
    src: `${IMG}/drills.jpg`,
    alt: 'Drill overview with HUNT, SNIPE, DRIFT, SWELL, BRIDGE, BLEND, SPRINT and WAVE',
    caption: '8 drills that listen to you.',
  },
  blend: {
    src: `${IMG}/blend.jpg`,
    alt: 'BLEND drill asking for the major 6th above a drone, with an in-tune meter',
    caption: 'BLEND: find the pure interval against a drone.',
  },
  quickTune: {
    src: `${IMG}/quick-tune.jpg`,
    alt: 'Quick Tune with a large note name, a needle, and drone controls for just or equal tuning',
    caption: 'Quick Tune with a drone: hear the interval lock in, just or equal.',
  },
  stats: {
    src: `${IMG}/stats.jpg`,
    alt: 'Analytics with streak, practice time, weekly chart and accuracy trend',
    caption: 'Streaks, practice time and accuracy trends.',
  },
  coach: {
    src: `${IMG}/coach.jpg`,
    alt: 'Practice coach pointing out a note that tends to be flat',
    caption: 'Your practice coach finds your sharp and flat notes.',
  },
} satisfies Record<string, Shot>

export const GALLERY: Shot[] = [SHOTS.tuner, SHOTS.drills, SHOTS.blend, SHOTS.quickTune, SHOTS.stats, SHOTS.coach]

// ── Drills: the 8 in the app, in app order ───────────────

export const DRILLS: Drill[] = [
  {
    id: 'hunt',
    name: 'HUNT',
    icon: '🔍',
    oneLiner: 'Find the pitch by ear.',
    status: 'verified',
    builds:
      'Ear-led pitch recognition. The app plays a mystery tone with all note names hidden. You find it and match it on your instrument.',
    steps: [
      'A random target tone plays. All note labels are hidden.',
      'Play the note you think matches.',
      'The lane shows whether you found it.',
      'Find all targets (4–12, adapted to your level) in as few attempts as possible.',
    ],
    listenFor: [
      'The pitch centre of the tone before you play.',
      'How close your first attempt is.',
      'How far you miss: a semitone, or more?',
    ],
    mastered: 'Your first attempt matches the mystery tone every time.',
  },
  {
    id: 'snipe',
    name: 'SNIPE',
    icon: '🎯',
    oneLiner: 'Hit the note in tune from the first attack.',
    status: 'experimental',
    builds: 'Clean entrances: each note starts in tune instead of scooping or falling into the pitch.',
    steps: [
      'Pick a target note (it defaults to your weakest). Tap Hear it for a reference.',
      'Play a short, separate entrance of about half a second, then stop.',
      'Repeat for 8 entrances. Only the first ~150 ms of each one is scored.',
      'Each entrance gets a verdict: clean, scooped, fell in, or landed sharp/flat.',
    ],
    listenFor: [
      'Whether the very first instant of sound is centred.',
      'Correcting after the note has started, instead of hearing it first.',
      'Consistency across repeated entrances.',
    ],
    mastered: 'Every entrance lands dead-centre, with no scoop, even when exposed.',
  },
  {
    id: 'drift',
    name: 'DRIFT',
    icon: '🌊',
    oneLiner: 'Hold long tones steady.',
    status: 'experimental',
    builds: 'Steady long tones: one note at one dynamic without sagging flat or creeping sharp.',
    steps: [
      'Choose a hold length: 8, 12 or 16 seconds.',
      'After the countdown, hold any note at a steady dynamic until the bar runs out.',
      'The attack is ignored; the rest is scored for drift, spread and centre.',
      'Do 3 holds. The round tells you your drift tendency.',
    ],
    listenFor: [
      'Pitch sagging as the air runs out.',
      'Pitch creeping sharp as the embouchure tightens.',
      'Small wobbles from uneven air.',
    ],
    mastered: 'The end of a long tone is exactly where the start was.',
  },
  {
    id: 'swell',
    name: 'SWELL',
    icon: '🎚️',
    oneLiner: 'Stay in tune through pp–ff–pp.',
    status: 'experimental',
    builds: 'Shows how your pitch moves when your volume moves: one note from pianissimo to fortissimo and back.',
    steps: [
      'Pick a note and tune it.',
      'After the 3-2-1, grow from pp to ff by the middle of the hairpin.',
      'Fade back to pp by the end. The trace gets thicker as you get louder.',
      'The verdict tells you whether loud goes sharp or flat, and by how many cents.',
    ],
    listenFor: [
      'Pitch rising as you push air at forte.',
      'Pitch sagging or pinching at pianissimo.',
      'Tone colour staying centred through the swell.',
    ],
    mastered: 'A swell changes only the volume: a flat line that only changes thickness.',
  },
  {
    id: 'bridge',
    name: 'BRIDGE',
    icon: '🌉',
    oneLiner: 'Land intervals in tune.',
    status: 'experimental',
    builds: 'Clean interval handoffs: alternate between your two problem notes and land each one in tune.',
    steps: [
      'Your biggest problem interval is shown as two note lanes side by side.',
      'Play the two notes alternately, in tune.',
      'Each clean hold adds a cable to the bridge.',
      'Build 8 cables with fewer than 3 cracks to succeed.',
    ],
    listenFor: [
      'Each note landing in tune right after the switch.',
      'Any pitch gap between the two notes.',
      'The interval sounding connected, not like two separate events.',
    ],
    mastered: '8 clean cables: a crack-free bridge.',
  },
  {
    id: 'blend',
    name: 'BLEND',
    icon: '🎼',
    oneLiner: 'Tune intervals against a just-intonation drone.',
    status: 'experimental',
    builds:
      'Pure intervals: play against a drone and place each note where it rings pure, not where an equal-tempered tuner says.',
    steps: [
      'Choose a root. The drone plays it.',
      'You are asked for an interval above it, such as a major 3rd or 6th.',
      'Adjust until the beats disappear. The meter is centred on pure and marks where equal temperament sits.',
      'Hold it pure to fill the ring. Your score is where your ear landed first.',
    ],
    listenFor: [
      'Beats against the drone: slower beats mean closer to pure.',
      'Major 3rds that sound bright and restless need to come down.',
      'Minor 3rds that sound dark need to come up.',
    ],
    mastered: 'Every interval lands pure on the first try.',
    shot: SHOTS.blend,
  },
  {
    id: 'sprint',
    name: 'SPRINT',
    icon: '⚡',
    oneLiner: 'Reset fast after a wrong note.',
    status: 'experimental',
    builds: 'Fast pitch reset between different target notes, under time pressure.',
    steps: [
      'Tap Start: five targets from your problem notes appear one at a time.',
      'Each target has a 5-second bar that drains in real time.',
      'Get in tune before the bar empties to score the round.',
      'The next target appears automatically. Aim for all 5.',
    ],
    listenFor: [
      'How quickly you centre on each new note.',
      'Overshooting or undershooting the first instant.',
      'Accuracy under time pressure versus untimed playing.',
    ],
    mastered: 'All 5 targets hit with time to spare.',
  },
  {
    id: 'wave',
    name: 'WAVE',
    icon: '〰️',
    oneLiner: 'Even, centred vibrato.',
    status: 'experimental',
    builds: 'Vibrato control: match a target vibrato curve in both depth and speed.',
    steps: [
      'A target wave is drawn across the lane.',
      'Set the target depth and speed with the sliders.',
      'Shape your vibrato to match the curve in cents and in Hz.',
      'Reach 80%+ on the wave-match score to succeed.',
    ],
    listenFor: [
      'Depth: too wide or too narrow?',
      'Speed: too fast or too slow?',
      'Evenness: are some cycles bigger than others?',
    ],
    mastered: 'Smooth vibrato that follows the target wave exactly.',
  },
]

// ── Features ──────────────────────────────────────────────────────

export const FEATURES: Feature[] = [
  {
    id: 'quick-tune',
    name: 'Quick Tune',
    icon: '⚡',
    oneLiner: 'Tune up in seconds. Lock in with a drone.',
    details: [
      'A big, clear tuning view for the seconds before rehearsal.',
      'Turn on the drone and hear the interval lock in. Switch between just and equal.',
      'Tip: use headphones so the mic hears you, not the drone.',
    ],
    shot: SHOTS.quickTune,
  },
  {
    id: 'range-temperament',
    name: 'Play. Score. Repeat.',
    icon: '🎮',
    oneLiner: 'Drills that listen, give you points, and keep you playing.',
    details: [
      'Every drill listens to you play and scores you right away. Short rounds, real points, more time with your instrument.',
      'Drills follow your instrument range and your chosen temperament.',
    ],
    shot: SHOTS.drills,
  },
  {
    id: 'pitch',
    name: 'Pitch you can trust',
    icon: '🎯',
    oneLiner: 'Steadier needle. Lets go the instant you stop.',
    newIn: '3.14',
    details: [
      'YIN is now the default detector, rebuilt from the ground up for steadier, more precise readings.',
      'The larger display follows your playing in real time and clears the moment you stop.',
      'Prefer another detector? Choose PitchTap, YIN or HPS in Settings.',
    ],
    shot: SHOTS.tuner,
  },
  {
    id: 'audio',
    name: 'Click-free audio',
    icon: '🎧',
    oneLiner: 'Clean tones, stable AirPods/Bluetooth switching.',
    newIn: '3.14',
    details: [
      'Reference tones and drones start and stop without clicks.',
      'Switching between AirPods, Bluetooth and the built-in mic stays stable.',
      'Your AirPods stay in high-quality audio while the tuner runs, so music in other apps keeps sounding good.',
      'Want the AirPods mic? Pick it in the audio routing sheet.',
      'The audio recovers by itself when devices change.',
    ],
  },
  {
    id: 'stats',
    name: 'Practice stats & coach',
    icon: '📈',
    oneLiner: "Proof you're getting better.",
    details: [
      'Streaks, practice time and accuracy trends by week, month and year.',
      'The practice coach points out your sharp and flat notes and suggests what to practise next.',
    ],
    shot: SHOTS.stats,
  },
  {
    id: 'ask-settings',
    name: 'Ask Settings',
    icon: '✨',
    oneLiner: 'Just ask. “Bb clarinet at 442.” Done.',
    newIn: '3.14',
    details: [
      'Type what you want in your own words at the top of Settings (swipe in from the left edge).',
      'It finds the right setting or proposes the change. You tap Apply, and you can Undo. Nothing changes without your OK.',
      'Knows the range and transposition of 49 instruments. Tap “Show me” for a quick tutorial.',
      'Runs on-device with Apple Intelligence: private and offline. Needs a device that supports Apple Intelligence.',
    ],
    examples: [
      { ask: 'calmer needle', result: 'Proposes more smoothing. Apply or skip.' },
      { ask: 'drone in Eb, just intonation', result: 'Drone on Eb, temperament set to just.' },
      { ask: 'Bb clarinet at 442', result: 'Instrument Bb, A4 = 442 Hz.' },
    ],
  },
]
