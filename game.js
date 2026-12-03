'use strict';

const posterSize = [1280, 726];
const avatarSize = [360, 500];

// The rectangles and outlines sample the illustrations in template.jpeg in poster pixels.
const art = {
  shirt: [271, 299, 158, 120, [
    [273, 337], [296, 312], [327, 301], [339, 305], [363, 305], [374, 302],
    [401, 312], [427, 339], [400, 367], [394, 360], [399, 409], [397, 413],
    [367, 418], [332, 418], [301, 413], [302, 402], [308, 360], [300, 369],
  ]],
  sweater: [248, 96, 178, 130, [
    [251, 197], [266, 169], [281, 134], [299, 109], [320, 98], [329, 102],
    [345, 104], [359, 98], [379, 111], [396, 133], [408, 167], [425, 203],
    [421, 209], [396, 219], [386, 199], [383, 207], [383, 221], [362, 225],
    [320, 225], [294, 222], [294, 208], [289, 198], [280, 217], [265, 214], [250, 206],
  ]],
  jacket: [44, 285, 181, 135, [
    [46, 400], [62, 367], [70, 346], [86, 326], [86, 313], [92, 297], [104, 288],
    [128, 293], [151, 291], [165, 286], [178, 294], [184, 309], [182, 323],
    [193, 334], [209, 366], [222, 398], [221, 405], [197, 415], [187, 404],
    [183, 416], [147, 419], [93, 418], [81, 412], [81, 404], [73, 415], [58, 412],
  ]],
  jeans: [64, 84, 125, 144, [
    [65, 219], [67, 208], [72, 183], [79, 148], [85, 117], [90, 88],
    [94, 85], [119, 87], [146, 86], [158, 85], [161, 91], [166, 117], [172, 145],
    [178, 174], [183, 200], [188, 219], [185, 223], [165, 226], [144, 227],
    [141, 218], [138, 198], [133, 175], [128, 155], [125, 151], [122, 156],
    [117, 174], [113, 193], [110, 211], [109, 224], [102, 226], [89, 226], [72, 224],
  ]],
  shorts: [279, 527, 163, 125, [
    [281, 629], [290, 588], [307, 549], [312, 534], [318, 528], [350, 533], [382, 533],
    [405, 528], [411, 534], [420, 562], [433, 592], [440, 625], [440, 633],
    [419, 643], [373, 649], [365, 640], [358, 616], [352, 647], [343, 650], [308, 645], [281, 637],
  ]],
  skirt: [58, 594, 155, 84, [
    [61, 653], [80, 626], [89, 607], [90, 599], [99, 596], [126, 601], [154, 600],
    [174, 596], [181, 601], [184, 617], [197, 637], [211, 654], [204, 662],
    [178, 673], [161, 677], [116, 676], [94, 672], [64, 662],
  ]],
  trousers: [1048, 511, 132, 153, [
    [1049, 654], [1054, 625], [1060, 590], [1067, 551], [1075, 518], [1079, 514],
    [1111, 516], [1146, 514], [1151, 515], [1156, 537], [1160, 556], [1168, 601],
    [1178, 652], [1177, 657], [1156, 660], [1131, 662], [1128, 656], [1121, 616],
    [1115, 589], [1112, 589], [1107, 614], [1099, 659], [1095, 662], [1071, 660], [1050, 657],
  ]],
  shoes: [1038, 111, 183, 131, [
    [1041, 196], [1046, 179], [1065, 152], [1086, 129], [1106, 128], [1127, 114],
    [1141, 113], [1152, 120], [1158, 141], [1173, 139], [1187, 139], [1201, 145],
    [1213, 160], [1220, 191], [1218, 204], [1206, 218], [1178, 232], [1141, 241],
    [1112, 239], [1096, 231], [1090, 224], [1069, 225], [1051, 216], [1042, 208],
  ]],
  shoe: [1084, 136, 137, 106, [
    [1085, 215], [1088, 202], [1110, 176], [1126, 155], [1146, 146], [1164, 148],
    [1175, 138], [1187, 137], [1200, 143], [1212, 158], [1219, 188], [1218, 204],
    [1206, 217], [1178, 232], [1141, 241], [1112, 239], [1096, 231], [1088, 225],
  ]],
  socks: [1049, 319, 153, 126, [
    [1052, 409], [1055, 394], [1076, 370], [1089, 357], [1097, 326], [1101, 321],
    [1139, 329], [1143, 333], [1134, 374], [1141, 369], [1150, 338], [1156, 334],
    [1198, 343], [1200, 348], [1193, 377], [1192, 406], [1187, 418], [1170, 429],
    [1145, 442], [1121, 444], [1109, 439], [1098, 425], [1080, 431], [1061, 425], [1054, 417],
  ]],
  sock: [1096, 333, 106, 112, [
    [1097, 420], [1100, 408], [1115, 391], [1136, 373], [1143, 356], [1150, 336],
    [1156, 334], [1198, 343], [1200, 348], [1193, 377], [1192, 406], [1187, 418],
    [1170, 429], [1145, 442], [1121, 444], [1109, 439], [1102, 432],
  ]],
  cap: [62, 468, 131, 84, [
    [64, 539], [69, 531], [88, 518], [94, 501], [100, 491], [121, 478], [143, 475],
    [146, 469], [154, 469], [160, 475], [175, 482], [187, 496], [192, 512], [191, 535],
    [182, 540], [155, 541], [147, 539], [138, 547], [120, 551], [104, 548],
    [93, 542], [87, 545], [71, 547], [65, 544],
  ]],
  milo: [450, 201, 245, 479, [
    [469, 306], [472, 291], [465, 285], [472, 272], [483, 260], [476, 254], [495, 247],
    [507, 235], [497, 229], [510, 224], [528, 225], [550, 217], [577, 211], [568, 206],
    [584, 203], [604, 212], [619, 223], [641, 223], [649, 231], [638, 234], [652, 245],
    [664, 259], [673, 277], [675, 288], [667, 284], [670, 307], [664, 323], [666, 339],
    [659, 355], [643, 364], [628, 364], [614, 376], [596, 385], [594, 390], [612, 397],
    [628, 401], [640, 414], [652, 438], [663, 453], [676, 462], [685, 463], [691, 469],
    [683, 476], [692, 488], [692, 496], [686, 504], [678, 508], [668, 503], [656, 494],
    [648, 479], [632, 463], [618, 444], [617, 466], [625, 487], [628, 516], [621, 528],
    [626, 574], [629, 615], [641, 635], [654, 645], [661, 657], [659, 669], [648, 674],
    [630, 675], [611, 669], [596, 662], [591, 646], [587, 621], [580, 600], [575, 567],
    [572, 533], [568, 533], [562, 565], [555, 601], [551, 623], [552, 648], [548, 665],
    [535, 674], [515, 679], [499, 674], [491, 665], [492, 655], [498, 643], [509, 630],
    [517, 614], [520, 586], [524, 558], [528, 532], [522, 525], [522, 511], [528, 486],
    [531, 466], [531, 443], [519, 463], [507, 471], [500, 490], [489, 501], [477, 511],
    [466, 509], [457, 504], [451, 498], [455, 488], [464, 478], [456, 473], [455, 467],
    [461, 463], [476, 462], [491, 450], [505, 426], [518, 409], [537, 397], [552, 391],
    [555, 384], [535, 379], [517, 367], [507, 365], [495, 364], [483, 356], [479, 344],
    [483, 327], [478, 318],
  ]],
  luna: [700, 188, 285, 491, [
    [722, 305], [725, 284], [734, 266], [745, 253], [759, 238], [780, 225], [802, 219],
    [828, 218], [840, 222], [845, 206], [856, 193], [869, 189], [883, 194], [895, 212],
    [910, 208], [925, 211], [938, 220], [946, 236], [952, 257], [954, 281], [955, 316],
    [963, 337], [976, 356], [983, 371], [982, 384], [974, 395], [965, 397], [969, 387],
    [968, 375], [960, 389], [950, 405], [936, 413], [922, 418], [902, 415], [889, 409],
    [881, 400], [897, 391], [906, 367], [899, 374], [887, 379], [877, 376], [862, 387],
    [837, 394], [829, 399], [845, 401], [857, 408], [874, 431], [890, 455], [903, 464],
    [922, 469], [923, 475], [916, 481], [928, 490], [931, 499], [922, 506], [910, 512],
    [897, 507], [882, 493], [873, 476], [861, 463], [849, 445], [849, 466], [858, 488],
    [864, 515], [864, 522], [854, 529], [859, 564], [862, 607], [858, 629], [869, 643],
    [884, 654], [890, 663], [886, 672], [870, 676], [853, 673], [840, 667], [832, 662],
    [830, 645], [829, 622], [825, 604], [818, 566], [815, 536], [810, 535], [806, 571],
    [800, 605], [796, 624], [797, 644], [795, 660], [779, 669], [761, 675], [744, 673],
    [737, 665], [738, 654], [747, 642], [759, 631], [766, 614], [768, 579], [772, 548],
    [775, 531], [764, 526], [764, 508], [771, 481], [776, 459], [776, 443], [762, 463],
    [748, 477], [743, 491], [730, 505], [721, 510], [709, 506], [701, 500], [704, 491],
    [714, 479], [706, 475], [706, 469], [715, 466], [730, 465], [740, 455], [758, 431],
    [771, 411], [785, 400], [795, 399], [794, 394], [775, 389], [757, 379], [746, 366],
    [742, 376], [750, 388], [742, 389], [734, 381], [729, 369], [729, 356], [735, 335],
    [737, 323], [728, 327],
  ]],
  miloHandLeft: [450, 450, 57, 62, [
    [491, 450], [507, 471], [500, 490], [489, 501], [477, 511], [466, 509],
    [457, 504], [451, 498], [455, 488], [464, 478], [456, 473], [455, 467], [461, 463], [476, 462],
  ]],
  miloHandRight: [650, 450, 45, 60, [
    [663, 453], [676, 462], [685, 463], [691, 469], [683, 476], [692, 488],
    [692, 496], [686, 504], [678, 508], [668, 503], [656, 494], [650, 480],
  ]],
  lunaHandLeft: [700, 451, 51, 61, [
    [740, 455], [751, 474], [743, 491], [730, 505], [721, 510], [709, 506],
    [701, 500], [704, 491], [714, 479], [706, 475], [706, 469], [715, 466], [730, 465],
  ]],
  lunaHandRight: [881, 450, 51, 63, [
    [890, 455], [903, 464], [922, 469], [923, 475], [916, 481], [928, 490],
    [931, 499], [922, 506], [910, 512], [897, 507], [882, 493], [881, 477],
  ]],
};

