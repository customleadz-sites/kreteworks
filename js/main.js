// Krete Works Concrete — landing page interactions

// ---- City swap (prepares for Google Ads location insertion) ----
// ?city=Pageland        → "Pageland, SC"
// ?loc=1025631          → same, via Google's location ID ({loc_physical_ms} in the URL suffix)
// ?loc=<unknown id>     → "Your Area" (ad visitor we can't place — changed 2026-11-16)
// No loc / city at all   → stays on the default (Cheraw, SC) baked into the HTML.
(function () {
  var TOWNS = {
    // Google Ads geo IDs (pulled 2026-11-04) → display name
    '1025523': 'Cheraw, SC', '1025526': 'Chesterfield, SC', '1025631': 'Pageland, SC',
    '1025571': 'Hartsville, SC', '9209144': 'McBee, SC', '1025508': 'Bennettsville, SC',
    '1025534': 'Darlington, SC',
    '1021221': 'Monroe, NC', '1021207': 'Marshville, NC', '1020981': 'Aberdeen, NC',
    '1021312': 'Southern Pines, NC', '1021183': 'Laurinburg, NC', '1021288': 'Rockingham, NC',
    '1021348': 'Wadesboro, NC', '1021263': 'Pinehurst, NC',
    // added 2026-11-16: towns in Florence, Dillon, Robeson and Montgomery counties (new targets)
    '1025551': 'Florence, SC', '1025595': 'Lake City, SC', '1025670': 'Timmonsville, SC', '1025632': 'Pamplico, SC',
    '1025588': 'Johnsonville, SC', '9259310': 'Coward, SC', '1025655': 'Scranton, SC', '1025545': 'Effingham, SC',
    '1025536': 'Dillon, SC', '1025599': 'Latta, SC', '1025568': 'Hamer, SC', '1021195': 'Lumberton, NC',
    '1021259': 'Pembroke, NC', '1021281': 'Red Springs, NC', '1021105': 'Fairmont, NC', '1021210': 'Maxton, NC',
    '1021342': 'Troy, NC', '9219552': 'Biscoe, NC', '1021227': 'Mount Gilead, NC', '1021321': 'Star, NC',
    '9226693': 'Candor, NC',
    // added 2026-11-16: smaller towns in the original counties
    '1025584': 'Jefferson, SC', '1025614': 'McColl, SC', '1025596': 'Lamar, SC', '1021272': 'Polkton, NC',
    '1021133': 'Hamlet, NC', '1021094': 'Ellerbe, NC', '1021153': 'Hoffman, NC', '1021349': 'Wagram, NC',
    '9210389': 'Laurel Hill, NC', '1021040': 'Carthage, NC', '1021285': 'Robbins, NC', '9212467': 'Vass, NC',
    '1021034': 'Cameron, NC', '1021365': 'West End, NC', '9220398': 'Whispering Pines, NC', '9052824': 'Seven Lakes, NC',
    '9216406': 'Pinebluff, NC', '9250792': 'Foxfire, NC',
    // counties → the main town we'd say
    '9059214': 'Chesterfield County, SC', '9059235': 'Marlboro County, SC', '9059217': 'Darlington County, SC',
    '9058791': 'Anson County, NC', '9058859': 'Richmond County, NC', '9058865': 'Scotland County, NC',
    '9058847': 'Moore County, NC',
    '9059222': 'Florence County, SC', '9059218': 'Dillon County, SC', '9058860': 'Robeson County, NC', '9058846': 'Montgomery County, NC'
  };
  var BY_NAME = {
    'cheraw': 'Cheraw, SC', 'chesterfield': 'Chesterfield, SC', 'pageland': 'Pageland, SC', 'hartsville': 'Hartsville, SC',
    'mcbee': 'McBee, SC', 'bennettsville': 'Bennettsville, SC', 'darlington': 'Darlington, SC',
    'monroe': 'Monroe, NC', 'marshville': 'Marshville, NC', 'aberdeen': 'Aberdeen, NC', 'southern pines': 'Southern Pines, NC',
    'laurinburg': 'Laurinburg, NC', 'rockingham': 'Rockingham, NC', 'wadesboro': 'Wadesboro, NC', 'pinehurst': 'Pinehurst, NC',
    'florence': 'Florence, SC', 'lake city': 'Lake City, SC', 'timmonsville': 'Timmonsville, SC', 'pamplico': 'Pamplico, SC', 'johnsonville': 'Johnsonville, SC', 'coward': 'Coward, SC', 'scranton': 'Scranton, SC', 'effingham': 'Effingham, SC', 'dillon': 'Dillon, SC', 'latta': 'Latta, SC', 'hamer': 'Hamer, SC', 'lumberton': 'Lumberton, NC', 'pembroke': 'Pembroke, NC', 'red springs': 'Red Springs, NC', 'fairmont': 'Fairmont, NC', 'maxton': 'Maxton, NC', 'troy': 'Troy, NC', 'biscoe': 'Biscoe, NC', 'mount gilead': 'Mount Gilead, NC', 'star': 'Star, NC', 'candor': 'Candor, NC', 'jefferson': 'Jefferson, SC', 'mccoll': 'McColl, SC', 'lamar': 'Lamar, SC', 'polkton': 'Polkton, NC', 'hamlet': 'Hamlet, NC', 'ellerbe': 'Ellerbe, NC', 'hoffman': 'Hoffman, NC', 'wagram': 'Wagram, NC', 'laurel hill': 'Laurel Hill, NC', 'carthage': 'Carthage, NC', 'robbins': 'Robbins, NC', 'vass': 'Vass, NC', 'cameron': 'Cameron, NC', 'west end': 'West End, NC', 'whispering pines': 'Whispering Pines, NC', 'seven lakes': 'Seven Lakes, NC', 'pinebluff': 'Pinebluff, NC', 'foxfire': 'Foxfire, NC'
  };
  try {
    var q = new URLSearchParams(location.search);
    var name = null;
    if (q.get('city')) name = BY_NAME[q.get('city').trim().toLowerCase()] || null;
    if (!name && q.get('loc')) name = TOWNS[q.get('loc').trim()] || null;
    // Came from an ad (loc is present) but Google's location isn't a town we know → regional fallback,
    // so a far-away searcher never sees "Cheraw". Direct visits (no loc) keep the Cheraw default.
    if (!name && q.has('loc')) name = 'Your Area';
    if (name) {
      document.querySelectorAll('[data-city]').forEach(function (el) { el.textContent = name; });
      document.querySelectorAll('[data-city-short]').forEach(function (el) { el.textContent = name.split(',')[0]; });
    }
  } catch (e) {}
})();

