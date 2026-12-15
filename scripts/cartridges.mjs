// Run node scripts/cartridges.mjs from any directory to rebuild both cartridges.
import { writeFileSync } from "node:fs";

import { letters } from "./pixel-font.mjs";

const goose = [
  ".............kkkkk...",
  "............kwwwwwk..",
  "...........kwwwwwwwk.",
  "...........kwwwwkwck.",
  "...........kwwwcwwkkkk",
  "............kwwcckoyyyk",
  "............kwwcckookk",
  "............kwwckkkk.",
  ".kkkk.......kwwck....",
  "kwwwwkk.....kwwck....",
  ".kwwwwwkk..kwwwck....",
  "..kcwwwwwkkwwwwck....",
  ".kkwcwwwwwwwwwwck....",
  "kwkcccccwwwwwwcck....",
  ".kwwkkkkwwwwwcck.....",
  "..kwwwwwwwwccck......",
  "...kccccccccck.......",
  "....kkkkkkkkk........",
  "...kyyk...kyk........",
  "..koook...kyyyk......",
  "...kkk....kkkkk......",
];
const bug = [
  "..k.......k..",
  "...k.....k...",
  "..kkkkkkkkk..",
  ".kprrrrrrrpk.",
  "kkrwwrrrwwrkk",
  ".krkkrrrkkrk.",
  "kkrrrrrrrrrkk",
  ".kddrrrrrddk.",
  "k.kkkkkkkkk.k",
  "..k.......k..",
];
const heart = [
  "..kkk...kkk..",
  ".kpppkkkpppk.",
  "kpwwrppprrrrk",
  "kpwrrrrrrrrrk",
  "krrrrrrrrrrdk",
  "krrrrrrrrrddk",
  ".krrrrrrrddk.",
  "..krrrrrddk..",
  "...krrrddk...",
  "....krddk....",
  ".....kdk.....",
  "......k......",
];
const floppy = [
  "kkkkkkkkkkkkk.",
  "kttkwwwwwktttk",
  "ktbkwwwkkktttk",
  "kttkwwwkkktttk",
  "kttkkkkkkktttk",
  "ktttttttttttbk",
  "ktkkkkkkkkkkbk",
  "ktkwwwwwwwwkbk",
  "ktkwccccccwkbk",
  "ktkwwwwwwwwkbk",
  "ktkwccccccwkbk",
  "ktkwwwwwwwwkbk",
  "kbkppppppppkbk",
  "kkkkkkkkkkkkkk",
];

