// Memory archive data — REAL content loaded 2026-12-17.
// Source: Shaheer's manual reel picks (21) merged with Muse's public
// shortlist (25), deduped by reel ID (4 overlaps) = 42 reels.
// Coordinates are APPROXIMATE (city/area level) for map pins — refine
// per place later. Blurbs are draft copy for Shaheer to approve/edit.
// Cover photos: real reel covers downloaded locally to public/covers/
// (2026-12-17, via public Instagram lookup; never hotlink CDN URLs).
// Comments wall: real verbatim quotes from public comments (2026-12-17),
// credited as 'from the comments' — usernames pending Shaheer's screenshots.

export interface Memory {
  slug: string;
  title: string;
  city: "Riyadh" | "Jeddah" | "Dammam / Khobar" | "Everywhere";
  area?: string;
  lat?: number;
  lng?: number;
  era: string;
  theme: "Areas" | "Schools" | "Parks" | "Markets" | "Food" | "Objects" | "General";
  stamp: string;
  blurb: string;
  reelUrl: string;
  featured?: boolean;
  cover?: string; // local reel cover photo, /covers/<slug>.jpg
  story?: string;
}

export const cities = [
  { name: "Riyadh", slug: "riyadh", arabic: "الرياض", lat: 24.7136, lng: 46.6753,
    tagline: "Parks, school runs and the neighbourhoods in between." },
  { name: "Jeddah", slug: "jeddah", arabic: "جدة", lat: 21.4858, lng: 39.1925,
    tagline: "Old markets, sea air and streets that raised people." },
  { name: "Dammam / Khobar", slug: "dammam", arabic: "الدمام / الخبر", lat: 26.38, lng: 50.15,
    tagline: "The Eastern Province chapter — corniche evenings and old Khobar streets." },
] as const;

const reel = (id: string) => `https://www.instagram.com/reel/${id}/`;

