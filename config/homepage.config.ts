/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["hosting","review","builder"],
    guides: ["web","guide","tools"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Build a Better Website',
    heroFallbackDescription: 'Hosting reviews and site-building guides, tested and ranked.',
    heroCtaText: 'Read The Review',

    featuredEyebrow: 'Advised',
    featuredTitle: 'Top Picks',

    destinationsEyebrow: 'Compared',
    destinationsTitle: 'Hosting & Builder Reviews',
    destinationsSubtitle: 'Where to host and what to build with',

    guidesEyebrow: 'Build',
    guidesTitle: 'Website Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Web Articles',

    emptyStateTitle: 'Deploying',
    emptyStateDescription: 'Fresh web guides are being deployed now.',

    newsletterTitle: 'Launch Smarter',
    newsletterDescription: 'Hosting picks and site-building guides, monthly',
  },
};
