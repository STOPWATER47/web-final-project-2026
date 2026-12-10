/* =========================================================
   contact.js - 문의하기 페이지(contact.html) 전용 기능
   1. Flatpickr 날짜 선택 실행
   2. 폼 입력 검증 (이름, 이메일, 연락처)
   3. 신청 완료 모달 (열기, 닫기)
   ========================================================= */


/* ---------- 1. Flatpickr 날짜 선택 ---------- */
flatpickr('#user-date', {
  locale: 'ko',          // 달력을 한국어로 표시
  dateFormat: 'Y-m-d',   // 2026-12-04 형식
  minDate: 'today',      // 오늘 이전 날짜는 선택 불가
  disableMobile: true,   // 휴대폰에서도 같은 달력 모양으로 표시
});


/* ---------- 2. 폼 입력 검증 ---------- */
// 입력창, 입력창을 감싼 .field, 버튼, 모달 요소를 변수에 저장
const nameInput = document.querySelector('#user-name');
const emailInput = document.querySelector('#user-email');
const phoneInput = document.querySelector('#user-phone');

const nameField = document.querySelector('.name-field');
const emailField = document.querySelector('.email-field');
const phoneField = document.querySelector('.phone-field');
const emailMsg = document.querySelector('.email-msg');

const submitBtn = document.querySelector('.submit-btn');
const successModal = document.querySelector('.success-modal');
const successClose = document.querySelector('.success-modal .modal-close');

// 이메일 형식 검사 규칙 : 글자@글자.글자 (형식 검사는 검색해서 찾은 정규식 사용)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 상담 신청하기 버튼을 클릭하면 실행
submitBtn.addEventListener('click', function () {
  // 처음에는 통과(true)로 두고, 하나라도 틀리면 false 로 바꿈
  let isValid = true;

  // (1) 이름 : 비어 있으면 error 추가, 입력했으면 error 제거
  if (nameInput.value === '') {
    nameField.classList.add('error');
    isValid = false;
  } else {
    nameField.classList.remove('error');
  }

  // (2) 이메일 : 비어 있을 때와 형식이 틀렸을 때 문구를 다르게 표시
  if (emailInput.value === '') {
    emailMsg.textContent = '이메일을 입력해 주세요.';
    emailField.classList.add('error');
    isValid = false;
  } else if (emailPattern.test(emailInput.value) === false) {
    emailMsg.textContent = '이메일 형식이 올바르지 않습니다. (예: example@email.com)';
    emailField.classList.add('error');
    isValid = false;
  } else {
    emailField.classList.remove('error');
  }

  // (3) 연락처
  if (phoneInput.value === '') {
    phoneField.classList.add('error');
    isValid = false;
  } else {
    phoneField.classList.remove('error');
  }

  // 세 칸 모두 통과했으면 성공 모달 표시 (실제 전송은 하지 않음)
  if (isValid) {
    successModal.classList.add('open');
  }
});


/* ---------- 3. 신청 완료 모달 닫기 ---------- */
successClose.addEventListener('click', function () {
  successModal.classList.remove('open');
});
