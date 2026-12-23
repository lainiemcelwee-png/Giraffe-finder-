/* ---------- Data: confirmed US giraffe facilities ---------- */
const GIRAFFE_SITES = [{"name": "Roger Williams Park Zoo","lat": 41.7899,"lon": -71.4163},{"name": "Bronx Zoo","lat": 40.8503,"lon": -73.8783},{"name": "Southwick Zoo","lat": 42.047,"lon": -71.552},{"name": "Franklin Park Zoo","lat": 42.302,"lon": -71.0855},{"name": "Birmingham Zoo","lat": 33.4915,"lon": -86.7563},{"name": "Alabama Safari Park","lat": 32.2655,"lon": -86.3523},{"name": "Montgomery Zoo","lat": 32.4201,"lon": -86.2772},{"name": "Alabama Gulf Coast Zoo","lat": 30.3252,"lon": -87.6534},{"name": "Phoenix Zoo","lat": 33.452,"lon": -111.946},{"name": "Reid Park Zoo","lat": 32.2101,"lon": -110.928},{"name": "Wildlife World Zoo Aquarium And Safari Park","lat": 33.5042,"lon": -112.3685},{"name": "Out Of Africa Wildlife Park","lat": 34.612,"lon": -111.924},{"name": "Little Rock Zoo","lat": 34.7445,"lon": -92.3395},{"name": "San Diego Zoo","lat": 32.7353,"lon": -117.149},{"name": "San Diego Zoo Safari Park","lat": 33.0969,"lon": -116.9981},{"name": "Los Angeles Zoo","lat": 34.1489,"lon": -118.2879},{"name": "Oakland Zoo","lat": 37.75,"lon": -122.155},{"name": "Fresno Chaffee Zoo","lat": 36.728,"lon": -119.783},{"name": "Santa Barbara Zoo","lat": 34.4208,"lon": -119.6682},{"name": "Sacramento Zoo","lat": 38.545,"lon": -121.512},{"name": "The Living Desert Zoo And Gardens","lat": 33.7055,"lon": -116.3774},{"name": "Safari West","lat": 38.4983,"lon": -122.6189},{"name": "B. Bryan Preserve","lat": 38.9085,"lon": -123.6886},{"name": "Cheyenne Mountain Zoo","lat": 38.77,"lon": -104.855},{"name": "Denver Zoo","lat": 39.75,"lon": -104.95},{"name": "Leo Zoological Conservation Center","lat": 41.04,"lon": -73.628},{"name": "Zoo Miami","lat": 25.612,"lon": -80.429},{"name": "Zootampa At Lowry Park","lat": 28.008,"lon": -82.452},{"name": "Jacksonville Zoo And Gardens","lat": 30.4041,"lon": -81.6433},{"name": "Brevard Zoo","lat": 28.2639,"lon": -80.6898},{"name": "Central Florida Zoo And Botanical Gardens","lat": 28.827,"lon": -81.3357},{"name": "Lion Country Safari","lat": 26.695,"lon": -80.385},{"name": "Naples Zoo At Caribbean Gardens","lat": 26.1682,"lon": -81.7907},{"name": "Giraffe Ranch","lat": 28.32,"lon": -82.17},{"name": "Safari Wilderness Ranch","lat": 28.165,"lon": -81.985},{"name": "Busch Gardens Tampa Bay","lat": 28.0372,"lon": -82.4198},{"name": "Gulf Breeze Zoo","lat": 30.3575,"lon": -87.17},{"name": "Disney's Animal Kingdom","lat": 28.3553,"lon": -81.5901},{"name": "Zoo Atlanta","lat": 33.7325,"lon": -84.3697},{"name": "Wild Animal Safari","lat": 32.88,"lon": -84.82},{"name": "Georgia Safari Conservation Park","lat": 33.5787,"lon": -83.4679},{"name": "North Georgia Wildlife Park And Safari","lat": 34.597,"lon": -83.763},{"name": "Honolulu Zoo","lat": 21.266,"lon": -157.822},{"name": "Zoo Boise","lat": 43.602,"lon": -116.201},{"name": "Brookfield Zoo Chicago","lat": 41.83,"lon": -87.833},{"name": "Lincoln Park Zoo","lat": 41.9214,"lon": -87.6339},{"name": "Niabi Zoo","lat": 41.485,"lon": -90.417},{"name": "Miller Park Zoo","lat": 40.469,"lon": -89.0055},{"name": "Peoria Zoo","lat": 40.723,"lon": -89.578},{"name": "Indianapolis Zoo","lat": 39.7669,"lon": -86.1694},{"name": "Fort Wayne Children's Zoo","lat": 41.109,"lon": -85.152},{"name": "Mesker Park Zoo And Botanic Garden","lat": 37.9971,"lon": -87.6016},{"name": "Potawatomi Zoo","lat": 41.664,"lon": -86.247},{"name": "Blank Park Zoo","lat": 41.5193,"lon": -93.6242},{"name": "Sedgwick County Zoo","lat": 37.7158,"lon": -97.4104},{"name": "Topeka Zoo","lat": 39.04,"lon": -95.745},{"name": "Tanganyika Wildlife Park","lat": 37.65,"lon": -97.57},{"name": "Rolling Hills Zoo","lat": 38.87,"lon": -97.66},{"name": "Lee Richardson Zoo","lat": 37.97,"lon": -100.88},{"name": "Louisville Zoo","lat": 38.2053,"lon": -85.7053},{"name": "Audubon Zoo","lat": 29.9231,"lon": -90.1322},{"name": "Global Wildlife Center","lat": 30.62,"lon": -90.22},{"name": "Baton Rouge Zoo","lat": 30.5622,"lon": -91.16},{"name": "Maryland Zoo","lat": 39.3233,"lon": -76.6494},{"name": "Southwicks Zoo","lat": 42.108,"lon": -71.5495},{"name": "Capron Park Zoo","lat": 41.9325,"lon": -71.2965},{"name": "Detroit Zoo","lat": 42.4769,"lon": -83.1569},{"name": "Binder Park Zoo","lat": 42.2,"lon": -85.13},{"name": "Como Park Zoo And Conservatory","lat": 44.9822,"lon": -93.1539},{"name": "Hemker Park And Zoo","lat": 45.67,"lon": -94.69},{"name": "Hattiesburg Zoo","lat": 31.3237,"lon": -89.3153},{"name": "Jackson Zoo","lat": 32.3202,"lon": -90.2207},{"name": "Tupelo Buffalo Park And Zoo","lat": 34.28,"lon": -88.72},{"name": "Dickerson Park Zoo","lat": 37.25,"lon": -93.3},{"name": "Kansas City Zoo","lat": 39.0069,"lon": -94.5292},{"name": "Omahas Henry Doorly Zoo And Aquarium","lat": 41.219,"lon": -95.928},{"name": "Lincoln Childrens Zoo","lat": 40.8002,"lon": -96.6791},{"name": "Lion Habitat Ranch","lat": 36.0589,"lon": -115.0144},{"name": "Charmingfare Farm","lat": 43.07,"lon": -71.28},{"name": "Cape May County Park And Zoo","lat": 39.0865,"lon": -74.836},{"name": "Six Flags Wild Safari","lat": 40.1398,"lon": -74.4342},{"name": "Turtle Back Zoo","lat": 40.7901,"lon": -74.2576},{"name": "Abq Biopark Zoo","lat": 35.0776,"lon": -106.6627},{"name": "Hillcrest Park And Zoo","lat": 34.4267,"lon": -103.203},{"name": "Buffalo Zoo","lat": 42.9456,"lon": -78.8514},{"name": "Seneca Park Zoo","lat": 43.1872,"lon": -77.6109},{"name": "Animal Adventure Park","lat": 42.32,"lon": -75.6465},{"name": "North Carolina Zoo","lat": 35.6295,"lon": -79.7645},{"name": "Roosevelt Park Zoo","lat": 48.2342,"lon": -101.2731},{"name": "Cincinnati Zoo And Botanical Garden","lat": 39.1442,"lon": -84.5061},{"name": "Toledo Zoo","lat": 41.6305,"lon": -83.5825},{"name": "Columbus Zoo And Aquarium","lat": 40.1498,"lon": -83.1085},{"name": "The Wilds","lat": 39.8295,"lon": -81.721},{"name": "Cleveland Metroparks Zoo","lat": 41.453,"lon": -81.703},{"name": "Oklahoma City Zoo And Botanical Garden","lat": 35.5089,"lon": -97.4708},{"name": "Tulsa Zoo","lat": 36.187,"lon": -95.9},{"name": "Oregon Zoo","lat": 45.5083,"lon": -122.7147},{"name": "Elmwood Park Zoo","lat": 40.1245,"lon": -75.354},{"name": "Philadelphia Zoo","lat": 39.9731,"lon": -75.1931},{"name": "Lake Tobias Wildlife Park","lat": 40.4215,"lon": -76.7604},{"name": "Living Treasures Animal Park (Jones Mills)","lat": 40.0909,"lon": -79.2379},{"name": "Living Treasures Animal Park (New Castle)","lat": 40.977,"lon": -80.329},{"name": "Claws N Paws Wild Animal Park","lat": 41.4195,"lon": -75.3085},{"name": "Erie Zoo","lat": 42.0944,"lon": -80.0943},{"name": "Pittsburgh Zoo And PPG Aquarium","lat": 40.4785,"lon": -79.9494},{"name": "Lehigh Valley Zoo","lat": 40.6826,"lon": -75.589},{"name": "Riverbanks Zoo And Garden","lat": 34.0007,"lon": -81.069},{"name": "Greenville Zoo","lat": 34.839,"lon": -82.3755},{"name": "Great Plains Zoo","lat": 43.5374,"lon": -96.7648},{"name": "Memphis Zoo","lat": 35.1452,"lon": -89.9939},{"name": "Zoo Knoxville","lat": 35.9775,"lon": -83.8858},{"name": "Chattanooga Zoo At Warner Park","lat": 35.0565,"lon": -85.289},{"name": "Nashville Zoo At Grassmere","lat": 36.0875,"lon": -86.734},{"name": "Tennessee Safari Park","lat": 35.7845,"lon": -89.153},{"name": "Brights Zoo","lat": 36.221,"lon": -82.509},{"name": "Dallas Zoo","lat": 32.7459,"lon": -96.815},{"name": "Houston Zoo","lat": 29.7159,"lon": -95.3905},{"name": "Fort Worth Zoo","lat": 32.7157,"lon": -97.362},{"name": "Caldwell Zoo","lat": 32.334,"lon": -95.329},{"name": "Abilene Zoo","lat": 32.406,"lon": -99.763},{"name": "Fossil Rim Wildlife Center","lat": 32.286,"lon": -97.794},{"name": "Exotic Resort Zoo","lat": 30.289,"lon": -98.394},{"name": "Blue Hills Ranch","lat": 30.578,"lon": -98.274},{"name": "Utah's Hogle Zoo","lat": 40.7498,"lon": -111.814},{"name": "Metro Richmond Zoo","lat": 37.41,"lon": -77.665},{"name": "Virginia Zoo","lat": 36.873,"lon": -76.287},{"name": "Fort Chiswell Animal Park","lat": 36.907,"lon": -80.933},{"name": "Woodland Park Zoo","lat": 47.6685,"lon": -122.354},{"name": "Hovatter's Wildlife Zoo (West Virginia)","lat": 39.5021,"lon": -79.7402},{"name": "Milwaukee County Zoo","lat": 43.043,"lon": -88.061},{"name": "Henry Vilas Zoo","lat": 43.058,"lon": -89.419},{"name": "NEW Zoo And Adventure Park","lat": 44.599,"lon": -88.047},{"name": "Racine Zoo","lat": 42.747,"lon": -87.796},{"name": "Wildwood Wildlife Park And Nature Center","lat": 45.872,"lon": -89.687},{"name": "Safari Lake Geneva","lat": 42.608,"lon": -88.528},{"name": "Timbavati Wildlife Park","lat": 43.628,"lon": -89.771},{"name": "El Paso Zoo And Botanical Gardens","lat": 31.7565,"lon": -106.4588},{"name": "San Antonio Zoo","lat": 29.4595,"lon": -98.4736},{"name": "Ellen Trout Zoo","lat": 31.3753,"lon": -94.7271},{"name": "Cameron Park Zoo","lat": 31.568,"lon": -97.157},{"name": "Gladys Porter Zoo","lat": 25.9123,"lon": -97.4962},{"name": "Natural Bridge Wildlife Ranch","lat": 29.6942,"lon": -98.3357},{"name": "African Safari Wildlife Park","lat": 41.5181,"lon": -82.8516},{"name": "Six Flags Discovery Kingdom","lat": 38.1026,"lon": -122.2566},{"name": "San Francisco Zoo And Gardens","lat": 37.7331,"lon": -122.5031},{"name": "Texas Zoofari Park","lat": 32.589,"lon": -96.303},{"name": "Longneck Manor","lat": 30.2752,"lon": -98.8719},{"name": "Animal World And Snake Farm Zoo","lat": 29.602,"lon": -98.096},{"name": "Franklin Drive Thru Safari","lat": 31.033,"lon": -96.512}];

