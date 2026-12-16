import type { Locale } from "./i18n";

/**
 * Photo library: every gallery and press-kit photo is titled here, once.
 *
 * To add a photo:
 *   1. Save a web-size JPEG (about 1200 px wide, sRGB) under /public/images/
 *      with a descriptive file name — search engines read it.
 *   2. Optional: save the full-resolution file under /public/press/ and set
 *      `press`; the press kits then offer that file for download.
 *   3. Add an entry below with a title and an alt text in both languages.
 *   4. Reference it where it should appear (dj/page.tsx, epk.ts).
 */
export type Photo = {
  /** Web-size file under /public/images. */
  src: string;
  /** Full-resolution file under /public/press, where one exists. */
  press?: string;
  /** Short title — shown as the caption in the press kits. */
  title: Record<Locale, string>;
  /** Describes what is visible — used as the alt text. */
  alt: Record<Locale, string>;
  /** CSS object-position used wherever the photo is cropped. Defaults to "center 25%". */
  position?: string;
};

export const PHOTOS = {
  // Project Unknown 404 (Luc Belaire event), 7 Dec 2026. Photos: rgbphoto.ch, except
  // unknownCornetSide (other photographer, watermark in the picture). Entries without
  // `press` only exist at 1000 px; the others come from Sergjio's high-res selection.
  unknownHeadphones: {
    src: "/images/sergjio-project-unknown-404-headphones.jpg",
    title: { de: "Project Unknown 404: Kopfhörer", en: "Project Unknown 404: headphones" },
    alt: {
      de: "Sergjio greift an seinen Kopfhörer und schaut auf den Mixer, hinter ihm ein blau leuchtender Bildschirm",
      en: "Sergjio touching his headphones and looking down at the mixer, a glowing blue screen behind him",
    },
    position: "center 20%",
  },
  unknownPinkRecord: {
    src: "/images/sergjio-project-unknown-404-pink-record.jpg",
    title: { de: "Project Unknown 404: pinke Platte", en: "Project Unknown 404: pink record" },
    alt: {
      de: "Sergjio mit Kopfhörern, eine Hand auf der pinken Schallplatte, die andere am Mixer",
      en: "Sergjio with headphones, one hand on a pink vinyl record and the other on the mixer",
    },
    position: "center 35%",
  },
  unknownMixer: {
    src: "/images/sergjio-project-unknown-404-mixer.jpg",
    title: { de: "Project Unknown 404: am Mixer", en: "Project Unknown 404: at the mixer" },
    alt: {
      de: "Sergjio mit Kopfhörern, beide Hände an den Reglern des Mixers, von vorne",
      en: "Sergjio with headphones, both hands on the mixer knobs, front view",
    },
    position: "center 30%",
  },
  unknownSazCrowd: {
    src: "/images/sergjio-project-unknown-404-saz-crowd.jpg",
    title: { de: "Project Unknown 404: Saz vor Publikum", en: "Project Unknown 404: saz for the crowd" },
    alt: {
      de: "Sergjio spielt die Elektro-Saz neben dem Plattenspieler, im Hintergrund Gäste im roten Licht",
      en: "Sergjio playing the electro saz next to the turntable, guests in red light behind him",
    },
    position: "25% center",
  },
  unknownSazPortrait: {
    src: "/images/sergjio-project-unknown-404-saz-portrait.jpg",
    press: "/press/sergjio-project-unknown-404-saz-portrait.jpg",
    title: { de: "Project Unknown 404: mit der Saz", en: "Project Unknown 404: with the saz" },
    alt: {
      de: "Sergjio mit Kopfhörern und Elektro-Saz schaut in die Kamera, vorne eine pinke Schallplatte",
      en: "Sergjio with headphones and the electro saz looking into the camera, a pink record in front",
    },
    position: "center 10%",
  },
  unknownSazTurntable: {
    src: "/images/sergjio-project-unknown-404-saz-turntable.jpg",
    press: "/press/sergjio-project-unknown-404-saz-turntable.jpg",
    title: { de: "Project Unknown 404: Saz am Pult", en: "Project Unknown 404: saz at the decks" },
    alt: {
      de: "Sergjio spielt die Elektro-Saz direkt über dem Plattenspieler mit der pinken Platte",
      en: "Sergjio playing the electro saz right above the turntable with the pink record",
    },
    position: "center 24%",
  },
  unknownCornetFront: {
    src: "/images/sergjio-project-unknown-404-cornet-front.jpg",
    press: "/press/sergjio-project-unknown-404-cornet-front.jpg",
    title: { de: "Project Unknown 404: Kornett von vorne", en: "Project Unknown 404: cornet, front view" },
    alt: {
      de: "Sergjio mit Kopfhörern spielt Kornett direkt in die Kamera, hinter ihm ein heller Bildschirm mit Blumen",
      en: "Sergjio with headphones playing the cornet straight into the camera, a bright screen with flowers behind him",
    },
    position: "center 14%",
  },
  unknownCornetPink: {
    src: "/images/sergjio-project-unknown-404-cornet-pink.jpg",
    press: "/press/sergjio-project-unknown-404-cornet-pink.jpg",
    title: { de: "Project Unknown 404: Kornett live", en: "Project Unknown 404: cornet live" },
    alt: {
      de: "Sergjio mit Kopfhörern spielt mit geschlossenen Augen Kornett vor einem pink leuchtenden Bildschirm",
      en: "Sergjio with headphones playing the cornet with his eyes closed in front of a glowing pink screen",
    },
    position: "center 40%",
  },
  unknownCornetSide: {
    src: "/images/sergjio-project-unknown-404-cornet-side.jpg",
    title: { de: "Project Unknown 404: Kornett von der Seite", en: "Project Unknown 404: cornet from the side" },
    alt: {
      de: "Sergjio mit Kopfhörern spielt Kornett, von der Seite gesehen, hinter ihm blaues Licht und eine Backsteinwand",
      en: "Sergjio with headphones playing the cornet, seen from the side, blue light and a brick wall behind him",
    },
    position: "center 35%",
  },
  unknownSazGuests: {
    src: "/images/sergjio-project-unknown-404-saz-guests.jpg",
    press: "/press/sergjio-project-unknown-404-saz-guests.jpg",
    title: { de: "Project Unknown 404: Saz am Plattenspieler", en: "Project Unknown 404: saz by the turntable" },
    alt: {
      de: "Sergjio mit Kopfhörern spielt konzentriert die Elektro-Saz, neben ihm die pinke Platte, hinten Gäste im roten Licht",
      en: "Sergjio with headphones focused on playing the electro saz, the pink record beside him and guests in red light behind",
    },
    position: "30% center",
  },
  unknownNeedle: {
    src: "/images/sergjio-project-unknown-404-needle.jpg",
    press: "/press/sergjio-project-unknown-404-needle.jpg",
    title: { de: "Project Unknown 404: Nadel auf die Platte", en: "Project Unknown 404: dropping the needle" },
    alt: {
      de: "Sergjio mit Kopfhörern setzt die Nadel auf die pinke Schallplatte, von der Seite vor einer Backsteinwand",
      en: "Sergjio with headphones putting the needle on the pink record, seen from the side in front of a brick wall",
    },
    position: "60% center",
  },
  unknownDecksSide: {
    src: "/images/sergjio-project-unknown-404-decks-side.jpg",
    press: "/press/sergjio-project-unknown-404-decks-side.jpg",
    title: { de: "Project Unknown 404: am Pult", en: "Project Unknown 404: at the decks" },
    alt: {
      de: "Sergjio mit Kopfhörern im Profil, eine Hand am Mixer, dahinter dreht die pinke Schallplatte",
      en: "Sergjio with headphones in profile, one hand on the mixer, the pink record spinning behind it",
    },
    position: "70% center",
  },

  // Vinyl session with audience, 21 Nov 2026; landscape 16:9, full resolution available.
  sessionSaz: {
    src: "/images/sergjio-vinyl-session-saz.jpg",
    press: "/press/sergjio-vinyl-session-saz.jpg",
    title: { de: "Vinyl-Session: Saz live", en: "Vinyl session: saz live" },
    alt: {
      de: "Sergjio spielt mit Kopfhörern die elektrische Saz hinter zwei Plattenspielern und dem Mixer",
      en: "Sergjio with headphones playing the electric saz behind two turntables and the mixer",
    },
    position: "34% center",
  },
  sessionCornetCrowd: {
    src: "/images/sergjio-vinyl-session-cornet-crowd.jpg",
    press: "/press/sergjio-vinyl-session-cornet-crowd.jpg",
    title: { de: "Vinyl-Session: Kornett vor Publikum", en: "Vinyl session: cornet for the crowd" },
    alt: {
      de: "Sergjio spielt Kornett am DJ-Pult, im Vordergrund tanzt ein Gast",
      en: "Sergjio playing the cornet at the decks, a guest dancing in the foreground",
    },
    position: "55% center",
  },
  sessionRecord: {
    src: "/images/sergjio-vinyl-session-record-in-hand.jpg",
    press: "/press/sergjio-vinyl-session-record-in-hand.jpg",
    title: { de: "Vinyl-Session: nächste Platte", en: "Vinyl session: next record" },
    alt: {
      de: "Sergjio hält eine Schallplatte hoch und hat die andere Hand am Plattenspieler, vorne das Publikum",
      en: "Sergjio holding up a vinyl record with his other hand on the turntable, the audience in front",
    },
    position: "15% center",
  },
  sessionCrowdLaughing: {
    src: "/images/sergjio-vinyl-session-crowd-laughing.jpg",
    press: "/press/sergjio-vinyl-session-crowd-laughing.jpg",
    title: { de: "Vinyl-Session: mit den Gästen", en: "Vinyl session: with the guests" },
    alt: {
      de: "Sergjio am DJ-Pult, davor lachende und tanzende Gäste",
      en: "Sergjio at the decks with laughing and dancing guests in front",
    },
    position: "0% center",
  },
  sessionCrowdMixing: {
    src: "/images/sergjio-vinyl-session-crowd-mixing.jpg",
    press: "/press/sergjio-vinyl-session-crowd-mixing.jpg",
    title: { de: "Vinyl-Session: am Mixer", en: "Vinyl session: at the mixer" },
    alt: {
      de: "Sergjio mit Kopfhörern am Mixer, vor ihm tanzen Gäste mit Getränken",
      en: "Sergjio with headphones at the mixer, guests with drinks dancing in front of him",
    },
    position: "42% center",
  },
  sessionCornetSmile: {
    src: "/images/sergjio-vinyl-session-cornet-smile.jpg",
    press: "/press/sergjio-vinyl-session-cornet-smile.jpg",
    title: { de: "Vinyl-Session: Kornett in der Hand", en: "Vinyl session: cornet in hand" },
    alt: {
      de: "Sergjio lacht hinter dem DJ-Pult und hält sein Kornett in den Händen",
      en: "Sergjio laughing behind the decks, holding his cornet",
    },
    position: "64% center",
  },
  sessionPinkRecord: {
    src: "/images/sergjio-vinyl-session-pink-record.jpg",
    press: "/press/sergjio-vinyl-session-pink-record.jpg",
    title: { de: "Vinyl-Session: pinke Platte", en: "Vinyl session: pink record" },
    alt: {
      de: "Sergjio legt eine pinke Schallplatte auf, ein Gast schaut ihm zu",
      en: "Sergjio putting on a pink vinyl record while a guest watches",
    },
    position: "32% center",
  },
  sessionSingingAlong: {
    src: "/images/sergjio-vinyl-session-singing-along.jpg",
    press: "/press/sergjio-vinyl-session-singing-along.jpg",
    title: { de: "Vinyl-Session: voll im Groove", en: "Vinyl session: in the groove" },
    alt: {
      de: "Sergjio singt mit einer Plattenhülle in der Hand mit, vor dem Pult stehen Gäste",
      en: "Sergjio singing along with a record sleeve in his hand, guests in front of the decks",
    },
    position: "50% center",
  },
  sessionWithGuest: {
    src: "/images/sergjio-vinyl-session-with-guest.jpg",
    press: "/press/sergjio-vinyl-session-with-guest.jpg",
    title: { de: "Vinyl-Session: Plattenwahl mit Gast", en: "Vinyl session: picking records with a guest" },
    alt: {
      de: "Sergjio zeigt einem Gast eine Platte, beide stehen hinter dem Plattenspieler",
      en: "Sergjio showing a record to a guest, both standing behind the turntable",
    },
    position: "57% center",
  },
  sessionGuestsAtDecks: {
    src: "/images/sergjio-vinyl-session-guests-at-decks.jpg",
    press: "/press/sergjio-vinyl-session-guests-at-decks.jpg",
    title: { de: "Vinyl-Session: Gäste am Pult", en: "Vinyl session: guests at the decks" },
    alt: {
      de: "Sergjio am Plattenspieler, rundherum stehen Gäste mit Getränken",
      en: "Sergjio at the turntable, surrounded by guests with drinks",
    },
    position: "50% center",
  },
  sessionCornetSide: {
    src: "/images/sergjio-vinyl-session-cornet-side.jpg",
    press: "/press/sergjio-vinyl-session-cornet-side.jpg",
    title: { de: "Vinyl-Session: Kornett von der Seite", en: "Vinyl session: cornet from the side" },
    alt: {
      de: "Sergjio spielt mit Kopfhörern Kornett am DJ-Pult, von der Seite gesehen",
      en: "Sergjio with headphones playing the cornet at the decks, seen from the side",
    },
    position: "50% center",
  },

  // Vinyl set with live instruments (2026) — full resolution available.
  vinylRecord: {
    src: "/images/sergjio-vinyl-dj-set-record-in-hand.jpg",
    press: "/press/sergjio-vinyl-dj-set-record-in-hand.jpg",
    title: { de: "Vinyl-Set — Schallplatte in der Hand", en: "Vinyl set — record in hand" },
    alt: {
      de: "Sergjio steht mit Kopfhörern hinter zwei Plattenspielern und hält eine Schallplatte in der Hand",
      en: "Sergjio with headphones behind two turntables, holding a vinyl record",
    },
    position: "center 50%",
  },
  vinylTurntable: {
    src: "/images/sergjio-vinyl-dj-set-turntable.jpg",
    press: "/press/sergjio-vinyl-dj-set-turntable.jpg",
    title: { de: "Vinyl-Set — am Plattenspieler", en: "Vinyl set — at the turntable" },
    alt: {
      de: "Sergjio mit Kopfhörern am Plattenspieler, eine Hand an der Platte, die andere am Mixer",
      en: "Sergjio with headphones at the turntable, one hand on the record and one on the mixer",
    },
    position: "center 57%",
  },
  vinylMixer: {
    src: "/images/sergjio-vinyl-dj-set-mixer.jpg",
    press: "/press/sergjio-vinyl-dj-set-mixer.jpg",
    title: { de: "Vinyl-Set — am Mixer", en: "Vinyl set — at the mixer" },
    alt: {
      de: "Sergjio mit Kopfhörern am Mixer, daneben ein Plattenspieler",
      en: "Sergjio with headphones at the mixer, next to a turntable",
    },
    position: "center 55%",
  },
  cornetTurntable: {
    src: "/images/sergjio-cornet-and-turntable.jpg",
    press: "/press/sergjio-cornet-and-turntable.jpg",
    title: { de: "DJ-Set mit Cornet", en: "DJ set with cornet" },
    alt: {
      de: "Sergjio hält das Cornet in der einen Hand, die andere liegt am Plattenspieler",
      en: "Sergjio holding the cornet in one hand with the other on the turntable",
    },
    position: "center 55%",
  },
  cornetDjSet: {
    src: "/images/sergjio-cornet-live-dj-set.jpg",
    press: "/press/sergjio-cornet-live-dj-set.jpg",
    title: { de: "Cornet live im DJ-Set", en: "Cornet live in the DJ set" },
    alt: {
      de: "Sergjio spielt mit Kopfhörern Cornet hinter den Plattenspielern",
      en: "Sergjio with headphones playing the cornet behind the turntables",
    },
    position: "center 46%",
  },
  /** Landscape crop of cornetDjSet at full width, for wide heroes. */
  cornetDjSetWide: {
    src: "/images/sergjio-cornet-live-dj-set-wide.jpg",
    press: "/press/sergjio-cornet-live-dj-set.jpg",
    title: { de: "Cornet live im DJ-Set", en: "Cornet live in the DJ set" },
    alt: {
      de: "Sergjio spielt mit Kopfhörern Cornet, hinter ihm eine Stehlampe und Pflanzen",
      en: "Sergjio with headphones playing the cornet, a floor lamp and plants behind him",
    },
    position: "62% 20%",
  },
  cornetDjSetSide: {
    src: "/images/sergjio-cornet-live-side-view.jpg",
    press: "/press/sergjio-cornet-live-side-view.jpg",
    title: { de: "Cornet live im DJ-Set — Seitenansicht", en: "Cornet live in the DJ set — side view" },
    alt: {
      de: "Sergjio spielt Cornet neben dem Plattenspieler, von der Seite gesehen",
      en: "Sergjio playing the cornet next to the turntable, seen from the side",
    },
    position: "center 50%",
  },
  sazDjSet: {
    src: "/images/sergjio-electro-saz-live-dj-set.jpg",
    press: "/press/sergjio-electro-saz-live-dj-set.jpg",
    title: { de: "Elektro-Saz live im DJ-Set", en: "Electro saz live in the DJ set" },
    alt: {
      de: "Sergjio spielt die Elektro-Saz hinter den Plattenspielern",
      en: "Sergjio playing the electro saz behind the turntables",
    },
    position: "center 46%",
  },
  /** Landscape crop of sazDjSet at full width, for wide heroes. */
  sazDjSetWide: {
    src: "/images/sergjio-electro-saz-live-dj-set-wide.jpg",
    press: "/press/sergjio-electro-saz-live-dj-set.jpg",
    title: { de: "Elektro-Saz live im DJ-Set", en: "Electro saz live in the DJ set" },
    alt: {
      de: "Sergjio spielt die Elektro-Saz, hinter ihm Pflanzen und ein Regal",
      en: "Sergjio playing the electro saz, plants and a shelf behind him",
    },
    position: "center 20%",
  },
  sazDjSetSide: {
    src: "/images/sergjio-electro-saz-side-view.jpg",
    press: "/press/sergjio-electro-saz-side-view.jpg",
    title: { de: "Elektro-Saz live im DJ-Set — Seitenansicht", en: "Electro saz live in the DJ set — side view" },
    alt: {
      de: "Sergjio spielt die Elektro-Saz neben dem DJ-Pult, von der Seite gesehen",
      en: "Sergjio playing the electro saz next to the DJ desk, seen from the side",
    },
    position: "center 50%",
  },

  // Live on stage.
  cornetStage: {
    src: "/images/archive-live-1.jpg",
    title: { de: "Soprano Cornet auf der Bühne", en: "Soprano cornet on stage" },
    alt: {
      de: "Sergjio sitzt auf der Bühne und spielt Soprano Cornet, neben ihm stehen seine Saiteninstrumente",
      en: "Sergjio seated on stage playing the soprano cornet, his string instruments beside him",
    },
  },
  sazStage: {
    src: "/images/booking-portrait.jpg",
    title: { de: "Elektro-Saz auf der Bühne", en: "Electro saz on stage" },
    alt: {
      de: "Sergjio sitzt auf der Bühne und spielt die Elektro-Saz, vorne das Publikum",
      en: "Sergjio seated on stage playing the electro saz, the audience in the foreground",
    },
    position: "45% 50%",
  },
  stageBack: {
    src: "/images/sergjio-cornet-hero.jpg",
    title: { de: "Auf der Bühne — Rückenansicht", en: "On stage — from behind" },
    alt: {
      de: "Sergjio von hinten auf der Bühne, vor ihm ein Mikrofon und das Publikum",
      en: "Sergjio seen from behind on stage, a microphone and the audience in front of him",
    },
    position: "center 40%",
  },
  sazDetail: {
    src: "/images/about-portrait.jpg",
    title: { de: "Elektro-Saz — Detail", en: "Electro saz — detail" },
    alt: {
      de: "Nahaufnahme der Elektro-Saz mit Perlmutt-Einlagen, eine Hand an den Saiten",
      en: "Close-up of the electro saz with mother-of-pearl inlays, a hand on the strings",
    },
    position: "center",
  },

  // DJ in the club.
  djFront: {
    src: "/images/dj-live-5.jpg",
    title: { de: "Club-Set — frontal", en: "Club set — front view" },
    alt: {
      de: "DJ Sergjio mit Kopfhörern am DJ-Pult, von vorne",
      en: "DJ Sergjio with headphones at the decks, front view",
    },
  },
  djMixing: {
    src: "/images/dj-live-6.jpg",
    title: { de: "Club-Set — am Pult", en: "Club set — at the decks" },
    alt: {
      de: "DJ Sergjio mit Kopfhörern beim Mixen im roten Clublicht",
      en: "DJ Sergjio with headphones mixing in red club light",
    },
  },
  djLaughing: {
    src: "/images/archive-dj-1.jpeg",
    title: { de: "Club-Set — lachend", en: "Club set — laughing" },
    alt: {
      de: "DJ Sergjio lacht hinter dem DJ-Pult, die Kopfhörer in den Händen",
      en: "DJ Sergjio laughing behind the decks, headphones in his hands",
    },
    position: "60% 28%",
  },
  djProfile: {
    src: "/images/archive-dj-2.jpeg",
    title: { de: "Club-Set — Profil", en: "Club set — profile" },
    alt: {
      de: "DJ Sergjio mit Kopfhörern im Profil, eine Hand am Mixer",
      en: "DJ Sergjio with headphones in profile, one hand on the mixer",
    },
    position: "55% 22%",
  },
  djSide: {
    src: "/images/dj-live-2.jpg",
    title: { de: "Club-Set — Seitenansicht", en: "Club set — side view" },
    alt: {
      de: "DJ Sergjio mit Kopfhörern am DJ-Pult, von der Seite im blauen Licht",
      en: "DJ Sergjio with headphones at the decks, side view in blue light",
    },
    position: "40% 25%",
  },
  /** Landscape crop of djSide from the full-resolution original, for wide heroes. */
  djSideWide: {
    src: "/images/dj-live-2-wide.jpg",
    title: { de: "Club-Set — Seitenansicht", en: "Club set — side view" },
    alt: {
      de: "DJ Sergjio mit Kopfhörern im Profil, in rotem und blauem Clublicht",
      en: "DJ Sergjio with headphones in profile, in red and blue club light",
    },
    position: "62% 30%",
  },
  djJogWheel: {
    src: "/images/dj-booth-hero.jpg",
    title: { de: "DJ-Pult — Hand am Jogwheel", en: "DJ decks — hand on the jog wheel" },
    alt: {
      de: "Hand von Sergjio am Jogwheel des DJ-Controllers",
      en: "Sergjio's hand on the jog wheel of the DJ controller",
    },
    position: "center 75%",
  },
  djMixerDetail: {
    src: "/images/dj-live-1.jpg",
    title: { de: "DJ-Pult — Hand am Mixer", en: "DJ decks — hand on the mixer" },
    alt: {
      de: "Hand von Sergjio an den Reglern des Mixers, davor das Display mit Wellenformen",
      en: "Sergjio's hand on the mixer knobs, the waveform display in front",
    },
    position: "center 60%",
  },
  djController: {
    src: "/images/dj-live-4.jpg",
    title: { de: "DJ-Pult — Detail", en: "DJ decks — detail" },
    alt: {
      de: "Nahaufnahme des DJ-Controllers mit leuchtendem Jogwheel",
      en: "Close-up of the DJ controller with glowing jog wheel",
    },
    position: "center 85%",
  },
} as const satisfies Record<string, Photo>;