const items = [
  { id: 'shirt', name: 'T-shirt', category: 'tops', slot: 'top', tone: 'pink', width: 94 },
  { id: 'sweater', name: 'Sweater', category: 'tops', slot: 'top', tone: 'yellow', width: 103, fit: [102, 198, 156, 112], sleeves: 104 },
  { id: 'jacket', name: 'Jacket', category: 'tops', slot: 'top', tone: 'lavender', width: 102, fit: [98, 197, 164, 112], sleeves: 100 },
  { id: 'jeans', name: 'Jeans', category: 'bottoms', slot: 'bottom', tone: 'blue', width: 84, fit: [119, 280, 122, 153] },
  { id: 'shorts', name: 'Shorts', category: 'bottoms', slot: 'bottom', tone: 'yellow', width: 94, fit: [115, 280, 130, 69] },
  { id: 'skirt', name: 'Skirt', category: 'bottoms', slot: 'bottom', tone: 'pink', width: 96, fit: [111, 280, 138, 76] },
  { id: 'trousers', name: 'Trousers', category: 'bottoms', slot: 'bottom', tone: 'lavender', width: 76, fit: [119, 280, 122, 154] },
  { id: 'shoes', name: 'Shoes', category: 'footwear', slot: 'shoes', tone: 'blue', width: 101, fit: [94, 437, 72, 48], piece: 'shoe' },
  { id: 'socks', name: 'Socks', category: 'footwear', slot: 'socks', tone: 'mint', width: 92, fit: [94, 418, 65, 67], piece: 'sock' },
  { id: 'cap', name: 'Cap', category: 'accessories', slot: 'cap', tone: 'blue', width: 90, fit: [96, 1, 139, 73] },
];