/* ---------- Geo math ---------- */
const R_MILES = 3958.8;
function toRad(d) { return d * Math.PI / 180; }
function toDeg(r) { return r * 180 / Math.PI; }

function haversineMiles(lat1, lon1, lat2, lon2) {
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R_MILES * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function bearingDeg(lat1, lon1, lat2, lon2) {
  const y = Math.sin(toRad(lon2 - lon1)) * Math.cos(toRad(lat2));
  const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
            Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lon2 - lon1));
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function compassLabel(deg) {
  const dirs = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  return dirs[Math.round(deg / 22.5) % 16];
}

// Precomputed once per fix: every site's distance + true bearing from the user.
function computeAllSites(lat, lon) {
  return GIRAFFE_SITES.map((s) => ({
    site: s,
    distance: haversineMiles(lat, lon, s.lat, s.lon),
    bearing: bearingDeg(lat, lon, s.lat, s.lon),
  }));
}

function overallNearest(sites) {
  return sites.reduce((a, b) => (a.distance < b.distance ? a : b));
}

// Shortest signed angular difference, result in [-180, 180].
function angDiffSigned(a, b) {
  let d = (a - b) % 360;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
}

// Fixed 16-point compass sectors (N, NNE, NE, ... matching compassLabel),
// each pre-assigned one giraffe site, computed once per GPS fix. This is
// deliberately NOT "whichever site is closest to my exact current heading,
// recomputed every frame" - that approach (tried earlier) always collapses
// to picking something within a few degrees of wherever you're already
// pointing, which makes the needle look broken: it can never show more
// than a tiny offset, because it keeps re-centering on your exact heading.
// With fixed sectors, the assigned site's true bearing can land anywhere
// within (or even outside) its 22.5-degree sector, so the needle actually
// swings as you turn, and only switches target when you cross into the
// next sector - not every animation frame.
const SECTOR_COUNT = 16;
const SECTOR_WIDTH = 360 / SECTOR_COUNT; // 22.5 degrees

