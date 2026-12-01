/* Civic cost estimator – parametric model using the rates in estimator-rates.js */
(function () {
  var R = window.CIVIC_RATES; if (!R) return;
  var form = document.getElementById('estimator'); if (!form) return;
  var out = document.getElementById('estimate-result');
  var gbp = function (n) { return '£' + Math.round(n).toLocaleString('en-GB'); };
  var round = function (n) { var s = n < 20000 ? 500 : n < 100000 ? 1000 : 5000; return Math.round(n / s) * s; };
  function sizeFactor(m2) { for (var i = 0; i < R.sizeBands.length; i++) if (m2 <= R.sizeBands[i].upTo) return R.sizeBands[i].factor; return 1; }
  function val(name) { var el = form.elements[name]; return el ? el.value : ''; }

  // Populate project and region selects from the rates file
  var pSel = form.elements.project, pcIn = form.elements.postcode, pcOut = document.getElementById('postcode-area');
  Object.keys(R.projects).forEach(function (k) { pSel.add(new Option(R.projects[k].label, k)); });
  function lookup(raw) {
    var pc = (raw || '').toUpperCase().replace(/\s+/g, '');
    var m = pc.match(/^([A-Z]{1,2})(\d[A-Z\d]?)(\d[A-Z]{2})?$/);
    if (!m) return null;
    var district = m[1] + m[2], letters = m[1], P = R.postcodes;
    var key = P.districts[district] || P.areas[letters] || P.otherwise;
    var known = !!(P.districts[district] || P.areas[letters]);
    var nice = m[3] ? district + ' ' + m[3] : district;
    return { key: key, region: R.regions[key], district: district, postcode: nice, known: known };
  }
  function showArea() {
    var a = lookup(pcIn.value);
    if (!pcIn.value.trim()) { pcOut.textContent = ''; pcIn.setCustomValidity(''); return null; }
    if (!a) { out.hidden = true; pcOut.textContent = 'Please enter a UK postcode, e.g. SL4 5AB or W5.'; pcIn.setCustomValidity('Please enter a valid UK postcode'); return null; }
    pcIn.setCustomValidity('');
    pcOut.textContent = 'Local rate: ' + a.region.label;
    return a;
  }
  pcIn.addEventListener('input', showArea);
  var extrasBox = document.getElementById('estimator-extras');
  Object.keys(R.extras).forEach(function (k) {
    var l = document.createElement('label'); l.className = 'extra-check';
    l.innerHTML = '<input type="checkbox" name="extra" value="' + k + '"> ' + R.extras[k].label;
    extrasBox.appendChild(l);
  });
  var pre = new URLSearchParams(location.search).get('project'); if (pre && R.projects[pre]) pSel.value = pre;

  function syncProject() {
    var p = R.projects[pSel.value]; var size = form.elements.size;
    size.min = p.minSize; size.max = p.maxSize;
    if (!size.dataset.touched) size.value = p.defaultSize;
    document.getElementById('size-hint').textContent = p.sizeHint;
    var nb = pSel.value === 'new-build';
    document.getElementById('vat-note').textContent = nb ? 'New-build houses are usually zero-rated for VAT.' : 'Extensions and conversions are normally charged VAT at 20%.';
  }

  function calc() {
    var key = pSel.value, p = R.projects[key], spec = val('spec');
    var loc = showArea(); if (!loc) { out.hidden = true; pcIn.reportValidity(); return null; }
    var m2 = Math.max(p.minSize, Math.min(p.maxSize, parseFloat(val('size')) || p.defaultSize));
    var f = loc.region.factor * sizeFactor(m2) * R.access[val('access')] * (form.elements.period.checked ? R.periodProperty : 1);
    var build = [p.perM2[spec][0] * m2 * f, p.perM2[spec][1] * m2 * f];
    var labourOnly = form.elements.labour && form.elements.labour.checked;
    if (labourOnly) build = [build[0] * R.labourShare[0], build[1] * R.labourShare[1]];
    var lines = [[(labourOnly ? 'Labour only – you supply materials (' : 'Building work (') + m2 + ' m², ' + spec + ' finish)', build]];
    var extras = [0, 0];
    form.querySelectorAll('input[name="extra"]:checked').forEach(function (c) {
      var e = R.extras[c.value];
      var r = e.perM2 ? [e.perM2[0] * m2, e.perM2[1] * m2] : [e[spec][0], e[spec][1]];
      r = [r[0] * loc.region.factor, r[1] * loc.region.factor];
      if (labourOnly) r = [r[0] * R.labourShare[0], r[1] * R.labourShare[1]];
      extras[0] += r[0]; extras[1] += r[1]; lines.push([e.label, r]);
    });
    var sub = [build[0] + extras[0], build[1] + extras[1]];
    var feeRate = R.fees[key] || R.fees['default'];
    var fees = form.elements.fees.checked ? [sub[0] * feeRate[0], sub[1] * feeRate[1]] : [0, 0];
    if (form.elements.fees.checked) lines.push(['Design, engineer, planning & Building Regs', fees]);
    var exVat = [sub[0] + fees[0], sub[1] + fees[1]];
    var vatOn = p.vat && form.elements.vat.checked;
    var total = vatOn ? [exVat[0] * 1.2, exVat[1] * 1.2] : exVat;
    var lo = round(total[0]), hi = round(total[1]);
    var cont = round((lo + hi) / 2 * R.contingency);

    var rows = lines.map(function (l) { return '<tr><td>' + l[0] + '</td><td>' + gbp(round(l[1][0])) + ' – ' + gbp(round(l[1][1])) + '</td></tr>'; }).join('');
    if (vatOn) rows += '<tr><td>VAT at 20%</td><td>' + gbp(round(exVat[0] * 0.2)) + ' – ' + gbp(round(exVat[1] * 0.2)) + '</td></tr>';
    var summary = p.label + (labourOnly ? ' (labour only)' : '') + ', about ' + m2 + ' m², ' + spec + ' finish, ' + loc.postcode + ' (' + loc.region.label + '). Estimated ' + gbp(lo) + '–' + gbp(hi) + (vatOn ? ' inc. VAT' : ' ex. VAT') + '.';
    out.innerHTML =
      '<p class="eyebrow">Your rough estimate</p>' +
      '<p class="estimate-range">' + gbp(lo) + ' <span>to</span> ' + gbp(hi) + '</p>' +
      '<p class="estimate-sub">' + (vatOn ? 'Including VAT' : (p.vat ? 'Excluding VAT' : 'No VAT (new build, usually zero-rated)')) + ' · about ' + gbp(round(total[0] / m2)) + '–' + gbp(round(total[1] / m2)) + ' per m² overall · typically ' + p.weeks[0] + '–' + p.weeks[1] + ' weeks on site</p>' +
      '<p class="estimate-area">Local rates used for <strong>' + loc.district + '</strong>: ' + loc.region.label + '</p>' +
      (p.note ? '<p class="estimate-spec-note"><strong>Please note:</strong> ' + p.note + '</p>' : '') +
      '<table class="estimate-table"><tbody>' + rows + '</tbody></table>' +
      '<p class="estimate-note">We also recommend keeping a contingency of about <strong>' + gbp(cont) + '</strong> (10%) for surprises found once work starts.</p>' +
      '<p class="estimate-note">How this is worked out: we use local 2026 building costs for Windsor, Maidenhead, Slough, Reading and the rest of Berkshire (including Checkatrade&#39;s Berkshire price data and local trade cost surveys), checked against national guides from Checkatrade, the HomeOwners Alliance and MyBuilder, adjusted for your area, size, finish and extras (' + R.updated + '). It is a market average, not Civic&#39;s price for your project. We take pride in offering highly competitive prices, and once we have looked at your plans together the price could well come down.</p>' +
      '<div class="afford-box"><p class="afford-title">Over your budget? We can usually find a way.</p><ul>' +
      '<li><strong>Labour only:</strong> you buy the materials and we do the building work.</li>' +
      '<li><strong>Build in stages:</strong> we split the project into phases you can pay for one at a time.</li>' +
      '<li><strong>Design to your budget:</strong> our in-house design team shapes the plans around what you want to spend.</li>' +
      '<li><strong>Smart material choices:</strong> we suggest finishes that look great without the premium price.</li>' +
      '</ul><p>Tell us your budget and we will show you what is possible.</p></div>' +
      '<div class="estimate-actions"><a class="button button-dark" href="../contact-us/index.html?service=' + p.service + '&amp;postcode=' + encodeURIComponent(loc.postcode) + '&amp;details=' + encodeURIComponent('Cost estimator: ' + summary) + '">Talk about your budget ↗</a>' +
      '<a class="call-cta" href="tel:+448002740240" aria-label="Call free on 0800 274 0240"><svg class="call-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg><span class="call-text"><span class="call-label">Freephone</span><span class="call-number">0800 274 0240</span></span></a></div>';
    out.hidden = false;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'estimate_complete', project_type: key, finish: spec, size_m2: m2, estimate_low: lo, estimate_high: hi, postcode_district: loc.district, rate_area: loc.key });
    return out;
  }
  pSel.addEventListener('change', syncProject);
  form.elements.size.addEventListener('input', function () { form.elements.size.dataset.touched = '1'; });
  form.addEventListener('submit', function (e) { e.preventDefault(); if (!form.reportValidity()) return; var r = calc(); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  syncProject();
})();
