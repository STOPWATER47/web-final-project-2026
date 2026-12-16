/* =========================================================
   main.js - 메인 페이지(index.html)에서만 쓰는 기능
   1. 시공 사례 상세 모달 (열기, 닫기)
   2. Swiper 슬라이더
   3. AOS 스크롤 애니메이션
   ========================================================= */


/* ---------- 1. 시공 사례 상세 모달 ---------- */
// 시공 사례 카드 6개와, 모달 안에서 글자를 바꿀 부분들을 가져옴
const caseCards = document.querySelectorAll('.work-card');
const caseModal = document.querySelector('.work-modal');
const caseTitle = document.querySelector('.work-modal .modal-title');
const caseInfo = document.querySelector('.work-modal .modal-meta');
const caseStory = document.querySelector('.work-modal .modal-desc');
const caseCloseBtn = document.querySelector('.work-modal .modal-close');
const caseDim = document.querySelector('.work-modal .modal-dim');

// 카드마다 클릭 이벤트를 걸어 줌
caseCards.forEach(function (caseCard) {
  caseCard.addEventListener('click', function () {
    // 누른 카드에 들어 있는 제목, 위치/평형/기간, 설명을 모달에 그대로 옮겨 적음
    caseTitle.textContent = caseCard.querySelector('.work-title').textContent;
    caseInfo.textContent = caseCard.querySelector('.work-meta').textContent;
    caseStory.textContent = caseCard.querySelector('.work-desc').textContent;

    // open 클래스를 붙이면 CSS 에서 display: flex 가 되어 모달이 보임
    caseModal.classList.add('open');
  });
});

// 모달을 닫는 함수 : open 클래스를 빼서 다시 숨김
function closeCaseModal() {
  caseModal.classList.remove('open');
}

// ✕ 버튼이나 바깥 어두운 부분(딤드)을 누르면 닫힘
caseCloseBtn.addEventListener('click', closeCaseModal);
caseDim.addEventListener('click', closeCaseModal);


/* ---------- 2. Swiper 슬라이더 ---------- */
const caseSlider = new Swiper('.works-swiper', {
  loop: true,                 // 마지막 장 다음에 첫 장으로 이어짐
  spaceBetween: 24,           // 슬라이드 사이 간격 (px)
  slidesPerView: 1.2,         // 모바일 기준 : 1장 + 다음 장이 살짝 보이게
  pagination: {
    el: '.swiper-pagination', // 아래쪽 점
    clickable: true,
  },
  navigation: {
    prevEl: '.swiper-button-prev', // 왼쪽 화살표
    nextEl: '.swiper-button-next', // 오른쪽 화살표
  },
  // 화면이 넓어지면 한 번에 보이는 장 수를 늘림
  breakpoints: {
    768: { slidesPerView: 2 },     // 태블릿
    1440: { slidesPerView: 3 },    // PC
  },
});


/* ---------- 3. AOS 스크롤 애니메이션 ---------- */
// data-aos 를 붙인 요소가 화면에 들어올 때 나타나게 함
AOS.init({
  duration: 800, // 0.8초 동안
  once: true,    // 처음 한 번만
});
