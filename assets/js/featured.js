/* Knighton Architecture: homepage featured stories rotate every 2 weeks, by date.
   Everyone sees the same four stories for a two-week period, and they change on their own.

   To change what's featured, edit PROJECTS (the story for each project) and SLOTS (the order each
   of the four story positions works through). Each slot moves one step along its own list every
   2 weeks, starting again at the top when it reaches the end. A project listed twice in a slot
   shows up twice as often.

   Preview a later set by adding ?set=N to the homepage address (?set=1 is the first set).
   The four stories in index.html are the fallback if this script doesn't run. */
(function () {
  var PROJECTS = {
    creamery: { img: "assets/img/307e217f_The_Creamery__0001.jpg", alt: "The Creamery storefront in Beaver, Utah at dusk",
      tag: "Retail & Restaurants · Beaver, UT", title: "The Creamery", href: "work/project-one-ephnc-yfl6w.html",
      text: "The iconic cheese plant in Beaver needed a refresh. A small store beside a dairy plant became a new building with a café, an educational dairy experience and more customers than anyone imagined." },
    rodizio: { img: "assets/img/17065819_ORL_Exterior2.jpg", alt: "Rodizio Grill restaurant exterior in Orlando",
      tag: "Retail & Restaurants · Nationwide", title: "Rodizio Grill", href: "work/rodizio-grill-multiple-locations.html",
      text: "Since 2015 our team has designed Rodizio Grill's new restaurants in cities across the country." },
    porters: { img: "assets/img/17065967_Porters_Crossing_master_A42_cam01.jpg", alt: "Porters Crossing retail development in Eagle Mountain",
      tag: "Retail & Restaurants · Eagle Mountain, UT", title: "Porters Crossing", href: "work/porters-crossing-retail-development.html",
      text: "Leasable retail and office space beside an existing grocery anchor in Eagle Mountain." },
    forge: { img: "assets/img/b822635c_Forge-1181.jpg", alt: "Forge Jewelry Works headquarters in a historic Provo building",
      tag: "Retail & Restaurants · Provo, UT", title: "Forge Jewelry Works", href: "work/forgejewelers.html",
      text: "A full interior renovation breathes new life into a historic building with strong architectural character." },
    contrast: { img: "assets/img/17065989_Cold_Tub_and_Showers.jpg", alt: "Cold tub and showers at Contrast Therapy in Highland",
      tag: "Retail & Wellness · Highland, UT", title: "Contrast Therapy", href: "work/contrast-therapy.html",
      text: "A spa built on simplicity and balance: a serene retreat for wellness and rejuvenation." },
    pax: { img: "assets/img/3ceb5319_base_12-03_1_-_Photo.jpg", alt: "Pax Station Apartments beside the Ballpark TRAX station",
      tag: "Multi-Family · Salt Lake City, UT", title: "Pax Station Apartments", href: "work/paxstation.html",
      text: "Next to the Ballpark TRAX Station, a former infill junkyard becomes a vibrant, transit-oriented community." },
    harding: { img: "assets/img/17065975_Enscape_2023-01-05-10-22-55.jpg", alt: "Harding Lofts student housing near Southern Utah University",
      tag: "Multi-Family · Cedar City, UT", title: "Harding Lofts", href: "work/harding-lofts-student-housing.html",
      text: "Student housing near Southern Utah University, built around function, community and a modern, approachable design." },
    enclave: { img: "assets/img/ac416c58_North_West_upscale01.jpg", alt: "Enclave Apartments in Mesquite, Nevada",
      tag: "Multi-Family · Mesquite, NV", title: "Enclave Apartments", href: "work/enclaveapartments.html",
      text: "A new community that brings Mesquite a much-needed mix of one- and two-bedroom homes." },
    shoreline: { img: "assets/img/17064790_Project_-_Shoreline_Townhomes_2-Story.jpg", alt: "Shoreline Townhomes in Park City",
      tag: "Multi-Family · Park City, UT", title: "Shoreline Townhomes", href: "work/shoreline-townhomes.html",
      text: "Townhomes in Park City, designed for life in the mountains." },
    woodside: { img: "assets/img/17064993_IMG_3035__1_.jpg", alt: "Woodside townhomes in the Day Ranch community, Bluffdale",
      tag: "Multi-Family · Bluffdale, UT", title: "Woodside Townhomes", href: "work/woodside-homes-townhomes.html",
      text: "Townhouse prototypes for Woodside Homes' Day Ranch community in Bluffdale." },
    halvorsen: { img: "assets/img/17064992_Halvorsen_Heritage_Center_-_Exterior.jpg", alt: "Halvorsen Candy Bomber Museum exterior in Spanish Fork",
      tag: "Civic & Aviation · Spanish Fork, UT", title: "Halvorsen Candy Bomber Museum", href: "work/project-two-ky966-mfaba.html",
      text: "A museum and STEM education center celebrating Gail Halvorsen, the Candy Bomber, with history, innovation and timeless design." },
    patey: { img: "assets/img/dec21b70_Scene_1_2_upscale_1.jpg", alt: "Hangar homes at Patey Aviation Park",
      tag: "Aviation · Spanish Fork, UT", title: "Patey Aviation Park", href: "work/patey-aviation-park.html",
      text: "A private hangar community at the Spanish Fork Airport, with sleek modern forms and nods to aviation heritage." },
    fifthward: { img: "assets/img/f94f3c99_Cover_sheet.jpg", alt: "Fifth Ward Chapel in Salt Lake City",
      tag: "Preservation · Salt Lake City, UT", title: "Fifth Ward Chapel", href: "work/project-one-ephnc-yfl6w-5etry.html",
      text: "Reconstructing a cherished Salt Lake City community landmark." },
    madison: { img: "assets/img/17065942_DJI_0437.jpg", alt: "The Madison Building on Center Street in Provo",
      tag: "Preservation · Provo, UT", title: "The Madison, Winston & Arlington Hall", href: "work/the-madison-winston-arlington-hall.html",
      text: "New interiors for historic buildings on Center Street in downtown Provo." },
    valleyview: { img: "assets/img/b92685fa_Valley_View_Parade_Home-0366.jpg", alt: "Valley View Residence in the Provo foothills",
      tag: "Custom Single-Family · Provo, UT", title: "Valley View Residence", href: "work/valleyviewresidence.html",
      text: "Perched on one of the highest lots in the Provo foothills, a Southern California inspired home with a rooftop deck and views across Utah Valley." },
    payson: { img: "assets/img/17335257_Payson_Home_Night.jpg", alt: "Payson High-Performance Residence at night",
      tag: "Custom Single-Family · Payson, UT", title: "Payson High-Performance Residence", href: "work/patey-aviation-park-3zzr2.html",
      text: "An energy-efficient, high-performance custom home in Payson, designed for comfort in every season." },
    mapleview: { img: "assets/img/maple-view-drone-2025-12.jpg", alt: "Maple View Residence from the air, with Maple Mountain behind",
      tag: "Custom Single-Family · Mapleton, UT", title: "Maple View Residence", href: "work/mapleview.html",
      text: "A custom home in Mapleton oriented to sweeping views of Maple Mountain, with a welcoming front porch and an energy-efficient envelope." }
  };

  /* One list per story position, top to bottom on the page */
  var SLOTS = [
    ["creamery", "rodizio", "porters", "forge", "contrast"],                          /* retail & restaurants */
    ["pax", "harding", "enclave", "shoreline", "woodside"],                           /* multi-family */
    ["halvorsen", "patey", "halvorsen", "madison", "halvorsen", "fifthward"],         /* civic, aviation & preservation */
    ["valleyview", "mapleview", "payson"]                                             /* residential */
  ];

  var START = Date.UTC(2026, 11, 14);            /* Monday 14 Dec 2026: set 1 begins */
  var TWO_WEEKS = 14 * 24 * 60 * 60 * 1000;
  var period = Math.floor((Date.now() - START) / TWO_WEEKS);
  var q = /[?&]set=(\d+)/.exec(location.search);
  if (q) period = parseInt(q[1], 10) - 1;

  var stories = document.querySelectorAll(".story");
  for (var i = 0; i < stories.length && i < SLOTS.length; i++) {
    var list = SLOTS[i];
    var p = PROJECTS[list[((period % list.length) + list.length) % list.length]];
    if (!p) continue;
    var s = stories[i], img = s.querySelector("img");
    s.setAttribute("aria-label", p.title);
    img.src = p.img; img.alt = p.alt;
    s.querySelector(".story-tag").textContent = p.tag;
    s.querySelector("h3").textContent = p.title;
    s.querySelector(".story-cap p:not(.story-tag)").textContent = p.text;
    s.querySelector(".arrow").href = p.href;
  }
})();
