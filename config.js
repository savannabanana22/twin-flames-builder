/*
 * TWIN FLAMES PACKAGE BUILDER: PRICE LIST
 * ---------------------------------------
 * Every price the builder shows lives here and nowhere else.
 * To change a price, change the number and save. All amounts are USD.
 * Use null for anything that isn't offered. Extras with null are hidden.
 *
 * This file is visible to anyone who views the page source, so it holds
 * client prices only. Keep rates, costs and quote formulas out of it.
 */
window.TF_BUILDER_CONFIG = {
  // Package prices round to the nearest $100, and a $50 result rounds up.
  // Travel is added after rounding, so a $150 day trip stays $150.
  roundTo: 100,

  // Couples choose their hours. The names are kept for contracts and HoneyBook.
  collections: {
    mini: {
      label: 'Mini',
      hours: 6,
      bestFor: 'For micro and backyard weddings',
      covers: 'A little getting ready, your ceremony, cocktail hour and part of your reception.',
      photo: 2700,          // Savanna shoots and edits
      videoOnly: 2700,      // Savanna shoots, highlight reel included
      photoVideo: 4800,     // photo + a second videographer + highlight reel
      additionalPhotographer: 1300,
      additionalVideographer: 1100,
      filmPhotography: 600,
      albumCredit: 0
    },
    classic: {
      label: 'Classic',
      hours: 8,
      bestFor: 'For most weddings',
      covers: 'A full day: getting ready, first look, ceremony, cocktail hour, portraits, and the reception moments that matter most, like first dances, toasts and cake cutting.',
      badge: 'Most popular',
      photo: 3900,
      videoOnly: 3100,
      photoVideo: 6200,
      additionalPhotographer: 1700,
      additionalVideographer: 1500,
      filmPhotography: 800,
      albumCredit: 0
    },
    signature: {
      label: 'Signature',
      hours: 10,
      bestFor: 'For large weddings and full coverage',
      covers: 'Start to finish: unhurried getting ready, first look, ceremony, cocktail hour, sunset portraits, and most or all of your reception, through a formal exit.',
      photo: 5200,
      videoOnly: 4000,
      photoVideo: 8200,
      additionalPhotographer: 2100,
      additionalVideographer: 1900,
      filmPhotography: 1000,
      albumCredit: 150      // built into the price; only applies when photo is included
    }
  },

  // What they're planning: the first question. pricing 'wedding' uses the collections above,
  // 'session' uses the session below. noun fills in phrases like "Wedding date" and "Where is your session?".
  // album fills in {album} in the albums notes further down.
  eventTypes: [
    { id: 'wedding',    label: 'Wedding',           noun: 'wedding',     pricing: 'wedding', album: 'wedding album' },
    { id: 'elopement',  label: 'Elopement',         noun: 'elopement',   pricing: 'wedding', album: 'elopement album' },
    { id: 'engagement', label: 'Engagement session', noun: 'session',    pricing: 'session', short: 'Engagement', album: 'engagement album' },
    { id: 'couples',    label: 'Couples portraits', noun: 'session',     pricing: 'session', short: 'Couples', album: 'portrait album' },
    { id: 'family',     label: 'Family session',    noun: 'session',     pricing: 'session', short: 'Family', album: 'family album' },
    { id: 'proposal',   label: 'Proposal',          noun: 'proposal',    pricing: 'session', short: 'Proposal', album: 'proposal album' },
    { id: 'vowrenewal', label: 'Vow renewal',       noun: 'vow renewal', pricing: 'session', short: 'Vow renewal', album: 'vow renewal album' }
  ],

  // Portrait sessions, proposals and vow renewals: up to two hours, one price, no hours or budget question.
  session: {
    label: 'Session',
    hours: 2,
    photo: 700,
    videoOnly: 700,
    photoVideo: 1300,         // a photographer and a videographer, $100 less than both on their own
    additionalPhotographer: 400,
    additionalVideographer: 400,
    filmPhotography: 200,
    albumCredit: 0,
    includes: {
      photoVideo: 'Includes a second shooter and a 1 to 3 minute film',
      videoOnly: 'Includes a 1 to 3 minute film'
    },
    coverageDesc: {
      both:  'The whole story, in stills and in motion.',
      photo: 'Fine art photographs of your session.',
      video: 'A 1 to 3 minute film of your session.'
    },
    extrasIntro: {
      both:  'Your session already includes me and a second shooter. Add film photography, or grow your team.',
      photo: 'Your session already includes me as your photographer. Add film photography, or grow your team.',
      video: 'Your session already includes me as your videographer. Add another videographer for even more angles.'
    },
    // Extras wording for a session, where the wedding wording talks about the day.
    extrasDesc: {
      filmPhotography: 'A mix of 35mm, medium format and instant film, woven through your session.',
      additionalVideographer: 'Another videographer for more angles and more moments.'
    }
  },

  // "How did you hear about me?" on the About you page. Optional.
  heardFrom: [
    { id: 'instagram', label: 'Instagram' },
    { id: 'tiktok',    label: 'TikTok' },
    { id: 'facebook',  label: 'Facebook' },
    { id: 'pinterest', label: 'Pinterest' },
    { id: 'google',    label: 'Google' },
    { id: 'ai',        label: 'An AI assistant' },
    { id: 'friend',    label: 'A friend or past client' },
    { id: 'vendor',    label: 'A venue or vendor' },
    { id: 'knot',      label: 'The Knot or WeddingWire' },
    { id: 'other',     label: 'Somewhere else' }
  ],

  // A couple chooses exactly one film. The highlight reel comes with every video package.
  // Upgrades replace the reel, so the couple pays only the difference, which depends on the collection.
  films: {
    highlight: { label: 'Highlight reel', length: '3 to 5 minutes',   desc: 'A cinematic recap of your day, with some audio from your vows and toasts.', upgrade: { mini: 0,    classic: 0,    signature: 0 } },
    classic:   { label: 'Classic film',   length: '5 to 10 minutes',  desc: 'More of your day, with more audio from your vows and toasts.', upgrade: { mini: 500,  classic: 500,  signature: 700 } },
    feature:   { label: 'Feature film',   length: '10 to 15 minutes', desc: 'Your longest film, with more detail and even more audio from your vows and toasts.', upgrade: { mini: 1200, classic: 1200, signature: 1500 } }
  },

  edits: {
    ceremony: { label: 'Complete ceremony film', desc: 'Your whole ceremony, start to finish.', price: 600 },
    vows:     { label: 'Complete vows film',     desc: 'Every word of your vows, uncut.', price: 600 },
    speeches: { label: 'Complete speeches film', desc: 'Every toast, in full.', price: 600 },
    dances:   { label: 'Complete dances film',   desc: 'Your first dance and special dances, in full.', price: 600 }
  },

  // Offered once a couple picks this many edits. Replaces the single edits ($2,400 for all four).
  documentaryBundle: { label: 'Full documentary bundle', price: 2000, offerAt: 2 },

  // The first question. Listed in the order couples see them.
  coverageChoices: [
    { id: 'both',  label: 'Photo + video', desc: 'The whole story, in stills and in motion.' },
    { id: 'photo', label: 'Photo',         desc: 'Fine art photographs of your day.' },
    { id: 'video', label: 'Video',         desc: 'A cinematic film of your day.' }
  ],

  // What each package line says is included. "Second" is right here because it's built in.
  includes: {
    // Shown above the hours options, by coverage.
    hoursIntro: {
      both:  'Every option includes a second videographer, a highlight reel, your private online gallery with print release, and help with your timeline and locations.',
      photo: 'Every option includes your private online gallery with print release, plus help with your timeline and locations.',
      video: 'Every option includes a highlight reel, plus help with your timeline and locations.'
    },
    photoVideo: 'Includes a second videographer and a highlight reel',
    videoOnly: 'Includes a highlight reel'
  },

  // A la carte extras. Labels say "additional" because a collection may already include a second shooter.
  // Additional photographers and videographers can be added more than once, up to maxTeam each.
  extras: {
    filmPhotography:        { label: 'Film photography', desc: 'A mix of 35mm, medium format and instant film, woven through your day.' },
    additionalPhotographer: { label: 'Additional photographer', plural: 'additional photographers',
                              desc: 'Another photographer working alongside me, so more moments are captured at once.' },
    additionalVideographer: { label: 'Additional videographer', plural: 'additional videographers',
                              desc: 'Another videographer for more angles on the ceremony, toasts and dance floor.' }
  },
  maxTeam: 3,

  // Shown above the extras, so couples know who is already on their team.
  extrasIntro: {
    both:  'Your day already includes me as your photographer and a second videographer. Add film photography, or grow your team.',
    photo: 'Your day already includes me as your photographer. Add film photography, or grow your team.',
    video: 'Your day already includes me as your videographer. Add another videographer for even more angles.'
  },

  // Budget ranges depend on the coverage chosen first.
  // Each answer marks an hours option "Recommended for you" and preselects it. Nothing is ever hidden.
  budgets: {
    both: {
      anchor: 'Most couples invest $6,000 to $8,000.',
      preselect: '6000to8000', // the range the anchor describes, chosen until they pick another
      options: [
        { id: 'under6000',   max: 6000, label: 'Under $6,000',      recommend: ['mini'] },
        { id: '6000to8000',  min: 6000, max: 8000, label: '$6,000 to $8,000',  recommend: ['classic'] },
        { id: '8000to10000', min: 8000, max: 10000, label: '$8,000 to $10,000', recommend: ['signature'] },
        { id: '10000plus',   min: 10000, label: '$10,000 and up',    recommend: ['signature'] },
        { id: 'notsure',     label: 'Not sure yet',      recommend: ['classic'] }
      ]
    },
    photo: {
      anchor: 'Most couples invest $3,500 to $5,500 in photo.',
      preselect: '3500to5000',
      options: [
        { id: 'under3500',  max: 3500, label: 'Under $3,500',      recommend: ['mini'] },
        { id: '3500to5000', min: 3500, max: 5000, label: '$3,500 to $5,000',  recommend: ['classic'] },
        { id: '5000to6500', min: 5000, max: 6500, label: '$5,000 to $6,500',  recommend: ['signature'] },
        { id: '6500plus',   min: 6500, label: '$6,500 and up',     recommend: ['signature'] },
        { id: 'notsure',    label: 'Not sure yet',      recommend: ['classic'] }
      ]
    },
    video: {
      anchor: 'Most couples invest $3,000 to $4,000 in video.',
      preselect: '3000to4000',
      options: [
        { id: 'under3000',  max: 3000, label: 'Under $3,000',      recommend: ['mini'] },
        { id: '3000to4000', min: 3000, max: 4000, label: '$3,000 to $4,000',  recommend: ['classic'] },
        { id: '4000to5000', min: 4000, max: 5000, label: '$4,000 to $5,000',  recommend: ['signature'] },
        { id: '5000plus',   min: 5000, label: '$5,000 and up',     recommend: ['signature'] },
        { id: 'notsure',    label: 'Not sure yet',      recommend: ['classic'] }
      ]
    }
  },

  // Travel, for weddings and sessions alike. price is for one person. perPerson is added for each other person on the team
  // (the built in second videographer and any additional shooters).
  // price null means quoted separately: the total then reads "plus travel".
  travel: {
    question: 'Where is your wedding?',
    options: [
      { id: 'local',     label: 'Within 100 miles of Phoenix', desc: 'The Valley, Casa Grande, Wickenburg and nearby.', price: 0 },
      { id: 'daytrip',   label: 'A day trip in Arizona',       desc: 'Tucson, Sedona, Flagstaff, Prescott and similar.', price: 150, perPerson: 100 },
      { id: 'overnight', label: 'An overnight in Arizona',     desc: 'Pinetop, Greer, Show Low, Page and similar. Covers lodging, gas and food.', price: 600, perPerson: 300 },
      { id: 'outside',   label: 'Outside Arizona',             desc: 'Out of state or out of the country. Travel is quoted separately.', price: null }
    ],
    lineLabel: 'Travel',
    includedText: 'Included',
    plusTravel: 'plus travel'
  },

  albums: {
    title: '{Album}s',
    shopNote: '{Album}s start at $150. When you receive your gallery, you’ll get access to them in the Twin Flames Print Shop, along with prints, greeting cards, USB drives and more.',
    creditNote: 'Your package currently includes a ${amount} credit toward your {album}.', // on the summary
    optionNote: 'Includes a ${amount} credit toward your {album}.' // on the hours choice; ${amount} comes from the collection
  },

  payment: {
    depositPercent: 50 // the rest is due one month before the wedding
  },

  // Details from the couple's inquiry, so they never type them twice.
  // url: the private service (a Google Apps Script) that turns the key in their personal link into their
  // inquiry details and travel. Without a key, the builder asks for their details itself.
  prefill: { url: 'https://script.google.com/macros/s/AKfycbwqZuqGglITzIol5s5iHEVwKxRIIW0UXG4Z1v_ss057D6rldonWdXEkyByJBKRhNJDz/exec', param: 'k' },

  calendlyUrl: 'https://calendly.com/twinflames/meet-and-greet',

  // Where the builder reports each couple's activity and latest choices, so the final version is always on file.
  activityUrl: 'https://script.google.com/macros/s/AKfycbwqZuqGglITzIol5s5iHEVwKxRIIW0UXG4Z1v_ss057D6rldonWdXEkyByJBKRhNJDz/exec'
};