const characters = {
  milo: {
    name: 'Milo', start: [56, 8], offset: [0, 0], outfit: {},
    bareArm: ([x, y]) => y >= 409 && y <= 511 && (x <= 519 || x >= 632),
    shirt: {
      neck: 'M 159 197 C 162 216 190 217 198 198',
      body: 'C 210 198 226 201 236 214 L 256 241 L 227 256 C 227 266 225 278 232 290 Q 181 305 131 291 C 135 278 137 266 137 254 L 109 239 L 128 215 Q 137 202 159 197 Z',
      cuffs: 'M 109 239 L 137 254 M 227 256 L 256 241',
      seams: 'M 138 218 Q 142 234 137 254 M 220 219 Q 219 238 227 256',
      star: [180, 244],
    },
  },
  luna: {
    name: 'Luna', start: [69, -4], offset: [1, 4], outfit: {},
    bareArm: ([x, y]) => y >= 414 && y <= 512 && (x <= 762 || x >= 861),
    shirt: {
      neck: 'M 164 205 C 167 221 193 223 201 205',
      body: 'Q 222 207 234 220 L 253 244 L 222 260 C 222 272 225 286 232 294 Q 182 307 134 294 C 139 280 142 269 141 259 L 114 244 L 133 221 Q 142 209 164 205 Z',
      cuffs: 'M 114 244 L 141 259 M 222 260 L 253 244',
      seams: 'M 141 225 Q 148 242 141 259 M 220 225 Q 217 242 222 260',
      star: [183, 251],
    },
  },
};
const essentials = { top: 'a top', bottom: 'bottoms', shoes: 'shoes' };
const layers = ['socks', 'bottom', 'shoes', 'top', 'cap'];

