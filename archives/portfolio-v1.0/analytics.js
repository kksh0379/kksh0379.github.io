(function () {
  'use strict';
  var API_BASE = 'https://nccf-portfolio-analytics.onrender.com';
  var PUBLIC_PREFIX = '/portfolio/';
  if (!location.pathname.startsWith(PUBLIC_PREFIX)) return;
  // Historical reporting key: continuity with visits from printed QR codes.
  // The current backend accepts this prefix; test visits never run this script.
  var reportingPath = '/nccf_cms/portfolio/' + location.pathname.slice(PUBLIC_PREFIX.length);
  fetch(API_BASE + '/api/pageviews', {
    method: 'POST', mode: 'cors', cache: 'no-store', keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path: reportingPath })
  }).catch(function () {});
})();
