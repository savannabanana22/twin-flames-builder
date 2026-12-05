/*
 * Twin Flames package builder: pricing and payment math.
 * Pure functions, no DOM. Every number comes from the config.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TFEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {

  function includesPhoto(s) { return s.coverage === 'photo' || s.coverage === 'both'; }
  function includesVideo(s) { return s.coverage === 'video' || s.coverage === 'both'; }

  // Video only can be offered once every collection has a price for it.
  function videoOnlyAvailable(cfg) {
    return Object.keys(cfg.collections).every(function (id) { return cfg.collections[id].videoOnly != null; });
  }

  // Coverage choices to show on the first question, in config order.
  function coverageChoices(cfg) {
    return (cfg.coverageChoices || []).slice();
  }

  // Ids of coverage choices that can be priced for a collection.
  function coverageOptions(cfg, collectionId) {
    var c = cfg.collections[collectionId];
    var out = [];
    if (c && c.photo != null) out.push('photo');
    if (c && c.videoOnly != null) out.push('video');
    if (c && c.photoVideo != null) out.push('both');
    return out;
  }

  // Budget ranges for the chosen coverage, or null if there are none.
  function budgetSet(cfg, coverage) {
    var set = cfg.budgets && cfg.budgets[coverage];
    return set && set.options && set.options.length ? set : null;
  }

  // The budget range chosen until the couple picks another: the one "most couples" invest.
  function defaultBudget(cfg, coverage) {
    var set = budgetSet(cfg, coverage);
    return set && set.preselect ? set.preselect : null;
  }

  // Extras that apply to a coverage and collection, in display order.
  function extrasFor(cfg, coverage, collectionId) {
    var c = cfg.collections[collectionId] || {};
    var keys = [];
    if (coverage !== 'video') keys.push('filmPhotography');
    if (coverage !== 'video') keys.push('additionalPhotographer');
    if (coverage !== 'photo') keys.push('additionalVideographer');
    return keys.filter(function (k) { return c[k] != null; });
  }

  // How many of an additional team member are chosen. Older saved answers used true for one.
  function teamCount(v) { return v === true ? 1 : Math.max(0, Math.floor(+v || 0)); }

  // ---- Reading a couple's inquiry ----
  // Inquiry "Coverage type" text to a coverage id, or null if unclear.
  function coverageFromInquiry(text) {
    var t = String(text || '').toLowerCase();
    var photo = /photo/.test(t), video = /video|film/.test(t);
    if (/both/.test(t) || (photo && video)) return 'both';
    if (video) return 'video';
    if (photo) return 'photo';
    return null;
  }
  // "10/22/2027", "2027-10-22" or "October 22, 2027" to "2027-10-22", or '' if unclear.
  function dateFromInquiry(text) {
    var t = String(text || '').trim(), m, d = null;
    if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t))) d = new Date(+m[1], +m[2] - 1, +m[3]);
    else if ((m = /^(\d{1,2})[\/.](\d{1,2})[\/.](\d{2,4})$/.exec(t))) d = new Date(+m[3] < 100 ? 2000 + +m[3] : +m[3], +m[1] - 1, +m[2]);
    else if (t && !isNaN(Date.parse(t))) { var p = new Date(Date.parse(t)); d = new Date(p.getFullYear(), p.getMonth(), p.getDate()); }
    if (!d || isNaN(d)) return '';
    function z(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
  }
  // A budget amount from the inquiry ("$7,000" or "7000 to 10000") to a budget range id for a coverage.
  // A range like "7000 to 10000" uses its middle.
  function budgetFromInquiry(cfg, coverage, text) {
    var nums = String(text || '').replace(/,/g, '').match(/\d+(\.\d+)?/g);
    var set = budgetSet(cfg, coverage);
    if (!nums || !set) return null;
    var vals = nums.map(Number).filter(function (n) { return n >= 100; });
    if (!vals.length) return null;
    var amt = vals.length > 1 ? (vals[0] + vals[1]) / 2 : vals[0];
    var hit = set.options.filter(function (o) {
      return (o.min == null || amt >= o.min) && (o.max == null || amt < o.max);
    })[0];
    return hit ? hit.id : null;
  }

  function bundleEligible(cfg, state) {
    var b = cfg.documentaryBundle;
    return !!b && includesVideo(state) && (state.edits || []).length >= b.offerAt;
  }

  // What a film upgrade costs for a collection. The highlight reel is included, so it's 0.
  function filmUpgrade(cfg, filmId, collectionId) {
    var f = cfg.films[filmId];
    return f && f.upgrade && f.upgrade[collectionId] != null ? f.upgrade[collectionId] : 0;
  }

  function travelOption(cfg, id, state) {
    // Travel worked out from their inquiry: {label, price (null when quoted separately), perPerson}.
    if (id === 'inquiry' && state && state.inquiryTravel) {
      var q = state.inquiryTravel;
      return { id: 'inquiry', label: q.label, price: q.price == null ? null : +q.price, perPerson: +q.perPerson || 0, fromInquiry: true };
    }
    var t = cfg.travel;
    if (!t || !id) return null;
    return t.options.filter(function (o) { return o.id === id; })[0] || null;
  }

  // How many people travel: me, the built in second videographer, and any additional shooters.
  function teamSize(cfg, state) {
    var n = 1;
    if (state.coverage === 'both') n += 1;
    if (includesPhoto(state)) n += teamCount(state.additionalPhotographer);
    if (includesVideo(state)) n += teamCount(state.additionalVideographer);
    return n;
  }

  // Travel price for this couple's team, or null when it's quoted separately.
  function travelPrice(cfg, state, option) {
    if (!option || option.price == null) return null;
    return option.price + (option.perPerson || 0) * (teamSize(cfg, state) - 1);
  }

  // Returns {
  //   lines: [{key, label, amount, detail?, quoted?}],
  //   subtotal   package lines before rounding,
  //   total      rounded package price plus travel,
  //   plusTravel true when travel is quoted separately,
  //   albumCredit amount toward an album (0 when none),
  //   pending    true when a chosen item has no price yet
  // }
  function estimate(cfg, state) {
    var lines = [];
    var pending = false;
    var c = cfg.collections[state.collection];
    var empty = { lines: lines, subtotal: 0, total: 0, plusTravel: false, albumCredit: 0, pending: false };
    if (!c) return empty;
    var hrs = c.hours + ' hours';
    var inc = cfg.includes || {};

    function base(amount, label, detail) {
      if (amount == null) { pending = true; return; }
      var l = { key: 'package', label: label, amount: amount };
      if (detail) l.detail = detail;
      lines.push(l);
    }
    if (state.coverage === 'both') base(c.photoVideo, c.label + ' photo + video, ' + hrs, inc.photoVideo);
    else if (state.coverage === 'photo') base(c.photo, c.label + ' photo coverage, ' + hrs);
    else if (state.coverage === 'video') base(c.videoOnly, c.label + ' video coverage, ' + hrs, inc.videoOnly);

    var x = cfg.extras || {};
    function team(key) {
      var n = teamCount(state[key]);
      if (!n || c[key] == null) return;
      lines.push({ key: key, label: n > 1 ? n + ' ' + x[key].plural : x[key].label, amount: c[key] * n, count: n });
    }
    if (includesPhoto(state)) {
      if (state.filmPhotography && c.filmPhotography != null)
        lines.push({ key: 'filmPhotography', label: x.filmPhotography.label, amount: c.filmPhotography });
      team('additionalPhotographer');
    }

    if (includesVideo(state)) {
      team('additionalVideographer');

      var filmId = state.film && cfg.films[state.film] ? state.film : 'highlight';
      if (filmId !== 'highlight') {
        lines.push({ key: 'film', label: cfg.films[filmId].label + ', in place of the highlight reel',
                     amount: filmUpgrade(cfg, filmId, state.collection) });
      }

      var edits = state.edits || [];
      if (state.bundle && bundleEligible(cfg, state)) {
        lines.push({ key: 'bundle', label: cfg.documentaryBundle.label, amount: cfg.documentaryBundle.price });
      } else {
        edits.forEach(function (id) {
          var e = cfg.edits[id];
          if (e) lines.push({ key: 'edit_' + id, label: e.label, amount: e.price });
        });
      }
    }

    var subtotal = lines.reduce(function (sum, l) { return sum + l.amount; }, 0);
    var total = roundNearest(subtotal, cfg.roundTo);

    // Travel goes on after rounding.
    var plusTravel = false;
    var t = travelOption(cfg, state.travel, state);
    if (t) {
      var travelLabel = t.fromInquiry ? t.label : cfg.travel.lineLabel + ', ' + t.label.charAt(0).toLowerCase() + t.label.slice(1);
      if (t.price == null) {
        plusTravel = true;
        lines.push({ key: 'travel', label: t.fromInquiry ? t.label : cfg.travel.lineLabel, amount: 0, quoted: true, detail: t.desc });
      } else {
        var tp = travelPrice(cfg, state, t);
        lines.push({ key: 'travel', label: travelLabel, amount: tp });
        total += tp;
      }
    }

    var albumCredit = includesPhoto(state) && c.albumCredit ? c.albumCredit : 0;
    return { lines: lines, subtotal: subtotal, total: total, plusTravel: plusTravel, albumCredit: albumCredit, pending: pending };
  }

  // Nearest multiple of step; exactly halfway rounds up ($5,650 becomes $5,700).
  function roundNearest(n, step) {
    if (!step) return n;
    return Math.floor((n + step / 2) / step) * step;
  }

  // Whole calendar months from `today` until `wedding` (both Date objects).
  function wholeMonthsBetween(today, wedding) {
    var m = (wedding.getFullYear() - today.getFullYear()) * 12 + (wedding.getMonth() - today.getMonth());
    if (wedding.getDate() < today.getDate()) m -= 1;
    return m;
  }

  // Monthly plan: first payment today, last one month before the wedding.
  function paymentPlan(total, today, wedding) {
    var count = Math.max(1, wholeMonthsBetween(today, wedding) - 1);
    return { payments: count, perPayment: Math.ceil(total / count) };
  }

  function depositSplit(cfg, total) {
    var deposit = Math.ceil(total * cfg.payment.depositPercent / 100);
    return { deposit: deposit, final: total - deposit };
  }

  // Apply a collection's preset defaults on top of the current state.
  // Coverage is the couple's first answer, so presets never change it.
  function applyPreset(cfg, state, collectionId) {
    var p = (cfg.presets || {})[collectionId] || {};
    var next = Object.assign({}, state, { collection: collectionId });
    Object.keys(p).forEach(function (k) { if (k !== 'coverage') next[k] = p[k]; });
    return next;
  }

  // Collection ids to mark "Recommended for you" for a coverage + budget answer.
  function recommendations(cfg, coverage, budgetId) {
    var set = budgetSet(cfg, coverage);
    if (!set) return [];
    var b = set.options.filter(function (x) { return x.id === budgetId; })[0];
    return b ? b.recommend.slice() : [];
  }

  function formatUSD(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  return {
    estimate: estimate,
    roundNearest: roundNearest,
    filmUpgrade: filmUpgrade,
    travelOption: travelOption,
    travelPrice: travelPrice,
    teamSize: teamSize,
    wholeMonthsBetween: wholeMonthsBetween,
    paymentPlan: paymentPlan,
    depositSplit: depositSplit,
    applyPreset: applyPreset,
    coverageOptions: coverageOptions,
    coverageChoices: coverageChoices,
    videoOnlyAvailable: videoOnlyAvailable,
    budgetSet: budgetSet,
    bundleEligible: bundleEligible,
    recommendations: recommendations,
    defaultBudget: defaultBudget,
    extrasFor: extrasFor,
    teamCount: teamCount,
    coverageFromInquiry: coverageFromInquiry,
    dateFromInquiry: dateFromInquiry,
    budgetFromInquiry: budgetFromInquiry,
    includesPhoto: includesPhoto,
    includesVideo: includesVideo,
    formatUSD: formatUSD
  };
});