const grid = document.querySelector('#clothing-grid');
const stage = document.querySelector('#stage');
const avatar = document.querySelector('#avatar');
const progressCount = document.querySelector('#progress-count');
const progressSlots = document.querySelectorAll('[data-essential]');
const characterButtons = document.querySelectorAll('[data-character].character-button');
const filters = document.querySelectorAll('[data-filter]');
const announcement = document.querySelector('#announcement');
const dialog = document.querySelector('#game-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogMessage = document.querySelector('#dialog-message');
const dialogIcon = document.querySelector('#dialog-icon');
const dialogAction = document.querySelector('#dialog-action');
const dialogWriting = document.querySelector('#dialog-writing');
const writing = document.querySelector('#outfit-writing');

let selectedCharacter = 'milo';
let drag = null;
let suppressPointerClick = false;

function icon(name, className = 'icon') {
  const namespace = 'http://www.w3.org/2000/svg';
  const element = document.createElementNS(namespace, 'svg');
  const use = document.createElementNS(namespace, 'use');
  element.setAttribute('class', className);
  element.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', `#icon-${name}`);
  element.append(use);
  return element;
}

function percent(value, total) {
  return `${(value / total) * 100}%`;
}

function sprite(id, cutout) {
  const [x, y, width, height, outline] = art[id];
  const element = document.createElement('span');
  element.className = 'sprite';
  element.setAttribute('aria-hidden', 'true');
  element.style.backgroundSize = `${percent(posterSize[0], width)} ${percent(posterSize[1], height)}`;
  element.style.backgroundPosition = `${percent(x, posterSize[0] - width)} ${percent(y, posterSize[1] - height)}`;
  const visibleOutline = cutout ? outline.filter(point => !cutout(point)) : outline;
  const points = visibleOutline.map(([px, py]) => `${percent(px - x, width)} ${percent(py - y, height)}`);
  element.style.clipPath = `polygon(${points.join(', ')})`;
  element.style.setProperty('--art-ratio', `${width} / ${height}`);
  element.style.setProperty('--art-aspect', width / height);
  return element;
}

function stageSprite(id, box, { worn = false, mirrored = false, cutout } = {}) {
  const element = sprite(id, cutout);
  const [x, y, width, height] = box;
  element.style.left = percent(x, avatarSize[0]);
  element.style.top = percent(y, avatarSize[1]);
  element.style.width = percent(width, avatarSize[0]);
  element.style.height = percent(height, avatarSize[1]);
  element.classList.toggle('worn-piece', worn);
  element.classList.toggle('is-mirrored', mirrored);
  return element;
}

function fittedShirt(pose, worn) {
  const [width, height] = avatarSize;
  const shirt = document.createElement('canvas');
  shirt.className = 'fitted-shirt';
  shirt.classList.toggle('worn-piece', worn);
  shirt.setAttribute('aria-hidden', 'true');
  shirt.width = width * 2;
  shirt.height = height * 2;

  const paint = shirt.getContext('2d');
  const outline = new Path2D(`${pose.neck} ${pose.body}`);
  paint.scale(2, 2);
  paint.lineJoin = 'round';
  paint.lineCap = 'round';

  const fabric = paint.createLinearGradient(123, 0, 245, 0);
  fabric.addColorStop(0, '#e7e9ed');
  fabric.addColorStop(0.52, '#fffdf9');
  fabric.addColorStop(1, '#e1e5ed');
  paint.fillStyle = fabric;
  paint.fill(outline);

  paint.save();
  paint.clip(outline);
  paint.strokeStyle = '#3b83c9';
  paint.lineWidth = 17;
  paint.lineCap = 'butt';
  paint.stroke(new Path2D(pose.cuffs));
  paint.lineCap = 'round';
  paint.lineWidth = 18;
  paint.stroke(new Path2D(pose.neck));
  paint.strokeStyle = '#79b1e0';
  paint.lineWidth = 5;
  paint.stroke(new Path2D(pose.neck));
  paint.strokeStyle = '#49445a4d';
  paint.lineWidth = 2;
  paint.stroke(new Path2D(pose.seams));

  paint.translate(...pose.star);
  paint.fillStyle = '#f2ae37';
  paint.fill(new Path2D('M 0 -13 Q 1 -14 3 -10 L 6 -5 L 12 -4 Q 15 -4 12 0 L 8 5 L 9 11 Q 9 14 6 12 L 0 9 L -6 12 Q -9 14 -9 11 L -8 5 L -13 0 Q -15 -4 -12 -4 L -6 -5 L -3 -10 Q -1 -14 0 -13 Z'));
  paint.restore();

  paint.strokeStyle = '#342320';
  paint.lineWidth = 3.4;
  paint.stroke(outline);
  return shirt;
}

function clothingButton(item) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'clothing-item';
  button.dataset.item = item.id;
  button.dataset.tone = item.tone;
  button.setAttribute('aria-pressed', 'false');
  button.style.setProperty('--art-width', `${item.width}px`);

  const image = document.createElement('span');
  const label = document.createElement('span');
  const check = document.createElement('span');
  image.className = 'item-art';
  image.append(sprite(item.id));
  label.textContent = item.name;
  check.className = 'item-check';
  check.setAttribute('aria-hidden', 'true');
  check.append(icon('check'));
  button.append(image, label, check);
  return button;
}

