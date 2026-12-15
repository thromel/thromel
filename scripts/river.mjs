// Run with node scripts/river.mjs. The same pixel grid drives both GitHub themes.
import { readFileSync, writeFileSync } from "node:fs";

import { letters } from "./pixel-font.mjs";

function draw(night) {
  let seed = 687;
  function rand(n) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * n);
  }
  const ink = night ? "#080f2a" : "#1f2552",
    light = night ? "#ffe4a0" : "#fff3c5",
    sky = night
      ? ["#040d24", "#233775", "#267e98", "#80c5b5"]
      : ["#4c309e", "#f3619b", "#ff956b", "#ffedaa"];
  const river = night ? ["#286492", "#13204f"] : ["#f99e91", "#4956a2"];
  const colors = night
    ? ["#5284ac", "#33548a", "#233966", "#17274a", "#111935"]
    : ["#efa49a", "#c682a1", "#92669d", "#575794", "#333c72"];
  const grass = night ? "#124759" : "#24537a",
    leaf = night ? "#248689" : "#4d9391";
  const gold = night ? "#ffbb6f" : "#ffbd60",
    red = night ? "#fb6350" : "#de3858";
  const gradient = (id, stops) =>
    '<linearGradient id="' +
    id +
    '" x2="0" y2="1">' +
    stops
      .map(
        (c, i) =>
          '<stop offset="' +
          i / (stops.length - 1) +
          '" stop-color="' +
          c +
          '"/>',
      )
      .join("") +
    "</linearGradient>";
  let svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="432" viewBox="0 0 480 144" shape-rendering="crispEdges" role="img"><title>Thromel Arcade — Dhaka to Edmonton</title>\n';
  svg +=
    "<defs>" + gradient("sky", sky) + gradient("river", river) + "</defs>\n";
  svg += `<style>
  @media (prefers-reduced-motion:no-preference){
   .rail{animation:cross 19s steps(245) -6s infinite}
   .boat{animation:float 10s steps(10) infinite alternate}
   .cursor{animation:blink 1.4s step-end 5}
   .light{animation:spark 3s steps(4) infinite alternate}
   .water{animation:glint 5s steps(6) infinite alternate}
   .flock{animation:fly 12s steps(38) infinite alternate}
  }
  @keyframes cross{from{transform:translateX(98px)}to{transform:translateX(-147px)}}
  @keyframes float{to{transform:translate(-10px,1px)}}
  @keyframes blink{50%{opacity:0}}
  @keyframes spark{to{opacity:.24}}
  @keyframes glint{to{transform:translateX(6px);opacity:.45}}
  @keyframes fly{to{transform:translate(38px,-7px)}}
  </style>\n`;
  function group(cls, fn) {
    svg += '<g class="' + cls + '">';
    fn();
    svg += "</g>\n";
  }
  function path(c, d) {
    if (d) svg += '<path fill="' + c + '" d="' + d + '"/>';
  }
  const box = (x, y, w = 1, h = 1) =>
    "M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "z";
  const rect = (c, ...args) => path(c, box(...args));
  function scatter(c, n, fn) {
    path(c, Array.from({ length: n }, (_, i) => box(...fn(i))).join(""));
  }
  function disk(c, x, y, r) {
    scatter(c, 2 * r + 1, (i) => {
      const dx = Math.round(Math.sqrt(r * r - (i - r) ** 2));
      return [x - dx, y + i - r, 2 * dx + 1];
    });
  }
  rect("url(#sky)", 0, 0, 480, 109);
  if (night) {
    // Polar light in stepped ribbons
    for (let i = 0; i < 240; i++) {
      const bottom = Math.round(
        28 + 15 * Math.cos(i / 26) + 6 * Math.sin(i / 9),
      );
      rect("#4fffc32a", i * 2, bottom - 12 - rand(6), 2, 12);
      rect("#32ffca33", i * 2, bottom - 7, 2, 6);
      rect("#22f4d340", i * 2, bottom - 3, 2, 3);
    }
  }
  const cloud = night ? "#758fd437" : "#ffedc666";
  for (const [x, y, w] of [
    [-5, 28, 84],
    [70, 57, 97],
    [307, 61, 72],
    [405, 18, 88],
    [350, 10, 43],
    [128, 16, 49],
    [8, 46, 58],
    [176, 80, 115],
  ]) {
    for (let j = 0; j < 5; j++)
      rect(cloud, x + rand(12) + j * 4, y - j * 2, w - j * 8, 2);
    rect(cloud, x + 11, y + 4, w - 20);
  }
  disk(light, 240, 91, 21);
  if (!night)
    for (let i = 0; i < 4; i++) rect(sky[2], 218, 88 + i * 5, 44, 1 + (i % 2));
  group("light", () => {
    scatter(light, night ? 114 : 29, () => [rand(480), rand(60)]);
    for (const [x, y] of [
      [34, 18],
      [109, 37],
      [179, 10],
      [300, 12],
      [355, 41],
      [451, 24],
      [291, 78],
    ]) {
      rect(light, x - 2, y, 5, 1);
      rect(light, x, y - 2, 1, 5);
    }
  });

  // The skyline and the game cartridges share one set of pixel glyphs.
  function word(text, top, scale, colors) {
    const left = Math.round((480 - (text.length * 7 - 1) * scale) / 2);
    let d = "";
    text.split("").forEach((ch, i) => {
      letters[ch].split(" ").forEach((row, y) =>
        row.split("").forEach((v, x) => {
          if (v === "1")
            d += box(left + (i * 7 + x) * scale, top + y * scale, scale, scale);
        }),
      );
    });
    const height = scale * 7;
    svg += "<defs>" + gradient("face" + top, colors) + "</defs>";
    svg +=
      '<path d="' +
      d +
      '" fill="#170c40" stroke="#170c40" stroke-width="3" transform="translate(1 3)"/>';
    svg +=
      '<path d="' +
      d +
      '" fill="#c0287d" stroke="#200c40" stroke-width="2" transform="translate(0 2)"/>';
    path("url(#face" + top + ")", d);
  }
  word("THROMEL", 20, 4, ["#fffdf3", "#ffe4af", "#ff7d70"]);
  word("ARCADE", 57, 2, ["#edffff", "#57ffdf"]);
  group("cursor", () => {
    for (let i = 0; i < 4; i++) {
      rect("#fff0aa", 181 + 2 * i, 57 + 2 * i, 2, 14 - 4 * i);
      rect("#fff0aa", 297 - 2 * i, 57 + 2 * i, 2, 14 - 4 * i);
    }
  });
  group("flock", () => {
    for (const [x, y] of [
      [151, 72],
      [161, 67],
      [169, 74],
    ]) {
      path(
        ink,
        box(x, y, 3) +
          box(x + 2, y + 1, 3) +
          box(x + 4, y + 2) +
          box(x + 5, y + 1, 2) +
          box(x + 7, y, 2),
      );
    }
  });
  // Hills and layers of skyline recede toward the bend of the river.
  for (let layer = 0; layer < 3; layer++) {
    let d = "";
    for (let x = 0; x < 480; ) {
      const width = 2 + rand(8),
        h =
          Math.round(((32 + rand(22) - layer * 9) * Math.abs(x - 240)) / 240) +
          rand(6) +
          10 -
          layer * 3;
      d += box(x, 110 - h, width, h);
      x += width;
    }
    path(colors[layer], d);
  }
  function tower(x, y, w) {
    const body = colors[3],
      shade = colors[4];
    rect(body, x, y, w, 106 - y);
    rect(shade, x, y, Math.floor(w * 0.36), 106 - y);
    rect(shade, x + 3, y - 2, w - 6, 2);
    rect(ink, x + 4, y - 7, 1, 6);
    rect(red, x + 4, y - 7);
    let d = "";
    for (let i = 1; i < w - 1; i += 3)
      for (let j = y + 2; j < 98; j += 4) if (rand(3)) d += box(x + i, j, 2, 2);
    path(night ? "#ffc679" : colors[1], d);
  }
  for (const args of [
    [15, 65, 18],
    [122, 76, 9],
    [349, 63, 11],
    [364, 52, 20],
    [386, 29, 17],
    [404, 40, 13],
    [417, 59, 24],
    [449, 48, 15],
    [468, 35, 14],
  ])
    tower(...args);
  rect(light, 397, 36, 1, 26);
  rect(light, 411, 44, 1, 24);
  // The riverfront palace in Dhaka, with arcades, a drum and a stepped dome.
  const wall = night ? "#82455a" : "#e27372",
    trim = night ? "#e18a65" : "#ffba83";
  rect(wall, 34, 72, 81, 32);
  rect(trim, 32, 70, 85, 3);
  for (let n = 0; n < 12; n++) {
    const x = 35 + n * 7;
    rect(ink, x, 78, 4, 9);
    rect(ink, x + 1, 77, 2);
    rect(light, x + 1, 79, 2, 6);
    rect(ink, x, 93, 4, 9);
    rect(trim, x - 2, 76, 1, 23);
  }
  rect(trim, 32, 87, 85, 3);
  rect(ink, 62, 63, 24, 40);
  rect(wall, 64, 64, 20, 39);
  rect(trim, 61, 61, 26, 3);
  rect(wall, 64, 56, 20, 5);
  disk(ink, 74, 55, 9);
  rect(ink, 73, 40, 2, 9);
  rect(gold, 73, 40, 2, 2);
  rect(wall, 66, 52, 15, 6);
  rect(wall, 68, 49, 11, 5);
  rect(trim, 70, 48, 6, 2);
  rect(trim, 69, 51, 2, 4);
  rect(trim, 63, 57, 22, 2);
  rect(ink, 64, 59, 20, 2);
  for (let j = 0; j < 3; j++) {
    rect(ink, 66 + j * 6, 70, 4, 11);
    rect(light, 67 + j * 6, 71, 2, 8);
    rect(ink, 66 + j * 6, 87, 4, 14);
    rect(trim, 64 + j * 6, 67, 1, 35);
  }
  rect(trim, 61, 82, 26, 3);
  for (let j = 0; j < 4; j++) rect(trim, 63 - j * 2, 99 + j * 2, 22 + j * 4);
  // River and broken reflections.
  rect("url(#river)", 0, 106, 480, 38);
  for (const [c, y] of [
    [colors[2], 105],
    [colors[3], 107],
    [ink, 109],
  ]) {
    rect(c, 0, y, 158 - (y - 105) * 8, 2);
    rect(c, 312 + (y - 105) * 10, y, 168, 2);
  }
  scatter(colors[4], 70, () => [rand(480), 107 + rand(37), 1 + rand(14)]);
  group("water", () => {
    scatter(light, 49, () => [rand(480), 108 + rand(36), 1 + rand(8)]);
    scatter(light, 33, () => [219 + rand(34), 107 + rand(37), 2 + rand(13)]);
  });
  // Train passes behind the steel bridge trusses.
  svg +=
    '<clipPath id="railway"><rect x="303" y="80" width="177" height="9"/></clipPath><g clip-path="url(#railway)">';
  group("rail", () => {
    for (let j = 0; j < 3; j++) {
      const x = 373 + j * 21;
      rect(ink, x, 81, 20, 8);
      rect(red, x, 82, 20, 6);
      rect(light, x, 86, 20, 1);
      for (let i = 0; i < 5; i++) rect(ink, x + 1 + i * 4, 83, 2, 2);
    }
    rect(light, 373, 85, 2, 2);
  });
  svg += "</g>";
  rect(ink, 301, 89, 179, 3);
  rect(colors[3], 300, 92, 180, 1);
  for (let j = 0; j < 4; j++) {
    const x = 301 + j * 51;
    rect(ink, x, 92, 5, 25);
    rect(ink, x - 2, 113, 9, 4);
    rect(colors[2], x + 1, 93, 1, 18);
    rect(ink, x - 3, 93, 11, 4);
    if (j < 3)
      for (let i = 0; i < 12; i++) {
        rect(ink, x + 5 + i * 2, 104 - i, 3, 2);
        rect(ink, x + 48 - i * 2, 104 - i, 3, 2);
      }
    rect(light, x + 2, 81);
    rect(ink, x + 2, 82, 1, 7);
  }
  rect(ink, 293, 87, 16, 17);
  for (let x = 273; x < 316; x += 2) {
    const y = 100 - Math.round((1 - Math.abs(300 - x) / 30) * 17) - rand(5);
    rect(grass, x, y, 3, 105 - y);
    rect(leaf, x, y, 3, 2);
  }
  // Sloping banks, palms and spruce.
  function bank(x, y, w) {
    rect(ink, x, y, w, 9);
    for (let i = 0; i < w; i += 3) {
      const h = rand(7) + 1;
      rect(grass, x + i, y - h, 3, h + 2);
      rect(leaf, x + i, y - h, 3, 1);
    }
  }
  bank(0, 111, 87);
  bank(0, 120, 53);
  bank(0, 129, 34);
  bank(-8, 138, 27);
  bank(424, 112, 65);
  bank(449, 120, 35);
  bank(463, 128, 24);
  bank(474, 137, 20);
  function palm(x, y) {
    for (let i = y; i < 112; i += 3)
      rect(ink, x + Math.floor((i - y) / 10), i, 3, 4);
    for (const [dx, dy] of [
      [-1, -1],
      [-1, 1],
      [-1, 0],
      [1, -1],
      [1, 1],
      [1, 0],
    ]) {
      for (let j = 0; j < 10; j++) {
        const a = x + j * dx * 2,
          b = y + Math.round(j * (dy - 1) + j * j * 0.16);
        rect(ink, a, b, 3, 4);
        rect(leaf, a, b, 3, 1);
        rect(grass, a, b + 1, 3, 2);
      }
    }
  }
  palm(13, 44);
  palm(34, 61);
  palm(4, 78);
  for (const [x, y] of [
    [435, 76],
    [453, 52],
    [471, 29],
    [483, 70],
  ]) {
    rect(ink, x - 1, y, 3, 120 - y);
    for (let j = 0; j < 7; j++)
      for (let i = 0; i < 6; i++) {
        const w = 1 + Math.floor((1 + j * 0.3) * i);
        rect(ink, x - w, y + j * 7 + 2 * i, 2 * w + 1, 3);
        rect(grass, x - w, y + j * 7 + 2 * i, w, 2);
      }
  }
  group("boat", () => {
    rect(ink, 124, 125, 55, 3);
    rect(ink, 128, 128, 47, 2);
    rect(ink, 131, 130, 40);
    rect(ink, 120, 123, 8, 2);
    rect(ink, 175, 123, 8, 2);
    rect(ink, 181, 121, 4, 2);
    rect(ink, 137, 114, 25, 11);
    rect(ink, 141, 111, 17, 3);
    rect(gold, 139, 115, 19, 9);
    rect(gold, 142, 113, 13, 2);
    for (let i = 0; i < 4; i++) rect(wall, 141 + 4 * i, 115, 1, 9);
    rect(light, 129, 120, 3, 4);
    rect(ink, 130, 109, 1, 11);
    rect(ink, 130, 110, 8);
    rect(red, 131, 111, 5, 2);
  });
  return svg + "</svg>\n";
}
function still(file) {
  const url = new URL("../assets/" + file + ".svg", import.meta.url);
  const source = readFileSync(url, "utf8").replace(
    /[ \t]*<style>[\s\S]*?<\/style>/,
    "",
  );
  writeFileSync(
    new URL("../assets/" + file + "-still.svg", import.meta.url),
    source,
  );
}
still("goose");
for (const mode of ["day", "night"]) {
  writeFileSync(
    new URL("../assets/river-" + mode + ".svg", import.meta.url),
    draw(mode === "night"),
  );
  still("river-" + mode);
}

