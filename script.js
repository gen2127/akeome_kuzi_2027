const fortunes = [
  "大吉",
  "中吉",
  "小吉",
  "吉",
  "末吉",
  "凶",
];

const appUrl = "https://gen2127.github.io/akeome_kuzi_2027/";

const shrines = [
  { name: "明治神宮", query: "明治神宮" },
  { name: "伏見稲荷大社", query: "伏見稲荷大社" },
  { name: "日光東照宮", query: "日光東照宮" },
  { name: "出雲大社", query: "出雲大社" },
  { name: "伊勢神宮 内宮", query: "伊勢神宮 内宮" },
  { name: "住吉大社", query: "住吉大社" },
  { name: "鶴岡八幡宮", query: "鶴岡八幡宮" },
  { name: "熱田神宮", query: "熱田神宮" },
  { name: "宇佐神宮", query: "宇佐神宮" },
  { name: "香取神宮", query: "香取神宮" },
  { name: "春日大社", query: "春日大社" },
  { name: "厳島神社", query: "厳島神社" },
  { name: "太宰府天満宮", query: "太宰府天満宮" },
  { name: "氷川神社", query: "氷川神社" },
  { name: "石清水八幡宮", query: "石清水八幡宮" },
  { name: "筥崎宮", query: "筥崎宮" },
  { name: "川越氷川神社", query: "川越氷川神社" },
  { name: "高尾山薬王院", query: "高尾山薬王院" },
  { name: "金刀比羅宮", query: "金刀比羅宮" },
  { name: "鹿島神宮", query: "鹿島神宮" },
  { name: "三峯神社", query: "三峯神社" },
  { name: "鎌倉鶴岡八幡宮", query: "鶴岡八幡宮" },
  { name: "北野天満宮", query: "北野天満宮" },
];

const initialView = document.querySelector("#initial-view");
const resultView = document.querySelector("#result-view");
const drawButton = document.querySelector("#draw-button");
const redrawButton = document.querySelector("#redraw-button");
const fortuneElement = document.querySelector("#fortune");
const shrineNameElement = document.querySelector("#shrine-name");
const shrineLink = document.querySelector("#shrine-link");
const shareButton = document.querySelector("#share-button");

let currentFortune = "";
let currentShrine = "";

function chooseRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function drawOmikuji() {
  currentFortune = chooseRandom(fortunes);
  const shrine = chooseRandom(shrines);
  currentShrine = shrine.name;

  fortuneElement.textContent = currentFortune;
  shrineNameElement.textContent = shrine.name;
  shrineLink.href =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(shrine.query);

  const shareText =
    `2027年のおみくじは「${currentFortune}」！\n` +
    `おすすめの初詣先は「${currentShrine}」です。\n` +
    appUrl;
  shareButton.href =
    "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(shareText);
  shareButton.hidden = false;

  initialView.hidden = true;
  resultView.hidden = false;
  resultView.scrollIntoView({ behavior: "smooth", block: "center" });
}

drawButton.addEventListener("click", drawOmikuji);
redrawButton.addEventListener("click", drawOmikuji);