function buildSectorSites(sites) {
  const raw = new Array(SECTOR_COUNT).fill(null);
  for (const c of sites) {
    const idx = (Math.round(c.bearing / SECTOR_WIDTH) % SECTOR_COUNT + SECTOR_COUNT) % SECTOR_COUNT;
    if (!raw[idx] || c.distance < raw[idx].distance) raw[idx] = c;
  }
  // Fill any empty sectors (directions with nothing close to exactly that
  // bearing) with whichever assigned neighbor sector is nearest, so a
  // sparse direction still shows something sensible rather than falling
  // all the way back to the single nearest site nationally.
  const filled = raw.slice();
  for (let i = 0; i < SECTOR_COUNT; i++) {
    if (filled[i]) continue;
    for (let d = 1; d <= Math.floor(SECTOR_COUNT / 2); d++) {
      const left = ((i - d) % SECTOR_COUNT + SECTOR_COUNT) % SECTOR_COUNT;
      const right = (i + d) % SECTOR_COUNT;
      if (raw[left]) { filled[i] = raw[left]; break; }
      if (raw[right]) { filled[i] = raw[right]; break; }
    }
  }
  return filled;
}

function sectorIndexForHeading(heading) {
  return ((Math.round(heading / SECTOR_WIDTH) % SECTOR_COUNT) + SECTOR_COUNT) % SECTOR_COUNT;
}

