/* =========================================================
   common.js - 두 페이지에서 같이 쓰는 기능
   1. 햄버거 메뉴 (모바일에서 GNB 열고 닫기)
   2. 다크모드 켜고 끄기
   ========================================================= */


/* ---------- 1. 햄버거 메뉴 ---------- */
// ☰ 버튼이랑 GNB(nav)를 가져옴
const burgerBtn = document.querySelector('.menu-btn');
const gnbMenu = document.querySelector('.gnb');

// ☰ 버튼을 누를 때마다 .gnb 에 open 클래스를 붙였다 뗐다 함
// 모바일 CSS 에서 .gnb 는 숨겨져 있고, .gnb.open 일 때만 보이게 해 둠
burgerBtn.addEventListener('click', function () {
  gnbMenu.classList.toggle('open');

  // 메뉴가 열렸으면 닫기 표시(✕), 닫혔으면 다시 ☰
  if (gnbMenu.classList.contains('open')) {
    burgerBtn.textContent = '✕';
  } else {
    burgerBtn.textContent = '☰';
  }
});

// 메뉴 안의 링크를 누르면 메뉴를 닫음 (같은 페이지 안에서 이동할 때 메뉴가 열린 채로 남지 않게)
const gnbLinks = document.querySelectorAll('.gnb-list a');

gnbLinks.forEach(function (gnbLink) {
  gnbLink.addEventListener('click', function () {
    gnbMenu.classList.remove('open');
    burgerBtn.textContent = '☰';
  });
});


/* ---------- 2. 다크모드 ---------- */
// 헤더의 다크모드 버튼과, 클래스를 붙일 body 를 가져옴
const nightBtn = document.querySelector('.theme-btn');
const pageBody = document.querySelector('body');

// 다크모드를 켜고 끄는 함수
function switchNightMode() {
  // body 에 dark-mode 클래스가 없으면 붙이고, 있으면 뗌
  // 클래스가 붙으면 style.css 의 body.dark-mode 에 적어 둔 어두운 색 변수가 적용됨
  pageBody.classList.toggle('dark-mode');

  // 지금 다크모드면 버튼에 '라이트모드', 아니면 '다크모드'라고 표시
  if (pageBody.classList.contains('dark-mode')) {
    nightBtn.textContent = '라이트모드';
  } else {
    nightBtn.textContent = '다크모드';
  }
}

// 다크모드 버튼을 클릭하면 switchNightMode 실행
nightBtn.addEventListener('click', switchNightMode);
