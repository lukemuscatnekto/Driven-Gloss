import { INDOOR, WATER, RAIN, WORKSPACE } from './constants'

export const guides = [
  {
    label: 'Mobile car wash',
    slug: 'mobile-car-wash-malta',
    service: 'exterior',
    photo: 'jeep-avenger-exterior',
    title: 'Mobile Car Wash in Malta',
    price: 'Mini Detail from €35',
    description:
      'Get a mobile car wash at home or work across Malta. Our van supplies water and power. Compare an exterior wash with Mini Detail from €35.',
    intro:
      'When dust builds up on your car, a safe wash at your own parking space saves you a trip. Choose exterior care or include a quick interior refresh.',
    heading: 'What needs cleaning?',
    advice:
      'For bodywork and wheels alone, ask for an exterior quote. If the cabin needs a vacuum too, Mini Detail includes an exterior wash, wheels, dressed tyres, a dashboard wipe-down and interior glass. Allow around 1–1.5 hours for Mini, depending on size and condition.',
    questions: [
      ['Will I need a tap or socket?', WATER],
      ['Can you work in the rain?', RAIN],
    ],
    related: ['car-valeting-malta', 'car-detailing-mosta'],
  },
  {
    label: 'Interior cleaning',
    slug: 'car-interior-cleaning-malta',
    service: 'interior',
    photo: 'vw-interior',
    title: 'Car Interior Cleaning in Malta',
    price: 'Seat shampoo €10 per seat',
    description:
      'Compare interior car detailing in Malta, from individual seat cleaning to a Deep Detail with shampooing, steam cleaning and extraction where appropriate.',
    intro:
      'Spilled coffee on a single seat? Sand worked into the carpets? A targeted clean can be enough when the rest of the interior is in good condition.',
    heading: 'One seat or a complete cabin refresh?',
    advice:
      'Carpet and mat shampooing is €20. For several problem areas, Deep Detail from €90 includes seat, mat and carpet shampooing, steam cleaning and wet vacuum extraction where appropriate. Allow around 4–5 hours depending on your car. Send us a close-up and a wider photo to help us assess the fabric.',
    questions: [
      [
        'Can I add pet hair removal?',
        'Yes. Select pet hair removal from €15 in your quote and tell us how much of the cabin is affected.',
      ],
      [
        'Will every mark disappear?',
        'Results depend on the material, the spill and how long it has been there. We’ll discuss the likely result with you first.',
      ],
    ],
    related: ['car-valeting-malta', 'mobile-car-wash-malta'],
  },
  {
    label: 'Headlight restoration',
    slug: 'headlight-restoration-malta',
    service: 'headlight-restoration',
    photo: 'toyota-exterior',
    title: 'Headlight Restoration in Malta',
    price: 'Headlight restoration €30',
    description:
      'See our Toyota headlight restoration comparison, check the €30 treatment price and request an assessment for cloudy or yellowed lenses in Malta.',
    intro:
      'If your headlights still look cloudy straight after a wash, the problem may be on the lens surface. Send photos of both headlights in daylight for an initial assessment.',
    heading: 'Check the source of the haze',
    advice:
      'Surface discolouration and moisture inside a lamp can look similar. Tell us about visible cracks, condensation or previous work so we can advise whether exterior restoration makes sense. The Toyota comparison shows the change in lens appearance on one car.',
    questions: [
      ['How much time should I allow?', 'Typically 1–2 hours, depending on condition.'],
      [
        'Can I add this to a package?',
        'Yes. Select headlight restoration under optional extras. With Deep Detail the starting total is €120.',
      ],
    ],
    related: ['mobile-car-wash-malta', 'car-polishing-malta'],
  },
  {
    label: 'Car valeting',
    slug: 'car-valeting-malta',
    service: 'valeting',
    photo: 'jeep-avenger-interior',
    title: 'Car Valeting in Malta',
    price: 'Mini €35 · Full €55 · Deep €90, all starting prices',
    description:
      'Choose a car valeting package in Malta for regular upkeep, a fuller interior clean or deep shampooing. Compare prices and timings before requesting a quote.',
    intro:
      'The condition of your seats and carpets is a useful starting point. A well-kept cabin often needs less work than one with embedded dirt.',
    heading: 'Choose by condition',
    advice:
      'For routine upkeep, Mini combines a wash and a vacuum. Full adds door shuts, interior trim care and spray wax. If your seats or mats need shampooing, Deep includes those treatments and a full interior refresh. Tell us about anything unusual, such as pet hair or stubborn odours.',
    questions: [
      [
        'Is valeting the same as polishing?',
        'A valet cleans and refreshes the vehicle. Machine polishing is a separate treatment for paint defects.',
      ],
      [
        'Can I leave the car at work?',
        'We can visit a suitable private parking space with permission and room to work. Agree access with us on WhatsApp.',
      ],
    ],
    related: ['car-interior-cleaning-malta', 'mobile-car-wash-malta'],
  },
  {
    label: 'Stage 1 polishing',
    slug: 'car-polishing-malta',
    service: 'stage-1',
    photo: 'jeep-avenger-exterior',
    title: 'Car Polishing in Malta | Stage 1',
    price: 'Paint enhancement from €240',
    description:
      'Explore Stage 1 machine polishing in Malta. From €240 including essential clay-bar preparation, a single polishing stage and final protection.',
    intro:
      'If clean paint looks hazy in direct sunlight, light swirls may be scattering the reflections. A single polishing stage aims to restore clarity and gloss.',
    heading: 'Preparation comes first',
    advice:
      'We wash the exterior, wheels and tyres, remove iron and tar as needed, then use a clay bar before inspecting the paint. The €240 starting price includes this preparation. After polishing we prepare the panels, apply the agreed protection and inspect the finish. Allow around 6–8 hours depending on size and condition.',
    questions: [
      ['Where can you polish my car?', WORKSPACE],
      [
        'Is Stage 1 right for deep scratches?',
        'We inspect the paint before recommending a stage. More pronounced defects may benefit from Stage 2, and some marks are too deep to polish out safely.',
      ],
    ],
    related: ['paint-correction-malta', 'ceramic-paint-protection-malta'],
  },
  {
    label: 'Stage 2 correction',
    slug: 'paint-correction-malta',
    service: 'stage-2',
    photo: 'jeep-avenger-exterior',
    title: 'Car Paint Correction in Malta | Stage 2',
    price: 'Price on quotation',
    description:
      'Understand two-stage paint correction in Malta. Compare cutting and refining with Stage 1 and request an inspection for a tailored price.',
    intro:
      'Stage 2 is for paint that needs more correction than a single polishing pass can reasonably provide. The condition of each panel determines what we can safely improve.',
    heading: 'Cutting, then refining',
    advice:
      'After thorough washing and chemical and mechanical decontamination, we inspect the paint. The first stage targets the more visible defects. A second, finer polish improves clarity. We then prepare the panels for protection and check the result. Allow around 1–2 days depending on vehicle size and condition.',
    questions: [
      [
        'How much correction can I expect?',
        'We’ll inspect the paint and talk through achievable improvements. We cannot promise that every scratch will disappear. Stage 1 from €240 may be sufficient for light swirls.',
      ],
      ['Can this be done outdoors?', WORKSPACE],
    ],
    related: ['car-polishing-malta', 'ceramic-paint-protection-malta'],
  },
  {
    label: 'Paint protection',
    slug: 'ceramic-paint-protection-malta',
    service: 'sealant',
    photo: 'jeep-avenger-exterior',
    title: 'Ceramic Sealant & Paint Protection in Malta',
    price: 'Sealant by quotation · Ceramic spray €20',
    description:
      'Compare ceramic sealant, ceramic spray and wax protection for your car in Malta. Ask which finish is suitable after a wash or machine polish.',
    intro:
      'Water beading and easier maintenance are two reasons to protect clean paint. Your washing routine and the condition of the surface guide the choice of finish.',
    heading: 'Which finish suits your car?',
    advice:
      'Full Detail from €55 includes spray wax. Ceramic spray is a separate €20 add-on. A ceramic sealant can add gloss, water repellency and an extra layer of surface protection, including after machine polishing. A professional ceramic coating is a different treatment and is not included in these options.',
    questions: [
      [
        'Will sealant remove swirls?',
        'Sealant protects the finish. If you want to improve existing swirl marks, ask about polishing first.',
      ],
      [
        'Is a specific sealant included with polishing?',
        'We agree appropriate final protection with you after inspection. Ask about a ceramic sealant when you request a quote.',
      ],
    ],
    related: ['car-polishing-malta', 'paint-correction-malta'],
  },
  {
    label: 'Detailing in Mosta',
    slug: 'car-detailing-mosta',
    service: INDOOR ? 'garage' : 'mobile',
    photo: 'boot-spare-wheel-well',
    title: 'Car Detailing in Mosta & Across Malta',
    price: 'Detailing from €35',
    description: INDOOR
      ? 'Request an indoor detailing appointment at our Mosta garage or choose mobile service anywhere in Malta. Compare working spaces, rain options and prices.'
      : 'Based in Mosta, we travel to homes and workplaces across Malta for mobile car detailing.',
    intro: INDOOR
      ? 'Our garage is in Mosta. Our mobile service covers all of Malta. Choose indoor care by appointment or let us come to your home, workplace or suitable private space.'
      : WATER,
    heading: 'When an indoor space helps',
    advice:
      WORKSPACE +
      ' For regular upkeep, our self-contained van can come to your home or workplace. Share your locality, vehicle and preferred day on WhatsApp.',
    questions: [
      [
        'Can I arrive without an appointment?',
        'Please agree a time with us on WhatsApp before travelling. We’ll confirm arrangements privately.',
      ],
      ['What if the weather changes?', RAIN],
    ],
    related: ['mobile-car-wash-malta', 'car-polishing-malta'],
  },
]