// The three section markers use the same eight colors and 16-pixel grid.
const palette = {
  o: "#25204c",
  b: "#5973cf",
  c: "#86dfff",
  g: "#54cfbb",
  w: "#fff6d3",
  r: "#fc7166",
  y: "#ffc969",
  s: "#565581",
};
const icons = {
  console: [
    "................",
    "..oooooooooooo..",
    ".occccccccccwbo.",
    ".ocoooooooooobo.",
    ".ocoooooooooobo.",
    ".ocogoooooooobo.",
    ".ocoogooooooobo.",
    ".ocooogoooooobo.",
    ".ocoogooooooobo.",
    ".ocogooggggoobo.",
    ".ocoooooooooobo.",
    ".obbbbbbbbyyobo.",
    "..ooooossooooo..",
    ".....oobbbo.....",
    "...oobbbbbboo...",
    "................",
  ],
  books: [
    "................",
    "......ooooooooo.",
    ".....orrrrrrrro.",
    "....orooooooo...",
    "....orowwwwwwo..",
    "...oorrrrrrrro..",
    "..ocooooooooooo.",
    ".occccgccccccco.",
    ".obooooooooooo..",
    ".obowwwwwwwwwo..",
    ".occcccccccccoo.",
    "..oyyyyyyyyyyyo.",
    "..oyoooooooooo..",
    "..oyowwwwwwwwo..",
    "..oyyyyyyyyyyyo.",
    "...ooooooooooo..",
  ],
  branch: [
    "................",
    "..ooooo.........",
    ".ogggggo........",
    ".ogowogo..ooooo.",
    ".ogoowgo.oryyyro",
    ".ogggggo.oyoooyo",
    "..occco..oyoooyo",
    "...oco...oryyyro",
    "...oco...ooccoo.",
    "...ococcccco....",
    "..occco.........",
    ".obbbbbo........",
    ".obowobo........",
    ".obooobo........",
    ".obbbbbo........",
    "..ooooo.........",
  ],
};
for (const [name, sprite] of Object.entries(icons)) {
  const paths = Object.entries(palette).map(([code, fill]) => {
    let d = "";
    sprite.forEach((line, y) =>
      [...line].forEach((pixel, x) => {
        if (pixel === code) d += "M" + x + " " + y + "h1v1h-1z";
      }),
    );
    return d ? '<path fill="' + fill + '" d="' + d + '"/>' : "";
  });
  writeFileSync(
    new URL("../assets/" + name + ".svg", import.meta.url),
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" shape-rendering="crispEdges">' +
      paths.join("") +
      "</svg>\n",
  );
}