function draw(memory) {
  const ink = "#160f39",
    cream = "#fff8d8",
    gold = "#ffda66",
    mint = "#5affdc",
    pink = "#ff73b9";
  const accent = memory ? gold : mint;
  const palette = {
    k: ink,
    w: "#fffdf0",
    c: "#a7d4ff",
    y: gold,
    o: "#ff882f",
    p: "#ff89ad",
    r: "#ff284b",
    d: "#ae1456",
    t: mint,
    b: "#1496c6",
  };
  let svg = "";
  function rect(x, y, w, h, c) {
    svg +=
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" fill="' +
      c +
      '"/>';
  }
  function path(d, c) {
    svg += '<path d="' + d + '" fill="' + c + '"/>';
  }
  function box(x, y, w, h, c, r = 2) {
    path(
      "M" +
        (x + r) +
        " " +
        y +
        "h" +
        (w - r * 2) +
        "v" +
        r +
        "h" +
        r +
        "v" +
        (h - 2 * r) +
        "h-" +
        r +
        "v" +
        r +
        "h-" +
        (w - r * 2) +
        "v-" +
        r +
        "h-" +
        r +
        "v-" +
        (h - r * 2) +
        "h" +
        r +
        "Z",
      c,
    );
  }
  function sprite(lines, x, y, s, colors = palette) {
    let paths = {};
    lines.forEach((line, j) => {
      for (const [run, i] of Array.from(line.matchAll(/(.)\1*/g), (m) => [
        m[0],
        m.index,
      ])) {
        const color = colors[run[0]];
        if (color)
          paths[color] =
            (paths[color] || "") +
            "M" +
            (x + i * s) +
            " " +
            (y + j * s) +
            "h" +
            s * run.length +
            "v" +
            s +
            "h-" +
            s * run.length +
            "z";
      }
    });
    for (const [color, d] of Object.entries(paths)) path(d, color);
  }
  function text(t, x, y, s, c) {
    [...t].forEach((ch, i) =>
      sprite(letters[ch].split(" "), x + 7 * i * s, y, s, { 1: c }),
    );
  }
  function star(x, y, c, r = 2) {
    rect(x - r, y, r * 2 + 1, 1, c);
    rect(x, y - r, 1, r * 2 + 1, c);
    rect(x, y, 1, 1, cream);
  }
  function gradient(name, colors, side = false) {
    svg +=
      '<linearGradient id="' +
      name +
      '" x2="' +
      +side +
      '" y2="' +
      +!side +
      '">' +
      colors
        .map(
          (c, i) =>
            '<stop offset="' +
            i / (colors.length - 1) +
            '" stop-color="' +
            c +
            '"/>',
        )
        .join("") +
      "</linearGradient>";
  }
  svg +=
    '<svg xmlns="http://www.w3.org/2000/svg" width="840" height="320" viewBox="0 0 210 80" shape-rendering="crispEdges" role="img"><title>' +
    (memory ? "Memory Bits" : "Branch Hop") +
    "</title>\n<defs>";
  gradient(
    "sky",
    memory
      ? ["#57205d", "#d43e83", "#ff965d", "#ffdc78"]
      : ["#171749", "#492da5", "#9666ee", "#f398d4"],
  );
  gradient(
    "shade",
    memory
      ? ["#351137", "#571746", "#822459", "#f0725400"]
      : ["#15103c", "#21144e", "#382485", "#38248500"],
    true,
  );
  svg += "</defs>\n";
  box(0, 0, 210, 80, ink, 5);
  box(1, 1, 208, 78, memory ? "#ff8b81" : "#9774fc", 4);
  box(3, 3, 204, 74, ink, 4);
  box(5, 5, 200, 70, "url(#sky)", 2);
  let random = 42;
  const rand = (n) => {
    random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
    return Math.floor((n * random) / 4294967296);
  };
  for (let i = 0; i < 80; i++)
    rect(rand(189) + 9, rand(42) + 7, 1, 1, i % 2 ? cream : pink);
  for (let i = 0; i < 12; i++) {
    const width = [8, 12, 15, 18, 20, 21, 22, 23, 24, 24, 24, 24][i];
    rect(156 - width, 17 + i * 2, width * 2, 2, memory ? "#fff3b3" : "#c3bfff");
    if (i < 8)
      rect(
        156 - width,
        63 - i * 3,
        width * 2,
        2,
        memory ? "#ffce79" : "#af8cff",
      );
  }
  for (let i = 0; i < 2; i++) {
    for (let x = 75; x < 204; ) {
      const h = rand(17) + 7,
        width = Math.min(rand(9) + 5, 205 - x),
        y = 64 - h + i * 6;
      const c = memory ? ["#c84973", "#78326b"][i] : ["#613dba", "#3b2479"][i];
      rect(x, y, width, 70 - y, c);
      if (width >= 5 && rand(2)) rect(x + 2, y - 3, width - 4, 4, c);
      for (let j = y + 2; j < 65; j += 4)
        if (rand(2) && width > 3) rect(x + 1, j, 2, 2, i ? gold : pink);
      x += width + 1;
    }
  }
  rect(5, 65, 200, 8, ink);
  rect(7, 73, 196, 2, ink);
  for (let i = 0; i < 14; i++)
    rect(100 + i * 7, 66 + rand(7), 6, 1, memory ? "#ae3a6d" : "#5031a4");
  if (!memory) {
    for (let i = 98; i < 196; i += 25) {
      rect(i, 59, 4, 15, ink);
      for (let j = 0; j < 6; j++) {
        rect(i + j * 2, 60 + j, 3, 2, ink);
        rect(i + 22 - j * 2, 60 + j, 3, 2, ink);
      }
    }
    rect(93, 57, 112, 4, ink);
    rect(94, 58, 111, 1, cream);
    path(
      "M99 56h17v-2h4v-2h4v-2h4v-2h4v-2h14v2h4v2h4v2h4v2h4v2h43v2h-45v-2h-4v-2h-4v-2h-4v-2h-4v-2h-10v2h-4v2h-4v2h-4v2h-4v2H99Z",
      mint,
    );
    for (const [x, y] of [
      [115, 57],
      [133, 47],
      [162, 57],
      [196, 57],
    ]) {
      box(x - 4, y - 4, 8, 8, ink);
      box(x - 3, y - 3, 6, 6, mint, 1);
      rect(x - 1, y - 1, 2, 2, ink);
    }
    sprite(goose, 123, 6, 2);
    sprite(bug, 167, 36, 2);
    rect(116, 27, 7, 2, cream);
    rect(110, 32, 13, 1, gold);
    rect(118, 37, 7, 2, pink);
  } else {
    function card(x, y, c, shadow) {
      box(x, y + 3, 36, 44, ink, 4);
      box(x, y, 36, 44, ink, 4);
      box(x + 2, y + 2, 32, 40, shadow, 2);
      box(x + 2, y + 2, 32, 37, c, 2);
      rect(x + 5, y + 5, 3, 3, ink);
      rect(x + 28, y + 32, 3, 3, ink);
    }
    card(119, 14, "#9266f6", "#533190");
    text("?", 128, 25, 3, ink);
    text("?", 128, 23, 3, cream);
    card(152, 21, cream, "#f08764");
    sprite(heart, 157, 29, 2);
    sprite(floppy, 137, 44, 2);
  }
  box(5, 5, 124, 70, "url(#shade)", 2);
  for (const [x, y] of [
    [108, 20],
    [100, 47],
    [181, 12],
    [198, 32],
    [77, 61],
    [116, 66],
    [192, 69],
  ])
    star(x, y, cream, 2);
  for (const [x, y] of [
    [109, 10],
    [119, 40],
    [195, 16],
    [81, 55],
    [65, 46],
    [172, 9],
  ])
    star(x, y, accent, 1);
  for (const [i, t] of (memory
    ? ["MEMORY", "BITS"]
    : ["BRANCH", "HOP"]
  ).entries()) {
    const y = 14 + i * 19;
    text(t, 16, y + 3, 2, ink);
    text(t, 15, y + 1, 2, i ? "#cf4268" : "#b999cf");
    text(t, 15, y, 2, i ? accent : cream);
  }
  box(14, 54, 54, 16, ink);
  box(14, 53, 54, 15, memory ? "#dc6043" : "#069aab");
  box(14, 53, 54, 13, accent);
  rect(17, 53, 48, 1, cream);
  path("M21 56h2v1h2v1h2v3h-2v1h-2v1h-2z", ink);
  svg += '<g transform="translate(30 55) scale(1.2)">';
  text("PLAY", 0, 0, 1, ink);
  svg += "</g>";
  svg += "</svg>\n";
  writeFileSync(
    new URL(
      "../assets/play-" + (memory ? "memory" : "hop") + ".svg",
      import.meta.url,
    ),
    svg,
  );
}
draw(false);
draw(true);
