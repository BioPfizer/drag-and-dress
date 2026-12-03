'use strict';

// Garment coordinates match the 360 × 500 fitting room artwork.
const fittings = {
  milo: {
    shirt: {
      neck: 'M 159 197 C 162 216 190 217 198 198',
      body: 'C 210 198 226 201 236 214 L 256 241 L 227 256 C 227 266 225 278 232 290 Q 181 305 131 291 C 135 278 137 266 137 254 L 109 239 L 128 215 Q 137 202 159 197 Z',
      cuffs: 'M 109 239 L 137 254 M 227 256 L 256 241',
      seams: 'M 138 218 Q 142 234 137 254 M 220 219 Q 219 238 227 256',
      star: [180, 244],
    },
    longTop: {
      body: 'C 219 198 232 201 245 219 C 257 236 263 253 285 268 L 259 293 Q 237 278 223 251 Q 224 272 234 297 Q 182 313 128 298 Q 135 276 139 251 Q 126 278 104 292 L 78 269 C 100 254 105 229 124 213 Q 136 201 159 197 Z',
      cuffs: 'M 78 269 L 104 292 M 259 293 L 285 268',
      seams: 'M 138 219 Q 146 239 139 251 M 220 220 Q 216 237 223 251',
    },
    center: 180,
    waist: [132, 278, 229],
    hips: [126, 238],
    knees: [123, 174, 184, 233],
    hems: [115, 164, 190, 245],
    feet: [[158, 443, 1], [197, 441, -1.08]],
    cap: [174, 62, 1.02],
  },
  luna: {
    shirt: {
      neck: 'M 164 205 C 167 221 193 223 201 205',
      body: 'Q 222 207 234 220 L 253 244 L 222 260 C 222 272 225 286 232 294 Q 182 307 134 294 C 139 280 142 269 141 259 L 114 244 L 133 221 Q 142 209 164 205 Z',
      cuffs: 'M 114 244 L 141 259 M 222 260 L 253 244',
      seams: 'M 141 225 Q 148 242 141 259 M 220 225 Q 217 242 222 260',
      star: [183, 251],
    },
    longTop: {
      body: 'Q 224 207 239 222 C 252 238 257 255 277 273 L 248 297 Q 232 281 220 255 Q 223 279 235 301 Q 183 317 128 301 Q 139 276 143 255 Q 134 278 113 296 L 93 273 C 109 261 113 239 133 221 Q 146 209 164 205 Z',
      cuffs: 'M 93 273 L 113 296 M 248 297 L 277 273',
      seams: 'M 143 225 Q 150 242 143 255 M 219 224 Q 213 240 220 255',
    },
    center: 182,
    waist: [139, 282, 226],
    hips: [130, 239],
    knees: [132, 178, 187, 233],
    hems: [126, 173, 192, 239],
    feet: [[164, 441, .92], [200, 442, -.96]],
    cap: [176, 73, .96],
  },
};

const threadColor = '#372c2a';
const starOutline = 'M 0 -13 Q 1 -14 3 -10 L 6 -5 L 12 -4 Q 15 -4 12 0 L 8 5 L 9 11 Q 9 14 6 12 L 0 9 L -6 12 Q -9 14 -9 11 L -8 5 L -13 0 Q -15 -4 -12 -4 L -6 -5 L -3 -10 Q -1 -14 0 -13 Z';

function fabricGradient(paint, x, y, endX, endY, colors) {
  const gradient = paint.createLinearGradient(x, y, endX, endY);
  colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color));
  return gradient;
}

function fillFabric(paint, outline, color) {
  const path = new Path2D(outline);
  paint.fillStyle = color;
  paint.fill(path);
  return path;
}

function stitch(paint, line, color = threadColor, width = 3.5) {
  paint.strokeStyle = color;
  paint.lineWidth = width;
  paint.stroke(typeof line === 'string' ? new Path2D(line) : line);
}

function garment(paint, outline, fill, details) {
  const path = fillFabric(paint, outline, fill);
  paint.save();
  paint.clip(path);
  details();
  paint.restore();
  stitch(paint, path);
}

function badge(paint, x, y, color, size = 1) {
  paint.save();
  paint.translate(x, y);
  paint.scale(size, size);
  fillFabric(paint, starOutline, color);
  paint.restore();
}

