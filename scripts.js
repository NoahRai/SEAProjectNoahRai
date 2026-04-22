const fallbackImage =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#d6e7eb"/>
          <stop offset="100%" stop-color="#88a0a6"/>
        </linearGradient>
        <linearGradient id="peak" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#f6f7f7"/>
          <stop offset="100%" stop-color="#52686e"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#sky)"/>
      <polygon points="80,700 530,170 880,700" fill="url(#peak)"/>
      <polygon points="530,170 880,700 760,700 620,400" fill="#3f585e" opacity="0.6"/>
      <polygon points="650,700 900,360 1140,700" fill="#6e858b" opacity="0.95"/>
      <rect x="0" y="700" width="1200" height="100" fill="#d6c7b6"/>
    </svg>
  `);

const mountains = [
  {
    id: "everest",
    name: "Mount Everest",
    nepaliName: "Sagarmatha",
    elevation: 8848.86,
    region: "Khumbu",
    range: "Mahalangur Himal",
    status: "Global high-altitude benchmark",
    firstAscentYear: 1953,
    firstAscentTeam: "Edmund Hillary and Tenzing Norgay, British expedition led by John Hunt",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Everest_as_seen_from_Drukair2_PLW_edit.jpg",
    highlight:
      "Everest defines Himalayan ambition: huge scale, extreme altitude, and the most famous summit line on Earth.",
    standoutFact:
      "Its South Col route passes through the Khumbu Icefall, Western Cwm, Lhotse Face, and the exposed upper Southeast Ridge.",
    permitNote:
      "Nepal's south-side route is the classic commercial expedition line and the most recognized climbing route in the world.",
    routes: [
      {
        name: "South Col / Southeast Ridge",
        side: "Nepal south side",
        difficulty: "Classic high-altitude expedition route",
        summary:
          "The standard Nepal route climbs through the Khumbu Icefall to the Western Cwm, then up the Lhotse Face and South Col before the final ridge.",
      },
      {
        name: "West Ridge",
        side: "Nepal west side",
        difficulty: "Major technical objective",
        summary:
          "A far more serious line with complex mixed terrain and much higher objective hazard than the normal route.",
      },
      {
        name: "Southwest Face variations",
        side: "Nepal southwest face",
        difficulty: "Elite technical climbing",
        summary:
          "Big-wall style lines on the huge face, attempted by highly specialized teams rather than standard expeditions.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 5364,
        note: "Expedition hub below the Khumbu Icefall",
      },
      {
        name: "Camp 1",
        altitude: 6050,
        note: "Above the Khumbu Icefall",
      },
      {
        name: "Camp 2",
        altitude: 6500,
        note: "Advanced Base in the Western Cwm",
      },
      {
        name: "Camp 3",
        altitude: 7200,
        note: "Fixed tents on the Lhotse Face",
      },
      {
        name: "Camp 4",
        altitude: 7920,
        note: "South Col summit camp",
      },
      {
        name: "Summit",
        altitude: 8848.86,
        note: "Highest point on Earth",
      },
    ],
  },
  {
    id: "kanchenjunga",
    name: "Kanchenjunga",
    nepaliName: "Kangchen Dzonga",
    elevation: 8586,
    region: "Taplejung",
    range: "Kanchenjunga Himal",
    status: "Remote border giant",
    firstAscentYear: 1955,
    firstAscentTeam: "Joe Brown and George Band, 1955 British Kangchenjunga expedition",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Kanchenjunga%20Mountain.jpg",
    highlight:
      "Kanchenjunga feels wilder than Everest: fewer climbers, longer approaches, and one of the grandest skylines in eastern Nepal.",
    standoutFact:
      "The 1955 team stopped just short of the very top out of respect for a promise to local authorities and tradition.",
    permitNote:
      "Its southwest approach via the Yalung Glacier is long and committing, making logistics a major part of the climb.",
    routes: [
      {
        name: "Yalung Face",
        side: "Southwest / Nepal side",
        difficulty: "Serious expedition route",
        summary:
          "The first-ascent line rises from the Yalung Glacier onto the Great Shelf and then continues to the summit ridge.",
      },
      {
        name: "South Ridge variants",
        side: "South side",
        difficulty: "Highly committing",
        summary:
          "Variant lines use the same general lower basin but can diverge in steeper, more technical upper terrain.",
      },
      {
        name: "North Face routes",
        side: "Tibet / north side",
        difficulty: "Advanced and less common",
        summary:
          "Northern lines are colder, more remote, and rarely chosen compared with the southwest approaches.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 5400,
        note: "Yalung Glacier base",
      },
      {
        name: "Camp 1",
        altitude: 6000,
        note: "Lower Yalung basin",
      },
      {
        name: "Camp 2",
        altitude: 6450,
        note: "Below the Great Shelf",
      },
      {
        name: "Camp 3",
        altitude: 7000,
        note: "On the Great Shelf",
      },
      {
        name: "Camp 4",
        altitude: 7550,
        note: "Upper shelf camp",
      },
      {
        name: "Camp 5",
        altitude: 7900,
        note: "High camp below the summit ridge",
      },
      {
        name: "Summit Ridge",
        altitude: 8586,
        note: "Final crest below the true top",
      },
    ],
  },
  {
    id: "lhotse",
    name: "Lhotse",
    nepaliName: "Lhotse",
    elevation: 8516,
    region: "Khumbu",
    range: "Mahalangur Himal",
    status: "Everest-linked technical 8000er",
    firstAscentYear: 1956,
    firstAscentTeam: "Ernst Reiss and Fritz Luchsinger, Swiss Everest-Lhotse expedition",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Lhotse-fromChukhungRi.jpg",
    highlight:
      "Lhotse shares its lower mountain with Everest but becomes a different challenge once climbers break right toward the summit couloir.",
    standoutFact:
      "Its massive south face is one of the most imposing walls in high-altitude climbing, while the normal route is still steep and exposed.",
    permitNote:
      "Many teams acclimatize on the Everest route before leaving the South Col line and climbing into the Lhotse Couloir.",
    routes: [
      {
        name: "Normal Route via Lhotse Face and Couloir",
        side: "South / Nepal side",
        difficulty: "Steep fixed-rope high-altitude route",
        summary:
          "The standard line follows Everest's approach to high camps, then breaks right higher on the Lhotse Face into the summit couloir.",
      },
      {
        name: "Lhotse South Face",
        side: "South face",
        difficulty: "Legendary technical objective",
        summary:
          "A huge and serious wall climbed by advanced alpinists on rare, highly specialized expeditions.",
      },
      {
        name: "Lhotse Shar variation",
        side: "Eastern extension",
        difficulty: "Less common variant summit line",
        summary:
          "This line targets the subsidiary eastern summit and requires different upper mountain terrain choices.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 5364,
        note: "Shared Khumbu base with Everest",
      },
      {
        name: "Camp 1",
        altitude: 6050,
        note: "Khumbu Icefall exit",
      },
      {
        name: "Camp 2",
        altitude: 6500,
        note: "Western Cwm camp",
      },
      {
        name: "Camp 3",
        altitude: 7200,
        note: "Mid Lhotse Face",
      },
      {
        name: "Camp 4",
        altitude: 7800,
        note: "High camp below the couloir",
      },
      {
        name: "Summit",
        altitude: 8516,
        note: "Upper couloir exit to summit slopes",
      },
    ],
  },
  {
    id: "makalu",
    name: "Makalu",
    nepaliName: "Makalu",
    elevation: 8485,
    region: "Makalu",
    range: "Mahalangur Himal",
    status: "Symmetrical pyramid summit",
    firstAscentYear: 1955,
    firstAscentTeam: "Lionel Terray and Jean Couzy, French expedition led by Jean Franco",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Makalu.jpg",
    highlight:
      "Makalu looks almost architectural from a distance, but its normal route is still a hard and exposed 8,000-meter climb.",
    standoutFact:
      "The standard route gains Makalu-La and the northeast ridge, a line that feels more technical and isolated than many commercial peaks.",
    permitNote:
      "The approach through the Barun region adds remoteness before teams even reach the base of the mountain.",
    routes: [
      {
        name: "Makalu-La / Northeast Ridge",
        side: "North face and northeast ridge",
        difficulty: "Standard but still demanding 8000er route",
        summary:
          "The French first-ascent route climbs to Makalu-La before following the upper ridge system toward the summit pyramid.",
      },
      {
        name: "West Pillar",
        side: "West side",
        difficulty: "Major technical line",
        summary:
          "A dramatic and serious route prized by elite climbers for its steepness and commitment.",
      },
      {
        name: "Southeast Ridge",
        side: "Southeast side",
        difficulty: "Historical reconnaissance line",
        summary:
          "An early American objective that proved storm-prone and much less straightforward than expected.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 4870,
        note: "Barun-side expedition camp",
      },
      {
        name: "Camp 1",
        altitude: 6100,
        note: "Lower glacier benches",
      },
      {
        name: "Camp 2",
        altitude: 6700,
        note: "Steeper snow slopes",
      },
      {
        name: "Camp 3",
        altitude: 7400,
        note: "Makalu-La approach camp",
      },
      {
        name: "Camp 4",
        altitude: 7600,
        note: "Upper ridge attack camp",
      },
      {
        name: "Summit",
        altitude: 8485,
        note: "Steep summit pyramid",
      },
    ],
  },
  {
    id: "cho-oyu",
    name: "Cho Oyu",
    nepaliName: "Cho Oyu",
    elevation: 8188,
    region: "Khumbu",
    range: "Mahalangur Himal",
    status: "Popular first 8000er objective",
    firstAscentYear: 1954,
    firstAscentTeam: "Herbert Tichy, Joseph Jochler, and Pasang Dawa Lama",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chooyu.jpg",
    highlight:
      "Cho Oyu is often described as the most approachable 8,000-meter peak, but it still demands glacier travel, altitude strength, and calm weather.",
    standoutFact:
      "Its northwest ridge has earned a reputation as a training ground for climbers stepping toward bigger Himalayan goals.",
    permitNote:
      "Although easier by 8,000-meter standards, weather, bureaucracy, and border logistics can still shape the expedition.",
    routes: [
      {
        name: "Northwest Ridge",
        side: "Northwest side",
        difficulty: "Most commonly attempted route",
        summary:
          "Moderate by 8,000-meter standards, with long glacier travel and broad snow slopes leading to the upper ridge.",
      },
      {
        name: "Southwest Face variants",
        side: "Southwest side",
        difficulty: "Steeper and less common",
        summary:
          "These lines offer more technical climbing and are used by smaller teams looking beyond the standard route.",
      },
      {
        name: "North Face lines",
        side: "North side",
        difficulty: "Cold, exposed alternatives",
        summary:
          "These routes are less frequented and rely on stronger conditions and independent logistics.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 5700,
        note: "High glacier base",
      },
      {
        name: "Camp 1",
        altitude: 6400,
        note: "Lower ridge camp",
      },
      {
        name: "Camp 2",
        altitude: 7100,
        note: "Broad snow slopes",
      },
      {
        name: "Camp 3",
        altitude: 7450,
        note: "Upper ridge summit camp",
      },
      {
        name: "Summit",
        altitude: 8188,
        note: "Final snow dome",
      },
    ],
  },
  {
    id: "dhaulagiri",
    name: "Dhaulagiri I",
    nepaliName: "Dhaulagiri",
    elevation: 8167,
    region: "Myagdi",
    range: "Dhaulagiri Himal",
    status: "Highest peak fully inside Nepal",
    firstAscentYear: 1960,
    firstAscentTeam: "Kurt Diemberger, Peter Diener, Ernst Forrer, Albin Schelbert, Nyima Dorje, and Nawang Dorje",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Dhaulagiri%20-%20view%20from%20aircraft.jpg",
    highlight:
      "Dhaulagiri rises abruptly above the Kali Gandaki system and feels enormous from every angle, with a reputation for unstable weather and avalanche exposure.",
    standoutFact:
      "It was the last 8,000-meter summit in Nepal to be climbed and remains far more intimidating than its clean profile suggests.",
    permitNote:
      "Even the normal ridge is serious here, and the mountain's storm patterns can shut down summit windows quickly.",
    routes: [
      {
        name: "Northeast Ridge",
        side: "Northeast side",
        difficulty: "Standard expedition route",
        summary:
          "The first-ascent line remains the most repeated route, combining glacier movement, ridge exposure, and heavy weather risk.",
      },
      {
        name: "Pear Buttress / North Face approaches",
        side: "North side",
        difficulty: "Historically difficult",
        summary:
          "Early expeditions focused here, but the terrain proved much more problematic than expected.",
      },
      {
        name: "South Face",
        side: "South side",
        difficulty: "One of the hardest unclimbed-style faces in the Himalaya",
        summary:
          "A legendary objective with sustained seriousness, avalanche exposure, and very limited successful progress.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 4740,
        note: "Hidden Valley approach",
      },
      {
        name: "Camp 1",
        altitude: 5850,
        note: "Lower glacier camp",
      },
      {
        name: "Camp 2",
        altitude: 6400,
        note: "Upper snow basin",
      },
      {
        name: "Camp 3",
        altitude: 7100,
        note: "Ridge camp",
      },
      {
        name: "Camp 4",
        altitude: 7400,
        note: "High summit camp",
      },
      {
        name: "Summit",
        altitude: 8167,
        note: "Broad storm-exposed crest",
      },
    ],
  },
  {
    id: "manaslu",
    name: "Manaslu",
    nepaliName: "Manaslu",
    elevation: 8163,
    region: "Gorkha",
    range: "Mansiri Himal",
    status: "Classic circuit expedition peak",
    firstAscentYear: 1956,
    firstAscentTeam: "Toshio Imanishi and Gyalzen Norbu, Japanese expedition",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Sunrise%2C%20Manaslu.jpg",
    highlight:
      "Manaslu combines a famous trekking circuit with a serious summit mountain known for avalanche terrain on its normal route.",
    standoutFact:
      "Its northeast-side normal route is now common, but the mountain still punishes poor timing with heavy snow and slab instability.",
    permitNote:
      "Because so many teams use the same line, route fixing and weather windows strongly influence expedition flow.",
    routes: [
      {
        name: "Northeast Face / Normal Route",
        side: "Northeast side",
        difficulty: "Popular standard expedition route",
        summary:
          "A long snow and glacier route that climbs through multiple plateaus before the final summit ridge.",
      },
      {
        name: "East Ridge",
        side: "East side",
        difficulty: "More technical alternative",
        summary:
          "A steeper and more selective line used by stronger teams seeking a less traveled route.",
      },
      {
        name: "Northeast Face direct variants",
        side: "Northeast face",
        difficulty: "Steeper line choice",
        summary:
          "Direct versions trim the normal route's zigzags but add hazard and technical complexity.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 4800,
        note: "Moraine base below the glacier",
      },
      {
        name: "Camp 1",
        altitude: 5700,
        note: "Lower glacier camp",
      },
      {
        name: "Camp 2",
        altitude: 6400,
        note: "Intermediate snow plateau",
      },
      {
        name: "Camp 3",
        altitude: 6800,
        note: "Upper plateau camp",
      },
      {
        name: "Camp 4",
        altitude: 7400,
        note: "High summit camp",
      },
      {
        name: "Summit",
        altitude: 8163,
        note: "Final exposed ridge",
      },
    ],
  },
  {
    id: "annapurna",
    name: "Annapurna I",
    nepaliName: "Annapurna",
    elevation: 8091,
    region: "Kaski",
    range: "Annapurna Himal",
    status: "Historically dangerous 8000er",
    firstAscentYear: 1950,
    firstAscentTeam: "Maurice Herzog and Louis Lachenal, French Annapurna expedition",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/South%20Face%20of%20Annapurna%20I%20(Main).jpg",
    highlight:
      "Annapurna is beautiful, historic, and notorious, carrying one of the strongest reputations for objective danger among the big peaks.",
    standoutFact:
      "It was the first 8,000-meter mountain ever climbed, but its avalanche history gives it a very different reputation from Everest or Cho Oyu.",
    permitNote:
      "Climbers respect Annapurna for steep terrain, unstable snow, and the need to move efficiently during narrow safe windows.",
    routes: [
      {
        name: "North Face",
        side: "North side",
        difficulty: "Historic first-ascent route",
        summary:
          "The 1950 French line made history here, but Annapurna's objective hazards remain part of every route discussion.",
      },
      {
        name: "South Face",
        side: "South side",
        difficulty: "Major technical wall",
        summary:
          "A huge alpine wall associated with difficult route finding, serac danger, and elite-level commitment.",
      },
      {
        name: "Dutch Rib / modern variants",
        side: "Northwest side",
        difficulty: "Alternative modern attempts",
        summary:
          "Teams sometimes look for safer or more direct options, but no line here is casual.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 4190,
        note: "Lower valley staging camp",
      },
      {
        name: "Camp 1",
        altitude: 5100,
        note: "Glacier entry camp",
      },
      {
        name: "Camp 2",
        altitude: 5900,
        note: "Under the upper face",
      },
      {
        name: "Camp 3",
        altitude: 6500,
        note: "Exposed upper camp",
      },
      {
        name: "Camp 4",
        altitude: 7400,
        note: "High assault camp",
      },
      {
        name: "Summit",
        altitude: 8091,
        note: "Knife-edge summit area",
      },
    ],
  },
  {
    id: "ama-dablam",
    name: "Ama Dablam",
    nepaliName: "Ama Dablam",
    elevation: 6812,
    region: "Khumbu",
    range: "Khumbu Himal",
    status: "Iconic technical ridge climb",
    firstAscentYear: 1961,
    firstAscentTeam: "Mike Gill, Barry Bishop, Mike Ward, and Wally Romanes",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ama%20Dablam.jpg",
    highlight:
      "Ama Dablam is one of Nepal's most elegant peaks, and its striking shape translates into steep, exposed climbing.",
    standoutFact:
      "The Southwest Ridge is famous not just for beauty but for its dramatic camps perched on narrow ledges high above the valley.",
    permitNote:
      "Compared with 8,000-meter expeditions, Ama Dablam is shorter but much more technical on rock, mixed terrain, and fixed sections.",
    routes: [
      {
        name: "Southwest Ridge",
        side: "Southwest ridge",
        difficulty: "Classic technical route",
        summary:
          "The standard line follows sharp ridges and mixed climbing terrain, with exposed camps and spectacular views.",
      },
      {
        name: "North Ridge",
        side: "North side",
        difficulty: "Less common technical route",
        summary:
          "A more involved alternative that appeals to teams looking for quieter terrain and different climbing character.",
      },
      {
        name: "Lagunak Ridge",
        side: "South face",
        difficulty: "Serious alpine route",
        summary:
          "A demanding line that joins the upper mountain after committing technical climbing lower down.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 4600,
        note: "Pangboche-side base",
      },
      {
        name: "Camp 1",
        altitude: 5700,
        note: "Rocky ledge camp",
      },
      {
        name: "Camp 2",
        altitude: 6000,
        note: "Exposed ridge bivouac",
      },
      {
        name: "Camp 3",
        altitude: 6300,
        note: "Higher attack camp when used",
      },
      {
        name: "Summit",
        altitude: 6812,
        note: "Sharp final crest",
      },
    ],
  },
  {
    id: "machapuchare",
    name: "Machapuchare",
    nepaliName: "Machhapuchhre",
    elevation: 6993,
    region: "Kaski",
    range: "Annapurna Himal",
    status: "Sacred protected summit",
    firstAscentYear: "Unclimbed",
    firstAscentTeam: "No official summit ascent; Wilfrid Noyce and A. D. M. Cox stopped short in 1957 under the permit terms of Jimmy Roberts's British team",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Mount%20Machhapuchchhre%2C%20Nepal.JPG",
    highlight:
      "Machapuchare's fishtail silhouette is one of Nepal's best-known mountain forms, and its protected summit status gives it a unique place in the catalog.",
    standoutFact:
      "Unlike the other mountains here, its story is defined by restraint: the best-known expedition deliberately stopped below the top.",
    permitNote:
      "Summit climbing is not open; this entry highlights history, geography, and why the mountain is culturally special.",
    routes: [
      {
        name: "North Ridge historical attempt",
        side: "North ridge",
        difficulty: "Historic near-summit line",
        summary:
          "The 1957 British team climbed this line to within roughly 150 feet of the summit and stopped out of respect for the permit conditions.",
      },
      {
        name: "Cultural protection status",
        side: "All aspects",
        difficulty: "No public summit route",
        summary:
          "Modern discussion centers on protection, not expedition planning, because the mountain is treated as sacred and closed to summiting.",
      },
      {
        name: "Annapurna Sanctuary viewpoints",
        side: "Trekking perspective",
        difficulty: "Observation only",
        summary:
          "Visitors most often experience Machapuchare from classic trekking viewpoints rather than climbing permits.",
      },
    ],
    camps: [
      {
        name: "Sanctuary Approach",
        altitude: 3700,
        note: "Common viewing terrain",
      },
      {
        name: "Historical High Camp",
        altitude: 5600,
        note: "Used on the 1957 attempt",
      },
      {
        name: "Near-Summit Point",
        altitude: 6945,
        note: "Stopped short below the sacred summit",
      },
      {
        name: "Protected Summit",
        altitude: 6993,
        note: "No official summit ascent",
      },
    ],
  },
  {
    id: "langtang-lirung",
    name: "Langtang Lirung",
    nepaliName: "Langtang Lirung",
    elevation: 7234,
    region: "Langtang",
    range: "Langtang Himal",
    status: "Valley-dominating relief peak",
    firstAscentYear: 1978,
    firstAscentTeam: "Seishi Wada and Pemba Tsering Sherpa, Japanese expedition",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lirung.jpg",
    highlight:
      "Langtang Lirung rises dramatically above its valley, making it look even bigger than many taller peaks in photographs from below.",
    standoutFact:
      "Its enormous local relief and avalanche history make it feel much more serious than its raw elevation ranking suggests.",
    permitNote:
      "The mountain's steep faces and history of difficult attempts give it a more alpinist reputation than trekking-peak reputation.",
    routes: [
      {
        name: "East Ridge",
        side: "East ridge",
        difficulty: "Historic first-ascent line",
        summary:
          "The 1978 Japanese expedition climbed the East Ridge to claim the first ascent of the highest peak in the Langtang Himal.",
      },
      {
        name: "Southeast Ridge",
        side: "Southeast side",
        difficulty: "Technical expedition route",
        summary:
          "A common alternative line that still demands serious judgment on snow and avalanche conditions.",
      },
      {
        name: "South Face attempts",
        side: "South face",
        difficulty: "High commitment alpine objective",
        summary:
          "The face has drawn bold climbers because of its scale, steepness, and directness.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 4300,
        note: "Langtang-side expedition base",
      },
      {
        name: "Camp 1",
        altitude: 5200,
        note: "Lower glacier camp",
      },
      {
        name: "Camp 2",
        altitude: 6100,
        note: "Ridge staging camp",
      },
      {
        name: "Camp 3",
        altitude: 6700,
        note: "High ridge camp",
      },
      {
        name: "Summit",
        altitude: 7234,
        note: "Highest point in Langtang Himal",
      },
    ],
  },
  {
    id: "gaurishankar",
    name: "Gaurishankar",
    nepaliName: "Gaurishankar",
    elevation: 7134,
    region: "Dolakha",
    range: "Rolwaling Himal",
    status: "Spiritually significant border peak",
    firstAscentYear: 1979,
    firstAscentTeam: "John Roskelley and Dorje Sherpa",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Mount%20Gauri%20Shankar.jpg",
    highlight:
      "Gaurishankar stands at the meeting point of mountaineering and spiritual geography, looming over Rolwaling with a deeply revered identity.",
    standoutFact:
      "Nepal Standard Time is based on the meridian of this mountain, giving it a subtle role in national life beyond climbing.",
    permitNote:
      "Its sacred associations matter as much as its climbing history, so the mountain is often discussed with cultural context first.",
    routes: [
      {
        name: "Southwest Ridge",
        side: "Southwest side",
        difficulty: "First-ascent route family",
        summary:
          "The successful 1979 ascent used terrain leading onto the ridge system and then to the main summit.",
      },
      {
        name: "South Face variants",
        side: "South face",
        difficulty: "Steeper alpine objectives",
        summary:
          "Later teams explored harder lines on the face and ridges leading to subsidiary summits and the main peak.",
      },
      {
        name: "Rolwaling glacier approaches",
        side: "Southwestern approaches",
        difficulty: "Remote expedition access",
        summary:
          "Much of the challenge begins with access and route finding before the technical climbing even starts.",
      },
    ],
    camps: [
      {
        name: "Base Camp",
        altitude: 4600,
        note: "Rolwaling expedition base",
      },
      {
        name: "Camp 1",
        altitude: 5600,
        note: "Lower glacier camp",
      },
      {
        name: "Camp 2",
        altitude: 6250,
        note: "Upper route camp",
      },
      {
        name: "Camp 3",
        altitude: 6800,
        note: "High camp below summit ridge",
      },
      {
        name: "Summit",
        altitude: 7134,
        note: "Main summit of Gaurishankar",
      },
    ],
  },
];
const mountainViewPhotos = {
  lhotse: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Lhotse.jpg",
    alt: "South face of Lhotse in Nepal",
  },
  "langtang-lirung": {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Langtang%20lirung.JPG",
    alt: "Langtang Lirung in Nepal",
  },
};

const mountainPhotoGallery = {
  everest: {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20Summit.jpg",
      alt: "Summit view on Mount Everest",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20summit%20picture%20x.jpg",
      alt: "Climber on the summit of Mount Everest",
    },
  },
  kanchenjunga: {
    summit: {
      src: "https://himalayantrekkers.com/_next/image?url=https%3A%2F%2Fapi.himalayantrekkers.com%2Fapi%2Ffile-upload%2Ftrips%252FMarch2021%252Fkanchenjunga-expedition.jpg&w=3840&q=75",
      alt: "Summit view on Kanchenjunga",
    },
    climbing: {
      src: "https://scontent-lax3-1.xx.fbcdn.net/v/t1.6435-9/97989056_2914735241914470_1917862305375191040_n.jpg?stp=dst-jpg_s1080x2048_tt6&_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_ohc=Sa7qRwLjsUwQ7kNvwEsrCzc&_nc_oc=Adr4CUy8EqF-OM-pzHze-uJgwr0y8J1JA321s5r-ONdfVpSH6mVTAusBsaGYvhvlQNY&_nc_zt=23&_nc_ht=scontent-lax3-1.xx&_nc_gid=fX_RZsb1MGvE_Acp8j5Gzw&_nc_ss=7a3a8&oh=00_Af3stLyipozlEsh_dhOvdBBctndnroaTc-eWXJD8Hg6hSg&oe=6A0F50CD",
      alt: "Climber on the summit of Kanchenjunga",
    },
  },
  lhotse: {
    summit: {
      src: "https://media.himalayanrecreation.com/uploads/media/Lhotse/Summit%20Mount%20lhotse.webp",
      alt: "Summit view on Mount Everest",
    },
    climbing: {
      src: "https://adventureconsultants.com/uploads/Himalaya/Lhotse/P1020201Guy-Cotter-SL.jpg",
      alt: "Climber on the summit of Mount Everest",
    },
  },
  makalu: {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20Summit.jpg",
      alt: "Summit view on Mount Everest",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20summit%20picture%20x.jpg",
      alt: "Climber on the summit of Mount Everest",
    },
  },
  "cho-oyu": {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20Summit.jpg",
      alt: "Summit view on Mount Everest",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20summit%20picture%20x.jpg",
      alt: "Climber on the summit of Mount Everest",
    },
  },
  dhaulagiri: {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20Summit.jpg",
      alt: "Summit view on Mount Everest",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20summit%20picture%20x.jpg",
      alt: "Climber on the summit of Mount Everest",
    },
  },
  manaslu: {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Climber%20Summit%20Manaslu%208163m.jpg",
      alt: "Climber reaching the summit of Manaslu",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20summit%20picture%20x.jpg",
      alt: "Climber on the summit of Mount Everest",
    },
  },
  annapurna: {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Climber%20Summit%20Manaslu%208163m.jpg",
      alt: "Climber reaching the summit of Manaslu",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20summit%20picture%20x.jpg",
      alt: "Climber on the summit of Mount Everest",
    },
  },
  "langtang-lirung": {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Climber%20Summit%20Manaslu%208163m.jpg",
      alt: "Climber reaching the summit of Manaslu",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Everest%20summit%20picture%20x.jpg",
      alt: "Climber on the summit of Mount Everest",
    },
  },
  gaurishankar: {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/On%20the%20summit%20of%20Ama%20Dablam.png",
      alt: "Mountaineer on the summit of Ama Dablam",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Ama%20Dablam%20camp%202.jpg",
      alt: "Camp 2 on Ama Dablam during the climb",
    },
  },
  machapuchare: {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/On%20the%20summit%20of%20Ama%20Dablam.png",
      alt: "Mountaineer on the summit of Ama Dablam",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Ama%20Dablam%20camp%202.jpg",
      alt: "Camp 2 on Ama Dablam during the climb",
    },
  }, "ama-dablam": {
    summit: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/On%20the%20summit%20of%20Ama%20Dablam.png",
      alt: "Mountaineer on the summit of Ama Dablam",
    },
    climbing: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Ama%20Dablam%20camp%202.jpg",
      alt: "Camp 2 on Ama Dablam during the climb",
    },
  },
};

const filters = {
  search: "",
  region: "All regions",
  sortBy: "elevation-desc",
  eightThousandOnly: false,
};

const cardContainer = document.getElementById("card-container");
const resultsCount = document.getElementById("results-count");
const resultsTitle = document.getElementById("results-title");
const emptyState = document.getElementById("empty-state");
const statsPanel = document.getElementById("stats-panel");
const searchInput = document.getElementById("search-input");
const regionFilter = document.getElementById("region-filter");
const sortSelect = document.getElementById("sort-select");
const eightThousandToggle = document.getElementById("eight-thousand-toggle");
const resetButton = document.getElementById("reset-button");
const detailModal = document.getElementById("detail-modal");
const detailBackdrop = document.getElementById("detail-backdrop");
const closeButton = document.getElementById("close-button");
const detailImage = document.getElementById("detail-image");
const detailTitle = document.getElementById("detail-title");
const detailSubtitle = document.getElementById("detail-subtitle");
const detailSummary = document.getElementById("detail-summary");
const detailFacts = document.getElementById("detail-facts");
const photoGallery = document.getElementById("photo-gallery");
const routeList = document.getElementById("route-list");
const campList = document.getElementById("camp-list");
let currentPhotoIndex = 0;

function formatElevation(elevation) {
  return `${Number(elevation).toLocaleString()} m`;
}

function getRegions() {
  const uniqueRegions = mountains.map((mountain) => mountain.region);
  return ["All regions", ...new Set(uniqueRegions)];
}

function createStatCard(label, value) {
  const statCard = document.createElement("article");
  statCard.className = "stat-card";

  const labelElement = document.createElement("p");
  labelElement.className = "stat-label";
  labelElement.textContent = label;

  const valueElement = document.createElement("p");
  valueElement.className = "stat-value";
  valueElement.textContent = value;

  statCard.append(labelElement, valueElement);
  return statCard;
}

function renderStats() {
  const totalPeaks = mountains.length;
  const eightThousanders = mountains.filter(
    (mountain) => mountain.elevation >= 8000,
  ).length;
  const highestPeak = mountains.reduce((highest, mountain) =>
    mountain.elevation > highest.elevation ? mountain : highest,
  );
  const regionsCovered = new Set(mountains.map((mountain) => mountain.region)).size;

  statsPanel.innerHTML = "";
  statsPanel.append(
    createStatCard("Mountains in catalog", totalPeaks),
    createStatCard("8,000m peaks", eightThousanders),
    createStatCard("Highest summit", highestPeak.name),
    createStatCard("Regions represented", regionsCovered),
  );
}

function buildRegionOptions() {
  getRegions().forEach((region) => {
    const option = document.createElement("option");
    option.value = region;
    option.textContent = region;
    regionFilter.appendChild(option);
  });
}

function getFilteredMountains() {
  let filteredMountains = [...mountains];

  if (filters.search) {
    filteredMountains = filteredMountains.filter((mountain) => {
      const searchableText = [
        mountain.name,
        mountain.nepaliName,
        mountain.range,
        mountain.status,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(filters.search.toLowerCase());
    });
  }

  if (filters.region !== "All regions") {
    filteredMountains = filteredMountains.filter(
      (mountain) => mountain.region === filters.region,
    );
  }

  if (filters.eightThousandOnly) {
    filteredMountains = filteredMountains.filter(
      (mountain) => mountain.elevation >= 8000,
    );
  }

  if (filters.sortBy === "elevation-desc") {
    filteredMountains.sort((a, b) => b.elevation - a.elevation);
  } else if (filters.sortBy === "elevation-asc") {
    filteredMountains.sort((a, b) => a.elevation - b.elevation);
  } else if (filters.sortBy === "name-asc") {
    filteredMountains.sort((a, b) => a.name.localeCompare(b.name));
  }

  return filteredMountains;
}

function createFactItem(label, value) {
  const item = document.createElement("li");

  const labelSpan = document.createElement("span");
  labelSpan.className = "fact-label";
  labelSpan.textContent = `${label}: `;

  item.append(labelSpan, value);
  return item;
}

function applyImageFallback(image, label) {
  image.classList.remove("image-fallback");
  image.onerror = () => {
    image.src = fallbackImage;
    image.classList.add("image-fallback");
    image.alt = `${label} fallback mountain view`;
  };
}

function createMountainCard(mountain) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "mountain-card";
  card.setAttribute("aria-label", `Open details for ${mountain.name}`);

  const image = document.createElement("img");
  image.className = "mountain-image";
  image.src = mountain.image;
  image.alt = `${mountain.name} in Nepal`;
  applyImageFallback(image, mountain.name);

  const body = document.createElement("div");
  body.className = "mountain-body";

  const heading = document.createElement("div");
  heading.className = "mountain-heading";

  const titleGroup = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = mountain.name;
  const meta = document.createElement("p");
  meta.className = "mountain-meta";
  meta.textContent = `${mountain.nepaliName} • ${mountain.region}, ${mountain.range}`;
  titleGroup.append(title, meta);

  const badge = document.createElement("div");
  badge.className = "elevation-badge";
  badge.textContent = formatElevation(mountain.elevation);
  heading.append(titleGroup, badge);

  const story = document.createElement("p");
  story.className = "mountain-story";
  story.textContent = mountain.highlight;

  const facts = document.createElement("ul");
  facts.className = "fact-list";
  facts.append(
    createFactItem("Status", mountain.status),
    createFactItem("First ascent", `${mountain.firstAscentYear}`),
    createFactItem("Why it stands out", mountain.standoutFact),
  );

  body.append(heading, story, facts);
  card.append(image, body);
  card.addEventListener("click", () => openMountainDetail(mountain.id));
  return card;
}

function updateResultsHeader(filteredMountains) {
  const activeRegion =
    filters.region === "All regions" ? "All regions" : filters.region;
  const titleText = filters.eightThousandOnly
    ? `8,000m Peaks in ${activeRegion}`
    : `Mountains in ${activeRegion}`;

  resultsTitle.textContent = titleText;
  resultsCount.textContent = `${filteredMountains.length} result${filteredMountains.length === 1 ? "" : "s"
    }`;
}

function renderCatalog() {
  const filteredMountains = getFilteredMountains();
  cardContainer.innerHTML = "";

  filteredMountains.forEach((mountain) => {
    cardContainer.appendChild(createMountainCard(mountain));
  });

  updateResultsHeader(filteredMountains);
  emptyState.hidden = filteredMountains.length !== 0;
}

function resetFilters() {
  filters.search = "";
  filters.region = "All regions";
  filters.sortBy = "elevation-desc";
  filters.eightThousandOnly = false;

  searchInput.value = "";
  regionFilter.value = "All regions";
  sortSelect.value = "elevation-desc";
  eightThousandToggle.checked = false;

  renderCatalog();
}

function createFactBlock(label, value) {
  const block = document.createElement("article");
  block.className = "fact-block";

  const heading = document.createElement("h4");
  heading.textContent = label;

  const text = document.createElement("p");
  text.textContent = value;

  block.append(heading, text);
  return block;
}

function renderRoutes(mountain) {
  routeList.innerHTML = "";

  mountain.routes.forEach((route) => {
    const card = document.createElement("article");
    card.className = "route-card";

    const meta = document.createElement("p");
    meta.className = "route-meta";
    meta.textContent = `${route.side} • ${route.difficulty}`;

    const title = document.createElement("h4");
    title.textContent = route.name;

    const description = document.createElement("p");
    description.className = "route-description";
    description.textContent = route.summary;

    card.append(meta, title, description);
    routeList.appendChild(card);
  });
}

function renderCamps(mountain) {
  campList.innerHTML = "";

  mountain.camps.forEach((camp) => {
    const card = document.createElement("article");
    card.className = "camp-card";

    const meta = document.createElement("p");
    meta.className = "camp-meta";
    meta.textContent = formatElevation(camp.altitude);

    const title = document.createElement("h4");
    title.textContent = camp.name;

    const note = document.createElement("p");
    note.className = "camp-note";
    note.textContent = camp.note;

    card.append(meta, title, note);
    campList.appendChild(card);
  });
}

function createPhotoCard(photo) {
  const card = document.createElement("article");
  card.className = "photo-card photo-slide";

  const image = document.createElement("img");
  image.src = photo.src;
  image.alt = photo.alt;
  applyImageFallback(image, photo.alt);
  card.append(image);
  return card;
}

function createPhotoEmptyCard(title, message) {
  const card = document.createElement("article");
  card.className = "photo-empty photo-slide";

  const heading = document.createElement("h4");
  heading.textContent = title;

  const text = document.createElement("p");
  text.textContent = message;

  card.append(heading, text);
  return card;
}

function updatePhotoCarousel(slides, track, status, prevButton, nextButton, dots) {
  track.style.transform = `translateX(-${currentPhotoIndex * 100}%)`;
  status.textContent = `${currentPhotoIndex + 1} / ${slides.length}`;
  prevButton.disabled = currentPhotoIndex === 0;
  nextButton.disabled = currentPhotoIndex === slides.length - 1;

  dots.forEach((dot, index) => {
    dot.classList.toggle("is-active", index === currentPhotoIndex);
    dot.setAttribute("aria-current", index === currentPhotoIndex ? "true" : "false");
  });
}

function renderPhotoGallery(mountain) {
  const gallery = mountainPhotoGallery[mountain.id] || {};
  const viewPhoto = mountainViewPhotos[mountain.id];
  photoGallery.innerHTML = "";
  currentPhotoIndex = 0;

  const slides = [];
  if (viewPhoto) {
    slides.push(createPhotoCard(viewPhoto));
  }
  if (gallery.summit) {
    slides.push(createPhotoCard(gallery.summit));
  } else {
    slides.push(
      createPhotoEmptyCard(
        "Summit photo",
        "No verified public summit photo was found for this mountain yet.",
      ),
    );
  }

  if (gallery.climbing) {
    slides.push(createPhotoCard(gallery.climbing));
  } else {
    slides.push(
      createPhotoEmptyCard(
        "Climbing photo",
        mountain.firstAscentYear === "Unclimbed"
          ? "No climbing photo is shown here because this mountain does not have an official summit ascent."
          : "No verified public climbing-on-route photo was found for this mountain yet.",
      ),
    );
  }

  const carousel = document.createElement("div");
  carousel.className = "photo-carousel";

  const controls = document.createElement("div");
  controls.className = "photo-carousel-controls";

  const prevButton = document.createElement("button");
  prevButton.type = "button";
  prevButton.className = "photo-carousel-button";
  prevButton.textContent = "Previous";

  const status = document.createElement("p");
  status.className = "photo-carousel-status";

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "photo-carousel-button";
  nextButton.textContent = "Next";

  controls.append(prevButton, status, nextButton);

  const track = document.createElement("div");
  track.className = "photo-carousel-track";
  slides.forEach((slide) => track.appendChild(slide));

  const dotsWrap = document.createElement("div");
  dotsWrap.className = "photo-carousel-dots";
  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "photo-carousel-dot";
    dot.setAttribute("aria-label", `Go to photo ${index + 1}`);
    dot.addEventListener("click", () => {
      currentPhotoIndex = index;
      updatePhotoCarousel(slides, track, status, prevButton, nextButton, dots);
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  prevButton.addEventListener("click", () => {
    if (currentPhotoIndex > 0) {
      currentPhotoIndex -= 1;
      updatePhotoCarousel(slides, track, status, prevButton, nextButton, dots);
    }
  });

  nextButton.addEventListener("click", () => {
    if (currentPhotoIndex < slides.length - 1) {
      currentPhotoIndex += 1;
      updatePhotoCarousel(slides, track, status, prevButton, nextButton, dots);
    }
  });

  carousel.append(controls, track, dotsWrap);
  photoGallery.appendChild(carousel);
  updatePhotoCarousel(slides, track, status, prevButton, nextButton, dots);
}

function openMountainDetail(mountainId) {
  const mountain = mountains.find((item) => item.id === mountainId);

  if (!mountain) {
    return;
  }

  detailTitle.textContent = mountain.name;
  detailSubtitle.textContent = `${mountain.nepaliName} • ${mountain.region}, ${mountain.range} • ${formatElevation(mountain.elevation)}`;
  detailSummary.textContent = mountain.highlight;
  detailImage.classList.remove("image-fallback");
  detailImage.src = mountain.image;
  detailImage.alt = `${mountain.name} detail view`;
  applyImageFallback(detailImage, mountain.name);

  detailFacts.innerHTML = "";
  detailFacts.append(
    createFactBlock("Status", mountain.status),
    createFactBlock("First summit year", `${mountain.firstAscentYear}`),
    createFactBlock("First team to climb it", mountain.firstAscentTeam),
    createFactBlock("Permit or climbing note", mountain.permitNote),
    createFactBlock("Standout detail", mountain.standoutFact),
    createFactBlock("Normal route feel", mountain.routes[0].summary),
  );

  renderPhotoGallery(mountain);
  renderRoutes(mountain);
  renderCamps(mountain);

  detailModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeMountainDetail() {
  detailModal.hidden = true;
  document.body.classList.remove("modal-open");
}

function registerEventListeners() {
  searchInput.addEventListener("input", (event) => {
    filters.search = event.target.value.trim();
    renderCatalog();
  });

  regionFilter.addEventListener("change", (event) => {
    filters.region = event.target.value;
    renderCatalog();
  });

  sortSelect.addEventListener("change", (event) => {
    filters.sortBy = event.target.value;
    renderCatalog();
  });

  eightThousandToggle.addEventListener("change", (event) => {
    filters.eightThousandOnly = event.target.checked;
    renderCatalog();
  });

  resetButton.addEventListener("click", resetFilters);
  closeButton.addEventListener("click", closeMountainDetail);
  detailBackdrop.addEventListener("click", closeMountainDetail);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !detailModal.hidden) {
      closeMountainDetail();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderStats();
  buildRegionOptions();
  registerEventListeners();
  renderCatalog();
});
