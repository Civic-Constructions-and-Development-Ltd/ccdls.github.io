/* =====================================================================
   CIVIC COST ESTIMATOR – RATES (Civic's own typical rates)
   Dec 2026: set from the director's own pricing. Single-storey extensions in
   Windsor about £1,800–£2,900/m² ex VAT. Other project types reduced by the same
   proportion (about 23%) from the local market benchmarks listed below.
   Edit the numbers in this file to match Civic's own pricing.
   All prices are in £, EXCLUDING VAT. The base rates are set for
   Windsor & Maidenhead. The regions below scale them for other areas.
   Local benchmarks used (checked Dec 2026):
   - Single-storey extension, Windsor: about £2,195–£3,905/m² (about 22% above
     the UK average); Reading/Bracknell/Newbury: about £2,070–£3,680/m²
   - Loft conversion, Windsor: about £36.6k–£91.5k; Reading/Slough: £34.5k–£86k;
     Checkatrade Berkshire average about £35.9k (typical £23.5k–£54.4k)
   - Garage conversion, Checkatrade Berkshire: average about £11.3k
     (typical £7.9k–£16.2k)
   - New build, South East: about £2,000–£3,550/m² (BCIS-indexed regional data)
   - Labour is typically 40–55% of building cost (MyBuilder; Reading trade data)
   ===================================================================== */
