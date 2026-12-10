/* =========================================================
   common.js - 두 페이지 공통 기능
   1. 햄버거 메뉴 (모바일 GNB 열기, 닫기)
   2. 다크모드 토글
   ========================================================= */


/* ---------- 1. 햄버거 메뉴 ---------- */
// 햄버거 버튼과 GNB 요소를 변수에 저장
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');

// 햄버거 버튼을 클릭하면 .gnb 에 open 클래스를 켜고 끔
// (CSS 의 .gnb.open { display: block; } 으로 메뉴가 보임)
menuBtn.addEventListener('click', function () {
  gnb.classList.toggle('open');

  // 메뉴가 열려 있으면 버튼 글자를 ✕ 로, 닫혀 있으면 ☰ 로 바꿈
  if (gnb.classList.contains('open')) {
    menuBtn.textContent = '✕';
  } else {
    menuBtn.textContent = '☰';
  }
});


/* ---------- 2. 다크모드 토글 ---------- */
// 다크모드 버튼과 body 요소를 변수에 저장
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

// 다크모드를 켜고 끄는 함수
function toggleDarkMode() {
  // body 에 dark-mode 클래스가 없으면 추가, 있으면 제거
  // → CSS 의 body.dark-mode 에서 색상 변수 값이 다크 색으로 바뀜
  body.classList.toggle('dark-mode');

  // 현재 모드에 맞게 버튼 문구 변경
  if (body.classList.contains('dark-mode')) {
    themeBtn.textContent = '라이트모드';
  } else {
    themeBtn.textContent = '다크모드';
  }
}

// 다크모드 버튼을 클릭하면 toggleDarkMode 함수 실행
themeBtn.addEventListener('click', toggleDarkMode);