function drawTop(paint, pose, item) {
  const shirt = item === 'shirt';
  const jacket = item === 'jacket';
  const { neck, star } = pose.shirt;
  const { body, cuffs, seams } = shirt ? pose.shirt : pose.longTop;
  const colors = jacket ? ['#3b7fc6', '#69a7e7', '#3073b8']
    : shirt ? ['#e4e8ef', '#fffdf9', '#dfe7f2'] : ['#e5d3ad', '#fff6df', '#ddc7a0'];
  const fabric = fabricGradient(paint, 92, 0, 274, 0, colors);

  garment(paint, `${neck} ${body}`, fabric, () => {
    const [center, y] = star;
    const cuffColor = jacket ? '#2a5e95' : shirt ? '#3d85c9' : '#b99362';
    paint.lineCap = 'butt';
    stitch(paint, cuffs, cuffColor, shirt ? 16 : 18);
    paint.lineCap = 'round';
    stitch(paint, neck, jacket ? '#405a76' : cuffColor, 18);
    stitch(paint, seams, '#27355055', 2);

    if (shirt) {
      badge(paint, center, y, '#f3b23e');
    } else if (jacket) {
      fillFabric(paint, `M ${center - 32} ${y - 50} Q ${center - 20} ${y - 36} ${center} ${y - 34} Q ${center + 20} ${y - 36} ${center + 32} ${y - 50} L ${center + 39} ${y - 38} Q ${center + 19} ${y - 22} ${center} ${y - 20} Q ${center - 18} ${y - 23} ${center - 39} ${y - 38} Z`, '#f0eadc');
      stitch(paint, `M ${center} ${y - 22} V 316`, '#27415e', 7);
      stitch(paint, `M ${center} ${y - 22} V 316`, '#f1efec', 2);
      stitch(paint, `M ${center - 16} ${y - 22} L ${center - 19} ${y - 5} M ${center + 16} ${y - 22} L ${center + 19} ${y - 5}`, '#edf5fe', 2.7);
      stitch(paint, `M ${center - 27} ${y + 21} l -11 11 M ${center + 27} ${y + 21} l 11 11`, '#224c7e', 3.5);
      stitch(paint, `M 125 ${y + 49} Q ${center} ${y + 62} 239 ${y + 49}`, '#295b93', 10);
    } else {
      stitch(paint, `M 88 ${y - 13} Q ${center} ${y + 13} 280 ${y - 13} M 88 ${y + 4} Q ${center} ${y + 30} 280 ${y + 4}`, '#367dbc', 9);
      stitch(paint, `M 124 ${y + 51} Q ${center} ${y + 64} 239 ${y + 51}`, '#c9ab7b', 12);
    }
  });
}

