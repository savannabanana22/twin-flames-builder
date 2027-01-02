/*
 * Twin Flames package builder: interface.
 * Needs window.TF_BUILDER_CONFIG (config.js) and window.TFEngine (engine.js).
 * All client facing copy lives in COPY below. Rule: no hyphens or dashes.
 */
(function () {
  'use strict';

  var cfg = window.TF_BUILDER_CONFIG;
  var E = window.TFEngine;
  if (!cfg || !E) return;

  var STORE_KEY = 'tfb_state_v9';
  // Their package is kept in this browser (localStorage) for KEEP_DAYS, so closing the tab, coming back
  // from Instagram or opening the site days later picks up right where they left off, with the same key,
  // instead of starting over and creating a second inquiry. Older visits saved per tab (sessionStorage)
  // are carried over the first time they load.
  var KEEP_DAYS = 90;
  function forget() {
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    try { sessionStorage.removeItem(STORE_KEY); } catch (e) {}
  }
  function readSaved() {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) {}
    if (saved && saved.savedAt && Date.now() - saved.savedAt > KEEP_DAYS * 864e5) { forget(); saved = null; }
    if (!saved) { try { saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null'); } catch (e) {} }
    return saved;
  }

  // Testing: add ?reset=1 to the address to start over, or ?reset=next to clear only the final step choices.
  var RESET = (function () {
    var v = null;
    try {
      var u = new URL(location.href);
      v = u.searchParams.get('reset');
      if (v) { u.searchParams.delete('reset'); history.replaceState(null, '', u.pathname + u.search + u.hash); }
    } catch (e) {}
    if (v && v !== 'next') forget();
    return v;
  })();
  // Your own browser: the "Reset builder" bookmark (tools/reset-bookmark.html) clears the builder and sets
  // this flag, so your test runs are marked as tests in the Sheet. ?tfdev=on sets it too, ?tfdev=off clears it.
  var DEV = (function () {
    try {
      var u = new URL(location.href), v = u.searchParams.get('tfdev');
      if (v) {
        if (v === 'on') localStorage.setItem('tfb_dev', '1'); else localStorage.removeItem('tfb_dev');
        u.searchParams.delete('tfdev'); history.replaceState(null, '', u.pathname + u.search + u.hash);
      }
      return localStorage.getItem('tfb_dev') === '1';
    } catch (e) { return false; }
  })();
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var COPY = {
    welcome: {
      eyebrow: 'Twin Flames Photo & Film',
      title: 'Shape your <em>coverage</em>',
      lede: 'Choose what matters most to you and watch your estimate take shape as you go.',
      button: 'Build your package',
      buttonHover: 'Let’s begin',
      note: 'Takes about two minutes.',
      stepsTitle: 'How it works',
      steps: [
        ['Build your package', 'Choose your coverage and watch your estimate update as you go.'],
        ['Get your package', 'Your package lands in your inbox, and mine, as soon as you finish building it.'],
        ['Book a Meet & Greet', 'Pick a time for a relaxed video call to talk it all through.']
      ],
      hello: 'Hi {names}. ',
      startFresh: 'Not your package? Start a new one',
      fromInquiry: 'Your details from your inquiry are already here, so you can jump right in.'
    },
    coverage: {
      eyebrow: 'Your coverage',
      title: 'What would you like captured?',
      lede: 'Start with the heart of it. You can fine tune everything after this.'
    },
    budget: {
      eyebrow: 'Your investment',
      titles: {
        both: 'What would you like to invest in photo and video?',
        photo: 'What would you like to invest in photography?',
        video: 'What would you like to invest in your film?'
      },
      lede: 'This only helps me point you toward a good fit. Every option stays open.'
    },
    hours: {
      eyebrow: 'Your hours',
      title: 'How many hours of coverage?',
      lede: 'Choose the length of your day. Everything else builds from here.'
    },
    extras: {
      eyebrow: 'Your extras',
      title: 'Anything you’d like to add?',
      lede: 'Choose as many as you like, or none at all.' // used only if extrasIntro is missing
    },
    film: {
      eyebrow: 'Your film',
      title: 'Which film would you like?',
      lede: 'Every package comes with a highlight reel. Choose a longer film in its place for more of the story.'
    },
    edits: {
      eyebrow: 'Your add ons',
      title: 'Any moments you’d like in full?',
      lede: 'These films keep a part of your day uncut, from the first word to the last.',
      offerNone: 'Want all four? The full documentary bundle is {bundle}, which saves you {saved}.',
      offer: 'All four films are {bundle} as the full documentary bundle. Add the rest for {more} more.',
      offerButton: 'Add all four',
      have: 'You have the full documentary bundle, which saves you {saved}.',
      removeButton: 'Remove all'
    },
    travel: {
      eyebrow: 'Your location',
      question: 'Where is your {noun}?',
      yours: 'You mentioned {place}.',
      guess: 'Based on {place}, I picked the closest match. Change it if anything looks off.'
    },
    // The page right after the welcome: what they're planning, when and where.
    celebration: {
      eyebrow: 'Your celebration',
      title: 'First, tell me about your plans',
      lede: 'This shapes the options and prices you’ll see.',
      type: 'What are you planning?',
      choose: 'Choose one',
      date: '{Noun} date',
      location: 'Where is it?',
      locationHint: 'Venue, city and state. Outside the US? Add the country. No venue yet? Your city is perfect.',
      fromInquiry: 'I filled this in from your inquiry. Change anything that’s off, then continue.',
      errType: 'Please choose what you’re planning.',
      errDate: 'Please choose your {noun} date.',
      errPast: 'That date has already passed. Please check it.',
      errLocation: 'Please add where it is, even just the city.',
      dateChecking: 'Checking our calendar…',
      dateOpen: 'Congrats, your date is available!',
      dateTaken: 'We’re so sorry, we’re unavailable on your date. If your date is flexible, we would love to work with you.'
    },
    details: {
      eyebrow: 'About you',
      title: 'A little about you',
      lede: 'So I can save your package and send it to you when you’re done.',
      name1: 'Your name',
      name2: 'Your partner’s name',
      email: 'Email',
      heard: 'How did you hear about us?',
      heardOther: 'Where did you hear about us?',
      choose: 'Choose one',
      optional: 'optional',
      button: 'Start building',
      buttonHover: 'Let’s go',
      errName: 'Please add your name.',
      errName2: 'Please add your partner’s name.',
      errEmail: 'Please add an email I can reach you at.',
      errHeard: 'Please let us know how you heard about us.'
    },
    summary: {
      eyebrow: 'Your package',
      title: 'Here’s your package',
      send: 'Still nothing? Email me another copy',
      sendFirst: 'Email me my package',
      callDesc: 'A relaxed video call to talk through your package and your day. Pick a time below, and I’ll have your package in front of me when we talk.',
      remove: 'Remove {item}',
      removeAsk: 'Remove {item} from your package?',
      removeYes: 'Yes, remove',
      removeNo: 'Keep it',
      removed: '{item} removed.',
      undo: 'Undo',
      autoNote: 'Your package and details came to me automatically, so there’s nothing you need to send.',
      sentNote: 'A copy of your package is on its way to {email}. You can expect it within about 5 minutes, with any changes you make before then. Don’t see it? Check your spam or promotions folder.',
      resentNote: 'Sent another copy to {email}.',
      bookedNote: 'You’re booked. Your package is on its way to {email}, and I have a copy too. I can’t wait to talk.',
      // Coming back from their email after booking: save changes without booking again.
      updateCallTitle: 'Your Meet & Greet is booked',
      updateCallText: 'Any changes you make are saved and emailed to you, and I’ll see them too. Your meeting time stays the same.',
      updateCallTime: 'Need a new time, or need to cancel? Use the link in your calendar invite email.',
      updateBookTitle: 'Your date is on its way',
      updateBookText: 'Any changes you make are saved and emailed to you, and I’ll use them for your contract and invoice.',
      total: 'Estimated total',
      estimateNote: 'This is an estimate. We’ll confirm the details together before anything is final.',
      payTitle: 'How payments work',
      payDeposit: 'A {pct}% deposit books your date. The remaining {rest}% is due one month before your {noun}.',
      payPlan: 'Prefer smaller payments? Spread it into {n} monthly payments, starting today and finishing one month before your {noun}.',
      payTravel: 'Travel is added once it’s quoted.',
      doneEyebrow: 'Your estimate',
      nextEyebrow: 'Next step',
      calTitle: 'Book your Meet & Greet',
      calFrame: 'Schedule a Meet & Greet',
      // A note to you, near the end of the page: emailed to you and kept in your Sheet.
      msgEyebrow: 'Leave me a message',
      msgTitle: 'Tell me all about it!',
      msgDesc: 'Your story, your ideas, any questions. It comes straight to me, and I’ll write you back.',
      msgHint: 'Tell me all about you two, how you met, your proposal story, what you’re planning, give me all of it! :)',
      msgHintOther: 'Tell me what you’re planning, what you’re picturing, any questions you have, give me all of it! :)',
      msgButton: 'Send message',
      msgSending: 'Sending…',
      msgSent: 'Thank you! Your message is on its way to me. I’ll write you back at {email}.',
      msgAnother: 'Send another message',
      msgEmpty: 'Please write a message first.',
      msgError: 'Your message didn’t go through. Please try again, or email me at hello@twinflamesphotofilm.com.',
      exit: 'Want to change something? Adjust your package anytime. Your answers are saved.',
      adjust: 'Adjust my package',
      backToPackage: 'Back to my package'
    },
    included: 'Included',
    each: ' each',
    addOne: 'Add one',
    removeOne: 'Remove one',
    quoted: 'Quoted separately',
    continue: 'Continue',
    continueHover: 'Next',
    back: 'Back',
    forward: 'Forward',
    dockLabel: 'Your estimate',
    dockEmpty: 'Appears once you choose your hours',
    dockEmptySession: 'Appears once you choose your coverage',
    dockPending: 'Pricing to come',
    recommended: 'Recommended for you'
  };

  // ---------- State ----------
  var defaults = {
    coverageChosen: false,
    budget: null,
    collection: null,
    coverage: 'both',
    additionalPhotographer: 0,
    additionalVideographer: 0,
    filmPhotography: false,
    film: 'highlight',
    edits: [],
    bundle: false,
    travel: null,
    name1: '',
    name2: '',
    email: '',
    weddingDate: '',
    eventType: '',      // wedding, elopement, engagement, couples, family, proposal or vowrenewal
    heardFrom: '',      // how they heard about you (an id from config heardFrom)
    heardOther: '',     // their words, when they chose "Somewhere else"
    travelGuess: null,  // travel worked out from their location: {type, place, for}
    travelPicked: false,// true once they choose travel themselves, so a guess never overrides them
    leadSent: false,    // a visitor without a link has been added to your Couples sheet
    inquiryLocation: '',// the place in their inquiry, so travel is worked out again if they change it
    furthest: 0,        // the furthest page they've reached, so Forward can take them back there
    location: '',
    fromInquiry: false,
    callBooked: false,
    readyToBook: false,
    bookedBefore: null,    // 'call' or 'book' when their link shows they already booked
    emailedSig: null,      // the package last emailed to them, so only a changed package is emailed again
    nextChoice: null, // 'call' or 'book' once they pick a next step
    reachedSummary: false,
    packageSent: false,
    hoursSetFor: null, // the budget answer the hours were last preselected from
    inquiryKey: null,  // the key from their personal link, so activity reports match their inquiry
    inquiryTravel: null // travel worked out from their inquiry location: {label, price, perPerson}
  };
  var state = load();
  if (RESET === 'next') {
    state = Object.assign({}, state, { nextChoice: null, readyToBook: false, callBooked: false, packageSent: false, emailedSig: null });
  }
  var current = null; // current step id

  function load() {
    var saved = readSaved();
    // A date check from an earlier visit may be out of date by now, so it's checked again.
    if (saved && saved.state) return Object.assign({}, defaults, saved.state, { dateCheck: null });
    return Object.assign({}, defaults);
  }
  function save() {
    var data = JSON.stringify({ state: state, step: current, savedAt: Date.now() });
    try { localStorage.setItem(STORE_KEY, data); return; } catch (e) {}
    try { sessionStorage.setItem(STORE_KEY, data); } catch (e) {} // private browsing that blocks localStorage
  }
  function savedStep() {
    return (readSaved() || {}).step || null;
  }
  // Someone else on the same computer: clears the saved package and begins again on the welcome page.
  function startFresh() {
    messageDraft = ''; messageSent = false;
    clearTimeout(autoTimer); autoEmail = null; sentThisVisit = null;
    forget();
    state = Object.assign({}, defaults);
    restoredPackage = false;
    save();
    show('welcome', -1);
  }

  // ---------- Analytics ----------
  // Pushes to dataLayer (ready for Google Analytics) and to the Meta pixel only if consent was given.
  // extra: data only for your Sheet and emails (not analytics), such as the written out package.
  function track(name, props, extra) {
    props = props || {};
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: 'tfb_' + name }, props));
    report(name, props, extra);
    try {
      if (typeof window.fbq === 'function' && localStorage.getItem('fbConsentChoice') === 'granted') {
        window.fbq('trackCustom', 'Builder_' + name, props);
      }
    } catch (e) {}
  }

  // ---------- Activity reports ----------
  // Every step, change and action goes to cfg.activityUrl with a full copy of their current choices,
  // so the latest configuration is on file even if they never send or book. Off until activityUrl is set.
  var SESSION_ID = (function () {
    try {
      var id = localStorage.getItem('tfb_session');
      if (!id) { id = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('tfb_session', id); }
      return id;
    } catch (e) { return 'nostorage'; }
  })();
  // Where this visit came from: the link's UTM tags (utm_source / medium / campaign) and the site that
  // linked here (just its name, like linkedin.com). Read once when the visit starts, so later steps keep it.
  // No IP address, location or device is ever collected.
  var VISIT_SOURCE = (function () {
    try {
      var kept = sessionStorage.getItem('tfb_source');
      if (kept) return JSON.parse(kept);
    } catch (e) {}
    var src = { utm: '', from: '' };
    try {
      var q = new URLSearchParams(location.search);
      src.utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
        .map(function (n) { return (q.get(n) || '').trim().toLowerCase().slice(0, 60); })
        .filter(Boolean).join(' / ');
    } catch (e) {}
    try {
      var host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
      if (host && host !== location.hostname.replace(/^www\./, '')) src.from = host;
    } catch (e) {}
    try { sessionStorage.setItem('tfb_source', JSON.stringify(src)); } catch (e) {}
    return src;
  })();
  function report(name, props, extra) {
    if (!cfg.activityUrl) return;
    // Local testing without a real couple's link stays out of your Sheet.
    if (!state.inquiryKey && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    var est = E.estimate(cfg, state);
    outbox.push({
      key: state.inquiryKey, event: name, props: props || {}, step: current, test: DEV,
      at: new Date().toISOString(), total: est.total, plusTravel: est.plusTravel,
      lines: est.lines.map(function (l) { return { label: l.label, amount: l.amount, quoted: !!l.quoted }; }),
      choices: JSON.parse(JSON.stringify(state)), // a copy, since later clicks change state before this is sent
      // Readable words for your Sheet, so it never needs its own copy of these lists.
      eventLabel: state.eventType ? E.eventType(cfg, state).label : '', heardLabel: heardLabel(),
      summary: extra && extra.summary
    });
    // Sends, bookings and reaching the package go right away; everything else rides along a few seconds later.
    if (SEND_NOW[name] || outbox.length >= 15) sendOutbox();
    else if (!outboxTimer) outboxTimer = setTimeout(sendOutbox, 4000);
  }
  // Events wait here and go in one request, so a burst of clicks is one visit to your Sheet, not dozens.
  var outbox = [], outboxTimer = null;
  var SEND_NOW = { package_viewed: 1, package_emailed: 1, package_sent: 1, package_updated: 1, ready_to_book: 1, call_booked: 1 };
  function sendOutbox() {
    clearTimeout(outboxTimer); outboxTimer = null;
    if (!outbox.length) return;
    var batch = outbox; outbox = [];
    post(batch);
  }
  function post(batch) {
    var body = JSON.stringify({ session: SESSION_ID, source: VISIT_SOURCE.utm, from: VISIT_SOURCE.from, events: batch });
    // Browsers cap what can go out as a page closes (64 KB), so a big batch is split in two.
    if (body.length > 56000 && batch.length > 1) {
      var half = Math.ceil(batch.length / 2);
      post(batch.slice(0, half)); post(batch.slice(half)); return;
    }
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(cfg.activityUrl, new Blob([body], { type: 'text/plain' }))) return;
      fetch(cfg.activityUrl, { method: 'POST', body: body, keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'text/plain' } });
    } catch (e) {}
  }
  var changeTimer = null;
  function reportChange() { // one report per burst of changes
    clearTimeout(changeTimer);
    changeTimer = setTimeout(function () { report('changed'); }, 1500);
  }
  // Time on each page: counts only while the page is on screen, so a tab left open overnight doesn't count.
  // Sent as a page_time event when they move to another page or close the tab.
  var pageClock = { step: null, since: 0, ms: 0 };
  function startClock(id) { pageClock = { step: id, since: document.visibilityState === 'hidden' ? 0 : Date.now(), ms: 0 }; }
  function stopClock() {
    var c = pageClock;
    if (!c.step) return null;
    var ms = c.ms + (c.since ? Date.now() - c.since : 0);
    pageClock = { step: null, since: 0, ms: 0 };
    return { step: c.step, seconds: Math.min(3600, Math.round(ms / 1000)) };
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') sendOutbox(); // phones often close a tab without pagehide
    if (!pageClock.step) return;
    if (document.visibilityState === 'hidden') { if (pageClock.since) { pageClock.ms += Date.now() - pageClock.since; pageClock.since = 0; } }
    else if (!pageClock.since) pageClock.since = Date.now();
  });
  window.addEventListener('pagehide', function () {
    if (changeTimer) { clearTimeout(changeTimer); report('changed'); }
    var t = stopClock();
    if (t) report('page_time', { seconds: t.seconds });
    report('left');
    sendOutbox();
  });

  // ---------- Helpers ----------
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) { if (c) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }

  function button(label, hover, attrs) {
    return h('button', Object.assign({ class: 'tfb-btn' }, attrs || {}), [
      h('span', { class: 'tfb-btn-text', text: label }),
      h('span', { class: 'tfb-btn-hover', 'aria-hidden': 'true', text: hover || label })
    ]);
  }

  var uid = 0;
  function nextId(p) { uid += 1; return 'tfb-' + p + '-' + uid; }

  // Radio card group. onPick(value, viaPointer) fires on change.
  function radioGroup(name, legend, options, selected, onPick) {
    var fs = h('fieldset', { class: 'tfb-options' }, [h('legend', { class: 'tfb-sr', text: legend })]);
    var lastPointer = 0;
    options.forEach(function (o) {
      var id = nextId(name);
      var input = h('input', { type: 'radio', name: name, id: id, value: o.value });
      if (o.value === selected) input.checked = true;
      var label = h('label', { class: 'tfb-option', for: id }, [
        input,
        h('span', { class: 'tfb-option-box' }, [
          h('span', { class: 'tfb-option-text' }, [
            h('span', { class: 'tfb-option-label', text: o.label }),
            o.sub ? h('span', { class: 'tfb-option-sub', text: o.sub }) : null,
            o.desc ? h('span', { class: 'tfb-option-desc', text: o.desc }) : null
          ]),
          o.badges && o.badges.length ? h('span', { class: 'tfb-badges' }, o.badges.map(function (b) { return h('span', { class: 'tfb-badge', text: b }); })) : null,
          o.price ? h('span', { class: 'tfb-option-price', text: o.price }) : null,
          h('span', { class: 'tfb-radio', 'aria-hidden': 'true' })
        ])
      ]);
      var wasChecked = false;
      label.addEventListener('pointerdown', function () { lastPointer = Date.now(); wasChecked = input.checked; });
      input.addEventListener('change', function () {
        onPick(o.value, Date.now() - lastPointer < 800);
      });
      // Clicking the option that's already selected moves on too, same as Continue.
      input.addEventListener('click', function () {
        if (wasChecked && Date.now() - lastPointer < 800) { wasChecked = false; onPick(o.value, true); }
      });
      fs.appendChild(label);
    });
    return fs;
  }

  // Checkbox card group. onToggle(value, checked) fires on change.
  function checkGroup(name, legend, options, isChecked, onToggle) {
    var fs = h('fieldset', { class: 'tfb-options' }, [h('legend', { class: 'tfb-sr', text: legend })]);
    options.forEach(function (o) {
      var id = nextId(name);
      var input = h('input', { type: 'checkbox', name: name, id: id, value: o.value });
      if (isChecked(o.value)) input.checked = true;
      var label = h('label', { class: 'tfb-option', for: id }, [
        input,
        h('span', { class: 'tfb-option-box' }, [
          h('span', { class: 'tfb-option-text' }, [
            h('span', { class: 'tfb-option-label', text: o.label }),
            o.desc ? h('span', { class: 'tfb-option-desc', text: o.desc }) : null
          ]),
          o.price ? h('span', { class: 'tfb-option-price', text: o.price }) : null,
          h('span', { class: 'tfb-check', 'aria-hidden': 'true' }, [svgCheck()])
        ])
      ]);
      input.addEventListener('change', function () { onToggle(o.value, input.checked); });
      fs.appendChild(label);
    });
    return fs;
  }

  function svgX() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M4.5 4.5l7 7M11.5 4.5l-7 7');
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '1.5');
    p.setAttribute('stroke-linecap', 'round');
    svg.appendChild(p);
    return svg;
  }
  function svgCheck() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    var p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M3 8.5 6.5 12 13 4.5');
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '1.75');
    svg.appendChild(p);
    return svg;
  }

  // Card with a quantity stepper, for additional team members.
  function qtyCard(key, label, desc, price, count, max, onChange) {
    var out = h('output', { 'aria-live': 'polite', text: String(count) });
    var minus = h('button', { type: 'button', 'aria-label': COPY.removeOne + ' ' + label.toLowerCase() }, [svgIcon('M3 8h10')]);
    var add = h('button', { type: 'button', 'aria-label': COPY.addOne + ' ' + label.toLowerCase() }, [svgIcon('M3 8h10M8 3v10')]);
    var card = h('div', { class: 'tfb-option tfb-qty' + (count ? ' is-on' : '') }, [
      h('div', { class: 'tfb-option-box' }, [
        h('span', { class: 'tfb-option-text' }, [
          h('span', { class: 'tfb-option-label', text: label }),
          h('span', { class: 'tfb-option-desc', text: desc })
        ]),
        h('span', { class: 'tfb-option-price', text: price }),
        h('span', { class: 'tfb-stepper' }, [minus, out, add])
      ])
    ]);
    function set(n) {
      count = Math.max(0, Math.min(max, n));
      out.textContent = String(count);
      minus.disabled = count === 0;
      add.disabled = count === max;
      card.classList.toggle('is-on', count > 0);
      onChange(count);
    }
    minus.disabled = count === 0;
    add.disabled = count === max;
    minus.addEventListener('click', function () { set(count - 1); });
    add.addEventListener('click', function () { set(count + 1); });
    return card;
  }

  function svgIcon(d) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '1.5');
    svg.appendChild(p);
    return svg;
  }

  function plus(n) { return '+' + E.formatUSD(n); }
  function fill(text, values) {
    return text.replace(/\{(\w+)\}/g, function (_, k) { return values[k]; });
  }

  // A form with a title, lede, body and Continue button.
  function stepForm(id, title, lede, body, canContinue) {
    var cont = button(COPY.continue, COPY.continueHover, { type: 'submit' });
    cont.disabled = canContinue ? !canContinue() : false;
    var form = h('form', { novalidate: true, onsubmit: function (e) {
      e.preventDefault();
      if (!canContinue || canContinue()) complete(id);
    } }, [
      h('h2', { class: 'tfb-title', tabindex: '-1', text: title }),
      lede ? h('p', { class: 'tfb-lede', text: lede }) : null
    ].concat(body).concat([h('div', { class: 'tfb-actions' }, [cont])]));
    form.enableContinue = function () { cont.disabled = canContinue ? !canContinue() : false; };
    return form;
  }

  // Albums are named for what they're planning: {album} and {Album} in the price list's album notes.
  function albumText(t) {
    var a = E.eventType(cfg, state).album || 'wedding album';
    return t.replace(/\{album\}/g, a).replace(/\{Album\}/g, a.charAt(0).toUpperCase() + a.slice(1));
  }

  // ---------- Steps ----------
  var STEPS = [
    {
      id: 'welcome',
      progress: 0,
      render: function () {
        return h('div', { class: 'tfb-welcome' }, [
          h('p', { class: 'tfb-eyebrow', text: COPY.welcome.eyebrow }),
          h('h1', { class: 'tfb-title', tabindex: '-1', html: COPY.welcome.title }),
          h('p', { class: 'tfb-lede', text: (firstNames() ? fill(COPY.welcome.hello, { names: firstNames() }) : '') + COPY.welcome.lede }),
          h('p', { class: 'tfb-steps-title', text: COPY.welcome.stepsTitle }),
          stepList(1),
          h('div', { class: 'tfb-welcome-foot' }, [
            button(COPY.welcome.button, COPY.welcome.buttonHover, { type: 'button', onclick: function () { complete('welcome'); } }),
            h('p', { class: 'tfb-note', text: state.fromInquiry && aboutComplete(state) ? COPY.welcome.fromInquiry : COPY.welcome.note }),
            // Only when this browser has a saved package that isn't from their personal link.
            (state.furthest > 0 && !state.fromInquiry) ? h('button', { type: 'button', class: 'tfb-text-btn tfb-start-fresh',
              text: COPY.welcome.startFresh, onclick: startFresh }) : null
          ])
        ]);
      }
    },
    {
      id: 'celebration',
      label: COPY.celebration.eyebrow,
      progress: 1,
      // Couples from an inquiry see this filled in, to check and continue.
      render: function () {
        var D = COPY.celebration;
        var F = formFields();
        var dateLabel = F.labelText(function () { return fill(D.date, { Noun: capital(E.nounFor(cfg, state)) }); });
        function validate() {
          var bad = [];
          F.showError('eventType', state.eventType ? null : D.errType); if (!state.eventType) bad.push('eventType');
          var d = parseDate(state.weddingDate);
          var msg = !d ? fill(D.errDate, { noun: E.nounFor(cfg, state) }) : (d < startOfToday() ? D.errPast : null);
          F.showError('weddingDate', msg); if (msg) bad.push('weddingDate');
          var loc = String(state.location || '').trim();
          F.showError('location', loc ? null : D.errLocation); if (!loc) bad.push('location');
          if (bad.length) F.inputs[bad[0]].focus();
          return !bad.length;
        }
        var submit = button(COPY.continue, COPY.continueHover, { type: 'submit' });
        return h('form', { novalidate: true, onsubmit: function (e) {
          e.preventDefault();
          if (!validate()) return;
          track('celebration_submitted', { eventType: state.eventType });
          if (state.inquiryTravel && String(state.location || '').trim() !== String(state.inquiryLocation || '').trim()) {
            setState({ inquiryTravel: null, travel: state.travel === 'inquiry' ? null : state.travel });
          }
          guessTravel();
          complete('celebration');
        } }, [
          h('h2', { class: 'tfb-title', tabindex: '-1', text: D.title }),
          h('p', { class: 'tfb-lede', text: state.fromInquiry ? D.fromInquiry : D.lede }),
          h('div', { class: 'tfb-fields' }, [
            F.select('eventType', D.type, D.choose, (cfg.eventTypes || []).map(function (t) { return { value: t.id, label: t.label }; }),
              { onChange: function (v) { setEventType(v); dateLabel.update(); } }),
            dateField(F, dateLabel),
            F.field('location', D.location, 'text', { hint: D.locationHint, attrs: { autocomplete: 'off' } })
          ]),
          h('div', { class: 'tfb-actions' }, [submit])
        ]);
      }
    },
    {
      id: 'about',
      label: COPY.details.eyebrow,
      progress: 2,
      // Couples from an inquiry see this filled in, to check and continue.
      render: function () {
        var D = COPY.details;
        var F = formFields();
        var other = F.field('heardOther', D.heardOther, 'text', { optional: true, attrs: { autocomplete: 'off' } });
        other.hidden = state.heardFrom !== 'other';
        function validate() {
          var bad = [];
          var name = (state.name1 || '').trim();
          var email = (state.email || '').trim();
          var name2 = (state.name2 || '').trim();
          F.showError('name1', name ? null : D.errName); if (!name) bad.push('name1');
          F.showError('name2', name2 ? null : D.errName2); if (!name2) bad.push('name2');
          var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
          F.showError('email', okEmail ? null : D.errEmail); if (!okEmail) bad.push('email');
          F.showError('heardFrom', state.heardFrom ? null : D.errHeard); if (!state.heardFrom) bad.push('heardFrom');
          if (bad.length) F.inputs[bad[0]].focus();
          return !bad.length;
        }
        var submit = button(D.button, D.buttonHover, { type: 'submit' });
        return h('form', { novalidate: true, onsubmit: function (e) {
          e.preventDefault();
          if (!validate()) return;
          track('about_submitted', { heardFrom: state.heardFrom || undefined });
          addLead();
          complete('about');
        } }, [
          h('h2', { class: 'tfb-title', tabindex: '-1', text: D.title }),
          h('p', { class: 'tfb-lede', text: state.fromInquiry ? COPY.celebration.fromInquiry : D.lede }),
          h('div', { class: 'tfb-fields' }, [
            F.field('name1', D.name1, 'text', { half: true, attrs: { autocomplete: 'given-name' } }),
            F.field('name2', D.name2, 'text', { half: true, attrs: { autocomplete: 'off' } }),
            F.field('email', D.email, 'email', { attrs: { autocomplete: 'email', inputmode: 'email' } }),
            F.select('heardFrom', D.heard, D.choose, (cfg.heardFrom || []).map(function (o) { return { value: o.id, label: o.label }; }),
              { onChange: function (v) { other.hidden = v !== 'other'; } }),
            other
          ]),
          h('div', { class: 'tfb-actions' }, [submit])
        ]);
      }
    },
    {
      id: 'coverage',
      label: COPY.coverage.eyebrow,
      progress: 3,
      render: function () {
        var cont = button(COPY.continue, COPY.continueHover, { type: 'submit' });
        cont.disabled = !state.coverageChosen;
        return h('form', { novalidate: true, onsubmit: function (e) { e.preventDefault(); if (state.coverageChosen) complete('coverage'); } }, [
          h('h2', { class: 'tfb-title', tabindex: '-1', text: COPY.coverage.title }),
          h('p', { class: 'tfb-lede', text: COPY.coverage.lede }),
          radioGroup('coverage', COPY.coverage.title,
            E.coverageChoices(cfg).map(function (c) {
              var desc = E.isSession(cfg, state) ? (cfg.session.coverageDesc || {})[c.id] || c.desc : c.desc;
              return { value: c.id, label: c.label, desc: desc };
            }),
            state.coverageChosen ? state.coverage : null,
            function (value, viaPointer) {
              var patch = { coverage: value, coverageChosen: true };
              if (E.isSession(cfg, state)) patch.collection = 'session'; // one price list, no hours to pick
              // Budget ranges differ by coverage, so an answer from another set no longer applies.
              if (value !== state.coverage) patch.budget = null;
              setState(patch);
              cont.disabled = false;
              if (viaPointer) autoAdvance('coverage');
            }),
          h('div', { class: 'tfb-actions' }, [cont])
        ]);
      }
    },
    {
      id: 'budget',
      label: COPY.budget.eyebrow,
      progress: 4,
      skip: function (s) { return E.isSession(cfg, s) || !E.budgetSet(cfg, s.coverage); },
      render: function () {
        var set = E.budgetSet(cfg, state.coverage);
        // Start on the range most couples choose, so Continue is ready.
        if (!state.budget && set.preselect) setState({ budget: set.preselect });
        var cont = button(COPY.continue, COPY.continueHover, { type: 'submit' });
        cont.disabled = !state.budget;
        return h('form', { novalidate: true, onsubmit: function (e) { e.preventDefault(); if (state.budget) complete('budget'); } }, [
          h('h2', { class: 'tfb-title', tabindex: '-1', text: budgetTitle() }),
          h('p', { class: 'tfb-lede', text: COPY.budget.lede }),
          radioGroup('budget', budgetTitle(),
            set.options.map(function (b) { return { value: b.id, label: b.label }; }),
            state.budget,
            function (value, viaPointer) {
              setState({ budget: value });
              cont.disabled = false;
              if (viaPointer) autoAdvance('budget');
            }),
          set.anchor ? h('p', { class: 'tfb-anchor', text: set.anchor }) : null,
          h('div', { class: 'tfb-actions' }, [cont])
        ]);
      }
    },
    {
      id: 'hours',
      label: COPY.hours.eyebrow,
      progress: 5,
      skip: function (s) { return E.isSession(cfg, s); }, // sessions are up to two hours
      render: function () {
        var cont = button(COPY.continue, COPY.continueHover, { type: 'submit' });
        cont.disabled = !state.collection;
        var recs = E.recommendations(cfg, state.coverage, state.budget);
        var options = Object.keys(cfg.collections).map(function (id) {
          var c = cfg.collections[id];
          var base = E.estimate(cfg, { collection: id, coverage: state.coverage });
          var desc = c.covers;
          if (base.albumCredit) desc += ' ' + albumText(cfg.albums.optionNote).replace('${amount}', E.formatUSD(base.albumCredit));
          // No prices here: the estimate below updates as soon as they choose.
          return {
            value: id,
            sub: c.bestFor,
            label: c.hours + ' hours',
            desc: desc,
            badges: [c.badge, recs.indexOf(id) > -1 ? COPY.recommended : null].filter(Boolean)
          };
        });
        return h('form', { novalidate: true, onsubmit: function (e) { e.preventDefault(); if (state.collection) complete('hours'); } }, [
          h('h2', { class: 'tfb-title', tabindex: '-1', text: COPY.hours.title }),
          h('p', { class: 'tfb-lede', text: (cfg.includes.hoursIntro || {})[state.coverage] || COPY.hours.lede }),
          radioGroup('hours', COPY.hours.title, options, state.collection, function (value, viaPointer) {
            setState({ collection: value });
            cont.disabled = false;
            if (viaPointer) autoAdvance('hours');
          }),
          h('div', { class: 'tfb-actions' }, [cont])
        ]);
      }
    },
    {
      id: 'film',
      label: COPY.film.eyebrow,
      progress: 6,
      skip: function (s) { return !E.includesVideo(s) || E.isSession(cfg, s); },
      render: function () {
        var options = Object.keys(cfg.films).map(function (id) {
          var up = E.filmUpgrade(cfg, id, state.collection);
          return { value: id, sub: cfg.films[id].length, label: cfg.films[id].label, desc: cfg.films[id].desc, price: up ? plus(up) : COPY.included };
        });
        return stepForm('film', COPY.film.title, COPY.film.lede, [
          radioGroup('film', COPY.film.title, options, state.film || 'highlight', function (value, viaPointer) {
            setState({ film: value });
            if (viaPointer) autoAdvance('film');
          })
        ]);
      }
    },
    {
      id: 'edits',
      label: COPY.edits.eyebrow,
      progress: 7,
      skip: function (s) { return !E.includesVideo(s) || E.isSession(cfg, s); },
      render: function () {
        var all = Object.keys(cfg.edits);
        var b = cfg.documentaryBundle;
        var offer = h('div', { class: 'tfb-offer', 'aria-live': 'polite' });
        var group;
        function sum(ids) { return ids.reduce(function (a, id) { return a + cfg.edits[id].price; }, 0); }
        function setEdits(ids) {
          // All four together is the bundle, priced lower than the four on their own.
          setState({ edits: ids, bundle: !!b && ids.length === all.length });
          drawOffer();
        }
        function setAll(on) {
          setEdits(on ? all.slice() : []);
          Array.prototype.forEach.call(group.querySelectorAll('input'), function (i) { i.checked = on; });
        }
        // Always visible under the four films, so the bundle is never missed.
        function drawOffer() {
          offer.textContent = '';
          if (!b) return;
          var n = state.edits.length;
          var v = { bundle: E.formatUSD(b.price), saved: E.formatUSD(sum(all) - b.price), more: E.formatUSD(b.price - sum(state.edits)) };
          if (n === all.length) {
            offer.appendChild(h('p', { text: fill(COPY.edits.have, v) }));
            offer.appendChild(h('button', { type: 'button', class: 'tfb-link-btn', text: COPY.edits.removeButton, onclick: function () { setAll(false); } }));
          } else {
            offer.appendChild(h('p', { text: fill(n ? COPY.edits.offer : COPY.edits.offerNone, v) }));
            offer.appendChild(h('button', { type: 'button', class: 'tfb-link-btn', text: COPY.edits.offerButton, onclick: function () {
              setAll(true);
              track('bundle_added', {});
            } }));
          }
        }
        group = checkGroup('edits', COPY.edits.title,
          all.map(function (id) { var e = cfg.edits[id]; return { value: id, label: e.label, desc: e.desc, price: plus(e.price) }; }),
          function (id) { return state.edits.indexOf(id) > -1; },
          function (id, on) {
            var next = all.filter(function (x) { return x === id ? on : state.edits.indexOf(x) > -1; });
            setEdits(next);
          });
        drawOffer();
        return stepForm('edits', COPY.edits.title, COPY.edits.lede, [group, offer]);
      }
    },
    {
      id: 'extras',
      label: COPY.extras.eyebrow,
      progress: 8,
      render: function () {
        var c = E.packageFor(cfg, state) || {};
        var keys = E.extrasFor(cfg, state.coverage, c);
        function extraDesc(k) { return (E.isSession(cfg, state) && (cfg.session.extrasDesc || {})[k]) || cfg.extras[k].desc; }
        var checks = keys.filter(function (k) { return k === 'filmPhotography'; }).map(function (k) {
          return { value: k, label: cfg.extras[k].label, desc: extraDesc(k), price: plus(c[k]) };
        });
        var body = [];
        if (checks.length) {
          body.push(checkGroup('extras', COPY.extras.title, checks,
            function (k) { return !!state[k]; },
            function (k, on) { var patch = {}; patch[k] = on; setState(patch); }));
        }
        var team = keys.filter(function (k) { return k !== 'filmPhotography'; });
        if (team.length) {
          body.push(h('div', { class: 'tfb-options' }, team.map(function (k) {
            var x = cfg.extras[k];
            return qtyCard(k, x.label, extraDesc(k), plus(c[k]) + COPY.each, E.teamCount(state[k]), cfg.maxTeam || 3, function (n) {
              var patch = {}; patch[k] = n; setState(patch);
            });
          })));
        }
        var intro = ((E.isSession(cfg, state) ? cfg.session.extrasIntro : cfg.extrasIntro) || {})[state.coverage] || COPY.extras.lede;
        return stepForm('extras', COPY.extras.title, intro, body);
      }
    },
    {
      id: 'travel',
      label: COPY.travel.eyebrow,
      progress: 9,
      skip: function () { return !cfg.travel || (state.travel === 'inquiry' && !!state.inquiryTravel); },
      render: function () {
        var options = E.travelOptions(cfg, state).map(function (o) {
          return { value: o.id, label: o.label, desc: o.desc,
                   price: o.price == null ? COPY.quoted : o.price === 0 ? COPY.included : plus(E.travelPrice(cfg, state, o)) };
        });
        var g = state.travelGuess;
        var guessed = g && g.place && g.for === state.location && !state.travelPicked && E.travelFromGuess(cfg, state, g.type) === state.travel;
        var lede = guessed ? fill(COPY.travel.guess, { place: g.place })
          : state.location ? fill(COPY.travel.yours, { place: state.location }) : null;
        var question = fill(COPY.travel.question, { noun: E.nounFor(cfg, state) });
        var form = stepForm('travel', question, lede, [
          radioGroup('travel', question, options, state.travel, function (value, viaPointer) {
            setState({ travel: value, travelPicked: true });
            form.enableContinue();
            if (viaPointer) autoAdvance('travel');
          })
        ], function () { return !!state.travel; });
        return form;
      }
    },
    {
      id: 'summary',
      label: COPY.summary.eyebrow,
      progress: 10,
      render: function () {
        var S = COPY.summary;
        var est = E.estimate(cfg, state);
        var names = [state.name1, state.name2].map(function (x) { return (x || '').trim(); }).filter(Boolean).join(' and ');
        var wedding = parseDate(state.weddingDate);
        var intro = [names, wedding ? wedding.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : '', state.location]
          .filter(Boolean).join(', ');

        var rows = est.lines.map(function (l, i) {
          var amount = l.quoted ? COPY.quoted : l.amount === 0 ? COPY.included : E.formatUSD(l.amount);
          var patch = removalFor(l.key);
          var item = l.label.toLowerCase();
          var parts = [
            h('span', { class: 'tfb-line-text' }, [
              h('span', { class: 'tfb-line-label', text: l.label }),
              l.detail ? h('span', { class: 'tfb-line-detail', text: l.detail }) : null
            ]),
            h('span', { class: 'tfb-line-amount', text: amount }),
            patch ? h('button', { type: 'button', class: 'tfb-line-remove', 'aria-label': fill(S.remove, { item: item }),
              title: fill(S.remove, { item: item }), onclick: function () { askRemove(); } }, [svgX()])
              : h('span', { class: 'tfb-line-remove tfb-line-remove-spacer', 'aria-hidden': 'true' }) // keeps prices lined up
          ];
          var li = h('li', { class: 'tfb-line' + (patch ? ' tfb-line-removable' : '') }, parts);
          // Asks first, in the line itself; then leaves an undo in its place for a few seconds.
          function askRemove() {
            var yes = h('button', { type: 'button', class: 'tfb-link-btn', text: S.removeYes, onclick: function () {
              var prev = {};
              Object.keys(patch).forEach(function (k) { prev[k] = state[k]; });
              setState(patch);
              track('summary_removed', { item: l.key });
              startUndo(i, l.label, prev, l.key);
              refreshSummary(i, true);
            } });
            var no = h('button', { type: 'button', class: 'tfb-text-btn', text: S.removeNo, onclick: function () {
              li.className = 'tfb-line tfb-line-removable';
              while (li.firstChild) li.removeChild(li.firstChild);
              parts.forEach(function (p) { li.appendChild(p); });
              parts[2].focus();
            } });
            li.className = 'tfb-line tfb-line-ask';
            while (li.firstChild) li.removeChild(li.firstChild);
            li.appendChild(h('span', { class: 'tfb-line-ask-text', role: 'alert', text: fill(S.removeAsk, { item: item }) }));
            li.appendChild(h('span', { class: 'tfb-line-ask-btns' }, [no, yes]));
            yes.focus({ preventScroll: true });
          }
          return li;
        });
        if (undoLine) {
          var u = undoLine;
          var undoBtn = h('button', { type: 'button', class: 'tfb-link-btn', text: S.undo, onclick: function () {
            clearUndo();
            setState(u.prev);
            track('summary_undo', { item: u.key });
            refreshSummary(u.index + 1);
          } });
          rows.splice(Math.min(u.index, rows.length), 0, h('li', { class: 'tfb-line tfb-line-undo', 'data-undo': '1' }, [
            h('span', { class: 'tfb-line-ask-text', role: 'status', text: fill(S.removed, { item: u.label }) }), undoBtn
          ]));
        }

        // Album notes and payment lines as plain text: shown here and sent in the package email.
        function noteTexts(e) {
          var n = [];
          if (e.albumCredit) n.push(albumText(cfg.albums.creditNote).replace('${amount}', E.formatUSD(e.albumCredit)));
          if (E.includesPhoto(state)) n.push(albumText(cfg.albums.shopNote));
          return n;
        }
        function payTexts(e) {
          // No dollar amounts for the deposit or monthly payments: card and bank fees at checkout change them.
          var pct = cfg.payment.depositPercent;
          var noun = E.nounFor(cfg, state);
          var p = [fill(S.payDeposit, { pct: pct, rest: 100 - pct, noun: noun })];
          if (wedding) {
            // Monthly: first payment today, last one month before the wedding, so the count depends on their date.
            var plan = E.paymentPlan(e.total, new Date(), wedding);
            if (plan.payments > 1) p.push(fill(S.payPlan, { n: plan.payments, noun: noun }));
          }
          if (e.plusTravel) p.push(S.payTravel);
          return p;
        }
        // Everything the email needs, written out exactly as the page shows it.
        function emailSummary() {
          var e = E.estimate(cfg, state);
          return {
            intro: intro,
            lines: e.lines.map(function (l) {
              return { label: l.label, detail: l.detail || '', amount: l.quoted ? COPY.quoted : l.amount === 0 ? COPY.included : E.formatUSD(l.amount) };
            }),
            total: E.formatUSD(e.total), plusTravel: e.plusTravel ? cfg.travel.plusTravel : '',
            estimateNote: S.estimateNote, pay: payTexts(e), albumsTitle: albumText(cfg.albums.title), albums: noteTexts(e)
          };
        }
        var notes = noteTexts(est);
        var sig = sigOf(est);
        var email = (state.email || '').trim();
        var canEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
        var pay = payTexts(est).map(function (t) { return h('p', { text: t }); });
        function bullets(items) {
          return h('ul', { class: 'tfb-bullets' }, items.map(function (p) { return h('li', null, [p]); }));
        }

        // Their package is emailed to them (and you) as soon as they see it, and again whenever it changes.
        // The Google script sends the emails. Booking the call also sends one, with its own message.
        var resent = false;
        function statusText() { return fill(resent ? S.resentNote : S.sentNote, { email: email }); }
        var willSend = canEmail && sig !== state.emailedSig;
        // Under the package intro: shown once something was (or is about to be) sent on this visit,
        // not for an unchanged package reopened later.
        var status = h('p', { class: 'tfb-sent', 'aria-live': 'polite', text: statusText(),
          hidden: !(willSend || (canEmail && sentThisVisit === sig) || state.callBooked || state.readyToBook) });
        clearTimeout(autoTimer);
        autoEmail = null;
        if (willSend) {
          var booked = state.bookedBefore || state.callBooked || state.readyToBook;
          var again = !!state.emailedSig;
          var snapshot = emailSummary(), snapTotal = est.total;
          autoEmail = function () {
            setState({ emailedSig: sig });
            sentThisVisit = sig;
            track(booked ? 'package_updated' : 'package_emailed', { total: snapTotal, again: again }, { summary: snapshot });
          };
          autoTimer = setTimeout(flushAutoEmail, 2500);
        }
        var sendLink = canEmail ? h('button', { type: 'button', class: 'tfb-text-btn tfb-send-again', text: status.hidden ? S.sendFirst : S.send,
          onclick: function () { sendNow('send'); } }) : null;

        // Step 2 (meet and greet) says so once booked, right under the calendar.
        var callNote = h('p', { class: 'tfb-sent tfb-done-note', role: 'status', text: fill(S.bookedNote, { email: email }), hidden: !state.callBooked });

        // how: 'booked' (Calendly) or 'send' (another copy, on request).
        function sendNow(how) {
          if (autoEmail && how !== 'send') { clearTimeout(autoTimer); autoEmail = null; } // the booking email covers it
          setState(how === 'booked' ? { callBooked: true, readyToBook: false, packageSent: true, emailedSig: sig } : { packageSent: true });
          if (how === 'send' && autoEmail) { // it hadn't gone out yet: send it now rather than twice
            flushAutoEmail(); resent = true; status.textContent = statusText(); status.hidden = false; return;
          }
          track(how === 'booked' ? 'call_booked' : 'package_sent', { total: est.total },
                { summary: emailSummary() });
          if (how === 'send') { resent = true; status.textContent = statusText(); status.hidden = false; return; }
          callNote.hidden = false;
          if (sendLink && sendLink.parentNode) sendLink.parentNode.removeChild(sendLink);
        }
        onCalendlyBooked = function () { sendNow('booked'); };

        // Already booked (from their link): no need to choose a next step again. Changes are emailed automatically.
        function updateSection() {
          var call = state.bookedBefore === 'call';
          return h('section', { class: 'tfb-cal', id: 'tfb-next-step', 'aria-labelledby': 'tfb-cal-title' }, [
            h('div', { class: 'tfb-info-box tfb-update' }, [
              h('h3', { class: 'tfb-section-title', id: 'tfb-cal-title', text: call ? S.updateCallTitle : S.updateBookTitle }),
              h('p', { text: call ? S.updateCallText : S.updateBookText }),
              call ? h('p', { class: 'tfb-fine', text: S.updateCallTime }) : null
            ])
          ]);
        }
        // readyToBook: chose Book now here back when the page offered it.
        var showUpdate = (state.bookedBefore || state.readyToBook) && !state.callBooked;
        // Step 2: the meet and greet, with the calendar open right away.
        var callSection = showUpdate ? updateSection() : h('section', { class: 'tfb-cal', id: 'tfb-next-step', 'aria-labelledby': 'tfb-cal-title' }, [
          numberedHead('2', S.nextEyebrow, h('h2', { class: 'tfb-title', id: 'tfb-cal-title', text: S.calTitle }),
            h('p', { class: 'tfb-lede', text: S.callDesc })),
          calendlyFrame(names, state.email),
          callNote
        ]);
        if (!refreshing) track('package_viewed', { total: est.total, coverage: state.coverage, hours: (E.packageFor(cfg, state) || {}).hours, eventType: state.eventType || 'wedding' });

        return h('div', { class: 'tfb-summary' }, [
          numberedHead('1', S.doneEyebrow, h('h2', { class: 'tfb-title', tabindex: '-1', text: S.title }),
            h('div', null, [
              intro ? h('p', { class: 'tfb-lede tfb-summary-intro', text: intro + '.' }) : null,
              h('p', { class: 'tfb-sent', text: S.autoNote }),
              status,
              sendLink
            ])),
          h('ul', { class: 'tfb-lines' }, rows),
          h('div', { class: 'tfb-total' }, [
            h('span', { class: 'tfb-total-label', text: S.total }),
            h('span', { class: 'tfb-total-amount' }, [
              E.formatUSD(est.total),
              est.plusTravel ? h('span', { class: 'tfb-total-plus', text: ' ' + cfg.travel.plusTravel }) : null
            ])
          ]),
          h('p', { class: 'tfb-fine', text: S.estimateNote }),
          h('div', { class: 'tfb-info' }, [
            h('div', { class: 'tfb-info-box' }, [h('h3', { class: 'tfb-info-title', text: S.payTitle }), bullets(pay)]),
            notes.length ? h('div', { class: 'tfb-info-box' }, [h('h3', { class: 'tfb-info-title', text: albumText(cfg.albums.title) }),
              bullets(notes.map(function (n) { return h('p', { text: n }); }))]) : null
          ]),
          callSection,
          messageSection(),
          h('div', { class: 'tfb-exit' }, [
            h('p', { text: S.exit }),
            h('button', { type: 'button', class: 'tfb-link-btn', text: S.adjust, onclick: function () { show('coverage', -1); } })
          ])
        ]);
      }
    }
  ];
  var TOTAL_PROGRESS = 10; // celebration, about, coverage, budget, hours, film, add ons, extras, travel, summary

  // The three steps, shown on the welcome screen. `current` marks where they are.
  function stepList(current) {
    return h('ol', { class: 'tfb-steps' }, COPY.welcome.steps.map(function (st, i) {
      return h('li', { class: 'tfb-steps-item' + (i + 1 === current ? ' is-current' : '') }, [
        h('span', { class: 'tfb-step-num', 'aria-hidden': 'true', text: String(i + 1) }),
        h('span', { class: 'tfb-steps-text' }, [
          h('span', { class: 'tfb-steps-label', text: st[0] }),
          h('span', { class: 'tfb-steps-desc', text: st[1] })
        ])
      ]);
    }));
  }

  // Calendly tells the page when a time is booked and how tall its calendar is.
  var onCalendlyBooked = null;
  var CAL_TRIM = 110; // px of blank space under Calendly's own calendar
  window.addEventListener('message', function (e) {
    if (!/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/.test(e.origin) || !e.data || typeof e.data.event !== 'string') return;
    if (e.data.event === 'calendly.event_scheduled' && onCalendlyBooked) onCalendlyBooked();
    if (e.data.event === 'calendly.page_height') {
      var f = document.querySelector('.tfb-cal-frame');
      var px = parseInt(e.data.payload && e.data.payload.height, 10);
      // Fit the calendar, and tuck away the empty padding Calendly leaves at its bottom.
      if (f && px > 200) { f.style.height = px + 'px'; f.parentNode.style.height = Math.max(px - CAL_TRIM, 360) + 'px'; }
    }
  });

  // Which add ons a couple can take off from the summary. The package and travel stay.
  function removalFor(key) {
    if (key === 'filmPhotography') return { filmPhotography: false };
    if (key === 'additionalPhotographer' || key === 'additionalVideographer') { var p = {}; p[key] = 0; return p; }
    if (key === 'film') return { film: 'highlight' };
    if (key === 'bundle') return { bundle: false, edits: [] };
    if (key.indexOf('edit_') === 0) {
      var id = key.slice(5);
      return { edits: (state.edits || []).filter(function (e) { return e !== id; }) };
    }
    return null;
  }

  // Redraw the summary in place after a change, keeping the calendar loaded and focus nearby.
  // After a removal, an undo sits where the line was for UNDO_SECONDS, then fades away.
  var UNDO_SECONDS = 10;
  var undoLine = null;
  function startUndo(index, label, prev, key) {
    clearUndo();
    undoLine = { index: index, label: label, prev: prev, key: key };
    undoLine.timer = setTimeout(function () {
      undoLine = null;
      var el = stage.querySelector('.tfb-line-undo');
      if (!el) return;
      var hadFocus = el.contains(document.activeElement);
      el.classList.add('is-fading');
      setTimeout(function () {
        var list = el.parentNode;
        if (list) list.removeChild(el);
        if (hadFocus && list) { var b = list.querySelector('.tfb-line-remove:not(.tfb-line-remove-spacer)'); if (b) b.focus({ preventScroll: true }); }
      }, 300);
    }, UNDO_SECONDS * 1000);
  }
  function clearUndo() { if (undoLine) clearTimeout(undoLine.timer); undoLine = null; }

  var refreshing = false;
  function refreshSummary(lineIndex, toUndo) {
    var oldStep = stage.querySelector('.tfb-step[data-step="summary"]');
    if (!oldStep) return;
    refreshing = true;
    var fresh = stepById('summary').render();
    refreshing = false;
    var oldCal = oldStep.querySelector('.tfb-cal-clip'), newCal = fresh.querySelector('.tfb-cal-clip');
    if (oldCal && newCal) newCal.parentNode.replaceChild(oldCal, newCal);
    oldStep.replaceChild(fresh, oldStep.firstElementChild);
    var undoBtn = toUndo && fresh.querySelector('.tfb-line-undo button');
    if (undoBtn) { undoBtn.focus({ preventScroll: true }); return; }
    var buttons = fresh.querySelectorAll('.tfb-line-remove:not(.tfb-line-remove-spacer)');
    var next = buttons[Math.min(lineIndex - 1, buttons.length - 1)] || buttons[0];
    if (next) next.focus({ preventScroll: true });
    else { var total = fresh.querySelector('.tfb-total'); if (total) { total.setAttribute('tabindex', '-1'); total.focus({ preventScroll: true }); } }
  }

  // A big numbered bubble beside a small label and a title, with the text beneath lined up under the title.
  function numberedHead(num, label, title, below) {
    return h('div', { class: 'tfb-num-head' }, [
      h('span', { class: 'tfb-step-num tfb-step-num-lg', 'aria-hidden': 'true', text: num }),
      h('div', { class: 'tfb-num-head-titles' }, [h('p', { class: 'tfb-next-label', text: label }), title]),
      below ? h('div', { class: 'tfb-num-head-below' }, [below]) : null
    ]);
  }

  // ---------- A message to you ----------
  // Sent on its own (not with the activity reports), so the page only says it was sent once the script
  // confirms it. What they typed is kept if the summary redraws or the send fails.
  var messageDraft = '', messageSent = false;
  var MESSAGE_MAX = 3000;
  function messageSection() {
    var S = COPY.summary, id = nextId('msg'), sending = false;
    var couple = /^(wedding|elopement|engagement)?$/.test(state.eventType || '');
    var box = h('textarea', { class: 'tfb-input tfb-textarea', id: id, rows: '6', maxlength: String(MESSAGE_MAX),
      placeholder: couple ? S.msgHint : S.msgHintOther, 'aria-labelledby': 'tfb-msg-title', 'aria-describedby': id + '-err' });
    box.value = messageDraft;
    var err = h('p', { class: 'tfb-field-error', id: id + '-err', role: 'alert', hidden: true });
    var send = button(S.msgButton, S.msgButton, { type: 'submit' });
    var form = h('form', { class: 'tfb-msg-form', novalidate: true, hidden: messageSent, onsubmit: function (e) {
      e.preventDefault();
      if (sending) return;
      var text = box.value.trim();
      if (!text) { fail(S.msgEmpty); return; }
      sending = true; send.disabled = true; err.hidden = true;
      box.removeAttribute('aria-invalid');
      status.textContent = S.msgSending; status.hidden = false;
      sendMessage(text).then(function (ok) {
        sending = false; send.disabled = false;
        if (!ok) { status.hidden = true; fail(S.msgError); return; }
        messageDraft = ''; box.value = ''; messageSent = true;
        track('message_sent', {});
        done();
        // The summary may have been redrawn while this was sending: show it there too.
        if (!wrap.isConnected) refreshMessage();
      });
    } }, [box, err, send]);
    var status = h('p', { class: 'tfb-sent tfb-msg-status', role: 'status', hidden: !messageSent, text: messageSent ? sentText() : '' });
    var another = h('button', { type: 'button', class: 'tfb-text-btn', text: S.msgAnother, hidden: !messageSent, onclick: function () {
      messageSent = false; form.hidden = false; status.hidden = true; another.hidden = true; box.focus();
    } });
    box.addEventListener('input', function () { messageDraft = box.value; if (!err.hidden) { err.hidden = true; box.removeAttribute('aria-invalid'); } });
    function sentText() { return fill(S.msgSent, { email: (state.email || '').trim() }); }
    function fail(msg) { err.textContent = msg; err.hidden = false; box.setAttribute('aria-invalid', 'true'); box.focus({ preventScroll: true }); }
    function done() { form.hidden = true; status.textContent = sentText(); status.hidden = false; another.hidden = false; }
    var wrap = h('section', { class: 'tfb-cal tfb-msg', 'aria-labelledby': 'tfb-msg-title' }, [
      h('p', { class: 'tfb-next-label', text: S.msgEyebrow }),
      h('h2', { class: 'tfb-title', id: 'tfb-msg-title', text: S.msgTitle }),
      h('p', { class: 'tfb-lede', text: S.msgDesc }),
      form, status, another
    ]);
    return wrap;
  }
  function refreshMessage() {
    var old = stage && stage.querySelector('.tfb-msg');
    if (old) old.parentNode.replaceChild(messageSection(), old);
  }
  // Resolves true only when the script says it has the message.
  function sendMessage(text) {
    // Local testing without a real couple's link: shows the thank you, sends nothing.
    if (!state.inquiryKey && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return Promise.resolve(true);
    if (!cfg.activityUrl) return Promise.resolve(false);
    var est = E.estimate(cfg, state);
    return fetch(cfg.activityUrl, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({
      type: 'message', key: state.inquiryKey, session: SESSION_ID, test: DEV, message: text,
      name1: state.name1, name2: state.name2, email: state.email, date: state.weddingDate, location: state.location,
      eventLabel: state.eventType ? E.eventType(cfg, state).label : '', heardLabel: heardLabel(), total: est.total, plusTravel: est.plusTravel,
      lines: est.lines.map(function (l) { return { label: l.label, amount: l.amount, quoted: !!l.quoted }; })
    }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (a) { return !!(a && a.ok); })
      .catch(function () { return false; });
  }

  // ---------- Their details ----------
  function firstNames() {
    var a = [state.name1, state.name2].map(function (n) { return String(n || '').trim().split(/\s+/)[0]; }).filter(Boolean);
    return a.join(' and ');
  }
  function aboutComplete(s) {
    return !!(String(s.name1 || '').trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s.email || '').trim()));
  }
  function celebrationComplete(s) {
    var d = parseDate(s.weddingDate);
    return !!(s.eventType && d && d >= startOfToday() && String(s.location || '').trim());
  }
  // Their date, checked against your availability calendar by your Google script as they pick it.
  // Only open or booked comes back, never what is on your calendar. No answer: no message.
  var dateStatus = null, dateTimer = null;
  var ICON_OPEN = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="M5.8 10.4l2.7 2.7 5.7-6" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_TAKEN = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="M6.8 6.8l6.4 6.4M13.2 6.8l-6.4 6.4" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/></svg>';
  function dateField(F, dateLabel) {
    var field = F.field('weddingDate', dateLabel.node, 'date', { attrs: { min: isoDate(new Date()) } });
    dateStatus = h('p', { class: 'tfb-date-status', role: 'status', hidden: true });
    field.insertBefore(dateStatus, field.querySelector('.tfb-field-error'));
    F.inputs.weddingDate.addEventListener('input', function () {
      clearTimeout(dateTimer);
      paintDate(null);
      dateTimer = setTimeout(checkDate, 450);
    });
    checkDate();
    return field;
  }
  function paintDate(c) {
    var el = dateStatus;
    if (!el) return;
    if (!c) { el.hidden = true; el.textContent = ''; return; }
    var D = COPY.celebration;
    el.className = 'tfb-date-status ' + (c === 'checking' ? 'is-checking' : c.open ? 'is-open' : 'is-taken');
    el.innerHTML = c === 'checking' ? '' : (c.open ? ICON_OPEN : ICON_TAKEN);
    el.appendChild(h('span', { text: c === 'checking' ? D.dateChecking : c.open ? D.dateOpen : D.dateTaken }));
    el.hidden = false;
  }
  function checkDate() {
    var iso = String(state.weddingDate || ''), d = parseDate(iso), P = cfg.prefill || {};
    if (!d || d < startOfToday() || !P.url) { paintDate(null); return; }
    if (state.dateCheck && state.dateCheck.for === iso) { paintDate(state.dateCheck); return; }
    var slow = setTimeout(function () { if (state.weddingDate === iso) paintDate('checking'); }, 300);
    fetch(P.url, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain' },
                   body: JSON.stringify({ type: 'date', date: iso }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (a) {
        clearTimeout(slow);
        if (state.weddingDate !== iso) return;
        if (!a || !a.checked) { paintDate(null); return; }
        var c = { for: iso, open: !!a.open };
        setState({ dateCheck: c });
        track('date_checked', { open: c.open });
        paintDate(c);
      })
      .catch(function () { clearTimeout(slow); if (state.weddingDate === iso) paintDate(null); });
  }

  function capital(t) { t = String(t || ''); return t.charAt(0).toUpperCase() + t.slice(1); }

  // Switching between a wedding and a session changes the whole price list, so their wedding
  // choices (hours, budget, films) are cleared and travel is matched to the new choices.
  function setEventType(id) {
    var was = E.isSession(cfg, state);
    var patch = { eventType: id };
    var next = Object.assign({}, state, patch);
    if (E.isSession(cfg, next) !== was) {
      Object.assign(patch, { collection: E.isSession(cfg, next) ? (state.coverageChosen ? 'session' : null) : null,
        budget: null, hoursSetFor: null, film: 'highlight', edits: [], bundle: false, reachedSummary: false });
      if (state.travel !== 'inquiry') { patch.travel = null; patch.travelPicked = false; }
    }
    setState(patch);
    applyGuess();
  }

  // Their travel, worked out from their location by your Google script (Google Maps).
  // Picked for them on the travel page; they can always change it.
  function guessTravel() {
    var loc = String(state.location || '').trim();
    var P = cfg.prefill || {};
    if (!loc || !P.url) return;
    if (state.travelGuess && state.travelGuess.for === loc) { applyGuess(); return; }
    if (!state.travelPicked && state.travel !== 'inquiry') setState({ travel: null });
    fetch(P.url, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain' },
                   body: JSON.stringify({ type: 'where', location: loc.slice(0, 200) }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (g) {
        if (!g || !g.type || String(state.location || '').trim() !== loc) return;
        setState({ travelGuess: { type: String(g.type), place: String(g.place || loc).slice(0, 120), for: loc } });
        applyGuess();
      })
      .catch(function () {}); // no guess: they pick travel themselves
  }
  function applyGuess() {
    var g = state.travelGuess;
    if (!g || state.travelPicked || state.travel === 'inquiry' || g.for !== String(state.location || '').trim()) return;
    var id = E.travelFromGuess(cfg, state, g.type);
    if (id && id !== state.travel) setState({ travel: id });
  }

  // A visitor without a personal link becomes a lead once they share their name and email:
  // your script adds them to the Couples sheet and Notion and gives them a key, so everything
  // after this is saved to their row and their emails link back to their package.
  function heardLabel() {
    var o = (cfg.heardFrom || []).filter(function (x) { return x.id === state.heardFrom; })[0];
    return o ? o.label + (state.heardFrom === 'other' && state.heardOther ? ': ' + state.heardOther : '') : '';
  }
  function addLead() {
    if (state.inquiryKey || state.leadSent || !cfg.activityUrl) return;
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return; // local testing stays out of your Sheet
    setState({ leadSent: true });
    var body = JSON.stringify({
      type: 'lead', session: SESSION_ID, test: DEV,
      name1: state.name1, name2: state.name2, email: state.email,
      eventType: state.eventType, eventLabel: E.eventType(cfg, state).label || '',
      date: state.weddingDate, location: state.location,
      heardFrom: heardLabel(),
      source: VISIT_SOURCE.utm, from: VISIT_SOURCE.from
    });
    fetch(cfg.activityUrl, { method: 'POST', body: body, credentials: 'omit', headers: { 'Content-Type': 'text/plain' } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (res) { if (res && res.key && !state.inquiryKey) setState({ inquiryKey: String(res.key) }); })
      .catch(function () { setState({ leadSent: false }); });
  }

  // Shared form pieces for the two detail pages: text fields, dropdowns and their error messages.
  function formFields() {
    var inputs = {}, errors = {};
    function wrap(key, labelNode, control, opts) {
      var err = h('p', { class: 'tfb-field-error', id: control.id + '-err', hidden: true });
      errors[key] = err;
      inputs[key] = control;
      return h('div', { class: 'tfb-field' + (opts.half ? ' is-half' : '') }, [
        h('label', { for: control.id, class: 'tfb-field-label' }, [labelNode, opts.optional ? h('span', { class: 'tfb-optional', text: ' (' + COPY.details.optional + ')' }) : null]),
        control,
        opts.hint ? h('p', { class: 'tfb-field-hint', text: opts.hint }) : null,
        err
      ]);
    }
    return {
      inputs: inputs,
      field: function (key, label, type, opts) {
        opts = opts || {};
        var input = h('input', Object.assign({ id: nextId(key), name: key, type: type, value: state[key] || '', class: 'tfb-input' }, opts.attrs || {}));
        input.addEventListener('input', function () {
          var patch = {}; patch[key] = input.value; setState(patch);
          if (!errors[key].hidden) this.showError(key, null);
        }.bind(this));
        return wrap(key, label, input, opts);
      },
      select: function (key, label, placeholder, options, opts) {
        opts = opts || {};
        var sel = h('select', { id: nextId(key), name: key, class: 'tfb-input tfb-select' },
          [h('option', { value: '', text: placeholder, disabled: !opts.optional, selected: !state[key] })].concat(options.map(function (o) {
            return h('option', { value: o.value, text: o.label, selected: state[key] === o.value });
          })));
        var self = this;
        sel.addEventListener('change', function () {
          if (opts.onChange) opts.onChange(sel.value); else { var patch = {}; patch[key] = sel.value; setState(patch); }
          if (opts.onChange && key !== 'eventType') { var p2 = {}; p2[key] = sel.value; setState(p2); }
          if (!errors[key].hidden) self.showError(key, null);
        });
        return wrap(key, label, sel, opts);
      },
      // A label whose words follow other answers, like "Session date" once they pick a session.
      labelText: function (fn) {
        var node = document.createTextNode(fn());
        return { node: node, update: function () { node.textContent = fn(); } };
      },
      showError: function (key, msg) {
        var err = errors[key], input = inputs[key];
        err.hidden = !msg;
        err.textContent = msg || '';
        if (msg) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', err.id); }
        else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); }
      }
    };
  }

  // Details from their inquiry, looked up from the key in their personal link.
  // Fills only what's still empty, so nothing they've changed is overwritten.
  function applyInquiry(q) {
    if (!q) return;
    var patch = { fromInquiry: true };
    function put(k, v) { if (v && !state[k]) patch[k] = v; }
    put('name1', q.name1); put('name2', q.name2); put('email', q.email);
    put('weddingDate', E.dateFromInquiry(q.date));
    put('location', q.location);
    if (q.location) patch.inquiryLocation = String(q.location);
    put('eventType', E.eventFromInquiry(q.eventType || q.coverage));
    var cov = E.coverageFromInquiry(q.coverage);
    if (cov && !state.coverageChosen) { patch.coverage = cov; patch.coverageChosen = true; }
    var covNow = patch.coverage || state.coverage;
    var b = E.budgetFromInquiry(cfg, covNow, q.budget);
    if (b && !state.budget) patch.budget = b;
    // Travel already worked out from their location: no need to ask.
    var tr = q.travel;
    if (tr && tr.label) { patch.inquiryTravel = { label: String(tr.label), price: tr.price == null ? null : +tr.price, perPerson: +tr.perPerson || 0 }; patch.travel = 'inquiry'; }
    // The package they built before (saved with their link), when this browser has nothing newer.
    var c = q.choices;
    if (c && typeof c === 'object' && c.collection && !state.collection && (cfg.collections[c.collection] || c.collection === 'session')) {
      SAVED_FIELDS.forEach(function (k) { if (Object.prototype.hasOwnProperty.call(c, k)) patch[k] = c[k]; });
      if (c.travel === 'inquiry' && !patch.inquiryTravel) patch.travel = null;
      patch.reachedSummary = true;
      restoredPackage = true;
      // They already have this version in their inbox: only email it again once they change something.
      patch.emailedSig = sigOf(E.estimate(cfg, Object.assign({}, state, patch)));
    }
    if (q.booked === 'call' || q.booked === 'book') patch.bookedBefore = q.booked;
    setState(patch);
  }

  var SAVED_FIELDS = ['eventType', 'coverageChosen', 'budget', 'collection', 'coverage', 'additionalPhotographer', 'additionalVideographer',
                      'filmPhotography', 'film', 'edits', 'bundle', 'travel', 'hoursSetFor'];
  var restoredPackage = false;
  // A short fingerprint of a package (its lines and total), to tell when it changed.
  function sigOf(est) { return JSON.stringify(est.lines.map(function (l) { return [l.label, l.amount, !!l.quoted]; })) + '|' + est.total; }
  // The automatic package email waits a moment, so quick changes on the summary send one email, not several.
  // If they close the page first, it goes out as the page closes.
  var autoEmail = null, autoTimer = null, sentThisVisit = null;
  function flushAutoEmail() { clearTimeout(autoTimer); var f = autoEmail; autoEmail = null; if (f) f(); }
  window.addEventListener('pagehide', flushAutoEmail);

  // Made up couple for the local preview only: open the preview with ?k=demo.
  var DEMO = { name1: 'Test Person', name2: 'Partner Person', email: 'test@example.com', date: '10/16/2027',
               location: 'Sedona, Arizona', coverage: 'Photo + Video', budget: '7000',
               travel: { label: 'Travel to Sedona, Arizona', price: 150, perPerson: 100 } };

  function loadInquiry(done) {
    var P = cfg.prefill || {};
    var key;
    try { key = new URLSearchParams(location.search).get(P.param || 'k'); } catch (e) { key = null; }
    if (!key) return done();
    // This browser has a package saved from someone else's personal link: start clean, so the two couples never mix.
    if (state.inquiryKey && state.inquiryKey !== key) { forget(); state = Object.assign({}, defaults); restoredPackage = false; }
    if (key !== 'demo' && key !== 'demobooked') setState({ inquiryKey: key });
    // Keep the key out of the address bar, history and analytics once it's read.
    try {
      var u = new URL(location.href); u.searchParams.delete(P.param || 'k');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    if (key === 'demo' && local) { applyInquiry(DEMO); return done(); }
    // ?k=demobooked: the same couple coming back from their email after booking a meet and greet.
    if (key === 'demobooked' && local) {
      applyInquiry(Object.assign({}, DEMO, { booked: 'call', choices: { coverageChosen: true, budget: null, collection: 'classic',
        coverage: 'both', film: 'highlight', edits: [], travel: 'inquiry' } }));
      return done();
    }
    if (!P.url) return done();
    fetch(P.url + '?' + encodeURIComponent(P.param || 'k') + '=' + encodeURIComponent(key), { credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (q) { applyInquiry(q); done(); })
      .catch(function () { done(); }); // if the lookup fails, the builder simply asks
  }

  // ---------- Dates ----------
  function parseDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function startOfToday() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function isoDate(d) {
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  // Calendly scheduling, right on the page, with the couple's name and email filled in.
  function calendlyFrame(name, email) {
    var q = ['embed_type=Inline', 'embed_domain=' + encodeURIComponent(location.hostname || 'localhost'), 'hide_gdpr_banner=1', 'hide_event_type_details=1', 'hide_landing_page_details=1',
             // Brand colors. Calendly applies these only on paid plans; otherwise it uses its defaults.
             'primary_color=5a6241', 'text_color=1a1b17', 'background_color=ffffff'];
    if (name) q.push('name=' + encodeURIComponent(name));
    if (email) q.push('email=' + encodeURIComponent(email.trim()));
    return h('div', { class: 'tfb-cal-clip' }, [h('iframe', { class: 'tfb-cal-frame', src: cfg.calendlyUrl + '?' + q.join('&'), title: COPY.summary.calFrame, loading: 'lazy' })]);
  }

  function budgetTitle() { return COPY.budget.titles[state.coverage] || COPY.budget.titles.both; }

  function stepById(id) { return STEPS.filter(function (s) { return s.id === id; })[0]; }
  function indexOf(id) { return STEPS.indexOf(stepById(id)); }
  function isSkipped(step) { return step.skip ? step.skip(state) : false; }

  function nextStep(id) {
    for (var i = indexOf(id) + 1; i < STEPS.length; i++) if (!isSkipped(STEPS[i])) return STEPS[i];
    return null;
  }
  function prevStep(id) {
    for (var i = indexOf(id) - 1; i >= 0; i--) if (!isSkipped(STEPS[i])) return STEPS[i];
    return null;
  }

  // ---------- Shell ----------
  var toPackage;
  var fwdBtn;
  var root, card, stage, progressFill, topbar, backBtn, eyebrow, dock, dockValue, dockSub, live;
  var advanceTimer = null;

  function buildShell(mount) {
    root = h('div', { class: 'tfb' });
    progressFill = h('div', { class: 'tfb-progress-fill' });
    backBtn = h('button', { type: 'button', class: 'tfb-back', onclick: goBack }, [
      svgArrow(), h('span', { text: COPY.back })
    ]);
    // Forward returns to pages they've already reached, once this page is answered.
    fwdBtn = h('button', { type: 'button', class: 'tfb-back tfb-forward', onclick: goForward, hidden: true }, [
      h('span', { text: COPY.forward }), svgArrow()
    ]);
    eyebrow = h('p', { class: 'tfb-eyebrow' });
    toPackage = h('button', { type: 'button', class: 'tfb-link-btn tfb-to-package', text: COPY.summary.backToPackage, hidden: true,
      onclick: function () { show('summary', 1); } });
    topbar = h('div', { class: 'tfb-topbar' }, [h('div', { class: 'tfb-topbar-start' }, [backBtn, fwdBtn]), h('div', { class: 'tfb-topbar-end' }, [toPackage, eyebrow])]);
    stage = h('div', { class: 'tfb-stage' });
    card = h('section', { class: 'tfb-card', 'aria-label': 'Package builder' }, [
      h('div', { class: 'tfb-progress', role: 'progressbar', 'aria-label': 'Progress', 'aria-valuemin': '0', 'aria-valuemax': String(TOTAL_PROGRESS) }, [progressFill]),
      topbar,
      stage
    ]);

    dockValue = h('p', { class: 'tfb-dock-value' });
    dockSub = h('p', { class: 'tfb-dock-sub' });
    live = h('p', { class: 'tfb-sr', 'aria-live': 'polite', 'aria-atomic': 'true' });
    dock = h('aside', { class: 'tfb-dock', 'aria-label': COPY.dockLabel }, [
      h('p', { class: 'tfb-dock-label', text: COPY.dockLabel }),
      dockValue,
      dockSub,
      live
    ]);

    root.appendChild(card);
    root.appendChild(dock);
    mount.appendChild(root);
  }

  function svgArrow() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M10 3 5 8l5 5');
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '1.25');
    svg.appendChild(p);
    return svg;
  }

  // ---------- Navigation ----------
  function show(id, direction) {
    var step = stepById(id);
    if (!step) return;
    clearTimeout(advanceTimer);
    if (id !== 'summary') clearUndo();
    var prev = current;
    var spent = stopClock(); // the page they're leaving, reported under its own name
    if (spent) track('page_time', { seconds: spent.seconds });
    current = id;
    startClock(id);
    save();

    var el = h('div', { class: 'tfb-step', 'data-step': id }, [step.render()]);
    var old = stage.firstElementChild;

    topbar.hidden = id === 'welcome';
    backBtn.hidden = !prevStep(id);
    var at = indexOf(id);
    if (at > (state.furthest || 0)) { state.furthest = at; save(); }
    var nx = nextStep(id);
    fwdBtn.hidden = !nx || id === 'summary' || indexOf(nx.id) > (state.furthest || 0);
    eyebrow.textContent = step.label || '';
    // After seeing their package once, couples can jump straight back to it from any step.
    if (id === 'summary' && !state.reachedSummary) setState({ reachedSummary: true });
    var canJump = state.reachedSummary && id !== 'summary' && id !== 'welcome' && id !== 'about' && id !== 'celebration';
    toPackage.hidden = !canJump;
    eyebrow.hidden = canJump;
    progressFill.style.width = (step.progress / TOTAL_PROGRESS * 100) + '%';
    card.querySelector('.tfb-progress').setAttribute('aria-valuenow', String(step.progress));
    updateDock();

    if (!old) {
      stage.appendChild(el);
    } else {
      transition(old, el, direction || 1);
    }

    var heading = el.querySelector('.tfb-title');
    if (heading && prev) heading.focus({ preventScroll: true });
    if (prev) scrollCardIntoView();
    track('step_view', { step: id });
  }

  function transition(oldEl, newEl, dir) {
    var startH = stage.offsetHeight;
    stage.style.height = startH + 'px';
    oldEl.classList.add('is-leaving');
    stage.appendChild(newEl);
    var endH = newEl.offsetHeight;

    var dist = reduceMotion ? 0 : 36;
    var dur = reduceMotion ? 150 : 650;
    var ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

    var out = oldEl.animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(' + (-dist * dir) + 'px)' }
    ], { duration: dur * 0.6, easing: ease, fill: 'forwards' });
    newEl.animate([
      { opacity: 0, transform: 'translateY(' + (dist * dir) + 'px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: dur, delay: reduceMotion ? 0 : dur * 0.25, easing: ease, fill: 'backwards' });

    stage.classList.add('is-moving');
    requestAnimationFrame(function () { stage.style.height = endH + 'px'; });
    function cleanup() { if (oldEl.parentNode) oldEl.parentNode.removeChild(oldEl); }
    out.onfinish = cleanup;
    setTimeout(function () { cleanup(); stage.style.height = ''; stage.classList.remove('is-moving'); }, dur + 300);
  }

  function scrollCardIntoView() {
    var top = card.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.4) {
      window.scrollTo({ top: window.scrollY + top - 24, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function complete(id) {
    track('step_complete', { step: id, budget: state.budget || undefined });
    // A new budget answer preselects its recommended hours. Picking hours by hand sticks until the budget changes.
    if (id === 'budget' && state.hoursSetFor !== state.budget) {
      var rec = E.recommendations(cfg, state.coverage, state.budget)[0];
      if (rec) setState({ collection: rec, hoursSetFor: state.budget });
    }
    var n = nextStep(id);
    if (n) show(n.id, 1);
  }
  function autoAdvance(id) {
    clearTimeout(advanceTimer);
    advanceTimer = setTimeout(function () { if (current === id) complete(id); }, reduceMotion ? 150 : 420);
  }
  // Forward submits the page like Continue, so answers are checked and saved the same way.
  function goForward() {
    var el = stage.lastElementChild;
    var form = el && el.querySelector('form');
    if (form && form.requestSubmit) form.requestSubmit();
    else complete(current);
  }
  function goBack() {
    var p = prevStep(current);
    if (p) show(p.id, -1);
  }

  function setState(patch) {
    state = Object.assign({}, state, patch);
    save();
    reportChange();
    updateDock();
  }

  // ---------- Estimate dock ----------
  var shownTotal = null;
  var tween = null;

  function updateDock() {
    // The summary shows the full total itself, so the dock steps aside there.
    dock.classList.toggle('is-visible', current !== 'welcome' && current !== 'summary');
    var est = E.estimate(cfg, state);
    if (!E.hasPackage(cfg, state)) {
      dockValue.textContent = E.isSession(cfg, state) ? COPY.dockEmptySession : COPY.dockEmpty;
      dockValue.classList.add('is-empty');
      dockSub.textContent = '';
      shownTotal = null;
      return;
    }
    if (est.pending) {
      // Only happens before launch, while an item still has no price in config.js.
      dockValue.textContent = COPY.dockPending;
      dockValue.classList.add('is-empty');
      dockSub.textContent = '';
      shownTotal = null;
      return;
    }
    dockValue.classList.remove('is-empty');
    animateNumber(est.total);
    dockSub.textContent = est.plusTravel ? cfg.travel.plusTravel : '';
    live.textContent = COPY.dockLabel + ' ' + E.formatUSD(est.total) + (est.plusTravel ? ' ' + cfg.travel.plusTravel : '');
  }

  function animateNumber(target) {
    if (tween) cancelAnimationFrame(tween);
    var from = shownTotal == null ? target : shownTotal;
    if (reduceMotion || from === target) {
      shownTotal = target;
      dockValue.textContent = E.formatUSD(target);
      return;
    }
    var start = performance.now();
    var dur = 650;
    (function frame(now) {
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var v = Math.round((from + (target - from) * eased) / 10) * 10;
      dockValue.textContent = E.formatUSD(t === 1 ? target : v);
      if (t < 1) tween = requestAnimationFrame(frame);
      else shownTotal = target;
    })(start);
  }

  // ---------- Keyboard ----------
  function onKey(e) {
    if (e.key === 'Escape' && current !== 'welcome') {
      // Escape steps back, unless the person is typing in a field.
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') goBack();
    }
  }

  // ---------- Start ----------
  function init() {
    var mount = document.getElementById('tf-builder');
    if (!mount) {
      mount = document.createElement('div');
      mount.id = 'tf-builder';
      (document.querySelector('main') || document.body).appendChild(mount);
    }
    buildShell(mount);
    document.addEventListener('keydown', onKey);
    loadInquiry(function () {
      var resume = savedStep();
      // From their email link, the package they built opens straight away.
      show(resume && stepById(resume) ? resume : restoredPackage ? 'summary' : 'welcome', 1);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
