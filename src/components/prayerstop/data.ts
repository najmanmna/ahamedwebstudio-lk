// ── PrayerStop landing page: content & config ────────────────────────────────
// Everything a release changes (download link, version) lives at the top.

/** Where every "Get it on Google Play" button points. */
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.ahamedwebstudio.prayerstop";

export const APP_VERSION = "1.0.0";
export const MIN_ANDROID = "Android 7.0 or newer";

export const PAGE_URL = "https://www.ahamedwebstudio.lk/prayerstop";

/** Same number the app's Settings → Feedback & support opens. */
const WA_NUMBER = "94717411188";

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const FEEDBACK_LINK = waLink(
  "Assalamu Alaikum, I'm using PrayerStop and have some feedback:\n\n"
);

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#screenshots", label: "Screenshots" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
] as const;

export type FeatureIcon =
  | "clock"
  | "target"
  | "car"
  | "calendar"
  | "map"
  | "bell"
  | "navigate"
  | "shield";

export const FEATURES: { icon: FeatureIcon; title: string; body: string }[] = [
  {
    icon: "clock",
    title: "Now or Next",
    body: "Plan for the prayer that's on right now, or switch to the next one and get a time to leave by.",
  },
  {
    icon: "car",
    title: "Live drive times",
    body: "Travel times from Google that account for current traffic, not just distance on a map.",
  },
  {
    icon: "calendar",
    title: "ACJU prayer times",
    body: "Official ACJU timetables for all 13 zones. Your zone is chosen from your location.",
  },
  {
    icon: "map",
    title: "Nearby on a map",
    body: "Mosques within 5 km on one map, with the fastest to reach listed first.",
  },
  {
    icon: "bell",
    title: "Prayer reminders",
    body: "A reminder 10 minutes before each prayer and another when it starts. Turn either off.",
  },
  {
    icon: "navigate",
    title: "One-tap directions",
    body: "Tap Get directions and Google Maps starts navigating to the mosque.",
  },
];

export const SCREENSHOTS = [
  {
    src: "/prayerstop/screenshots/home.webp",
    title: "Home",
    caption: "The current prayer, time left, and today's full timetable.",
  },
  {
    src: "/prayerstop/screenshots/best-place.webp",
    title: "Best place to pray",
    caption: "The mosque to head to, and a clear warning when time is tight.",
  },
  {
    src: "/prayerstop/screenshots/nearby.webp",
    title: "Nearby mosques",
    caption: "Every mosque around you, with live drive times for the closest.",
  },
  {
    src: "/prayerstop/screenshots/settings.webp",
    title: "Settings",
    caption: "Your ACJU zone, reminders, and a direct line for feedback.",
  },
] as const;

export const STEPS = [
  {
    title: "Open PrayerStop",
    body: "It finds where you are and picks the right ACJU prayer zone for you.",
  },
  {
    title: "Choose Now or Next",
    body: "Now plans for the current prayer. Next plans ahead for the one after it.",
  },
  {
    title: "See where to go",
    body: "PrayerStop recommends a mosque and tells you whether you'll make it before the prayer ends.",
  },
  {
    title: "Get directions",
    body: "One tap opens Google Maps with turn-by-turn directions to the mosque.",
  },
];

export const INSTALL_STEPS: { title: string; body: string }[] = [
  {
    title: "Open Google Play on your Android phone",
    body: "Tap Get it on Google Play on this page from your phone, or search for PrayerStop in the Play Store.",
  },
  {
    title: "Tap Install",
    body: "PrayerStop is a small download and needs no account.",
  },
  {
    title: "Open PrayerStop and allow location",
    body: "Location is how it finds your ACJU zone and the mosques near you. Allow notifications too if you want prayer reminders.",
  },
];

export const WORKS_TODAY = [
  "Live prayer times for all 13 ACJU zones",
  "Now and Next planning with a live countdown",
  "Recommended mosque with an in-time check",
  "Traffic-aware drive times",
  "Nearby mosques on a map",
  "Prayer reminders",
  "Directions through Google Maps",
];

export const LIMITATIONS = [
  {
    title: "Android only",
    body: "There's no iPhone version yet.",
  },
  {
    title: "Sri Lanka only",
    body: "Prayer times come from ACJU, so the app doesn't show them outside Sri Lanka.",
  },
  {
    title: "Drive times for the closest three",
    body: "Live travel times are checked for the three nearest mosques. Others show straight-line distance.",
  },
  {
    title: "Mosques listed on Google Maps",
    body: "Places come from Google Maps, so some smaller musallahs and prayer rooms may be missing.",
  },
  {
    title: "Prayer start times, not jama'ah times",
    body: "Times follow the ACJU timetable. Each mosque's own jama'ah time isn't shown.",
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Is PrayerStop free?",
    a: "Yes. It's free to download and use, and you don't need to create an account.",
  },
  {
    q: "Where do the prayer times come from?",
    a: "From the official ACJU (All Ceylon Jamiyyathul Ulama) timetables. Sri Lanka is divided into 13 ACJU zones, and PrayerStop picks yours from your location. You can see which zone it's using in Settings.",
  },
  {
    q: "Why does it need my location?",
    a: "To work out your ACJU prayer zone, find mosques near you, and calculate how long it takes to reach them. Without location, it can't recommend a place to pray.",
  },
  {
    q: "Does it show jama'ah times for each mosque?",
    a: "Not yet. PrayerStop uses ACJU prayer start times and the end of each prayer's window. Individual mosques set their own jama'ah times, and those aren't in the app.",
  },
  {
    q: "Is there an iPhone version?",
    a: "Not yet. PrayerStop is available for Android on Google Play.",
  },
  {
    q: "My reminders aren't arriving. What should I check?",
    a: "Make sure notifications are allowed for PrayerStop. Some phones also need Alarms & reminders turned on for the app, and battery optimisation turned off, so reminders can arrive on time.",
  },
  {
    q: "How do I update PrayerStop?",
    a: "Google Play updates it for you, like your other apps. You can also open PrayerStop's page in the Play Store and tap Update.",
  },
  {
    q: "A mosque is missing, or something looks wrong. What do I do?",
    a: "Send it on WhatsApp. Tell us the mosque name or what you saw, and where you were. Reports like these help us improve PrayerStop for everyone.",
  },
];