function drawBottom(paint, pose, item) {
  const { center, waist: [left, waistY, right], hips, knees, hems } = pose;
  const skirt = item === 'skirt';
  const shorts = item === 'shorts';
  const jeans = item === 'jeans';
  const [hipLeft, hipRight] = hips;
  const [kneeLeft, innerLeft, innerRight, kneeRight] = knees;
  const [hemLeft, leftInseam, rightInseam, hemRight] = hems;
  const waist = `M ${left} ${waistY} Q ${center} ${waistY + 12} ${right} ${waistY}`;
  const topRight = `Q ${hipRight} ${waistY + 24} ${hipRight + 2} ${waistY + 48}`;
  const topLeft = `Q ${hipLeft - 4} ${waistY + 24} ${left} ${waistY} Z`;
  const hemY = waistY + 159;
  const shortY = waistY + 68;

  let body;
  if (skirt) {
    body = `Q ${right + 5} ${waistY + 40} ${right + 28} ${shortY + 8} Q ${center} ${shortY + 39} ${left - 29} ${shortY + 8} Q ${left - 6} ${waistY + 39} ${left} ${waistY} Z`;
  } else if (shorts) {
    body = `${topRight} L ${hipRight + 5} ${shortY} Q ${center + 32} ${shortY + 12} ${center + 8} ${shortY + 6} L ${center} ${shortY - 15} L ${center - 8} ${shortY + 6} Q ${center - 32} ${shortY + 12} ${hipLeft - 5} ${shortY} L ${hipLeft - 2} ${waistY + 48} ${topLeft}`;
  } else {
    body = `${topRight} Q ${kneeRight} ${waistY + 100} ${hemRight} ${hemY} Q ${rightInseam + 27} ${hemY + 10} ${rightInseam} ${hemY + 6} L ${innerRight} ${waistY + 95} L ${center} ${waistY + 70} L ${innerLeft} ${waistY + 94} L ${leftInseam} ${hemY + 6} Q ${hemLeft + 20} ${hemY + 11} ${hemLeft} ${hemY} Q ${kneeLeft} ${waistY + 107} ${hipLeft - 2} ${waistY + 47} ${topLeft}`;
  }

  const colors = skirt ? ['#c34a7b', '#f58bb8', '#e36da2']
    : shorts ? ['#b89256', '#ecd6a6', '#cda771']
    : jeans ? ['#2e65a6', '#659edf', '#2d5e9c'] : ['#353942', '#656b74', '#444954'];
  const fabric = fabricGradient(paint, left - 23, 0, right + 23, 0, colors);

  garment(paint, `${waist} ${body}`, fabric, () => {
    stitch(paint, `M ${left - 3} ${waistY + 12} Q ${center} ${waistY + 23} ${right + 4} ${waistY + 12}`, '#30253899', 2.5);
    if (skirt) {
      stitch(paint, `M ${left + 14} ${waistY + 17} L ${left - 3} ${shortY + 21} M ${center - 6} ${waistY + 20} L ${center - 7} ${shortY + 32} M ${right - 19} ${waistY + 18} L ${right + 5} ${shortY + 17}`, '#9d315a', 2.4);
      const bow = right - 18;
      const y = waistY + 25;
      const loops = fillFabric(paint, `M ${bow} ${y} Q ${bow - 21} ${y - 16} ${bow - 17} ${y + 2} Q ${bow - 14} ${y + 12} ${bow} ${y + 7} Q ${bow + 15} ${y + 10} ${bow + 16} ${y - 2} Q ${bow + 15} ${y - 10} ${bow} ${y} Z`, '#ef9bbd');
      stitch(paint, loops, '#963854', 2);
      stitch(paint, `M ${bow} ${y} l -3 10 -5 7 m 8 -13 l 6 13`, '#963854', 2);
      return;
    }

    stitch(paint, `M ${center + 4} ${waistY + 16} v 20 q 0 10 -5 13 M ${left + 15} ${waistY + 14} q -1 16 -15 21 M ${right - 15} ${waistY + 14} q 1 16 15 21`, '#262c3aa3', 2.6);
    fillFabric(paint, `M ${center - 4} ${waistY + 17} a 3 3 0 1 0 0.01 0 Z`, shorts ? '#795531' : jeans ? '#edb44b' : '#d6dce3');

    if (shorts) {
      const pocketY = waistY + 42;
      const leftPocket = fillFabric(paint, `M ${hipLeft - 3} ${pocketY} l 21 4 -3 16 -20 -4 Z`, '#b48b54');
      const rightPocket = fillFabric(paint, `M ${hipRight + 3} ${pocketY} l -21 4 3 16 20 -4 Z`, '#b48b54');
      stitch(paint, leftPocket, '#87623e', 2);
      stitch(paint, rightPocket, '#87623e', 2);
      stitch(paint, `M ${hipLeft - 5} ${shortY - 4} Q ${center - 31} ${shortY + 6} ${center - 8} ${shortY + 1} M ${center + 8} ${shortY + 1} Q ${center + 31} ${shortY + 6} ${hipRight + 5} ${shortY - 4}`, '#8f6b45', 2);
    } else {
      stitch(paint, `M ${hemLeft} ${hemY - 6} Q ${hemLeft + 25} ${hemY + 2} ${leftInseam} ${hemY - 1} M ${rightInseam} ${hemY - 1} Q ${hemRight - 25} ${hemY + 2} ${hemRight} ${hemY - 6}`, jeans ? '#9ac0e6' : '#737883', jeans ? 10 : 3);
      stitch(paint, `M ${hipLeft + 10} ${waistY + 38} L ${hemLeft + 11} ${hemY - 14} M ${hipRight - 10} ${waistY + 38} L ${hemRight - 11} ${hemY - 14}`, jeans ? '#254d7e98' : '#20263398', 2);
    }
  });
}