// ---- Scroll reveal ----
var reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && reveals.length) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  reveals.forEach(function (el) { io.observe(el); });
} else {
  reveals.forEach(function (el) { el.classList.add('in'); });
}

// ---- Sticky mobile bar: only after the hero scrolls away ----
(function () {
  var bar = document.querySelector('.mobile-bar');
  var hero = document.querySelector('.hero');
  if (!bar || !hero || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    bar.classList.toggle('show', !entries[0].isIntersecting);
  }, { threshold: 0.05 }).observe(hero);
})();

// ---- Lightbox for the big work photos ----
(function () {
  var lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  var lbImg = lightbox.querySelector('img');
  var closeBtn = lightbox.querySelector('.lightbox-close');
  var open = function (src, alt) {
    lbImg.src = src; lbImg.alt = alt || '';
    lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  var close = function () {
    lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.work-pic').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = btn.querySelector('img');
      open(img.getAttribute('src'), img.getAttribute('alt'));
    });
  });
  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lightbox.classList.contains('open')) close(); });
})();

// ---- Call clicks → secondary gtag event (safe if gtag isn't configured yet) ----
document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
  a.addEventListener('click', function () {
    try { if (typeof gtag === 'function') gtag('event', 'call_click', { event_category: 'lead', event_label: location.pathname }); } catch (e) {}
  });
});

// ---- Quote form: don't pretend to send until the Web3Forms key is real ----
document.querySelectorAll('form.quote-form').forEach(function (form) {
  form.addEventListener('submit', function (ev) {
    // Bot trap: the hidden "botcheck" box is invisible to people; if a bot ticked it, drop the submit silently.
    var hp = form.querySelector('input[name="botcheck"]');
    if (hp && hp.checked) { ev.preventDefault(); return; }
    var key = form.querySelector('input[name="access_key"]');
    if (key && /YOUR_WEB3FORMS_KEY/.test(key.value)) {
      ev.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.textContent = 'Form not live yet — call (704) 635-1960'; btn.disabled = true; }
      return;
    }
    try { if (typeof gtag === 'function') gtag('event', 'form_submit', { event_category: 'lead', event_label: location.pathname }); } catch (e) {}
  });
});

// ---- ?s=patios / ?s=foundations → jump to that section (ad groups 4 + 5 land here; "#" can't take the URL suffix) ----
try {
  var sec = new URLSearchParams(location.search).get('s');
  if (sec && /^[a-z-]+$/.test(sec)) {
    var target = document.getElementById(sec);
    if (target) { window.addEventListener('load', function () { target.scrollIntoView({ block: 'start' }); }); }
  }
} catch (e) {}

// ---- Footer year ----
document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
