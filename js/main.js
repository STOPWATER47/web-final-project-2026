/* =========================================================
   main.js - 메인 페이지(index.html) 전용 기능
   1. 시공 사례 상세 모달 (열기, 닫기)
   2. Swiper 슬라이더 실행
   3. AOS 스크롤 애니메이션 실행
   ========================================================= */


/* ---------- 1. 시공 사례 상세 모달 ---------- */
// 시공 사례 카드 여러 개와 모달 안의 요소들을 변수에 저장
const workCards = document.querySelectorAll('.work-card');
const workModal = document.querySelector('.work-modal');
const modalTitle = document.querySelector('.work-modal .modal-title');
const modalMeta = document.querySelector('.work-modal .modal-meta');
const modalDesc = document.querySelector('.work-modal .modal-desc');
const modalClose = document.querySelector('.work-modal .modal-close');

// 카드 하나하나에 클릭 이벤트 연결
workCards.forEach(function (card) {
  card.addEventListener('click', function () {
    // 클릭한 카드 안의 제목, 정보, 설명 글자를 모달로 옮김
    modalTitle.textContent = card.querySelector('.work-title').textContent;
    modalMeta.textContent = card.querySelector('.work-meta').textContent;
    modalDesc.textContent = card.querySelector('.work-desc').textContent;

    // 모달에 open 클래스를 붙여서 화면에 표시
    workModal.classList.add('open');
  });
});

// 닫기 버튼을 누르면 open 클래스를 제거해서 모달 숨김
modalClose.addEventListener('click', function () {
  workModal.classList.remove('open');
});


/* ---------- 2. Swiper 슬라이더 ---------- */
const worksSwiper = new Swiper('.works-swiper', {
  loop: true,                 // 마지막 슬라이드 다음에 처음으로 돌아감
  spaceBetween: 24,           // 슬라이드 사이 간격 (px)
  slidesPerView: 1.2,         // 모바일 : 한 화면에 1장 + 다음 장 살짝
  pagination: {
    el: '.swiper-pagination', // 아래 점 표시
    clickable: true,
  },
  navigation: {
    prevEl: '.swiper-button-prev', // 이전 화살표
    nextEl: '.swiper-button-next', // 다음 화살표
  },
  // 화면 너비에 따라 한 번에 보이는 장 수 변경
  breakpoints: {
    768: { slidesPerView: 2 },     // 태블릿
    1440: { slidesPerView: 3 },    // PC
  },
});


/* ---------- 3. AOS 스크롤 애니메이션 ---------- */
// data-aos 속성이 있는 요소가 화면에 들어올 때 나타나도록 실행
AOS.init({
  duration: 800, // 애니메이션 시간 (ms)
  once: true,    // 한 번만 실행
});