/* ---------- DOM refs ---------- */
const statusEl = document.getElementById("status");
const nameEl = document.getElementById("zoo-name");
const modeLabelEl = document.getElementById("mode-label");
const metaEl = document.getElementById("zoo-meta");
const needleEl = document.getElementById("needle");
const overallMetaEl = document.getElementById("overall-meta");
const errorBox = document.getElementById("error-box");
const permBtn = document.getElementById("permission-btn");
const ticksG = document.getElementById("ticks");
const labelsG = document.getElementById("labels");
const dialEl = document.getElementById("dial");
const nearestBtn = document.getElementById("nearest-btn");
const deviationText = document.getElementById("deviation-text");
const alignedOverlay = document.getElementById("aligned-overlay");

/* ---------- Draw static compass ticks/labels ---------- */
(function drawTicks() {
  // The dial face is a smaller disc (r=134) than the tick ring (out to
  // r=146, close to the viewBox edge so the dial fills its container with
  // no dead margin), so the ticks visibly run past its edge onto the
  // giraffe-print background behind it, instead of stopping flush at the rim.
  const cx = 150, cy = 150, rOuter = 146, rInnerMajor = 113, rInnerMinor = 127;
  let ticksHtml = "";
  for (let deg = 0; deg < 360; deg += 10) {
    const major = deg % 30 === 0;
    const rInner = major ? rInnerMajor : rInnerMinor;
    const rad = toRad(deg - 90);
    const x1 = cx + rOuter * Math.cos(rad);
    const y1 = cy + rOuter * Math.sin(rad);
    const x2 = cx + rInner * Math.cos(rad);
    const y2 = cy + rInner * Math.sin(rad);
    ticksHtml += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="${major ? 3 : 1.2}"/>`;
  }
  ticksG.innerHTML = ticksHtml;

  // HSI-style compass card: cardinals as letters, the rest as the heading's
  // tens digit (e.g. 30deg -> "3", 120deg -> "12"), same as a real aircraft
  // heading indicator.
  const cardinals = { 0: "N", 90: "E", 180: "S", 270: "W" };
  let labelHtml = "";
  for (let deg = 0; deg < 360; deg += 30) {
    const txt = cardinals[deg] || String(deg / 10);
    const isCardinal = !!cardinals[deg];
    const rad = toRad(deg - 90);
    const lx = cx + 83 * Math.cos(rad);
    const ly = cy + 83 * Math.sin(rad) + (isCardinal ? 9 : 7);
    labelHtml += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="${isCardinal ? 25 : 19}">${txt}</text>`;
  }
  labelsG.innerHTML = labelHtml;
})();