export const memories: Memory[] = [
  { slug:"panda", cover:"/covers/panda.jpg", title:"Panda", city:"Everywhere", era:"1990s–2000s", theme:"Markets", stamp:"WEEKLY SHOP", blurb:"The supermarket run every family knew by heart.", reelUrl:reel("DYUkOhQoacx"), featured:true },
  { slug:"haram-center", cover:"/covers/haram-center.jpg", title:"Haram Center", city:"Everywhere", era:"1990s–2000s", theme:"Markets", stamp:"EID SHOPPING", blurb:"The center everyone ended up in before Eid.", reelUrl:reel("DX9jCjNoXKn"), featured:true },
  { slug:"saudi-airline-puzzle", cover:"/covers/saudi-airline-puzzle.jpg", title:"Saudi airline puzzle", city:"Everywhere", era:"1990s–2000s", theme:"Objects", stamp:"WINDOW SEAT", blurb:"The little puzzle from the flight we all kept.", reelUrl:reel("DgSVXOMIOn1") },
  { slug:"memories-we-left-behind", cover:"/covers/memories-we-left-behind.jpg", title:"The memories we left behind", city:"Everywhere", era:"1990s–2000s", theme:"General", stamp:"MONTAGE", blurb:"A montage of everything we left behind.", reelUrl:reel("DdOtSVLoOfB"), featured:true },
  { slug:"ice-cream-truck", cover:"/covers/ice-cream-truck.jpg", title:"The ice cream truck", city:"Everywhere", era:"1990s–2000s", theme:"Food", stamp:"AFTER SCHOOL", blurb:"Your childhood was sweet — the truck proved it.", reelUrl:reel("DQzFX4EiFhc"), featured:true },
  { slug:"30k-thank-you", cover:"/covers/30k-thank-you.jpg", title:"30,000 of you — thank you", city:"Everywhere", era:"2026", theme:"General", stamp:"30K · THANK YOU", blurb:"30,000 of you remembering together — thank you for every comment, every memory, every corner you asked me to find.", reelUrl:reel("Da7870pojp1") },
  { slug:"jarir-bookstore", cover:"/covers/jarir-bookstore.jpg", title:"Jarir Bookstore", city:"Everywhere", era:"1990s–2000s", theme:"Markets", stamp:"BACK TO SCHOOL", blurb:"Notebooks, pens and the start-of-year ritual.", reelUrl:reel("Da5Rh-uIGKx"), featured:true },
  { slug:"tamees", cover:"/covers/tamees.jpg", title:"Tamees", city:"Everywhere", era:"1990s–2000s", theme:"Food", stamp:"BREAKFAST", blurb:"Hot tamees, straight from the oven.", reelUrl:reel("DaDSEHPIyBC") },
  { slug:"ruz-bukhari", cover:"/covers/ruz-bukhari.jpg", title:"Ruz bukhari", city:"Everywhere", era:"1990s–2000s", theme:"Food", stamp:"LUNCHTIME", blurb:"The bukhari plate that raised a generation.", reelUrl:reel("DWRMbOViHrg") },
  { slug:"khubz", cover:"/covers/khubz.jpg", title:"Khubz", city:"Everywhere", era:"1990s–2000s", theme:"Food", stamp:"FRESH BREAD", blurb:"Fresh khubz, still warm in the bag.", reelUrl:reel("DepBM1OIxtN") },
  { slug:"salam-park", cover:"/covers/salam-park.jpg", title:"Salam Park", city:"Riyadh", area:"Salam Park", lat:24.6204,lng:46.7083, era:"1990s–2000s", theme:"Parks", stamp:"FRIDAY AFTERNOON", blurb:"The park at the heart of old Riyadh weekends.", reelUrl:reel("DhDKJbfocLY"), featured:true },
  { slug:"qasr-mall", cover:"/covers/qasr-mall.jpg", title:"Qasr Mall", city:"Riyadh", lat:24.6003,lng:46.6975, era:"1990s–2000s", theme:"Markets", stamp:"MALL DAYS", blurb:"Qasr Mall, the way we remember it.", reelUrl:reel("Dg7tH2DICS0") },
  { slug:"shara-khazzan", cover:"/covers/shara-khazzan.jpg", title:"Shara Khazzan", city:"Riyadh", area:"Khazzan", lat:24.637184,lng:46.697283, era:"1990s–2000s", theme:"Areas", stamp:"OLD RIYADH", blurb:"Down Shara Khazzan, memory by memory.", reelUrl:reel("DgdMNfTxzFt") },
  { slug:"othaim-mall-khurais", cover:"/covers/othaim-mall-khurais.jpg", title:"Othaim Mall, Khurais", city:"Riyadh", area:"Khurais", lat:24.7195,lng:46.7895, era:"1990s–2000s", theme:"Markets", stamp:"KHURAIS ROAD", blurb:"Othaim Mall on Khurais Road.", reelUrl:reel("Df4lxw1KA93") },
  { slug:"shola-market", cover:"/covers/shola-market.jpg", title:"Shola Market", city:"Riyadh", area:"Shola", lat:24.6865,lng:46.7025, era:"1990s–2000s", theme:"Markets", stamp:"SHOLA", blurb:"Shola Market lanes and prices.", reelUrl:reel("DfMrSgNoUE3") },
  { slug:"batha", cover:"/covers/batha.jpg", title:"Batha", city:"Riyadh", area:"Batha", lat:24.6285,lng:46.7135, era:"1990s–2000s", theme:"Areas", stamp:"DOWNTOWN", blurb:"Batha — the downtown everyone passed through.", reelUrl:reel("DfC7ax6ojrn") },
  { slug:"riyadh-airport", cover:"/covers/riyadh-airport.jpg", title:"Riyadh Airport", city:"Riyadh", lat:24.9576,lng:46.6988, era:"1990s–2000s", theme:"General", stamp:"DEPARTURES", blurb:"Arrivals, departures and the long goodbyes.", reelUrl:reel("DerTyvZI2Jf") },
  { slug:"hara-drive", cover:"/covers/hara-drive.jpg", title:"Hara, Riyadh", city:"Riyadh", area:"Hara (Al Wizarat)", lat:24.671034,lng:46.711375, era:"1990s–2000s", theme:"Areas", stamp:"HARA", blurb:"A drive through the neighbourhood.", reelUrl:reel("DKHawCXImxZ") },
  { slug:"hara-thousand-stories", cover:"/covers/hara-thousand-stories.jpg", title:"Hara — a thousand stories", city:"Riyadh", area:"Hara (Al Wizarat)", lat:24.670302,lng:46.712117, era:"1990s–2000s", theme:"Areas", stamp:"HARA", blurb:"Every street has a story. Hara has a thousand.", reelUrl:reel("DSIIFlCCH1G") },
  { slug:"malaz-jamea-street", cover:"/covers/malaz-jamea-street.jpg", title:"Malaz — Jamea Street", city:"Riyadh", area:"Malaz", lat:24.661052,lng:46.72613, era:"1990s–2000s", theme:"Areas", stamp:"MALAZ", blurb:"Jamea Street, the Othaim corner, the uniform shop.", reelUrl:reel("DOGxbmCiPwf") },
  { slug:"ghubaira", cover:"/covers/ghubaira.jpg", title:"Ghubaira, Riyadh", city:"Riyadh", area:"Ghubaira", lat:24.613,lng:46.693, era:"1990s–2000s", theme:"Areas", stamp:"GHUBAIRA", blurb:"Ghubaira, street by street.", reelUrl:reel("Dcvz066InP4") },
  { slug:"pises-sulaimaniya", cover:"/covers/pises-sulaimaniya.jpg", title:"PISES, Sulaimaniya", city:"Riyadh", area:"Sulaimaniya", lat:24.705,lng:46.685, era:"1990s–2000s", theme:"Schools", stamp:"SCHOOL DAYS", blurb:"PISES in Sulaimaniya — who else studied here?", reelUrl:reel("Dd3609NqkkX") },
  { slug:"al-yasmin-school", cover:"/covers/al-yasmin-school.jpg", title:"Al Yasmin International School", city:"Riyadh", area:"Malaz", lat:24.666,lng:46.7435, era:"1990s–2000s", theme:"Schools", stamp:"SCHOOL DAYS", blurb:"Al Yasmin International School memories.", reelUrl:reel("DSNRpSYiPuO") },
  { slug:"pisr-old-campus", cover:"/covers/pisr-old-campus.jpg", title:"PISR Old Campus", city:"Riyadh", area:"Nasiriyah", lat:24.651914,lng:46.686833, era:"1990s–2000s", theme:"Schools", stamp:"OLD CAMPUS", blurb:"The PISR old campus, as it was.", reelUrl:reel("DeUHoJ3IX6W") },
  { slug:"iisr-malaz", cover:"/covers/iisr-malaz.jpg", title:"IISR Malaz", city:"Riyadh", area:"Malaz", lat:24.655135,lng:46.725999, era:"1990s–2000s", theme:"Schools", stamp:"MALAZ", blurb:"IISR Malaz — old students, check in.", reelUrl:reel("DeJ5Q6XIwLV") },
  { slug:"king-abdul-aziz-park", cover:"/covers/king-abdul-aziz-park.jpg", title:"King Abdul Aziz Park", city:"Riyadh", area:"Malaz", lat:24.668745,lng:46.7345, era:"1990s–2000s", theme:"Parks", stamp:"SIMPLER TIMES", blurb:"Simpler times at King Abdul Aziz Park.", reelUrl:reel("DYcSNySoRnm"), featured:true },
  { slug:"hara-park", cover:"/covers/hara-park.jpg", title:"Hara Park", city:"Riyadh", area:"Hara (Al Wizarat)", lat:24.670876,lng:46.710748, era:"1990s–2000s", theme:"Parks", stamp:"HARA PARK", blurb:"Hara Park on a family evening.", reelUrl:reel("DaQLxDWKGeq") },
  { slug:"riyadh-parks-montage", cover:"/covers/riyadh-parks-montage.jpg", title:"Riyadh parks montage", city:"Riyadh", lat:24.684917,lng:46.702006, era:"1990s–2000s", theme:"Parks", stamp:"FRIDAY AFTERNOON", blurb:"My favourite version of life was here.", reelUrl:reel("DgYFGZaInEi") },
  { slug:"riyadh-gallery-mall", cover:"/covers/riyadh-gallery-mall.jpg", title:"Riyadh Gallery Mall", city:"Riyadh", lat:24.7435,lng:46.657, era:"1990s–2000s", theme:"Markets", stamp:"MALL DAYS", blurb:"Riyadh Gallery, back in the day.", reelUrl:reel("DZKqMaPIy6p"), featured:true },
  { slug:"hazzaz-market-hara", cover:"/covers/hazzaz-market-hara.jpg", title:"Hazzaz Market, Hara", city:"Riyadh", area:"Hara (Al Wizarat)", lat:24.670838,lng:46.712464, era:"1990s–2000s", theme:"Markets", stamp:"HARA", blurb:"Hazzaz Market in the heart of Hara.", reelUrl:reel("DLhqzkWo4vh") },
  { slug:"dammam-old-corniche", cover:"/covers/dammam-old-corniche.jpg", title:"Dammam Old Corniche", city:"Dammam / Khobar", area:"Dammam Corniche", lat:26.4523,lng:50.115, era:"1990s–2000s", theme:"Areas", stamp:"THE CORNICHE", blurb:"The Dammam corniche we remember.", reelUrl:reel("DgaPp0SodQ7") },
  { slug:"toy-town", cover:"/covers/toy-town.jpg", title:"Toy Town", city:"Dammam / Khobar", lat:26.286,lng:50.215, era:"1990s–2000s", theme:"Markets", stamp:"TOY TOWN", blurb:"Toy Town — every kid's favourite stop.", reelUrl:reel("DgXwjUDo1bf") },
  { slug:"khobar-al-shamaliya", cover:"/covers/khobar-al-shamaliya.jpg", title:"Khobar Al Shamaliya", city:"Dammam / Khobar", area:"Al Shamaliya, Khobar", lat:26.29,lng:50.212, era:"1990s–2000s", theme:"Areas", stamp:"KHOBAR", blurb:"Al Shamaliya, Khobar — the old streets.", reelUrl:reel("DfpmB73I1RB") },
  { slug:"seiko-building", cover:"/covers/seiko-building.jpg", title:"Seiko Building", city:"Dammam / Khobar", lat:26.4345,lng:50.1035, era:"1990s–2000s", theme:"General", stamp:"LANDMARK", blurb:"The Seiko Building everyone used as a landmark.", reelUrl:reel("DfaMXujIGg1") },
  { slug:"al-nahda-park", cover:"/covers/al-nahda-park.jpg", title:"Al Nahda Park", city:"Riyadh", area:"Rabwa", lat:24.690245,lng:46.753, era:"1990s–2000s", theme:"Parks", stamp:"PARK EVENINGS", blurb:"Al Nahda Park family evenings.", reelUrl:reel("DJ1QOc-InEC") },
  { slug:"jeddah-we-left-behind", cover:"/covers/jeddah-we-left-behind.jpg", title:"The Jeddah we left behind", city:"Jeddah", lat:21.545705,lng:39.170112, era:"1990s–2000s", theme:"Areas", stamp:"JEDDAH", blurb:"The Jeddah we left behind.", reelUrl:reel("DdREkPyIjf8"), featured:true },
  { slug:"aziziah-jeddah", cover:"/covers/aziziah-jeddah.jpg", title:"Aziziah, Jeddah", city:"Jeddah", area:"Aziziah", lat:21.553329,lng:39.194369, era:"1990s–2000s", theme:"Areas", stamp:"AZIZIAH", blurb:"Aziziah streets and corners.", reelUrl:reel("DUdXdE5iL74") },
  { slug:"iskan-jeddah", cover:"/covers/iskan-jeddah.jpg", title:"Iskan Jeddah", city:"Jeddah", area:"Iskan", lat:21.615,lng:39.165, era:"1990s–2000s", theme:"Areas", stamp:"ISKAN", blurb:"Where childhood never really left.", reelUrl:reel("DbGeFg2o4wU") },
  { slug:"balad-gold-market", cover:"/covers/balad-gold-market.jpg", title:"Balad Gold Market", city:"Jeddah", area:"Al Balad", lat:21.4835,lng:39.1865, era:"1990s–2000s", theme:"Markets", stamp:"AL BALAD", blurb:"The gold market lanes of Al Balad.", reelUrl:reel("DgKuYMmoifV") },
  { slug:"flamingo-mall-jeddah", cover:"/covers/flamingo-mall-jeddah.jpg", title:"Flamingo Mall", city:"Jeddah", lat:21.5755,lng:39.1885, era:"1990s–2000s", theme:"Markets", stamp:"MALL DAYS", blurb:"Flamingo Mall, Jeddah.", reelUrl:reel("DgGCHQnoV23") },
  { slug:"shobra-jeddah", cover:"/covers/shobra-jeddah.jpg", title:"Shobra, Jeddah", city:"Jeddah", area:"Shobra", lat:21.5694,lng:39.1863, era:"1990s–2000s", theme:"Markets", stamp:"SHOBRA", blurb:"Shobra Market, the way it was.", reelUrl:reel("Dfw0D13KOMb") },
  { slug:"kababish-street-jeddah", cover:"/covers/kababish-street-jeddah.jpg", title:"Kababish Street", city:"Jeddah", area:"Kababish", lat:21.504,lng:39.18, era:"1990s–2000s", theme:"Areas", stamp:"JEDDAH", blurb:"Kababish Street memories.", reelUrl:reel("DfrhQAZKChZ") },
 ];

