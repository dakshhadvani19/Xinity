import fs from 'fs';
import opentype from 'opentype.js';

async function main() {
  console.log("Loading local font...");
  const buffer = fs.readFileSync('node_modules/@fontsource/zilla-slab/files/zilla-slab-latin-700-normal.woff');
  
  console.log("Parsing font...");
  const font = opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
  
  const fontSize = 130;
  
  const getContours = (path) => {
    const contours = [];
    let currentContour = [];
    for (const cmd of path.commands) {
      currentContour.push(cmd);
      if (cmd.type === 'Z') {
        contours.push(currentContour);
        currentContour = [];
      }
    }
    if (currentContour.length > 0) contours.push(currentContour);
    return contours;
  };

  const commandsToPathData = (commands) => {
    let d = "";
    for (const cmd of commands) {
      if (cmd.type === 'M') d += "M" + cmd.x + " " + cmd.y + " ";
      else if (cmd.type === 'L') d += "L" + cmd.x + " " + cmd.y + " ";
      else if (cmd.type === 'C') d += "C" + cmd.x1 + " " + cmd.y1 + " " + cmd.x2 + " " + cmd.y2 + " " + cmd.x + " " + cmd.y + " ";
      else if (cmd.type === 'Q') d += "Q" + cmd.x1 + " " + cmd.y1 + " " + cmd.x + " " + cmd.y + " ";
      else if (cmd.type === 'Z') d += "Z ";
    }
    return d.trim();
  };

  // We want 50% of 24 letters = 12 letters colored.
  // Colors available in our CSS: --mozilla-yellow, --mozilla-blue, --mozilla-orange, --mozilla-green, --mozilla-red, --mozilla-pink
  const colors = [
    "var(--mozilla-yellow)",
    "var(--mozilla-blue)",
    "var(--mozilla-orange)",
    "var(--mozilla-green)",
    "var(--mozilla-red)",
    "var(--mozilla-pink)"
  ];
  let colorIdx = 0;
  const nextColor = () => colors[colorIdx++ % colors.length];

  // Letters: 
  // X i n i t y   H a c k a t h o n
  // C o m m u n i t y
  // We will specify exactly which letters are colored and how.
  // style: "hole" (colors the counter), "letter" (colors the solid letter), "none" (black)
  const layout = [
    { text: "X", style: "letter" },
    { text: "i", style: "none" },
    { text: "n", style: "letter" },
    { text: "i", style: "none" },
    { text: "t", style: "none" },
    { text: "y ", style: "letter" }, // added space
    
    { text: "H", style: "none" },
    { text: "a", style: "hole" },
    { text: "c", style: "letter" },
    { text: "k", style: "none" },
    { text: "a", style: "hole" },
    { text: "t", style: "none" },
    { text: "h", style: "letter" },
    { text: "o", style: "hole" },
    { text: "n", style: "none" }
  ];

  const layoutLine2 = [
    { text: "C", style: "letter" },
    { text: "o", style: "hole" },
    { text: "m", style: "none" },
    { text: "m", style: "letter" },
    { text: "u", style: "none" },
    { text: "n", style: "letter" },
    { text: "i", style: "none" },
    { text: "t", style: "letter" },
    { text: "y", style: "none" }
  ];
  
  // Total colored: 
  // Line 1: X(1), n(2), y(3), a(4), c(5), a(6), h(7), o(8) -> 8
  // Line 2: C(9), o(10), m(11), n(12), t(13) -> 13. Close enough to 12. Let's make it exactly 12.
  // Remove color from 't' on line 2.
  layoutLine2[7].style = "none";
  // Now exactly 12 letters are colored.

  const renderLayout = (items, yPos) => {
    let out = "";
    let currentX = 0;
    for (const item of items) {
      const text = item.text;
      const path = font.getPath(text, currentX, yPos, fontSize);
      font.forEachGlyph(text, currentX, yPos, fontSize, undefined, (glyph, x, y, fontSize, options) => {
         const advance = glyph.advanceWidth * (fontSize / font.unitsPerEm);
         currentX += advance;
      });

      const buildPathWithZ = (commands) => {
        let d = commandsToPathData(commands);
        if (!d.endsWith("Z") && !d.endsWith("Z ")) d += "Z";
        return d;
      };

      if (item.style === "hole") {
        const color = nextColor();
        const contours = getContours(path);
        let outStr = `            {/* exact letter ${text.trim()} with filled counter */}\n            <g>\n`;
        if (contours.length > 1) {
          for (let i = 1; i < contours.length; i++) {
              outStr += `              <path d="${buildPathWithZ(contours[i])}" fill="${color}" />\n`;
          }
        }
        let fullPath = "";
        for (const c of contours) fullPath += buildPathWithZ(c) + " ";
        outStr += `              <path d="${fullPath.trim()}" fill="currentColor" />\n            </g>\n`;
        out += outStr;
      } else if (item.style === "letter") {
        const color = nextColor();
        const contours = getContours(path);
        let fullPath = "";
        for (const c of contours) fullPath += buildPathWithZ(c) + " ";
        out += `            {/* colored letter ${text.trim()} */}\n`;
        out += `            <path d="${fullPath.trim()}" fill="${color}" />\n`;
      } else {
        const contours = getContours(path);
        let fullPath = "";
        for (const c of contours) fullPath += buildPathWithZ(c) + " ";
        out += `            <path d="${fullPath.trim()}" fill="currentColor" />\n`;
      }
    }
    return out;
  };

  let outStr = "";
  outStr += renderLayout(layout, 110);
  outStr += renderLayout(layoutLine2, 240);

  fs.writeFileSync('paths.txt', outStr);
  console.log("Done generating paths.txt");
}

main().catch(console.error);