/* ---------- State ---------- */
let userLat = null, userLon = null;
let allSites = [];           // [{site, distance, bearing}], recomputed per GPS fix
let sectorSites = [];         // length-16 array, one assigned site per compass sector
let haveHeading = false;

// Raw compass heading is noisy and wraps at 0/360, so we keep a circularly
// smoothed version (via its unit-vector components) rather than the raw value.
// rawVX/rawVY is the latest sensor sample, updated only when a sensor event
// fires (which on iOS Safari can be sparse/irregular). smoothVX/smoothVY is
// eased toward it EVERY animation frame (in tick, using real elapsed time),
// not just when a new sample arrives - otherwise the needle sits frozen
// between sparse sensor events and then jumps to catch up, which is exactly
// the "lags, then snaps" feel.
let rawVX = 1, rawVY = 0;
let smoothVX = 1, smoothVY = 0;   // smoothed heading as a unit vector
const HEADING_SMOOTHING_TAU_MS = 120; // lower = snappier/noisier, higher = smoother/laggier

// The on-screen rotation is tracked as a continuous (unwrapped) angle so the
// needle always animates the short way around, never spinning 350+ degrees.
let displayRotation = 0;
let targetRotation = 0;
let haveDisplayRotation = false;

let selected = null; // the currently-picked {site, distance, bearing}
let rafId = null;