// Voices from the comments — real verbatim quotes found in public comments
// on @flawed.visuals reels (2026-12-17). TODO: usernames pending — Shaheer
// will research and provide screenshots to credit each commenter properly.
// Until then, attribution is "from the comments" + reel name; do not invent
// usernames.
export const voiceComments = [
  {
    quote: "Wow. Despite this being 25 years ago, even sitting 10,000 km away I could feel everytime the car turned, everytime it braked. I was transported back to my childhood.",
    reelTitle: "Malaz, Riyadh drive",
    reelUrl: reel("DOGxbmCiPwf"),
  },
  {
    quote: "How do I explain this feeling to someone who hasn't lived it?",
    reelTitle: "King Abdul Aziz Park, Riyadh",
    reelUrl: reel("DYcSNySoRnm"),
  },
  {
    quote: "Watching this was like going into a time machine and having your childhood flash infront of you.",
    reelTitle: "The memories we left behind",
    reelUrl: reel("DdOtSVLoOfB"),
  },
  {
    quote: "Eid k kpry tu yahi se leny hoty thy hmesha",
    translation: "Eid clothes always had to be bought from here.",
    reelTitle: "Al-Haram Center",
    reelUrl: reel("DX9jCjNoXKn"),
  },
  {
    quote: "Thank you so much for this reel I saw my home in it my whole childhood in those streets 😍😍",
    reelTitle: "Malaz, Riyadh drive",
    reelUrl: reel("DOGxbmCiPwf"),
  },
  {
    quote: "leaving a city where you've grown hurts more than a breakup",
    reelTitle: "The Riyadh we still carry in our hearts",
    reelUrl: reel("DQO4mjPiGos"),
  },
  {
    quote: "I still feel our footsteps with my mother echoing through these hallways.",
    reelTitle: "Al Mahmal Centre, Jeddah",
    reelUrl: reel("DblJrcmo_GT"),
  },
  {
    quote: "14 years have passed but my heart still longs to visit again",
    reelTitle: "Ghubaira, Riyadh",
    reelUrl: reel("Dcvz066InP4"),
  },
  {
    quote: "This was my father's best place to take us every weekend",
    reelTitle: "Riyadh parks montage",
    reelUrl: reel("DgYFGZaInEi"),
  },
];

export const eras = [...new Set(memories.map((m) => m.era))];
export const themes = [...new Set(memories.map((m) => m.theme))];
export const byCity = (city: string) => memories.filter((m) => m.city === city);
