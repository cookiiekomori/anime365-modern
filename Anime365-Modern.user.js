// ==UserScript==
// @name         Anime365 Modern Companion
// @namespace    https://github.com/cookiiekomori
// @version      2.0.7
// @updateURL    https://raw.githubusercontent.com/cookiiekomori/anime365-modern/main/Anime365-Modern.user.js
// @downloadURL  https://raw.githubusercontent.com/cookiiekomori/anime365-modern/main/Anime365-Modern.user.js
// @description  Навигация, пропуск опенинга и переход к следующей серии.
// @match        https://smotret-anime.com/*
// @match        https://smotret-anime.org/*
// @match        https://smotret-anime.online/*
// @match        https://smotret-anime.net/*
// @match        https://smotret-anime.app/*
// @match        https://smotret-anime.co/*
// @match        https://smotretanime.ru/*
// @match        https://anime365.ru/*
// @match        https://anime-365.ru/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(() => {
  'use strict';
  const TIMES = [60,70,80,90,100,110,120,130,140,150];
  const KEY = 'anime365_skip_index'; // preserve the user's existing setting
  const CONTROLS = 'a365-control-overlay';
  const SEL = '.m-select-sibling-episode a[href]';
  let index = 0;
  try {
    const n = Number.parseInt(localStorage.getItem(KEY) ?? '0', 10);
    if (Number.isFinite(n)) index = Math.max(0, Math.min(n, TIMES.length - 1));
  } catch {}
  const fmt = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  function element(tag, props = {}, text = '') {
    const el = document.createElement(tag);
    Object.assign(el, props);
    if (text) el.textContent = text;
    return el;
  }


  const LOCAL_WALLPAPER = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1920\" height=\"1080\" viewBox=\"0 0 1920 1080\"><defs>\n<linearGradient id=\"sky\" x2=\"0\" y2=\"1\"><stop stop-color=\"#11121e\"/><stop offset=\".50\" stop-color=\"#25243c\"/><stop offset=\"1\" stop-color=\"#47395b\"/></linearGradient>\n<radialGradient id=\"light\"><stop stop-color=\"#b79ce3\" stop-opacity=\".21\"/><stop offset=\"1\" stop-color=\"#7b67af\" stop-opacity=\"0\"/></radialGradient>\n<linearGradient id=\"water\" x2=\"0\" y2=\"1\"><stop stop-color=\"#29263d\"/><stop offset=\"1\" stop-color=\"#10121b\"/></linearGradient>\n<linearGradient id=\"fade\" x2=\"0\" y2=\"1\"><stop stop-color=\"#11121e\" stop-opacity=\".1\"/><stop offset=\"1\" stop-color=\"#11121a\" stop-opacity=\".7\"/></linearGradient>\n</defs><rect width=\"1920\" height=\"1080\" fill=\"url(#sky)\"/><ellipse cx=\"1450\" cy=\"430\" rx=\"520\" ry=\"420\" fill=\"url(#light)\"/><circle cx=\"1450\" cy=\"260\" r=\"96\" fill=\"#c2ace9\" opacity=\".23\"/><circle cx=\"1482\" cy=\"237\" r=\"96\" fill=\"#222039\" opacity=\".52\"/><circle cx=\"1385\" cy=\"224\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.21\"/><circle cx=\"396\" cy=\"340\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.31\"/><circle cx=\"1357\" cy=\"362\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.13\"/><circle cx=\"1561\" cy=\"131\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.13\"/><circle cx=\"1784\" cy=\"385\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.16\"/><circle cx=\"682\" cy=\"458\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.32\"/><circle cx=\"443\" cy=\"461\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.40\"/><circle cx=\"1610\" cy=\"243\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.12\"/><circle cx=\"1321\" cy=\"249\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.20\"/><circle cx=\"1625\" cy=\"475\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.34\"/><circle cx=\"1570\" cy=\"155\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.12\"/><circle cx=\"731\" cy=\"572\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.41\"/><circle cx=\"1553\" cy=\"519\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.40\"/><circle cx=\"64\" cy=\"263\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.43\"/><circle cx=\"354\" cy=\"389\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.19\"/><circle cx=\"554\" cy=\"308\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.25\"/><circle cx=\"339\" cy=\"252\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.28\"/><circle cx=\"483\" cy=\"281\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.20\"/><circle cx=\"1552\" cy=\"126\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.24\"/><circle cx=\"399\" cy=\"545\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.17\"/><circle cx=\"984\" cy=\"192\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.44\"/><circle cx=\"1650\" cy=\"449\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.18\"/><circle cx=\"1334\" cy=\"316\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.24\"/><circle cx=\"1081\" cy=\"191\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.27\"/><circle cx=\"404\" cy=\"437\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.32\"/><circle cx=\"736\" cy=\"550\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.15\"/><circle cx=\"962\" cy=\"294\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.20\"/><circle cx=\"558\" cy=\"398\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.35\"/><circle cx=\"1112\" cy=\"416\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.13\"/><circle cx=\"865\" cy=\"458\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.13\"/><circle cx=\"1089\" cy=\"443\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.23\"/><circle cx=\"1108\" cy=\"325\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.21\"/><circle cx=\"1855\" cy=\"412\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.13\"/><circle cx=\"519\" cy=\"137\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.39\"/><circle cx=\"329\" cy=\"266\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.25\"/><circle cx=\"868\" cy=\"266\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.27\"/><circle cx=\"438\" cy=\"448\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.26\"/><circle cx=\"1032\" cy=\"491\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.31\"/><circle cx=\"1193\" cy=\"246\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.37\"/><circle cx=\"286\" cy=\"545\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.25\"/><circle cx=\"154\" cy=\"346\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.42\"/><circle cx=\"787\" cy=\"555\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.43\"/><circle cx=\"1619\" cy=\"416\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.39\"/><circle cx=\"1875\" cy=\"346\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.41\"/><circle cx=\"250\" cy=\"305\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.24\"/><circle cx=\"382\" cy=\"230\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.43\"/><circle cx=\"1419\" cy=\"565\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.34\"/><circle cx=\"317\" cy=\"564\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.34\"/><circle cx=\"908\" cy=\"316\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.22\"/><circle cx=\"873\" cy=\"498\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.21\"/><circle cx=\"29\" cy=\"437\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.26\"/><circle cx=\"202\" cy=\"498\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.14\"/><circle cx=\"437\" cy=\"556\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.34\"/><circle cx=\"1726\" cy=\"240\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.14\"/><circle cx=\"923\" cy=\"279\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.25\"/><circle cx=\"951\" cy=\"138\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.18\"/><circle cx=\"1035\" cy=\"557\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.36\"/><circle cx=\"1339\" cy=\"341\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.22\"/><circle cx=\"1536\" cy=\"262\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.34\"/><circle cx=\"73\" cy=\"415\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.33\"/><circle cx=\"417\" cy=\"362\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.26\"/><circle cx=\"640\" cy=\"285\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.19\"/><circle cx=\"538\" cy=\"408\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.40\"/><circle cx=\"279\" cy=\"212\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.28\"/><circle cx=\"173\" cy=\"456\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.31\"/><circle cx=\"1094\" cy=\"238\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.15\"/><circle cx=\"280\" cy=\"496\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.29\"/><circle cx=\"1238\" cy=\"566\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.35\"/><circle cx=\"94\" cy=\"231\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.26\"/><circle cx=\"25\" cy=\"283\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.22\"/><circle cx=\"397\" cy=\"559\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.42\"/><circle cx=\"615\" cy=\"177\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.43\"/><circle cx=\"415\" cy=\"445\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.30\"/><circle cx=\"1766\" cy=\"189\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.36\"/><circle cx=\"285\" cy=\"462\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.44\"/><circle cx=\"1282\" cy=\"147\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.41\"/><circle cx=\"497\" cy=\"301\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.38\"/><circle cx=\"48\" cy=\"287\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.43\"/><circle cx=\"1443\" cy=\"110\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.35\"/><circle cx=\"1787\" cy=\"559\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.42\"/><circle cx=\"448\" cy=\"154\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.29\"/><circle cx=\"764\" cy=\"427\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.45\"/><circle cx=\"918\" cy=\"212\" r=\"1.05\" fill=\"#b9accd\" opacity=\"0.34\"/><circle cx=\"484\" cy=\"433\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.17\"/><circle cx=\"1808\" cy=\"211\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.43\"/><circle cx=\"1604\" cy=\"110\" r=\"0.65\" fill=\"#b9accd\" opacity=\"0.39\"/><circle cx=\"1771\" cy=\"175\" r=\"0.85\" fill=\"#b9accd\" opacity=\"0.20\"/><circle cx=\"122\" cy=\"94\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.29\"/><circle cx=\"1064\" cy=\"285\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.19\"/><circle cx=\"136\" cy=\"207\" r=\"1.4\" fill=\"#b9accd\" opacity=\"0.13\"/><path d=\"M0 680L185 550 318 612 465 500 630 602 805 505 968 629 1112 520 1260 619 1470 478 1640 584 1790 516 1920 608V805H0Z\" fill=\"#29283d\" opacity=\".78\"/><path d=\"M0 744L190 650 365 720 532 631 720 712 930 665 1055 724 1275 621 1490 708 1725 645 1920 712V820H0Z\" fill=\"#202032\"/><rect x=\"0\" y=\"637\" width=\"64\" height=\"133\" fill=\"#242435\"/><rect x=\"21\" y=\"626\" width=\"21\" height=\"12\" fill=\"#242435\"/><rect x=\"9\" y=\"689\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"23\" y=\"670\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"37\" y=\"670\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"51\" y=\"708\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.20\"/><rect x=\"51\" y=\"727\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.10\"/><rect x=\"69\" y=\"629\" width=\"65\" height=\"141\" fill=\"#242435\"/><rect x=\"90\" y=\"618\" width=\"21\" height=\"12\" fill=\"#242435\"/><rect x=\"78\" y=\"700\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"92\" y=\"681\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"92\" y=\"757\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"106\" y=\"662\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"106\" y=\"719\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"106\" y=\"738\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"120\" y=\"643\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"120\" y=\"700\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"120\" y=\"757\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"140\" y=\"686\" width=\"38\" height=\"84\" fill=\"#242435\"/><rect x=\"149\" y=\"700\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"149\" y=\"738\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"163\" y=\"757\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"184\" y=\"626\" width=\"48\" height=\"144\" fill=\"#242435\"/><rect x=\"193\" y=\"659\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"193\" y=\"716\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"193\" y=\"735\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.20\"/><rect x=\"207\" y=\"716\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"207\" y=\"735\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"234\" y=\"699\" width=\"74\" height=\"71\" fill=\"#242435\"/><rect x=\"285\" y=\"732\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"285\" y=\"751\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"299\" y=\"751\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"313\" y=\"701\" width=\"42\" height=\"69\" fill=\"#242435\"/><rect x=\"322\" y=\"715\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"322\" y=\"753\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.25\"/><rect x=\"357\" y=\"711\" width=\"68\" height=\"59\" fill=\"#242435\"/><rect x=\"366\" y=\"744\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"427\" y=\"708\" width=\"70\" height=\"62\" fill=\"#242435\"/><rect x=\"436\" y=\"722\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"450\" y=\"741\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.25\"/><rect x=\"464\" y=\"722\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"478\" y=\"722\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"478\" y=\"760\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"503\" y=\"634\" width=\"64\" height=\"136\" fill=\"#242435\"/><rect x=\"526\" y=\"667\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"526\" y=\"705\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"526\" y=\"743\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"540\" y=\"667\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.16\"/><rect x=\"554\" y=\"705\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"554\" y=\"724\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"554\" y=\"762\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"572\" y=\"625\" width=\"70\" height=\"145\" fill=\"#242435\"/><rect x=\"581\" y=\"734\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"595\" y=\"715\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"609\" y=\"677\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.25\"/><rect x=\"609\" y=\"696\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"623\" y=\"677\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"623\" y=\"696\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"623\" y=\"753\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"644\" y=\"710\" width=\"67\" height=\"60\" fill=\"#242435\"/><rect x=\"653\" y=\"724\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"714\" y=\"710\" width=\"81\" height=\"60\" fill=\"#242435\"/><rect x=\"723\" y=\"724\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"737\" y=\"762\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"779\" y=\"762\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"800\" y=\"668\" width=\"58\" height=\"102\" fill=\"#242435\"/><rect x=\"809\" y=\"701\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"809\" y=\"720\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"823\" y=\"758\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.16\"/><rect x=\"837\" y=\"739\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"860\" y=\"708\" width=\"65\" height=\"62\" fill=\"#242435\"/><rect x=\"881\" y=\"697\" width=\"21\" height=\"12\" fill=\"#242435\"/><rect x=\"869\" y=\"722\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"883\" y=\"760\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"897\" y=\"741\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"928\" y=\"638\" width=\"73\" height=\"132\" fill=\"#242435\"/><rect x=\"937\" y=\"652\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"951\" y=\"690\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"951\" y=\"709\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"965\" y=\"652\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"965\" y=\"747\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.20\"/><rect x=\"979\" y=\"671\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"979\" y=\"690\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"979\" y=\"747\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1005\" y=\"725\" width=\"73\" height=\"45\" fill=\"#242435\"/><rect x=\"1029\" y=\"714\" width=\"24\" height=\"12\" fill=\"#242435\"/><rect x=\"1028\" y=\"739\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.16\"/><rect x=\"1042\" y=\"758\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"1080\" y=\"680\" width=\"77\" height=\"90\" fill=\"#242435\"/><rect x=\"1103\" y=\"751\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.16\"/><rect x=\"1117\" y=\"694\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"1117\" y=\"713\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"1117\" y=\"751\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1145\" y=\"713\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"1160\" y=\"632\" width=\"49\" height=\"138\" fill=\"#242435\"/><rect x=\"1169\" y=\"722\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"1169\" y=\"741\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1183\" y=\"741\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.20\"/><rect x=\"1183\" y=\"760\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1197\" y=\"665\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1197\" y=\"703\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1212\" y=\"705\" width=\"58\" height=\"65\" fill=\"#242435\"/><rect x=\"1273\" y=\"657\" width=\"37\" height=\"113\" fill=\"#242435\"/><rect x=\"1282\" y=\"671\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"1315\" y=\"658\" width=\"61\" height=\"112\" fill=\"#242435\"/><rect x=\"1338\" y=\"710\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1338\" y=\"729\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"1338\" y=\"748\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1352\" y=\"691\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1352\" y=\"710\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.16\"/><rect x=\"1366\" y=\"672\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.18\"/><rect x=\"1366\" y=\"691\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.18\"/><rect x=\"1380\" y=\"644\" width=\"47\" height=\"126\" fill=\"#242435\"/><rect x=\"1403\" y=\"677\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"1403\" y=\"715\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"1403\" y=\"753\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"1417\" y=\"677\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1432\" y=\"647\" width=\"67\" height=\"123\" fill=\"#242435\"/><rect x=\"1441\" y=\"699\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"1441\" y=\"737\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"1441\" y=\"756\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"1483\" y=\"661\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"1483\" y=\"680\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1483\" y=\"737\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1505\" y=\"634\" width=\"78\" height=\"136\" fill=\"#242435\"/><rect x=\"1531\" y=\"623\" width=\"26\" height=\"12\" fill=\"#242435\"/><rect x=\"1514\" y=\"686\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1528\" y=\"724\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"1542\" y=\"648\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"1556\" y=\"686\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"1570\" y=\"667\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1570\" y=\"686\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"1587\" y=\"637\" width=\"83\" height=\"133\" fill=\"#242435\"/><rect x=\"1614\" y=\"626\" width=\"27\" height=\"12\" fill=\"#242435\"/><rect x=\"1624\" y=\"727\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"1624\" y=\"746\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"1652\" y=\"670\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1652\" y=\"708\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"1677\" y=\"700\" width=\"40\" height=\"70\" fill=\"#242435\"/><rect x=\"1700\" y=\"714\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"1719\" y=\"701\" width=\"52\" height=\"69\" fill=\"#242435\"/><rect x=\"1728\" y=\"715\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"1742\" y=\"734\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"1742\" y=\"753\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"1777\" y=\"657\" width=\"41\" height=\"113\" fill=\"#242435\"/><rect x=\"1790\" y=\"646\" width=\"13\" height=\"12\" fill=\"#242435\"/><rect x=\"1786\" y=\"709\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1786\" y=\"728\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"1800\" y=\"690\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1800\" y=\"709\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1800\" y=\"747\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"1825\" y=\"725\" width=\"53\" height=\"45\" fill=\"#242435\"/><rect x=\"1848\" y=\"758\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"1883\" y=\"682\" width=\"60\" height=\"88\" fill=\"#242435\"/><rect x=\"1906\" y=\"734\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1920\" y=\"715\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"0\" y=\"706\" width=\"74\" height=\"90\" fill=\"#181b29\"/><rect x=\"78\" y=\"624\" width=\"72\" height=\"172\" fill=\"#181b29\"/><rect x=\"87\" y=\"771\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"101\" y=\"695\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"101\" y=\"714\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"115\" y=\"695\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"115\" y=\"714\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"115\" y=\"752\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"152\" y=\"715\" width=\"31\" height=\"81\" fill=\"#181b29\"/><rect x=\"161\" y=\"786\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"186\" y=\"688\" width=\"49\" height=\"108\" fill=\"#181b29\"/><rect x=\"202\" y=\"677\" width=\"16\" height=\"12\" fill=\"#181b29\"/><rect x=\"209\" y=\"702\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.25\"/><rect x=\"223\" y=\"702\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"237\" y=\"622\" width=\"52\" height=\"174\" fill=\"#181b29\"/><rect x=\"254\" y=\"611\" width=\"17\" height=\"12\" fill=\"#181b29\"/><rect x=\"246\" y=\"693\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"246\" y=\"750\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"260\" y=\"636\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"260\" y=\"788\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"274\" y=\"674\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"294\" y=\"684\" width=\"53\" height=\"112\" fill=\"#181b29\"/><rect x=\"317\" y=\"698\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"331\" y=\"717\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"331\" y=\"736\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"331\" y=\"755\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"351\" y=\"608\" width=\"62\" height=\"188\" fill=\"#181b29\"/><rect x=\"360\" y=\"736\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"374\" y=\"736\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.25\"/><rect x=\"388\" y=\"622\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"388\" y=\"660\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"388\" y=\"736\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"402\" y=\"622\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.20\"/><rect x=\"402\" y=\"641\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"402\" y=\"679\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"415\" y=\"669\" width=\"55\" height=\"127\" fill=\"#181b29\"/><rect x=\"424\" y=\"683\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"424\" y=\"759\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.18\"/><rect x=\"452\" y=\"759\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"476\" y=\"676\" width=\"48\" height=\"120\" fill=\"#181b29\"/><rect x=\"492\" y=\"665\" width=\"16\" height=\"12\" fill=\"#181b29\"/><rect x=\"499\" y=\"728\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.10\"/><rect x=\"499\" y=\"785\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"513\" y=\"709\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"530\" y=\"720\" width=\"65\" height=\"76\" fill=\"#181b29\"/><rect x=\"553\" y=\"734\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"567\" y=\"753\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"567\" y=\"772\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"581\" y=\"772\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"601\" y=\"609\" width=\"39\" height=\"187\" fill=\"#181b29\"/><rect x=\"610\" y=\"623\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"610\" y=\"642\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"610\" y=\"737\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"624\" y=\"680\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"646\" y=\"689\" width=\"61\" height=\"107\" fill=\"#181b29\"/><rect x=\"683\" y=\"722\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"683\" y=\"741\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.10\"/><rect x=\"713\" y=\"732\" width=\"65\" height=\"64\" fill=\"#181b29\"/><rect x=\"734\" y=\"721\" width=\"21\" height=\"12\" fill=\"#181b29\"/><rect x=\"764\" y=\"765\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"784\" y=\"599\" width=\"75\" height=\"197\" fill=\"#181b29\"/><rect x=\"809\" y=\"588\" width=\"25\" height=\"12\" fill=\"#181b29\"/><rect x=\"807\" y=\"765\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"807\" y=\"784\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"835\" y=\"746\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"849\" y=\"651\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"849\" y=\"746\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"861\" y=\"752\" width=\"41\" height=\"44\" fill=\"#181b29\"/><rect x=\"874\" y=\"741\" width=\"13\" height=\"12\" fill=\"#181b29\"/><rect x=\"905\" y=\"667\" width=\"78\" height=\"129\" fill=\"#181b29\"/><rect x=\"931\" y=\"656\" width=\"26\" height=\"12\" fill=\"#181b29\"/><rect x=\"914\" y=\"719\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"928\" y=\"776\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"942\" y=\"738\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"942\" y=\"757\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"970\" y=\"738\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"970\" y=\"757\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"970\" y=\"776\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"987\" y=\"671\" width=\"82\" height=\"125\" fill=\"#181b29\"/><rect x=\"1014\" y=\"660\" width=\"27\" height=\"12\" fill=\"#181b29\"/><rect x=\"996\" y=\"742\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.28\"/><rect x=\"996\" y=\"780\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"1010\" y=\"704\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.18\"/><rect x=\"1024\" y=\"704\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1024\" y=\"761\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"1038\" y=\"685\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1075\" y=\"669\" width=\"47\" height=\"127\" fill=\"#181b29\"/><rect x=\"1084\" y=\"683\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.10\"/><rect x=\"1084\" y=\"778\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.20\"/><rect x=\"1127\" y=\"665\" width=\"36\" height=\"131\" fill=\"#181b29\"/><rect x=\"1139\" y=\"654\" width=\"12\" height=\"12\" fill=\"#181b29\"/><rect x=\"1136\" y=\"698\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"1136\" y=\"755\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.25\"/><rect x=\"1166\" y=\"638\" width=\"84\" height=\"158\" fill=\"#181b29\"/><rect x=\"1194\" y=\"627\" width=\"28\" height=\"12\" fill=\"#181b29\"/><rect x=\"1175\" y=\"671\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.25\"/><rect x=\"1175\" y=\"709\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.16\"/><rect x=\"1175\" y=\"728\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.16\"/><rect x=\"1175\" y=\"747\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1189\" y=\"785\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"1203\" y=\"652\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.18\"/><rect x=\"1203\" y=\"766\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.20\"/><rect x=\"1203\" y=\"785\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"1217\" y=\"709\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1231\" y=\"652\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1231\" y=\"728\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"1231\" y=\"785\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"1256\" y=\"643\" width=\"77\" height=\"153\" fill=\"#181b29\"/><rect x=\"1265\" y=\"714\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.10\"/><rect x=\"1265\" y=\"771\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1279\" y=\"771\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1293\" y=\"714\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"1293\" y=\"752\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.19\"/><rect x=\"1307\" y=\"752\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"1339\" y=\"739\" width=\"60\" height=\"57\" fill=\"#181b29\"/><rect x=\"1348\" y=\"753\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"1376\" y=\"753\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1390\" y=\"772\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1402\" y=\"674\" width=\"42\" height=\"122\" fill=\"#181b29\"/><rect x=\"1411\" y=\"707\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1425\" y=\"745\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"1448\" y=\"592\" width=\"77\" height=\"204\" fill=\"#181b29\"/><rect x=\"1457\" y=\"606\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.10\"/><rect x=\"1471\" y=\"606\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.29\"/><rect x=\"1471\" y=\"663\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.18\"/><rect x=\"1471\" y=\"739\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"1485\" y=\"644\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1485\" y=\"663\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1485\" y=\"720\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.10\"/><rect x=\"1485\" y=\"777\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"1499\" y=\"606\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"1499\" y=\"644\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.25\"/><rect x=\"1499\" y=\"663\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"1499\" y=\"777\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1530\" y=\"704\" width=\"42\" height=\"92\" fill=\"#181b29\"/><rect x=\"1539\" y=\"756\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"1553\" y=\"775\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.17\"/><rect x=\"1575\" y=\"739\" width=\"45\" height=\"57\" fill=\"#181b29\"/><rect x=\"1622\" y=\"678\" width=\"34\" height=\"118\" fill=\"#181b29\"/><rect x=\"1631\" y=\"730\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1645\" y=\"692\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1658\" y=\"657\" width=\"44\" height=\"139\" fill=\"#181b29\"/><rect x=\"1667\" y=\"747\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect x=\"1681\" y=\"709\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.27\"/><rect x=\"1681\" y=\"785\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"1708\" y=\"638\" width=\"44\" height=\"158\" fill=\"#181b29\"/><rect x=\"1717\" y=\"690\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"1717\" y=\"728\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1731\" y=\"690\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.11\"/><rect x=\"1731\" y=\"766\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.26\"/><rect x=\"1755\" y=\"688\" width=\"72\" height=\"108\" fill=\"#181b29\"/><rect x=\"1779\" y=\"677\" width=\"24\" height=\"12\" fill=\"#181b29\"/><rect x=\"1764\" y=\"702\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.22\"/><rect x=\"1778\" y=\"778\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.21\"/><rect x=\"1792\" y=\"721\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1806\" y=\"740\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.20\"/><rect x=\"1831\" y=\"690\" width=\"48\" height=\"106\" fill=\"#181b29\"/><rect x=\"1854\" y=\"742\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.13\"/><rect x=\"1885\" y=\"601\" width=\"52\" height=\"195\" fill=\"#181b29\"/><rect x=\"1908\" y=\"634\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.15\"/><rect x=\"1908\" y=\"691\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.23\"/><rect x=\"1908\" y=\"786\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.24\"/><rect x=\"1922\" y=\"710\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.12\"/><rect x=\"1922\" y=\"729\" width=\"3\" height=\"5\" rx=\".8\" fill=\"#b4a2d8\" opacity=\"0.14\"/><rect y=\"796\" width=\"1920\" height=\"284\" fill=\"url(#water)\"/><path d=\"M1887 995h52\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.094\"/><path d=\"M1394 836h31\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.087\"/><path d=\"M1289 847h33\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.088\"/><path d=\"M100 976h18\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.040\"/><path d=\"M1879 982h30\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.041\"/><path d=\"M772 1028h29\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.063\"/><path d=\"M1796 985h28\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.102\"/><path d=\"M1732 909h18\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.051\"/><path d=\"M1745 846h54\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.049\"/><path d=\"M1036 852h24\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.031\"/><path d=\"M1793 811h5\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.109\"/><path d=\"M909 863h43\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.060\"/><path d=\"M1320 1031h6\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.031\"/><path d=\"M438 1056h28\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.096\"/><path d=\"M742 989h22\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.070\"/><path d=\"M1671 997h15\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.073\"/><path d=\"M777 1076h17\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.097\"/><path d=\"M915 860h33\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.081\"/><path d=\"M195 973h38\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.057\"/><path d=\"M909 900h9\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.078\"/><path d=\"M721 849h40\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.083\"/><path d=\"M420 948h54\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.077\"/><path d=\"M6 824h31\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.043\"/><path d=\"M60 874h56\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.083\"/><path d=\"M674 1036h4\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.090\"/><path d=\"M1834 996h21\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.099\"/><path d=\"M566 1057h9\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.108\"/><path d=\"M359 830h55\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.098\"/><path d=\"M731 1009h51\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.059\"/><path d=\"M1232 910h16\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.027\"/><path d=\"M367 974h5\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.060\"/><path d=\"M535 861h13\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.031\"/><path d=\"M943 983h40\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.080\"/><path d=\"M279 1076h41\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.096\"/><path d=\"M1470 1074h22\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.077\"/><path d=\"M1421 810h16\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.103\"/><path d=\"M1428 960h8\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.040\"/><path d=\"M1031 814h15\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.097\"/><path d=\"M1145 953h15\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.036\"/><path d=\"M830 835h51\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.094\"/><path d=\"M1322 927h58\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.052\"/><path d=\"M8 1026h56\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.070\"/><path d=\"M1716 1015h44\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.037\"/><path d=\"M1713 896h9\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.067\"/><path d=\"M409 1044h42\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.072\"/><path d=\"M999 1013h38\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.065\"/><path d=\"M249 952h44\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.101\"/><path d=\"M375 838h37\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.101\"/><path d=\"M1265 817h47\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.083\"/><path d=\"M9 898h58\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.058\"/><path d=\"M916 923h38\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.091\"/><path d=\"M813 1014h47\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.073\"/><path d=\"M184 834h46\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.056\"/><path d=\"M644 886h44\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.075\"/><path d=\"M134 1038h19\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.028\"/><path d=\"M1334 913h35\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.074\"/><path d=\"M1019 924h57\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.028\"/><path d=\"M766 883h17\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.034\"/><path d=\"M753 1063h32\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.059\"/><path d=\"M1061 1030h21\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.100\"/><path d=\"M248 1064h21\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.080\"/><path d=\"M234 1007h8\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.100\"/><path d=\"M1677 921h58\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.066\"/><path d=\"M322 983h21\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.046\"/><path d=\"M810 860h29\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.032\"/><path d=\"M1046 833h36\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.061\"/><path d=\"M1586 891h32\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.025\"/><path d=\"M1147 912h55\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.069\"/><path d=\"M600 834h21\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.083\"/><path d=\"M1231 1037h13\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.054\"/><path d=\"M594 865h41\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.093\"/><path d=\"M335 925h34\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.096\"/><path d=\"M1709 1036h6\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.029\"/><path d=\"M326 1031h27\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.098\"/><path d=\"M253 962h24\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.052\"/><path d=\"M1436 866h20\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.101\"/><path d=\"M1402 839h13\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.105\"/><path d=\"M1026 1039h5\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.039\"/><path d=\"M222 919h25\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.042\"/><path d=\"M1847 943h22\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.040\"/><path d=\"M57 1055h37\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.043\"/><path d=\"M709 1030h30\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.042\"/><path d=\"M1160 920h51\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.061\"/><path d=\"M1723 816h34\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.064\"/><path d=\"M1793 980h23\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.062\"/><path d=\"M486 977h11\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.027\"/><path d=\"M1572 962h39\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.046\"/><path d=\"M482 1005h6\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.080\"/><path d=\"M1584 1049h26\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.060\"/><path d=\"M1167 1071h56\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.041\"/><path d=\"M401 969h24\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.030\"/><path d=\"M543 1017h37\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.072\"/><path d=\"M1694 897h54\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.058\"/><path d=\"M958 817h24\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.040\"/><path d=\"M1153 932h11\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.065\"/><path d=\"M404 894h8\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.065\"/><path d=\"M1338 846h10\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.086\"/><path d=\"M1423 881h34\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.090\"/><path d=\"M348 866h14\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.080\"/><path d=\"M292 928h19\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.093\"/><path d=\"M1416 1021h51\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.050\"/><path d=\"M252 949h35\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.060\"/><path d=\"M261 843h34\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.074\"/><path d=\"M1510 980h58\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.096\"/><path d=\"M1193 840h47\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.082\"/><path d=\"M1551 950h18\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.095\"/><path d=\"M1804 1045h22\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.056\"/><path d=\"M336 928h57\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.048\"/><path d=\"M1290 914h5\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.056\"/><path d=\"M568 956h54\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.064\"/><path d=\"M564 818h10\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.035\"/><path d=\"M333 945h15\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.107\"/><path d=\"M1686 934h17\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.095\"/><path d=\"M1799 995h39\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.076\"/><path d=\"M631 1017h26\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.078\"/><path d=\"M316 838h12\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.091\"/><path d=\"M947 1021h12\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.072\"/><path d=\"M1705 857h56\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.073\"/><path d=\"M1684 929h57\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.064\"/><path d=\"M607 902h49\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.078\"/><path d=\"M198 1065h48\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.086\"/><path d=\"M1199 866h57\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.074\"/><path d=\"M120 1030h58\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.073\"/><path d=\"M176 1041h8\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.051\"/><path d=\"M816 858h45\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.033\"/><path d=\"M895 976h24\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.043\"/><path d=\"M793 1076h32\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.074\"/><path d=\"M1486 953h26\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.042\"/><path d=\"M334 914h12\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.109\"/><path d=\"M1063 1064h49\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.101\"/><path d=\"M979 934h47\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.106\"/><path d=\"M650 1031h48\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.041\"/><path d=\"M1152 1065h14\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.066\"/><path d=\"M464 985h22\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.026\"/><path d=\"M1421 1070h18\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.065\"/><path d=\"M1065 977h23\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.054\"/><path d=\"M1116 983h57\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.100\"/><path d=\"M1183 1078h11\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.025\"/><path d=\"M390 931h5\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.086\"/><path d=\"M870 968h17\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.103\"/><path d=\"M380 927h23\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.075\"/><path d=\"M304 1064h33\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.105\"/><path d=\"M1304 973h4\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.100\"/><path d=\"M1587 840h36\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.096\"/><path d=\"M1389 818h50\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.097\"/><path d=\"M1698 1027h55\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.066\"/><path d=\"M670 982h17\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.047\"/><path d=\"M592 921h50\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.109\"/><path d=\"M1769 1050h23\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.069\"/><path d=\"M1019 951h33\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.080\"/><path d=\"M570 932h41\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.085\"/><path d=\"M201 810h34\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.051\"/><path d=\"M1383 903h53\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.030\"/><path d=\"M1888 1071h38\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.081\"/><path d=\"M1304 899h36\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.061\"/><path d=\"M779 998h38\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.062\"/><path d=\"M1072 1044h25\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.066\"/><path d=\"M842 1071h46\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.037\"/><path d=\"M1151 823h48\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.071\"/><path d=\"M923 918h7\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.039\"/><path d=\"M1708 1077h15\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.038\"/><path d=\"M214 986h29\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.026\"/><path d=\"M1796 807h26\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.050\"/><path d=\"M1221 870h10\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.083\"/><path d=\"M3 867h54\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.064\"/><path d=\"M61 973h22\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.106\"/><path d=\"M792 1058h44\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.025\"/><path d=\"M1142 876h9\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.063\"/><path d=\"M703 1024h54\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.033\"/><path d=\"M844 1030h13\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.027\"/><path d=\"M560 1014h49\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.056\"/><path d=\"M233 1058h56\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.072\"/><path d=\"M1634 851h45\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.048\"/><path d=\"M1246 1053h31\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.055\"/><path d=\"M388 994h22\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.030\"/><path d=\"M1296 854h28\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.093\"/><path d=\"M1610 898h29\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.094\"/><path d=\"M1569 866h36\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.052\"/><path d=\"M845 852h19\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.075\"/><path d=\"M1792 1013h27\" stroke=\"#b09cce\" stroke-width=\"0.5\" opacity=\"0.107\"/><path d=\"M634 975h16\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.065\"/><path d=\"M58 1020h16\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.095\"/><path d=\"M1407 928h56\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.108\"/><path d=\"M1491 943h29\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.088\"/><path d=\"M1493 818h27\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.098\"/><path d=\"M1775 932h42\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.110\"/><path d=\"M856 1015h11\" stroke=\"#b09cce\" stroke-width=\"1\" opacity=\"0.063\"/><path d=\"M967 820h14\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.025\"/><path d=\"M1415 920h27\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.108\"/><path d=\"M574 1075h7\" stroke=\"#b09cce\" stroke-width=\"1.5\" opacity=\"0.078\"/><rect width=\"1920\" height=\"1080\" fill=\"url(#fade)\"/></svg>";
  const LOCAL_LOGO = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 184 40\"><rect x=\"1\" y=\"4\" width=\"34\" height=\"32\" rx=\"8\" fill=\"#9885ff\"/><path d=\"M9 29L18 11 27 29H23L18 18 13 29Z\" fill=\"#181927\"/><path d=\"M17 25h11l-2 4H15Z\" fill=\"#f8f6ff\"/><text x=\"45\" y=\"28\" font-family=\"Arial,sans-serif\" font-size=\"24\" font-weight=\"700\" letter-spacing=\"-0.8\" fill=\"#f3f2f8\">Anime</text><text x=\"117\" y=\"28\" font-family=\"Arial,sans-serif\" font-size=\"24\" font-weight=\"700\" letter-spacing=\"-0.6\" fill=\"#9885ff\">365</text></svg>";
  function ensureLocalArt(nav) {
    if (!document.getElementById('a365-art-fix')) {
      const css = element('style',{id:'a365-art-fix'},`
        html { background-color: #11121a !important; }
        body.is-anime-site { background-color: transparent !important; isolation: isolate; }
        body.is-anime-site .full-background.a365-local-art { z-index: -1 !important; background-image: none !important; overflow: hidden; }
        .a365-local-art > svg { position:absolute; inset:0; width:100%; height:100%; display:block; pointer-events:none; }
        .a365-local-art::after { content:""; position:absolute; inset:0; background:linear-gradient(180deg,rgba(17,18,26,.36),rgba(17,18,26,.64) 80%); pointer-events:none; }
        body.is-anime-site nav #logo-container.a365-local-logo { background:none!important; display:flex; align-items:center; }
        .a365-local-logo > svg { display:block; width:100%; height:40px; pointer-events:none; }
        /* Native tables: keep all operations and status values readable in dark mode. */
        body.is-anime-site table { color:#f3f2f8 !important; border-color:#343647 !important; }
        body.is-anime-site table thead tr, body.is-anime-site .grid-view table.items thead th {
          background:#242637 !important; color:#f3f2f8 !important; border-color:#343647 !important;
        }
        body.is-anime-site table > tbody > tr:nth-child(odd),
        body.is-anime-site table.striped > tbody > tr:nth-child(odd),
        body.is-anime-site .grid-view table.items tbody tr.odd {
          background:#242637 !important; color:#f3f2f8 !important;
        }
        body.is-anime-site table > tbody > tr:nth-child(even),
        body.is-anime-site table.striped > tbody > tr:nth-child(even),
        body.is-anime-site .grid-view table.items tbody tr.even {
          background:#1b1d29 !important; color:#f3f2f8 !important;
        }
        body.is-anime-site table > tbody > tr > :is(td,th),
        body.is-anime-site .grid-view table.items tbody tr > td {
          background-color:transparent !important; border-color:#343647 !important;
        }
        body.is-anime-site table.highlight > tbody > tr:hover,
        body.is-anime-site .grid-view table.items tbody tr:hover { background:#303249 !important; }
        body.is-anime-site .grid-view table.items tbody tr.selected,
        body.is-anime-site table > tbody > tr.selected { background:#454061 !important; }
        body.is-anime-site .grid-view table.items th a { color:#b5a7ff !important; }

        /* Subscription cards and native menu states: preserve text, offers, and payment controls. */
        body.is-anime-site .support-subscription-page {
          --support-ink: #f3f2f8;
          --support-muted: #a4a4b8;
          --support-line: #343647;
          --support-soft: #242637;
        }
        body.is-anime-site .subscription-sale-offer,
        body.is-anime-site .subscription-sale-checkout {
          --sale-white: #1b1d29;
          --sale-black: #242637;
          --sale-muted: #a4a4b8;
          --sale-line: #343647;
          background-color: #1b1d29 !important;
          color: #f3f2f8 !important;
        }
        body.is-anime-site .support-subscription-offer,
        body.is-anime-site .subscription-sale-offer {
          border-radius:12px !important; border-color:#343647 !important;
        }
        body.is-anime-site .subscription-sale-offer .subscription-sale-poster {
          background: linear-gradient(145deg,#32294a,#242637) !important;
          color:#d5caff !important; box-shadow:inset -1px 0 #50446d !important;
        }
        body.is-anime-site .subscription-sale-offer .subscription-sale-poster :is(.subscription-sale-poster-note,.subscription-sale-deadline) {
          color:#c0bad2 !important;
        }
        body.is-anime-site .subscription-sale-offer--new-year .subscription-sale-poster::before { background:#9885ff !important; }
        body.is-anime-site .subscription-sale-offer .subscription-sale-selection {
          background:#1b1d29 !important;
        }
        body.is-anime-site .subscription-sale-duration { color:#b9b8cb !important; }
        body.is-anime-site .subscription-sale-price { color:#f3f2f8 !important; }
        body.is-anime-site .subscription-sale-future del {
          color:#a4a4b8 !important; text-decoration-color:#a4a4b8 !important;
        }
        body.is-anime-site .subscription-sale-offer .subscription-sale-plan .subscription-sale-saving {
          color:#9bdbb3 !important;
        }
        body.is-anime-site .subscription-sale-offer .subscription-sale-selection .subscription-sale-renewal {
          color:#a4a4b8 !important; border-color:#343647 !important;
        }
        body.is-anime-site .subscription-sale-compact {
          background:#1b1d29 !important; color:#f3f2f8 !important;
        }
        body.is-anime-site .subscription-sale-compact-title,
        body.is-anime-site .subscription-sale-compact-title--new-year {
          background:#50446d !important; color:#f3f2f8 !important; border-radius:5px !important;
        }
        body.is-anime-site .subscription-sale-compact-price del,
        body.is-anime-site .subscription-sale-banner .card-content .subscription-sale-invite {
          color:#a4a4b8 !important;
        }
        body.is-anime-site .subscription-sale-close { color:#b9b8cb !important; }
        body.is-anime-site .subscription-sale-close:hover,
        body.is-anime-site .subscription-sale-close:focus-visible { background:#343647 !important; color:white !important; }
        body.is-anime-site .support-subscription-status,
        body.is-anime-site .sale-invite {
          background:#242637 !important; border:1px solid #343647 !important; border-radius:10px !important;
          color:#a4a4b8 !important;
        }
        body.is-anime-site .support-subscription-status strong,
        body.is-anime-site .sale-invite h2,
        body.is-anime-site .card .card-content .sale-invite p { color:#f3f2f8 !important; }
        body.is-anime-site .card .card-content .sale-invite .sale-invite-note { color:#a4a4b8 !important; border-color:#343647 !important; }
        body.is-anime-site .support-subscription-page .support-subscription-header p { color:#a4a4b8 !important; }
        body.is-anime-site .support-subscription-faq summary,
        body.is-anime-site .subscription-sale-details summary { color:#b5a7ff !important; }
        body.is-anime-site nav .nav-wrapper > ul.right > li:hover,
        body.is-anime-site nav .nav-wrapper > ul.right > li.active,
        body.is-anime-site nav .nav-wrapper > ul.right > li > a:hover,
        body.is-anime-site nav .nav-wrapper > ul.right > li > a:focus-visible {
          background-color:#242637 !important; color:#f3f2f8 !important;
        }
        @media(min-width:1100px){
          .a365-modern body.is-anime-site nav .nav-wrapper > ul.right {
            height:var(--a365-header,64px) !important; align-items:center !important;
            line-height:normal !important; flex-shrink:0; gap:4px;
          }
          .a365-modern body.is-anime-site nav .nav-wrapper > ul.right > li {
            height:var(--a365-header,64px); display:flex; align-items:center; float:none;
          }
          .a365-modern body.is-anime-site nav .nav-wrapper > ul.right > li.a365-desktop-duplicate {
            display:none !important;
          }
          .a365-modern body.is-anime-site nav .nav-wrapper > ul.right > li > a {
            display:flex !important; flex-direction:row; align-items:center; justify-content:center;
            gap:8px; height:var(--a365-header,64px) !important; line-height:normal !important;
            padding:0 12px; white-space:nowrap; flex-shrink:0;
          }
          .a365-modern body.is-anime-site nav .nav-wrapper > ul.right > li > a .material-icons {
            float:none !important; display:inline-flex !important; align-items:center;
            height:auto !important; line-height:1 !important; margin:0 !important;
            font-size:20px; flex-shrink:0;
          }
        }

      `);
      document.head.append(css);
    }
    const parseSvg = source => new DOMParser().parseFromString(source,'image/svg+xml').documentElement;
    const bg = document.querySelector('.full-background');
    if (bg && !bg.querySelector('svg.a365-inline-wallpaper')) {
      const svg = document.importNode(parseSvg(LOCAL_WALLPAPER),true);
      svg.setAttribute('class','a365-inline-wallpaper');
      svg.setAttribute('preserveAspectRatio','xMidYMid slice');
      svg.setAttribute('aria-hidden','true');
      bg.classList.add('a365-local-art');bg.append(svg);
    }
    const logo = nav.querySelector('#logo-container');
    if (logo && !logo.querySelector('svg.a365-inline-logo')) {
      const svg=document.importNode(parseSvg(LOCAL_LOGO),true);
      svg.setAttribute('class','a365-inline-logo');svg.setAttribute('aria-hidden','true');
      logo.classList.add('a365-local-logo');logo.append(svg);
    }
  }

  function buildNavigation() {
    if (window !== window.top || !document.body?.classList.contains('is-anime-site')) return;
    const nav = document.querySelector('nav[role="navigation"] .nav-wrapper');
    const mobile = nav?.querySelector('#nav-mobile');
    if (!nav || !mobile) return;
    document.documentElement.classList.add('a365-modern');
    ensureLocalArt(nav);
    if (!nav.querySelector('.a365-search')) {
      const form = element('form', {className:'a365-search', action:'/catalog/search', method:'get', role:'search'});
      const input = element('input',{name:'q',placeholder:'Поиск аниме',type:'search',ariaLabel:'Поиск аниме'});
      const submit = element('button',{type:'submit',ariaLabel:'Найти'});
      submit.append(element('i',{className:'material-icons'},'search'));
      form.append(input,submit);
      nav.querySelector('#logo-container')?.after(form);
    }
    // The full title-search page uses the same class and its section also contains the results.
    // Hide only the redundant standalone search on the homepage; never hide a results section.
    const searchSection = document.querySelector('.m-catalog-search')?.closest('.section');
    const originalHome = location.pathname === '/' && !new URLSearchParams(location.search).has('q') &&
      searchSection && !searchSection.querySelector('.list-view, .m-catalog-item') ? searchSection : null;
    for (const section of document.querySelectorAll('.a365-home-search-original')) {
      if (section !== originalHome) section.classList.remove('a365-home-search-original');
    }
    originalHome?.classList.add('a365-home-search-original');

    let aside = document.querySelector('.a365-sidebar');
    if (!aside) {
      aside = element('aside',{className:'a365-sidebar',ariaLabel:'Основная навигация'});
      const root = element('nav',{className:'a365-sidebar-nav',ariaLabel:'Разделы Anime365'});
      // This is a new presentation of the site's native navigation, not invented URLs.
      for (const row of mobile.children) {
        const a = row.querySelector('a');
        if (row.querySelector('.divider')) {
          root.append(element('div',{className:'divider'}));
        } else if (a?.classList.contains('subheader')) {
          root.append(element('div',{className:'a365-nav-label'},a.textContent.trim()));
        } else if (a?.hasAttribute('href') && !a.href.endsWith('#')) {
          const clone = a.cloneNode(true);
          clone.removeAttribute('id');
          if (row.classList.contains('active')) clone.setAttribute('aria-current','page');
          root.append(clone);
        }
      }
      // Use a div rather than the site's global nav styles.
      const list = element('div',{className:'a365-sidebar-links'});
      list.append(...root.childNodes);
      aside.append(list);
      document.body.append(aside);
    }
    // Preserve account, notices, and any controls not duplicated in the sidebar.
    for (const li of nav.querySelectorAll('.right > li')) {
      const a = li.querySelector('a[href]');
      if (!a) continue;
      const path = new URL(a.href, location.href).pathname;
      li.classList.toggle('a365-desktop-duplicate',
        ['/', '/anime', '/moments/index', '/about'].includes(path));
    }
  }


  const ALLOWED = new Set(['smotret-anime.com','smotret-anime.org','smotret-anime.online','smotret-anime.net','smotret-anime.app','smotret-anime.co','smotretanime.ru','anime365.ru','anime-365.ru']);
  function allowedOrigin(origin) {
    try {const u=new URL(origin);return u.protocol==='https:' && ALLOWED.has(u.hostname);}catch{return false;}
  }
  function episodeKey(pathname) {
    const m=pathname.match(/^\/catalog\/([^/]+)\/([^/]+)(?:\/[^/]+)?\/?$/);
    return m && /-\d+$/.test(m[2]) ? [m[1],m[2]] : null;
  }
  function nativeNext(owner) {
    const current=new URL(owner.location.href), now=episodeKey(current.pathname);
    if(!now)return null;
    for(const a of owner.document.querySelectorAll(SEL)){
      if(a.querySelector('.material-icons.right')?.textContent.trim()!=='chevron_right')continue;
      if(a.classList.contains('disabled')||a.getAttribute('aria-disabled')==='true')continue;
      try{
        const url=new URL(a.href,current.href), target=episodeKey(url.pathname);
        if(url.origin===current.origin && target?.[0]===now[0] && target[1]!==now[1])return {owner,url,anchor:a};
      }catch{}
    }
    return null;
  }
  // Same-origin playback can read the hosting page's existing next link.
  function nextEpisode() {
    try {
      if(window.parent!==window&&window.parent.location.origin===location.origin)
        return nativeNext(window.parent);
      return window.parent===window ? nativeNext(window):null;
    } catch {return null;}
  }
  // The actual embed may be hosted on another official Anime365 mirror.
  // Limit messages to the site's detected videoFrame and official origins.
  const PROTO='Anime365ModernNext/v1';
  let remoteAvailable=false;
  let parentOrigin=null;
  try {const candidate=new URL(document.referrer).origin;if(allowedOrigin(candidate))parentOrigin=candidate;}catch{}
  function remoteRequest(action){
    if(window.parent===window || !parentOrigin)return;
    window.parent.postMessage({protocol:PROTO,action},parentOrigin);
  }
  window.addEventListener('message',event=>{
    const d=event.data;
    if(!d||d.protocol!==PROTO||!allowedOrigin(event.origin))return;
    if(window.parent===window){
      const host=document.getElementById('videoFrame');
      if(!host||host.contentWindow!==event.source)return;
      const next=nativeNext(window);
      if(d.action==='query')event.source.postMessage({protocol:PROTO,action:'available',value:!!next},event.origin);
      else if(d.action==='go'&&next)next.anchor.click();
    }else if(event.source===window.parent&&event.origin===parentOrigin&&d.action==='available'){
      remoteAvailable=d.value===true;
      if(state)state.next.hidden=!canNext();
    }
  });
  const canNext=()=>!!nextEpisode()||remoteAvailable;
  function goNext(){
    const target=nextEpisode();
    if(target)target.anchor.click();
    else if(remoteAvailable)remoteRequest('go');
  }

  let state = null;
  let queued = false;
  const overlayCss = `
    .a365-control-overlay {
      --a365-accent: #9885ff;
      position:absolute; inset:auto 14px max(50px, 6%) auto;
      z-index: 4; display:flex; flex-wrap:wrap; gap:8px;
      justify-content:flex-end; max-width:calc(100% - 28px);
      pointer-events:none; opacity:0;
      transition:opacity .18s ease; visibility:hidden;
    }
    .a365-control-overlay.a365-visible, .a365-control-overlay:focus-within {
      opacity:1; visibility:visible; pointer-events:auto;
    }
    /* Mirror native Video.js user-activity state instead of leaving custom buttons visible. */
    .video-js .vjs-control-bar { z-index: 6; }
    .video-js.vjs-user-active .a365-control-overlay,
    .video-js.vjs-paused .a365-control-overlay {
      opacity:1; visibility:visible; pointer-events:auto;
    }
    .video-js.vjs-playing.vjs-user-inactive .a365-control-overlay,
    .video-js:has(.vjs-menu-button-popup:hover) .a365-control-overlay,
    .video-js:has(.vjs-menu-button-popup.vjs-hover) .a365-control-overlay,
    .video-js:has(.vjs-menu.vjs-lock-show) .a365-control-overlay,
    .video-js:has(.vjs-menu-button[aria-expanded="true"]) .a365-control-overlay,
    .video-js:has(.vjs-menu-button-popup[aria-expanded="true"]) .a365-control-overlay,
    .video-js.vjs-error .a365-control-overlay {
      opacity:0 !important; visibility:hidden !important; pointer-events:none !important;
    }
    .a365-control-overlay button {
      appearance:none; border: 1px solid #ffffff27; border-radius:8px;
      min-height:32px; padding: 6px 10px; display:inline-flex; gap:8px;
      align-items:center; justify-content:center;
      color:#f3f2f8; background:#1b1d29eF; font:600 12px/1.1 "Segoe UI",system-ui,sans-serif;
      cursor:pointer; box-shadow:0 2px 6px #0006; white-space:nowrap;
    }
    .a365-control-overlay button:hover { background:#7662df; border-color:#9885ff; }
    .a365-control-overlay button:focus-visible { outline:2px solid #bcaeff; outline-offset:2px; }
    .a365-control-overlay button .a365-symbol { color:#b9abff; font-size:14px; }
    .a365-control-overlay button:hover .a365-symbol { color:white; }
    .a365-control-overlay button[hidden] { display:none !important; }
    .a365-player-toast { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); background:#1b1d29f5;
      color:#f3f2f8; border:1px solid #9885ff66; border-radius:12px; padding:14px 20px; font:600 14px "Segoe UI",system-ui,sans-serif;
      pointer-events:none; z-index:30; box-shadow:0 6px 24px #0007; text-align:center; }
    @media(max-width:520px){.a365-control-overlay{right:8px;bottom:45px;gap:6px}.a365-control-overlay button{font-size:11px;min-height:31px;padding:6px 9px}}
    @media(prefers-reduced-motion:reduce){.a365-control-overlay{transition:none}}
  `;

  function ensureStyles() {
    if (document.getElementById('a365-player-styles')) return;
    const css = element('style', {id:'a365-player-styles'}, overlayCss);
    document.head.append(css);
  }

  function findVideo() {
    const candidates = Array.from(document.querySelectorAll('video'));
    return candidates.find(v => v.closest('.video-js')) ??
      candidates.find(v => v.getBoundingClientRect().width > 20) ?? null;
  }
  function hostFor(video) {
    const full = document.fullscreenElement;
    if (full?.contains(video) && full !== video) {
      const player = video.closest('.video-js');
      return player && full.contains(player) ? player : full;
    }
    // A native fullscreen video alone cannot contain HTML overlays. Reattach normally
    // when it exits; Video.js container fullscreen is supported.
    return video.closest('.video-js') ?? video.parentElement;
  }
  function mount(video,host) {
    if (state) {
      state.abort.abort();
      clearTimeout(state.timer); clearTimeout(state.toastTimer);
      state.overlay.remove(); state.toast?.remove();
      if (state.positionChanged && state.host.style.position === 'relative') state.host.style.position = state.previousPosition;
    }
    if (!video || !host) {state = null; return;}
    ensureStyles();
    const abort = new AbortController();
    const opts = {signal:abort.signal};
    const previousPosition = host.style.position;
    const positionChanged = getComputedStyle(host).position === 'static';
    if(positionChanged) host.style.position = 'relative';

    const wrap = element('div',{className:CONTROLS});
    const skip = element('button',{type:'button'});
    const next = element('button',{type:'button',hidden:true});
    const skipTime = element('span',{},fmt(TIMES[index]));
    skip.append(element('span',{className:'a365-symbol'},'⏭'),element('span',{},'Пропустить'),skipTime);
    next.append(element('span',{className:'a365-symbol'},'▶│'),element('span',{},'Следующая серия'));
    skip.title = 'ЛКМ: пропустить; ПКМ: изменить длительность (60–150 сек.)';
    skip.setAttribute('aria-label', 'Пропустить опенинг');
    wrap.append(skip,next); host.append(wrap);
    const s = state = {video,host,abort,overlay:wrap,next,timer:0,toastTimer:0,toast:null,positionChanged,previousPosition};

    function refreshNext(){next.hidden = !canNext(); if(!nextEpisode()) remoteRequest('query');}
    function show(){
      if (state !== s) return;
      refreshNext();
      wrap.classList.add('a365-visible');
      clearTimeout(s.timer);
      // Video.js already owns the activity timer; CSS follows its active/inactive classes.
      // Keep a fallback for direct non-Video.js video elements.
      if (!host.classList.contains('video-js')) {
        s.timer = setTimeout(() => {
          if (state === s && !video.paused && !wrap.matches(':hover'))
            wrap.classList.remove('a365-visible');
        },2500);
      }
    }
    function toast(message){
      s.toast?.remove(); clearTimeout(s.toastTimer);
      s.toast = element('div',{className:'a365-player-toast',role:'status'},message);
      host.append(s.toast); s.toastTimer = setTimeout(() => {s.toast?.remove();s.toast=null;},1500);
    }
    skip.addEventListener('click',event=>{
      event.preventDefault(); event.stopPropagation();
      if (event.detail > 0) skip.blur();
      if (!Number.isFinite(video.currentTime)) return;
      const dest = Number.isFinite(video.duration) ? Math.min(video.currentTime+TIMES[index], video.duration) : video.currentTime+TIMES[index];
      try {video.currentTime = dest; toast('Пропуск '+fmt(TIMES[index]));} catch {toast('Перемотка недоступна');}
      show();
    },opts);
    skip.addEventListener('contextmenu',event=>{
      event.preventDefault(); event.stopPropagation();
      skip.blur();
      index=(index+1)%TIMES.length;
      try{localStorage.setItem(KEY,String(index));}catch{}
      skipTime.textContent=fmt(TIMES[index]);toast('Длительность: '+fmt(TIMES[index]));show();
    },opts);
    next.addEventListener('click',event=>{
      event.preventDefault();event.stopPropagation();
      if(event.detail > 0) next.blur();
      goNext();
    },opts);
    for (const e of ['pointermove','pointerdown','pointerenter','focusin']) host.addEventListener(e,show,{...opts,passive:true});
    for (const e of ['play','pause','loadedmetadata','seeking']) video.addEventListener(e,show,opts);
    wrap.addEventListener('pointerleave',show,opts);
    show();
  }

  function refresh() {
    queued = false;
    buildNavigation();
    const video = findVideo();
    const host = video ? hostFor(video) : null;
    if (!video || !host) {if(state)mount(null,null);return;}
    if (!state || state.video !== video || state.host !== host || !state.overlay.isConnected) mount(video,host);
    else {state.next.hidden = !canNext();if(!nextEpisode())remoteRequest('query');}
  }
  function schedule(){
    if (queued) return; queued = true; requestAnimationFrame(refresh);
  }

  function init() {
    refresh();
    document.addEventListener('fullscreenchange',schedule);
    window.addEventListener('popstate',schedule);
    new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