const tiles = new Map(items.map(item => [item.id, clothingButton(item)]));
grid.append(...tiles.values());

function renderOutfit(...changedSlots) {
  const character = characters[selectedCharacter];
  const { outfit, offset: [dx, dy] } = character;
  const [, , width, height] = art[selectedCharacter];
  const sleevePosition = outfit.top?.sleeves;
  const cutout = sleevePosition ? character.bareArm : undefined;
  avatar.replaceChildren(stageSprite(selectedCharacter, [...character.start, width, height], { cutout }));
  stage.dataset.character = selectedCharacter;

  if (sleevePosition) {
    const handWidth = 35;
    avatar.append(
      stageSprite(`${selectedCharacter}HandLeft`, [sleevePosition + dx, 279 + dy, handWidth, 42]),
      stageSprite(`${selectedCharacter}HandRight`, [avatarSize[0] - sleevePosition - handWidth + dx, 279 + dy, handWidth, 42]),
    );
  }

  for (const slot of layers) {
    const item = outfit[slot];
    if (!item) continue;

    const worn = changedSlots.includes(slot);
    if (item.id === 'shirt') {
      avatar.append(fittedShirt(character.shirt, worn));
      continue;
    }

    const [x, y, w, h] = item.fit;
    avatar.append(stageSprite(item.piece || item.id, [x + dx, y + dy, w, h], { worn }));
    if (item.piece) {
      avatar.append(stageSprite(item.piece, [avatarSize[0] - x - w + dx, y + dy, w, h], { worn, mirrored: true }));
    }
  }

  const names = layers.filter(slot => outfit[slot]).map(slot => outfit[slot].name);
  avatar.setAttribute('aria-label', names.length ? `${character.name} dressed in ${names.join(', ')}` : `${character.name} ready to get dressed`);
  characterButtons.forEach(button => button.setAttribute('aria-pressed', button.dataset.character === selectedCharacter));
  for (const item of items) tiles.get(item.id).setAttribute('aria-pressed', outfit[item.slot]?.id === item.id);

  let progress = 0;
  for (const indicator of progressSlots) {
    const equipped = Boolean(outfit[indicator.dataset.essential]);
    indicator.classList.toggle('is-filled', equipped);
    indicator.setAttribute('aria-label', `${indicator.textContent} ${equipped ? 'on' : 'needed'}`);
    indicator.querySelector('use').setAttribute('href', equipped ? '#icon-check' : indicator.dataset.icon);
    progress += Number(equipped);
  }
  progressCount.textContent = `${progress} of ${progressSlots.length}`;
}