window.CIVIC_RATES = {
  updated: 'December 2026',
  basis: 'Windsor & Maidenhead',
  projects: {
    'single-extension': {
      label: 'Single-storey extension', service: 'extensions', vat: true, weeks: [10, 16],
      perM2: { standard: [1800, 2150], mid: [2150, 2550], premium: [2550, 2900] },
      sizeHint: 'Typical rear extension: 15–40 m²', defaultSize: 25, minSize: 6, maxSize: 120
    },
    'double-extension': {
      label: 'Two-storey extension', service: 'extensions', vat: true, weeks: [14, 22],
      perM2: { standard: [1450, 1750], mid: [1750, 2100], premium: [2100, 2600] },
      sizeHint: 'Total new floor area across both floors: 30–80 m²', defaultSize: 40, minSize: 12, maxSize: 200
    },
    'loft-velux': {
      label: 'Loft conversion – Velux / rooflight', service: 'loft-conversions', vat: true, weeks: [5, 8],
      perM2: { standard: [700, 950], mid: [850, 1150], premium: [1100, 1450] },
      sizeHint: 'Typical loft floor area: 20–35 m²', defaultSize: 25, minSize: 10, maxSize: 70
    },
    'loft-dormer': {
      label: 'Loft conversion – rear dormer', service: 'loft-conversions', vat: true, weeks: [8, 12],
      perM2: { standard: [1100, 1350], mid: [1250, 1550], premium: [1500, 1900] },
      sizeHint: 'Typical new floor area: 25–40 m²', defaultSize: 30, minSize: 12, maxSize: 70
    },
    'loft-hip': {
      label: 'Loft conversion – hip-to-gable', service: 'loft-conversions', vat: true, weeks: [9, 13],
      perM2: { standard: [1250, 1600], mid: [1450, 1850], premium: [1700, 2150] },
      sizeHint: 'Typical new floor area: 25–45 m²', defaultSize: 32, minSize: 15, maxSize: 75
    },
    'loft-mansard': {
      label: 'Loft conversion – mansard', service: 'loft-conversions', vat: true, weeks: [10, 14],
      perM2: { standard: [1450, 1900], mid: [1750, 2250], premium: [2100, 2600] },
      sizeHint: 'Typical new floor area: 25–45 m²', defaultSize: 32, minSize: 15, maxSize: 80
    },
    'garage': {
      label: 'Garage conversion', service: 'extensions', vat: true, weeks: [3, 6],
      perM2: { standard: [600, 850], mid: [750, 1100], premium: [1050, 1450] },
      sizeHint: 'Single garage ≈ 16 m², double ≈ 32 m²', defaultSize: 16, minSize: 8, maxSize: 50
    },
    'new-build': {
      label: 'New-build house', service: 'new-builds', vat: false, weeks: [40, 60],
      perM2: { standard: [1700, 2100], mid: [2100, 2550], premium: [2550, 3450] },
      sizeHint: '3-bed ≈ 100–130 m², 4-bed ≈ 140–200 m², 5-bed ≈ 200–260 m²', defaultSize: 160, minSize: 60, maxSize: 600,
      note: 'New-build prices depend heavily on the specification: the design, materials, glazing, heating and energy systems, kitchens and bathrooms, landscaping, ground conditions and connecting services can all move the price a long way. A simple, efficient design can come in well below this range, and a high-end bespoke home above it. Land costs are not included.'
    }
  },
  /* Location multipliers */
  regions: {
    'windsor':  { label: 'Windsor, Maidenhead, Ascot, Eton or Datchet', factor: 1.00 },
    'slough':   { label: 'Slough, Langley or Burnham', factor: 0.96 },
    'reading':  { label: 'Reading, Bracknell, Wokingham or Newbury', factor: 0.95 },
    'bucks-surrey': { label: 'Marlow, Beaconsfield, Egham, Staines or Virginia Water', factor: 1.00 },
    'west-london':  { label: 'West London (Ealing, Hounslow, Hillingdon, Richmond)', factor: 1.10 },
    'central-london': { label: 'Inner / central London', factor: 1.20 },
    'outer-london': { label: 'Outer London', factor: 1.10 },
    'outside': { label: 'Outside our usual area (we may still be able to help)', factor: 0.95 },
    'wider-se': { label: 'Elsewhere in the South East', factor: 0.93 }
  },

  /* Postcode → local rate. The visitor's postcode district (e.g. SL4, W5, TW9)
     is checked against "districts" first, then its letters against "areas".
     Anything else uses "otherwise". */
  postcodes: {
    districts: {
      SL4: 'windsor', SL5: 'windsor', SL6: 'windsor',
      SL0: 'slough', SL1: 'slough', SL2: 'slough', SL3: 'slough',
      SL7: 'bucks-surrey', SL8: 'bucks-surrey', SL9: 'bucks-surrey', HP9: 'bucks-surrey', HP10: 'bucks-surrey',
      TW18: 'bucks-surrey', TW19: 'bucks-surrey', TW20: 'bucks-surrey', GU25: 'bucks-surrey', KT16: 'bucks-surrey',
      W3: 'west-london', W4: 'west-london', W5: 'west-london', W6: 'west-london', W7: 'west-london', W12: 'west-london', W13: 'west-london', W14: 'west-london',
      SW13: 'west-london', SW14: 'west-london', SW15: 'west-london', NW10: 'west-london',
      KT1: 'west-london', KT2: 'west-london', KT3: 'west-london'
    },
    areas: {
      SL: 'windsor', RG: 'reading', TW: 'west-london', UB: 'west-london', HA: 'west-london',
      W: 'central-london', WC: 'central-london', EC: 'central-london', SW: 'central-london', NW: 'central-london',
      N: 'central-london', E: 'central-london', SE: 'central-london',
      EN: 'outer-london', IG: 'outer-london', RM: 'outer-london', DA: 'outer-london', BR: 'outer-london', CR: 'outer-london', SM: 'outer-london', KT: 'outer-london',
      HP: 'wider-se', GU: 'wider-se', OX: 'wider-se', WD: 'wider-se', AL: 'wider-se', SO: 'wider-se', PO: 'wider-se', RH: 'wider-se', MK: 'wider-se', SG: 'wider-se', CM: 'wider-se', ME: 'wider-se', TN: 'wider-se', BN: 'wider-se', CT: 'wider-se', SS: 'wider-se', LU: 'wider-se'
    },
    otherwise: 'outside'
  },
  /* Size: small projects cost more per m² (fixed costs spread over less space) */
  sizeBands: [ { upTo: 15, factor: 1.12 }, { upTo: 25, factor: 1.05 }, { upTo: 45, factor: 1.00 }, { upTo: 120, factor: 0.97 }, { upTo: 99999, factor: 0.94 } ],
  access: { easy: 1.00, normal: 1.04, restricted: 1.12 },
  periodProperty: 1.08,                 /* conservation area, listed or period property */
  /* Optional extras: [low, high] each, scaled by finish level */
  extras: {
    kitchen:   { label: 'New fitted kitchen', standard: [12000, 20000], mid: [20000, 35000], premium: [35000, 60000] },
    bathroom:  { label: 'Bathroom or en-suite', standard: [6000, 10000], mid: [9000, 15000], premium: [14000, 25000] },
    glazing:   { label: 'Bi-fold or sliding glass doors', standard: [6000, 9000], mid: [8000, 13000], premium: [12000, 22000] },
    rooflight: { label: 'Roof lantern or rooflights', standard: [2000, 3500], mid: [3000, 5500], premium: [5000, 9000] },
    steel:     { label: 'Knock-through / structural steels', standard: [3000, 6000], mid: [3500, 7000], premium: [4500, 9000] },
    ufh:       { label: 'Underfloor heating', perM2: [60, 110] },
    staircase: { label: 'Feature or floating staircase', standard: [6000, 12000], mid: [10000, 20000], premium: [18000, 40000] }
  },
  /* Design, structural engineer, planning, Building Regs, party wall (share of build cost) */
  fees: { default: [0.08, 0.12], 'new-build': [0.10, 0.15] },
  /* Where estimate requests are sent: the Google Apps Script web app URL
     (ends in /exec). Leave empty and the estimate still shows, with a button
     to email the details to Civic instead. */
  leadEndpoint: 'https://script.google.com/macros/s/AKfycbyrXTG3Sbp30ElFZbkd6GBwVikVRNOeDiDrlR9uZhptw10jjtzzxcGH1nE94D_no70X/exec',
  leadEmail: 'info@civicconstructions.co.uk',
  contingency: 0.10,
  /* Labour-only option (customer supplies materials): share of the building-work
     cost that is labour. Adjust to Civic's own figures. */
  labourShare: [0.40, 0.55]
};
