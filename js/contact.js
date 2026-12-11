/* =========================================================
   contact.js - 문의하기 페이지(contact.html)에서만 쓰는 기능
   1. Flatpickr 날짜 선택
   2. 폼 입력 검사 (이름, 이메일, 연락처)
   3. 신청 완료 모달 (열기, 닫기)
   ========================================================= */


/* ---------- 1. Flatpickr 날짜 선택 ---------- */
flatpickr('#user-date', {
  locale: 'ko',          // 달력 글자를 한국어로
  dateFormat: 'Y-m-d',   // 2026-12-04 형식으로 입력됨
  minDate: 'today',      // 오늘 전 날짜는 못 고르게
  disableMobile: true,   // 휴대폰에서도 같은 모양 달력이 뜨게
});


/* ---------- 2. 폼 입력 검사 ---------- */
// 필수 입력창 3개
const custName = document.querySelector('#user-name');
const custEmail = document.querySelector('#user-email');
const custPhone = document.querySelector('#user-phone');

// 입력창을 감싸고 있는 .field (여기에 error 클래스를 붙여서 빨간 표시를 함)
const nameBox = document.querySelector('.name-field');
const emailBox = document.querySelector('.email-field');
const phoneBox = document.querySelector('.phone-field');

// 이메일은 상황에 따라 에러 문구가 달라서 따로 가져옴
const emailWarn = document.querySelector('.email-msg');

const applyBtn = document.querySelector('.submit-btn');
const doneModal = document.querySelector('.success-modal');
const doneCloseBtn = document.querySelector('.success-modal .modal-close');

// 이메일 형식 : 글자@글자.글자 (이 정규식은 검색해서 찾아 사용함)
const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 상담 신청하기 버튼을 누르면 검사 시작
applyBtn.addEventListener('click', function () {
  // 일단 통과(true)로 시작하고, 하나라도 틀리면 false 로 바꿈
  let allPass = true;

  // (1) 이름 : 비었으면 error 붙이고, 채웠으면 error 뗌
  if (custName.value === '') {
    nameBox.classList.add('error');
    allPass = false;
  } else {
    nameBox.classList.remove('error');
  }

  // (2) 이메일 : 비었을 때와 형식이 틀렸을 때 보여 줄 문구를 다르게 함
  if (custEmail.value === '') {
    emailWarn.textContent = '이메일을 입력해 주세요.';
    emailBox.classList.add('error');
    allPass = false;
  } else if (emailRule.test(custEmail.value) === false) {
    emailWarn.textContent = '이메일 형식이 올바르지 않습니다. (예: example@email.com)';
    emailBox.classList.add('error');
    allPass = false;
  } else {
    emailBox.classList.remove('error');
  }

  // (3) 연락처
  if (custPhone.value === '') {
    phoneBox.classList.add('error');
    allPass = false;
  } else {
    phoneBox.classList.remove('error');
  }

  // 세 칸 다 통과했을 때만 완료 모달을 띄움 (실제로 어딘가에 보내지는 않음)
  if (allPass) {
    doneModal.classList.add('open');
  }
});


/* ---------- 3. 신청 완료 모달 닫기 ---------- */
doneCloseBtn.addEventListener('click', function () {
  doneModal.classList.remove('open');
});