function tryOn(item, toggle) {
  const { name, outfit } = characters[selectedCharacter];
  if (toggle && outfit[item.slot] === item) {
    delete outfit[item.slot];
    announcement.textContent = `${item.name} removed from ${name}.`;
  } else {
    outfit[item.slot] = item;
    announcement.textContent = `${item.name} added to ${name}’s outfit.`;
  }
  renderOutfit(item.slot);
}

function randomizeOutfit() {
  const character = characters[selectedCharacter];
  const outfit = {};

  for (const slot of layers) {
    if (!Object.hasOwn(essentials, slot) && Math.random() < 0.5) continue;

    const options = items.filter(item => item.slot === slot);
    const choices = options.length > 1 ? options.filter(item => item !== character.outfit[slot]) : options;
    outfit[slot] = choices[Math.floor(Math.random() * choices.length)];
  }

  character.outfit = outfit;
  renderOutfit(...layers);
  announcement.textContent = `New outfit for ${character.name}!`;
}

function setFilter(category) {
  for (const item of items) tiles.get(item.id).hidden = category !== 'all' && item.category !== category;
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === category));
}

function itemAt(target) {
  const id = target.closest('.clothing-item')?.dataset.item;
  return items.find(item => item.id === id);
}

function showDialog(title, message, image, action, offerWriting = false) {
  dialogTitle.textContent = title;
  dialogMessage.replaceChildren(message);
  dialogIcon.setAttribute('href', `#icon-${image}`);
  dialogAction.textContent = action;
  dialogWriting.hidden = !offerWriting;
  dialog.showModal();
}

function showHelp() {
  const instructions = document.createElement('ol');
  for (const step of [
    'Choose Milo or Luna in the fitting room.',
    'Drag a garment onto the character. You can also tap it or select it with the keyboard.',
    'Add a top, bottoms, and shoes, then press Finish outfit. Socks and a cap are extras.',
    'Try Random outfit for a surprise, then write about what your character is wearing.',
  ]) {
    const line = document.createElement('li');
    line.textContent = step;
    instructions.append(line);
  }
  showDialog('How to play', instructions, 'hanger', 'Let’s play');
}

