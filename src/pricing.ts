export const PRICING_PACKAGES = [
  {
    id: 'mini-detail',
    duration: '1–1.5 hours',
    name: 'Mini Detail',
    amount: 35,
    description: 'For a regularly maintained car that needs a freshen-up inside and out.',
    features: [
      'Exterior wash',
      'Wheel cleaning',
      'Tyre dressing',
      'Interior vacuum',
      'Dashboard wipe-down',
      'Interior glass cleaning',
    ],
  },
  {
    id: 'full-detail',
    duration: '2–3 hours',
    name: 'Full Detail',
    amount: 55,
    popular: true,
    description: 'For everyday drivers who want more attention inside and a protective finish outside.',
    features: [
      'Everything in Mini Detail',
      'Door shuts cleaned',
      'More thorough interior cleaning',
      'Interior trim dressing',
      'Spray wax protection',
    ],
  },
  {
    id: 'deep-detail',
    duration: '4–5 hours',
    name: 'Deep Detail',
    amount: 90,
    description: 'For a tired cabin, marked upholstery or a car that needs a thorough reset.',
    features: [
      'Everything in Full Detail',
      'Seat shampooing',
      'Carpet and mat shampooing',
      'Steam cleaning',
      'Wet vacuum extraction where appropriate',
      'Iron fallout removal',
      'Tar removal where needed',
      'Full interior refresh',
    ],
  },
]

export const EXTRA_SERVICES = [
  { id: 'seat-shampoo', name: 'Seat Shampoo', amount: 10, perSeat: true },
  { id: 'carpet-mat-shampoo', name: 'Carpet & Mat Shampoo', amount: 20 },
  { id: 'pet-hair-removal', name: 'Pet Hair Removal', amount: 15, from: true },
  { id: 'engine-bay-clean', name: 'Engine Bay Cleaning', amount: 25 },
  { id: 'headlight-restoration', name: 'Headlight Restoration', amount: 30 },
  { id: 'clay-bar-wax-protection', name: 'Clay Bar & Wax Protection', amount: 35, from: true },
  { id: 'ceramic-spray-protection', name: 'Ceramic Spray Protection', amount: 20 },
  { id: 'glass-water-repellent', name: 'Glass Water Repellent', amount: 15 },
  { id: 'odour-treatment', name: 'Odour Treatment', amount: 20 },
].map((extra) => ({
  ...extra,
  price: (extra.from ? 'From ' : '') + '€' + extra.amount + (extra.perSeat ? ' per seat' : ''),
}))

export const PAINT = [
  {
    id: 'stage-1',
    duration: '6–8 hours',
    name: 'Stage 1 Paint Enhancement',
    amount: 240,
    description:
      'A single polishing stage restores gloss and clarity and softens the appearance of fine swirls.',
    features: [
      'Exterior wash, wheel and tyre cleaning',
      'Chemical decontamination including iron fallout and tar where needed',
      'Clay-bar decontamination, included in the starting price',
      'Paint inspection and single-stage machine polishing',
      'Panel preparation and final paint protection',
      'Final inspection',
    ],
  },
  {
    id: 'stage-2',
    duration: '1–2 days',
    name: 'Stage 2 Paint Correction',
    amount: null,
    description:
      'For more visible defects. A cutting stage targets marks before a finer polish refines the finish.',
    features: [
      'Thorough exterior preparation',
      'Chemical and mechanical decontamination',
      'Paint inspection',
      'Initial cutting and correction',
      'Refining and finishing polish',
      'Panel preparation and appropriate paint protection',
      'Final inspection',
    ],
  },
]

export const SERVICES = [
  ...PRICING_PACKAGES,
  ...PAINT,
  { id: 'sealant', name: 'Ceramic Sealant Protection', amount: null },
  { id: 'interior', name: 'Interior Detailing', amount: null },
  { id: 'exterior', name: 'Exterior Detailing / Mobile Car Wash', amount: null },
  { id: 'protection', name: 'Paint Protection Advice', amount: null },
  { id: 'valeting', name: 'Car Valeting', amount: null },
  ...EXTRA_SERVICES,
  { id: 'extras', name: 'Other extras', amount: null },
  { id: 'advice', name: 'Not sure which service I need', amount: null },
]

export const isPaint = (id: string) => PAINT.some((p) => p.id === id)

export function exclusion(service: string, extra: string) {
  if (service === extra) return 'Selected service'
  if (service === 'deep-detail' && ['seat-shampoo', 'carpet-mat-shampoo'].includes(extra)) return 'Included'
  if (isPaint(service) && extra === 'clay-bar-wax-protection') return 'Prep included'
  if ((isPaint(service) || service === 'sealant') && extra === 'ceramic-spray-protection')
    return 'Discuss finish'
  return ''
}

export function estimate(id: string, chosen: string[], seats: number) {
  const item = SERVICES.find((service) => service.id === id)
  const quantity = (key: string) => (key === 'seat-shampoo' ? seats : 1)
  const lines = EXTRA_SERVICES.filter((extra) => chosen.includes(extra.id) && !exclusion(id, extra.id)).map(
    (extra) => ({
      name: extra.name + (extra.perSeat ? ' × ' + seats : ''),
      cost: extra.amount * quantity(extra.id),
    }),
  )
  const base = item?.amount == null ? null : item.amount * quantity(id)
  const total = base == null ? null : base + lines.reduce((sum, line) => sum + line.cost, 0)
  return {
    service: item ? item.name + (id === 'seat-shampoo' ? ' × ' + seats : '') : '',
    base,
    lines,
    price: total == null ? 'Price on quotation' : '€' + total,
  }
}