// "Nearest Giraffe" mode: a toggle, off by default. Off, the compass scans
// per-direction as you turn (one assigned site per 22.5-degree sector,
// above). On, it ignores sectors entirely and always targets the single
// overall-nearest site, with no sector jumps - just a direct, continuously
// tracked bearing, using the same needle.
let singleTargetMode = false;
let nearestOverall = null; // recomputed whenever allSites updates

nearestBtn.addEventListener("click", () => {
  singleTargetMode = !singleTargetMode;
  nearestBtn.classList.toggle("active", singleTargetMode);
  modeLabelEl.style.display = singleTargetMode ? "none" : "";
  // Dropping back into scanning mode should re-settle into whichever sector
  // actually matches the current heading, not wherever it was last.
  currentSectorIdx = null;
  pendingSectorIdx = null;
  tweening = false;
});

function smoothedHeadingDeg() {
  return (toDeg(Math.atan2(smoothVY, smoothVX)) + 360) % 360;
}

function renderResult() {
  if (!selected) return;
  nameEl.textContent = selected.site.name;
  const miles = selected.distance < 10 ? selected.distance.toFixed(1) : Math.round(selected.distance);
  metaEl.innerHTML = `${miles} mi<span class="sep">·</span>${compassLabel(selected.bearing)}`;

  if (allSites.length) {
    const overall = overallNearest(allSites);
    if (overall.site === selected.site) {
      overallMetaEl.textContent = "Closest Giraffes Relative to Your Current Location";
    } else {
      const om = overall.distance < 10 ? overall.distance.toFixed(1) : Math.round(overall.distance);
      overallMetaEl.textContent = `Closest overall: ${overall.site.name} (${om} mi)`;
    }
  }
}

// Once settled into a sector, require the heading to move well past its far
// edge AND stay there continuously for a short confirm period before
// switching away. A flat "has it been N ms since the last switch" (the
// earlier approach) still let a single noisy frame that barely crossed the
// line commit instantly - which is exactly what happened in testing: about
// 1 degree of hand tremor right at a boundary flipped the whole selection.
// Requiring the SAME new sector to persist for a sustained stretch filters
// that out, while still responding promptly to an actual turn.
let currentSectorIdx = null;
let pendingSectorIdx = null;
let pendingSince = 0;
const SECTOR_HYSTERESIS_DEG = 9;   // dead zone past each sector's edge
const SECTOR_CONFIRM_MS = 220;     // how long the new sector must persist to commit

// When the selected site changes, the needle tweens to the new angle over
// a fixed short duration instead of either jumping instantly or chasing it
// with an endless percentage-based ease (which is what caused the earlier
// "lags, then snaps" feel - two layers of smoothing stacked on each other).
// Outside of a tween, the needle tracks the (already-smoothed) heading
// directly, with zero extra lag.
const TWEEN_DURATION_MS = 260;
let tweenStartRotation = 0;
let tweenStartTime = 0;
let tweening = false;