function drawFootwear(paint, pose, item) {
  const sock = item === 'socks';
  for (const [x, y, scale] of pose.feet) {
    paint.save();
    paint.translate(x, y);
    paint.scale(scale, 1);
    if (sock) {
      const outline = 'M -1 -34 Q -20 -30 -42 -36 Q -39 -7 -51 4 L -61 16 Q -73 30 -62 39 Q -49 51 -20 43 Q -6 40 2 29 Q 5 19 2 4 Z';
      const fabric = fabricGradient(paint, -50, -11, 0, 29, ['#fcfdff', '#d9e5f2']);
      garment(paint, outline, fabric, () => {
        stitch(paint, 'M -44 -24 Q -20 -16 2 -22 M -44 -14 Q -20 -6 2 -12', '#367fc3', 4.5);
        fillFabric(paint, 'M -76 21 Q -51 12 -41 28 Q -37 41 -48 48 L -75 47 Z M -9 31 Q -18 19 -6 9 L 9 4 L 10 44 Z', '#4c90cf');
      });
    } else {
      const outline = 'M 3 -10 Q 10 2 8 24 Q 8 35 -4 40 Q -34 51 -60 43 Q -71 39 -69 27 Q -67 16 -55 11 Q -42 6 -36 -7 Q -32 -14 -26 -14 Q -18 -8 -9 -8 Q -3 -13 3 -10 Z';
      const fabric = fabricGradient(paint, -59, 4, 4, 30, ['#61ace3', '#2464a7']);
      garment(paint, outline, fabric, () => {
        fillFabric(paint, 'M -75 22 Q -50 10 -35 26 Q -29 30 -30 37 Q -5 33 11 22 L 13 52 L -73 52 Z', '#fffdf6');
        stitch(paint, 'M -72 33 Q -35 48 10 30', '#60718a', 2.8);
        fillFabric(paint, 'M -28 -11 Q -17 -4 -1 -9 L 3 -3 Q -18 5 -29 -3 Z', '#1c3d65');
        stitch(paint, 'M -40 9 L -18 8 M -44 15 L -22 14 M -48 21 L -27 20', '#f6fbff', 4);
        stitch(paint, 'M -18 26 Q -6 24 1 18', '#b3dfff', 3);
      });
    }
    paint.restore();
  }
}

function drawCap(paint, pose) {
  const [x, y, scale] = pose.cap;
  paint.save();
  paint.translate(x, y);
  paint.scale(scale, scale);
  const fabric = fabricGradient(paint, -56, -38, 57, 14, ['#7dc0ee', '#478fd0', '#2c6cb1']);
  garment(paint, 'M -77 1 C -76 -33 -47 -52 -7 -53 C 39 -59 77 -34 83 9 Q 62 18 36 15 Q -13 7 -77 1 Z', fabric, () => {
    stitch(paint, 'M 24 -49 Q 54 -29 50 14 M -57 -14 Q -41 -26 -29 -27', '#245785a8', 2.5);
    badge(paint, -22, -23, '#f2f7fc', 1.15);
  });
  garment(paint, 'M -76 -2 Q -30 -12 37 15 Q 6 40 -29 27 Q -60 13 -92 24 Q -112 26 -103 14 Q -92 4 -76 -2 Z', '#438ccd', () => {
    stitch(paint, 'M -104 18 Q -74 3 -34 20 Q -6 31 30 17', '#255587', 3);
  });
  paint.restore();
}

const garmentPainters = {
  shirt: drawTop, sweater: drawTop, jacket: drawTop,
  jeans: drawBottom, trousers: drawBottom, shorts: drawBottom, skirt: drawBottom,
  socks: drawFootwear, shoes: drawFootwear, cap: drawCap,
};

function fittedGarment(item, character, size, animated) {
  const [width, height] = size;
  const canvas = document.createElement('canvas');
  canvas.className = 'fitted-garment';
  canvas.classList.toggle('worn-piece', animated);
  canvas.dataset.garment = item;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = width * 2;
  canvas.height = height * 2;

  const paint = canvas.getContext('2d');
  paint.scale(2, 2);
  paint.lineJoin = 'round';
  paint.lineCap = 'round';
  garmentPainters[item](paint, fittings[character], item);
  return canvas;
}
