const places = [
  {
    id: 'kongju-univ',
    name: '공주대학교',
    category: '학교',
    intro: '매일 등교하며 배움과 추억을 쌓는 나의 대학 캠퍼스입니다.',
    address: '충청남도 공주시 공주대학로 56',
    lat: 36.4706,
    lng: 127.1431,
    emoji: '🎓',
    type: 'place',
  },
  {
    id: 'gongsanseong',
    name: '공산성',
    category: '관광·산책',
    intro: '유네스코 세계유산, 공주의 역사와 야경을 즐기는 산책 명소입니다.',
    address: '충청남도 공주시 웅진로 280',
    lat: 36.4633,
    lng: 127.127,
    emoji: '🏯',
    type: 'place',
  },
  {
    id: 'jemincheon',
    name: '제민천',
    category: '산책·휴식',
    intro: '도심을 가로지르는 생태하천, 저녁 산책로로 자주 찾는 곳입니다.',
    address: '충청남도 공주시 무령로 201 (교동)',
    lat: 36.4567,
    lng: 127.1224,
    emoji: '🌊',
    type: 'place',
  },
  {
    id: 'maehyang',
    name: '매향',
    category: '맛집',
    intro: '맷돌 메밀로 만든 막국수와 냉면, 공주에서의 특별한 한 끼입니다.',
    address: '충청남도 공주시 백미고을길 18',
    lat: 36.4626,
    lng: 127.1286,
    emoji: '🍜',
    type: 'place',
  },
  {
    id: 'market-meat',
    name: '시장정육식당',
    category: '맛집',
    intro: '알밤 육회비빔밥과 사골곰탕, 공산성 근처에서 즐기는 든든한 식사입니다.',
    address: '충청남도 공주시 백미고을길 10-5',
    lat: 36.4629,
    lng: 127.1281,
    emoji: '🥩',
    type: 'place',
  },
  {
    id: 'singwan-jjamppong',
    name: '신관짬뽕',
    category: '맛집',
    intro: '매콤한 짬뽕과 고기짬뽕, 현지인들이 추천하는 공주의 중식 맛집입니다.',
    address: '충청남도 공주시 전막2길 32-7',
    lat: 36.4551,
    lng: 127.1182,
    emoji: '🍲',
    type: 'place',
  },
  // 공주대학교 근처 카페 (별점 4.0 이상)
  {
    id: 'starbucks-gongju-dt',
    name: '스타벅스 공주DT점',
    category: '카페',
    intro: '통창 너머 공주 시내가 펼쳐지는 2층 좌석, 넉넉한 간격의 쾌적한 공간에서 과제·수다 모두 편한 분위기.',
    address: '충청남도 공주시 무령로 467 (신관동)',
    lat: 36.4684,
    lng: 127.1408,
    emoji: '☕',
    type: 'cafe',
    rating: 4.3,
  },
  {
    id: 'gunggeum-garden',
    name: '궁금정원',
    category: '카페',
    intro: '실내 가득 피어난 꽃과 식물, 따스한 조명 아래 조용히 머물기 좋은 감성 플라워 카페.',
    address: '충청남도 공주시 공주대학로 75 (신관동)',
    lat: 36.4695,
    lng: 127.1418,
    emoji: '🌸',
    type: 'cafe',
    rating: 4.5,
  },
  {
    id: 'gongcha-kongju',
    name: '공차 공주대점',
    category: '카페',
    intro: '쫀득한 타피오카와 달콤한 향이 가득한 버블티 전문점, 친구들과 수다 떨기 좋은 활기찬 분위기.',
    address: '충청남도 공주시 신관동 265-33',
    lat: 36.4712,
    lng: 127.144,
    emoji: '🧋',
    type: 'cafe',
    rating: 4.1,
  },
];

let map;
const markerMap = {};

function buildPopupHtml(place) {
  const isCafe = place.type === 'cafe';
  const ratingHtml = place.rating
    ? `<p class="popup-rating">⭐ ${place.rating.toFixed(1)} / 5.0</p>`
    : '';

  return `
    <div class="popup-card">
      <span class="popup-category${isCafe ? ' cafe' : ''}">${place.category}</span>
      <h3><span>${place.emoji}</span> ${place.name}</h3>
      ${ratingHtml}
      <p class="popup-intro">${place.intro}</p>
      <p class="popup-address">${place.address}</p>
    </div>
  `;
}

function createMarkerIcon(place) {
  const isCafe = place.type === 'cafe';
  return L.divIcon({
    className: '',
    html: `<div class="emoji-marker${isCafe ? ' cafe' : ''}" title="${place.name}">${place.emoji}</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -22],
  });
}

function initMap() {
  map = L.map('map', {
    zoomControl: true,
    scrollWheelZoom: true,
  }).setView([36.465, 127.132], 14);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    maxZoom: 19,
  }).addTo(map);

  places.forEach((place) => {
    const marker = L.marker([place.lat, place.lng], { icon: createMarkerIcon(place) })
      .addTo(map)
      .bindPopup(buildPopupHtml(place), {
        maxWidth: 280,
        className: 'custom-popup',
      });

    markerMap[place.id] = marker;
  });

  const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
  map.fitBounds(bounds, { padding: [52, 52] });
}

function renderPlaceCard(p) {
  const isCafe = p.type === 'cafe';
  const ratingHtml = p.rating
    ? `<span class="place-card-rating">⭐ ${p.rating.toFixed(1)}</span>`
    : '';

  return `
    <article class="place-card${isCafe ? ' cafe' : ''}" data-id="${p.id}">
      <div class="place-card-top">
        <span class="place-card-emoji">${p.emoji}</span>
        <span class="place-card-name">${p.name}</span>
      </div>
      <div class="place-card-meta">
        <span class="place-card-category${isCafe ? ' cafe' : ''}">${p.category}</span>
        ${ratingHtml}
      </div>
      <p class="place-card-intro">${p.intro}</p>
      <p class="place-card-address">${p.address}</p>
    </article>
  `;
}

function renderPlaceList() {
  const myPlaces = places.filter((p) => p.type === 'place');
  const cafes = places.filter((p) => p.type === 'cafe');

  const container = document.getElementById('place-sections');
  container.innerHTML = `
    <h2 class="place-section-title">📌 나의 장소</h2>
    <div class="place-list" id="place-list">${myPlaces.map(renderPlaceCard).join('')}</div>
    <h2 class="place-section-title">☕ 공주대 근처 카페 (별점 4.0+)</h2>
    <div class="place-list" id="cafe-list">${cafes.map(renderPlaceCard).join('')}</div>
  `;

  container.querySelectorAll('.place-card').forEach((card) => {
    card.addEventListener('click', () => {
      const place = places.find((p) => p.id === card.dataset.id);
      if (!place) return;

      map.flyTo([place.lat, place.lng], 16, { duration: 0.8 });
      markerMap[place.id].openPopup();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMap();
  renderPlaceList();
});
