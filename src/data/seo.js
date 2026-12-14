import { profile } from './profile.js';

const origin = 'https://leeisidro.me';
const role = 'Full-Stack Software Engineer';

export const pages = {
  '/': {
    title: profile.name + ' | ' + role,
    description: 'Explore Lee Gabriel Isidro’s full-stack and machine learning projects, including VoteX, a student election platform, and LIWANAG, a street lighting dashboard.',
    image: 'lee-isidro',
    alt: 'Lee Gabriel Isidro, Full-Stack Software Engineer',
  },
  '/votex': {
    title: 'VoteX – Student Election Platform | ' + profile.name,
    description: 'How Lee Gabriel Isidro built and deployed VoteX for Bataan Christian College with React, Node.js and PostgreSQL, from casting ballots to verifying receipts.',
    image: 'votex',
    alt: 'VoteX student election platform and its results dashboard',
  },
  '/liwanag': {
    title: 'LIWANAG – Street Lighting Dashboard | ' + profile.name,
    description: 'How Lee Gabriel Isidro built a React dashboard for a Balanga City prototype that maps street lighting and shows readings from individual poles.',
    image: 'liwanag',
    alt: 'LIWANAG dashboard showing a street lighting map of Balanga City',
  },
};

export function pageMetadata(pathname) {
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const page = pages[path] ?? pages['/'];
  const url = origin + (pages[path] ? path : '/');
  const image = origin + '/social/' + page.image + '.png';
  const author = {
    '@type': 'Person', '@id': origin + '/#person', name: profile.name,
    url: origin + '/', jobTitle: role, image: origin + profile.photo,
    sameAs: [profile.githubUrl, profile.linkedin],
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': page === pages['/'] ? 'ProfilePage' : 'Article',
    url, name: page.title, description: page.description, image,
    ...(page === pages['/'] ? { mainEntity: author } : { headline: page.title, author }),
  };
  return {
    title: page.title, url, schema,
    tags: {
      description: page.description, author: profile.name,
      'og:type': page === pages['/'] ? 'website' : 'article',
      'og:site_name': profile.name, 'og:title': page.title, 'og:url': url,
      'og:description': page.description, 'og:image': image, 'og:image:alt': page.alt,
      'og:image:width': '1200', 'og:image:height': '630', 'og:image:type': 'image/png',
      'twitter:card': 'summary_large_image', 'twitter:title': page.title,
      'twitter:description': page.description, 'twitter:image': image, 'twitter:image:alt': page.alt,
    },
  };
}