function finishOutfit() {
  const { name, outfit } = characters[selectedCharacter];
  const missing = Object.entries(essentials).filter(([slot]) => !outfit[slot]).map(([, label]) => label);
  if (missing.length) {
    const message = document.createElement('p');
    const list = new Intl.ListFormat('en', { type: 'conjunction' }).format(missing);
    message.textContent = `Add ${list} to finish ${name}’s outfit.`;
    showDialog('Still getting dressed', message, 'hanger', 'Back to the wardrobe');
    return;
  }

  const message = document.createElement('div');
  const line = document.createElement('p');
  const outfitList = document.createElement('ul');
  line.textContent = `${name} is ready to go! Here’s what you picked.`;
  outfitList.className = 'outfit-list';
  for (const item of items.filter(garment => outfit[garment.slot] === garment)) {
    const label = document.createElement('li');
    label.textContent = item.name;
    outfitList.append(label);
  }
  message.append(line, outfitList);
  showDialog('Outfit complete!', message, 'sparkles', 'Keep styling', true);
}

function overStage(x, y) {
  const box = stage.getBoundingClientRect();
  return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
}

function trackDrag() {
  if (!drag?.ghost) return;
  const edge = 48;
  if (drag.y < edge) window.scrollBy(0, -10);
  if (drag.y > window.innerHeight - edge) window.scrollBy(0, 10);
  stage.classList.toggle('is-drop-ready', overStage(drag.x, drag.y));
  drag.frame = requestAnimationFrame(trackDrag);
}

function moveDrag(event) {
  if (drag?.pointer !== event.pointerId) return;
  if (!drag.ghost) {
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 8) return;
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.style.setProperty('--art-width', `${drag.item.width}px`);
    ghost.append(sprite(drag.item.id));
    document.body.append(ghost);
    document.body.classList.add('is-dragging');
    drag.tile.classList.add('is-dragging');
    drag.tile.setPointerCapture(event.pointerId);
    drag.ghost = ghost;
    drag.frame = requestAnimationFrame(trackDrag);
  }
  drag.x = event.clientX;
  drag.y = event.clientY;
  drag.ghost.style.left = `${drag.x}px`;
  drag.ghost.style.top = `${drag.y}px`;
}

function endDrag(event) {
  if (drag?.pointer !== event.pointerId) return;
  if (drag.ghost) {
    suppressPointerClick = true;
    if (event.type === 'pointerup' && overStage(event.clientX, event.clientY)) tryOn(drag.item, false);
    drag.ghost.remove();
    cancelAnimationFrame(drag.frame);
    drag.tile.classList.remove('is-dragging');
    document.body.classList.remove('is-dragging');
    stage.classList.remove('is-drop-ready');
  } else if (event.type === 'pointerup' && event.pointerType === 'touch' && drag.tile.contains(event.target)) {
    // A touch tap can follow a drag before the browser resumes dispatching click events.
    suppressPointerClick = true;
    tryOn(drag.item, true);
  }
  drag = null;
}

grid.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressPointerClick = false;
  const item = itemAt(event.target);
  if (!item || (event.pointerType === 'touch' && !event.target.closest('.item-art'))) return;
  drag = { pointer: event.pointerId, item, tile: tiles.get(item.id), x: event.clientX, y: event.clientY };
});
window.addEventListener('pointermove', moveDrag);
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);
window.addEventListener('lostpointercapture', event => {
  if (event.target === drag?.tile) endDrag(event);
});
grid.addEventListener('click', event => {
  if (suppressPointerClick && event.detail) return;
  const item = itemAt(event.target);
  if (item) tryOn(item, true);
});

for (const button of characterButtons) {
  button.addEventListener('click', () => {
    selectedCharacter = button.dataset.character;
    renderOutfit();
    announcement.textContent = `${characters[selectedCharacter].name} selected.`;
  });
}
for (const button of filters) button.addEventListener('click', () => setFilter(button.dataset.filter));
document.querySelector('#reset-button').addEventListener('click', () => {
  const character = characters[selectedCharacter];
  character.outfit = {};
  setFilter('all');
  renderOutfit();
  announcement.textContent = `${character.name}’s outfit cleared.`;
});
document.querySelector('#help-button').addEventListener('click', showHelp);
document.querySelector('#finish-button').addEventListener('click', finishOutfit);
document.querySelector('#random-button').addEventListener('click', randomizeOutfit);
dialogWriting.addEventListener('click', () => {
  dialog.close();
  writing.focus();
});

progressSlots.forEach(indicator => { indicator.dataset.icon = indicator.querySelector('use').getAttribute('href'); });
renderOutfit();
