// Central place for site-wide settings.
// Fill in the empty values when you have them; anything left empty is hidden on the site.

export const site = {
  name: 'Indigo Brain Box',
  tagline: 'Find the business you were meant to start',
  contactEmail: '', // e.g. 'hello@indigobrainbox.com'

  socials: {
    x: '', // e.g. 'https://x.com/indigobrainbox'
    instagram: '',
    linkedin: '',
  },

  founder: {
    name: 'P.U.O',
    role: 'Founder & CEO',
    bio: 'She is a young female computer science graduate.',
    photo: '/coverup.jpg',
    socials: {
      x: '',
      linkedin: '',
    },
  },
};

export const socialIcons = {
  x: 'ti-brand-x',
  instagram: 'ti-brand-instagram',
  linkedin: 'ti-brand-linkedin',
};

export const socialLabels = {
  x: 'X (Twitter)',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
};

/** Returns only the social links that have a URL set. */
export function activeSocials(socials) {
  return Object.entries(socials)
    .filter(([, url]) => Boolean(url))
    .map(([key, url]) => ({ key, url, icon: socialIcons[key], label: socialLabels[key] }));
}