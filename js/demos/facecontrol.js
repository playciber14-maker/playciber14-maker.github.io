// Реальный проект: доработка сайта Face Control Clinic. В окне скриншоты прайс-листа и кнопка на живой сайт.
const URL = "https://facecontrolclinic.ru/price";
const SHOTS = [
  { src: "/assets/facecontrol/price-desktop.jpg", alt: "Страница прайс-листа Face Control Clinic: кнопки разделов и список услуг", w: 1424, h: 900 },
  { src: "/assets/facecontrol/price-open.jpg", alt: "Раскрытый раздел прайс-листа с ценами", w: 1424, h: 900 },
];
const MOBILE = { src: "/assets/facecontrol/price-mobile.jpg", alt: "Прайс-лист на телефоне", w: 780, h: 1688 };

export function mount(root) {
  const fig = (s, cls = "") =>
    `<figure class="tay__fig ${cls}"><img src="${s.src}" alt="${s.alt}" width="${s.w}" height="${s.h}" loading="lazy"></figure>`;
  root.innerHTML = `
    <div class="tay">
      <a class="tay__open" href="${URL}" target="_blank" rel="noopener">Открыть прайс на сайте ↗</a>
      ${SHOTS.map((s) => fig(s)).join("")}
      ${fig(MOBILE, "tay__fig--phone")}
    </div>`;
  return () => {};
}