// Transparent arcade headings with a dark outline for both README themes.
for (const [name, title, accent] of [
  ["bonus", "BONUS ROUND", "#ffc969"],
  ["projects", "PROJECTS", "#63f9d0"],
  ["research", "RESEARCH", "#ff96c3"],
  ["patches", "PATCH LOG", "#b4b1ff"],
]) {
  const width = (title.length * 7 - 1) * 3 + 4;
  let d = "";
  [...title].forEach((letter, i) => {
    if (letter === " ") return;
    letters[letter].split(" ").forEach((line, y) => {
      for (const run of line.matchAll(/1+/g)) {
        const span = run[0].length * 3;
        d +=
          "M" +
          (2 + 21 * i + 3 * run.index) +
          " " +
          (2 + 3 * y) +
          "h" +
          span +
          "v3h-" +
          span +
          "z";
      }
    });
  });
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    width +
    '" height="28" viewBox="0 0 ' +
    width +
    ' 28" shape-rendering="crispEdges"><defs><path id="letters" d="' +
    d +
    '"/></defs><use href="#letters" y="3" fill="#251c4f" stroke="#251c4f" stroke-width="3"/><use href="#letters" fill="' +
    accent +
    '" stroke="#251c4f" stroke-width="2" paint-order="stroke"/></svg>';
  writeFileSync(new URL("../assets/" + name + ".svg", import.meta.url), svg);
}