let lastTickTime = null;

function tick() {
  rafId = requestAnimationFrame(tick);
  const now = performance.now();

  // Ease the displayed heading toward the latest raw sensor sample every
  // frame, using real elapsed time - not just when a new sample arrives.
  const dt = lastTickTime === null ? 16 : Math.min(now - lastTickTime, 100);
  lastTickTime = now;
  if (haveHeading) {
    const alpha = 1 - Math.exp(-dt / HEADING_SMOOTHING_TAU_MS);
    smoothVX += (rawVX - smoothVX) * alpha;
    smoothVY += (rawVY - smoothVY) * alpha;
  }

  const heading = haveHeading ? smoothedHeadingDeg() : 0;

  if (singleTargetMode) {
    // Always the single overall-nearest site, tracked directly and
    // continuously - no sectors, no tween, nothing to switch between.
    if (nearestOverall) {
      selected = nearestOverall;
      targetRotation = angDiffSigned(selected.bearing, heading);
    }
    displayRotation = targetRotation;
    haveDisplayRotation = true;
  } else if (sectorSites.length) {
    const idealIdx = sectorIndexForHeading(heading);
    if (currentSectorIdx === null) {
      currentSectorIdx = idealIdx;
      pendingSectorIdx = null;
    } else if (idealIdx === currentSectorIdx) {
      pendingSectorIdx = null; // back home, nothing pending
    } else {
      const currentCenter = currentSectorIdx * SECTOR_WIDTH;
      const diffFromCurrent = Math.abs(angDiffSigned(heading, currentCenter));
      const pastHysteresis = diffFromCurrent > SECTOR_WIDTH / 2 + SECTOR_HYSTERESIS_DEG;
      if (!pastHysteresis) {
        pendingSectorIdx = null; // within the dead zone, cancel anything pending
      } else if (pendingSectorIdx !== idealIdx) {
        pendingSectorIdx = idealIdx;
        pendingSince = now;
      } else if (now - pendingSince >= SECTOR_CONFIRM_MS) {
        currentSectorIdx = idealIdx;
        pendingSectorIdx = null;
      }
    }
    const idx = currentSectorIdx;
    const candidate = sectorSites[idx];
    if (candidate && (!selected || candidate.site !== selected.site)) {
      tweenStartRotation = displayRotation;
      tweenStartTime = now;
      tweening = true;
      selected = candidate;
    }
    if (selected) targetRotation = selected.bearing - heading;

    if (!haveDisplayRotation) {
      displayRotation = targetRotation;
      haveDisplayRotation = true;
    } else if (tweening) {
      const elapsed = now - tweenStartTime;
      const t = Math.min(1, elapsed / TWEEN_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      const delta = angDiffSigned(targetRotation, tweenStartRotation);
      displayRotation = tweenStartRotation + delta * eased;
      if (t >= 1) tweening = false;
    } else {
      // Same target as last frame: just follow the smoothed heading directly,
      // no added lag.
      displayRotation = targetRotation;
    }
  }

  needleEl.style.transform = `rotate(${displayRotation}deg)`;

  // Numeric read on how far off the current bearing you are - the same
  // value the needle's own angle represents, just shown as degrees since
  // there's no CDI deviation bar to read it from on foot. 0 = dead-on,
  // positive = turn right, negative = turn left.
  const devNorm = ((displayRotation % 360) + 540) % 360 - 180;
  const devRounded = Math.round(devNorm);
  deviationText.textContent = devRounded > 0 ? `+${devRounded}°` : `${devRounded}°`;
  alignedOverlay.classList.toggle("visible", devRounded === 0);
  // The dial (N/E/S/W ring) rotates opposite the heading, continuously and
  // smoothly (no sector logic here) - like a real compass card, so "N"
  // always shows where true north actually is. The needle's rotation above
  // is relative to this dial, so together they show the target's true
  // geographic bearing, not just a small "turn this way" nudge that happens
  // to overlap the fixed N label.
  if (haveHeading) dialEl.setAttribute("transform", `rotate(${-heading} 150 150)`);
  renderResult();
}

/* ---------- Geolocation ---------- */
function startLocation() {
  if (!("geolocation" in navigator)) {
    statusEl.textContent = "Geolocation not supported on this device.";
    errorBox.textContent = "This browser can't provide your location.";
    return;
  }
  statusEl.textContent = "Locating you…";
  navigator.geolocation.watchPosition(
    (pos) => {
      userLat = pos.coords.latitude;
      userLon = pos.coords.longitude;
      statusEl.textContent = "Point your phone to scan for giraffes";
      allSites = computeAllSites(userLat, userLon);
      sectorSites = buildSectorSites(allSites);
      nearestOverall = overallNearest(allSites);
    },
    (err) => {
      statusEl.textContent = "Location unavailable";
      errorBox.textContent = "Couldn't get your location — check location permissions for this app and try reloading.";
    },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
  );
}

/* ---------- Device orientation (compass heading) ---------- */
// Some browsers fire BOTH "deviceorientationabsolute" (true, compass-anchored
// heading) and plain "deviceorientation" (heading only relative to wherever
// the phone happened to point when the page loaded) for every movement.
// Listening to both and trusting whichever arrives last makes the needle
// fight itself and jitter in place. Once a genuine absolute reading has come
// in, later non-absolute readings are ignored so they can't override it.
let usingAbsoluteHeading = false;
let eventCounts = { deviceorientation: 0, deviceorientationabsolute: 0 };

function handleOrientation(e) {
  eventCounts[e.type] = (eventCounts[e.type] || 0) + 1;

  let heading = null;
  let isAbsolute = false;
  let source = "none";

  if (typeof e.webkitCompassHeading === "number") {
    // iOS Safari: already a true-north compass heading, clockwise from N.
    heading = e.webkitCompassHeading;
    isAbsolute = true;
    source = "webkitCompassHeading";
  } else if (e.absolute === true && e.alpha !== null) {
    // Genuinely compass-anchored: alpha is rotation around z from true N.
    heading = (360 - e.alpha) % 360;
    isAbsolute = true;
    source = "absolute-alpha";
  } else if (!usingAbsoluteHeading && e.alpha !== null) {
    // Fallback only, and only until a real absolute reading shows up: this
    // alpha is relative to the page's starting orientation, not true north.
    heading = (360 - e.alpha) % 360;
    source = "relative-alpha";
  }

  if (heading === null || Number.isNaN(heading)) return;
  if (isAbsolute) usingAbsoluteHeading = true;

  const rad = toRad(heading);
  rawVX = Math.cos(rad);
  rawVY = Math.sin(rad);
  if (!haveHeading) {
    smoothVX = rawVX; smoothVY = rawVY;
  }
  haveHeading = true;
}

function enableOrientation() {
  if (typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function") {
    // iOS 13+ requires an explicit user gesture + permission request.
    permBtn.classList.remove("hidden");
    permBtn.onclick = () => {
      DeviceOrientationEvent.requestPermission()
        .then((state) => {
          if (state === "granted") {
            window.addEventListener("deviceorientationabsolute", handleOrientation, true);
            window.addEventListener("deviceorientation", handleOrientation, true);
            permBtn.classList.add("hidden");
          } else {
            errorBox.textContent = "Compass permission denied — showing bearing without live rotation.";
          }
        })
        .catch(() => {
          errorBox.textContent = "Couldn't access the compass on this device.";
        });
    };
  } else if (window.DeviceOrientationEvent) {
    window.addEventListener("deviceorientationabsolute", handleOrientation, true);
    window.addEventListener("deviceorientation", handleOrientation, true);
  } else {
    errorBox.textContent = "This device has no compass sensor — showing bearing only.";
  }
}

/* ---------- Boot ---------- */
startLocation();
enableOrientation();
rafId = requestAnimationFrame(tick);
