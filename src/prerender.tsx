import { renderToString } from 'react-dom/server'
import App from './App'
import { guides } from './guides'
import { SITE_URL, FACEBOOK_URL, INSTAGRAM_URL, OG_IMAGE_PATH } from './constants'
import { PRICING_PACKAGES, PAINT } from './pricing'
import { visibleGalleryItems } from './content'

const area = { '@type': 'Country', name: 'Malta' }
const business = {
  '@type': 'AutomotiveBusiness',
  '@id': SITE_URL + '/#business',
  name: 'DrivenGloss Detailing',
  url: SITE_URL + '/',
  telephone: '+35679440999',
  description: 'Mobile detailing throughout Malta and indoor appointments in Mosta.',
  areaServed: area,
  address: { '@type': 'PostalAddress', addressLocality: 'Mosta', addressCountry: 'MT' },
  logo: SITE_URL + '/assets/driven-gloss-logo-512.png',
  image: SITE_URL + OG_IMAGE_PATH,
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Detailing and polishing',
    itemListElement: [...PRICING_PACKAGES, ...PAINT].map((p) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: p.name, areaServed: area },
      ...(p.amount && {
        priceSpecification: { '@type': 'PriceSpecification', minPrice: p.amount, priceCurrency: 'EUR' },
      }),
    })),
  },
}

export const pages = [
  {
    slug: '',
    title: 'Mobile Car Detailing Malta from €35',
    description:
      'Premium mobile detailing at your home or workplace across Malta from €35. Compare packages, paint enhancement from €240 and indoor appointments in Mosta.',
  },
  ...guides,
  {
    slug: 'policies',
    title: 'Privacy, cookies and service policies',
    description: 'Read how DrivenGloss handles enquiries, prices, appointment changes and cookie choices.',
  },
  { slug: '404', title: 'Page not found', description: 'Explore car detailing services across Malta.' },
].map((page) => {
  const { slug, description } = page
  const path = slug ? '/' + slug + '/' : '/'
  const url = SITE_URL + path
  const image =
    'photo' in page && !['stage-1', 'stage-2', 'sealant'].includes(page.service)
      ? visibleGalleryItems.find((item) => item.id === page.photo)?.after.src
      : undefined
  const index = slug !== '404' && slug !== 'policies'
  const graph = [
    business,
    {
      '@type': 'Service',
      name: slug ? page.title : 'Mobile car detailing across Malta',
      serviceType: 'label' in page ? page.label : 'Car detailing',
      provider: { '@id': business['@id'] },
      areaServed: area,
      url,
    },
    ...(slug
      ? [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
              { '@type': 'ListItem', position: 2, name: page.title, item: url },
            ],
          },
        ]
      : []),
  ]
  return {
    slug,
    path,
    title: page.title + ' | DrivenGloss',
    description,
    index,
    image: SITE_URL + (image || OG_IMAGE_PATH),
    url,
    schema: { '@context': 'https://schema.org', '@graph': graph },
    markup: renderToString(<App slug={slug} />),
  }
})
