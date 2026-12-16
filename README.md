# 기획서

## 1. 주제 · 브랜드명 · 타깃

- **주제** : 기업/서비스 - 아파트 인테리어 디자인 스튜디오
- **브랜드명** : 결담 인테리어 (GYEOLDAM Interior)
- **타깃** : 첫 집을 꾸미는 20~30대 1인 가구, 신혼부부
- **콘셉트** : "나무의 결처럼, 사는 사람의 결을 담는 집"
- **분위기** : 월넛 우드와 웜 화이트 톤의 따뜻하고 차분한 느낌

## 2. 페이지 구성 (섹션 4개 이상)

### 공통
- 헤더 : 로고, GNB(브랜드 소개, 시공 사례, 패키지, 문의하기), 다크모드 토글, 모바일 햄버거 메뉴
- 푸터 : 브랜드 소개, 고객센터(전화, 운영 시간), 바로가기 메뉴, 회사 정보
- 로고를 누르면 메인으로, GNB의 문의하기를 누르면 문의하기 페이지로 이동

### 메인 페이지 (index.html)

| 섹션 | 내용 |
| --- | --- |
| 1. 히어로 | 큰 브랜드명 글자 앞에 소파 이미지를 겹쳐 배치 |
| 2. 브랜드 소개 | 브랜드 소개 문장과 숫자 4개(설립 연도, 함께 만든 집, 평균 공사 기간, 디자이너 수), 거실 사진 |
| 3. 자재 팔레트 | 자주 쓰는 재료 6가지(월넛, 트래버틴, 테라조, 올리브 패브릭, 브론즈, 웜 화이트) 사진을 동그란 견본으로 잘라 영문 이름과 함께 표시 |
| 4. 시공 사례 | 노형동 34평 아파트 한 집을 주방, 다이닝, 홈 오피스, 현관 등 공간별 사진 슬라이더로 보여 주고, 사진을 누르면 상세 정보 모달 |
| 5. 평형별 패키지 | 20평대, 30평대, 40평대 패키지 카드 3개 |
| 6. 진행 과정 | 상담, 실측과 디자인, 시공, 입주 4단계를 카드로 표시 |
| 7. 상담 배너 | 문의하기 페이지로 이동하는 버튼 |

### 문의하기 페이지 (contact.html)
- 입력 항목 : 이름(필수), 이메일(필수), 연락처(필수), 평형, 상담 희망일, 문의 내용
- 제출 시 입력값을 검사하고, 통과하면 신청 완료 모달 표시 (실제 전송 없음)
- 버튼 아래에 입력한 정보가 실제로 전송되지 않는다는 안내 문구 표시

## 3. 사용할 라이브러리와 이유

- **Swiper** : 시공 사례 사진이 많아서, 한 영역에서 넘겨 볼 수 있는 슬라이더로 구성
- **AOS** : 스크롤할 때 섹션이 자연스럽게 나타나도록 해서 페이지를 둘러보는 느낌을 줌
- **Flatpickr** : 상담 희망일을 달력에서 고르게 해서 날짜 입력 실수를 줄임

## 4. 필수 요건 배치 계획

| 요건 | 적용 위치 |
| --- | --- |
| 반응형 | 두 페이지 모두 PC, 태블릿, 모바일 대응, 모바일에서 GNB를 햄버거 메뉴로 전환 |
| 다크모드 | 헤더의 다크모드 버튼, CSS 변수로 두 페이지 전체 색상 전환 |
| 모달 | 메인 - 시공 사례 상세 모달 / 문의하기 - 신청 완료 모달 (✕ 버튼이나 바깥 어두운 부분을 누르면 닫힘) |
| 폼 에러 확인 | 이름, 이메일, 연락처 필수 검사, 이메일과 연락처 형식 검사, 칸 아래에 에러 메시지 표시 |
| 라이브러리 | Swiper(시공 사례), AOS(스크롤 애니메이션), Flatpickr(상담 희망일) |

## 5. 코드 설명

### 문항 1. 다크모드 토글 흐름

**1) 버튼에 클릭 이벤트 연결 (js/common.js)**

헤더 오른쪽에 있는 `다크모드` 버튼(`button.theme-btn`)을 `nightBtn`이라는 변수에 담고, 클래스를 붙일 `body`는 `pageBody`에 담았습니다. 그다음 `nightBtn`에 `click` 이벤트를 걸어서 버튼을 누를 때마다 `switchNightMode` 함수가 실행되게 했습니다. 이 버튼은 두 페이지 헤더에 똑같이 있고, 두 페이지 모두 `common.js`를 연결해서 메인과 문의하기에서 같게 동작합니다.

```js
const nightBtn = document.querySelector('.theme-btn');
const pageBody = document.querySelector('body');

nightBtn.addEventListener('click', switchNightMode);
```

**2) 함수가 하는 일, 클래스 추가와 제거**

`switchNightMode` 함수는 먼저 `pageBody.classList.toggle('dark-mode')`를 실행합니다. `toggle`은 클래스가 없으면 붙이고 있으면 떼기 때문에 버튼 하나로 켜고 끌 수 있습니다. 그다음 `classList.contains('dark-mode')`로 지금 다크모드인지 확인해서, 다크모드면 버튼 글자를 `라이트모드`로, 아니면 `다크모드`로 바꿉니다. 그래서 버튼에는 다음에 누르면 바뀔 모드 이름이 보입니다.

```js
function switchNightMode() {
  pageBody.classList.toggle('dark-mode');

  if (pageBody.classList.contains('dark-mode')) {
    nightBtn.textContent = '라이트모드';
  } else {
    nightBtn.textContent = '다크모드';
  }
}
```

**3) CSS에서 색이 바뀌는 원리 (css/style.css)**

`:root`에 배경 `--bg`, 카드 배경 `--card`, 글자 `--text`, 보조 글자 `--sub`, 선 `--line`, 포인트 `--point`, 에러 `--error` 색을 변수로 만들어 두었습니다. 다른 요소들도 색은 `var(--bg)`, `var(--text)`처럼 이 변수로만 지정했습니다.

`body.dark-mode`에는 같은 이름의 변수에 어두운 색 값을 다시 적어 두었습니다. 그래서 JS가 `body`에 `dark-mode` 클래스를 붙이면 변수 값만 어두운 색으로 바뀌고, 변수는 자식 요소에게 상속되기 때문에 헤더, 카드, 폼, 모달, 푸터 색이 한 번에 바뀝니다. 클래스를 떼면 `:root`의 밝은 값으로 돌아갑니다. `body`에는 `transition: background 0.3s, color 0.3s;`를 줘서 색이 0.3초 동안 부드럽게 바뀌게 했습니다.

```css
:root {
  --bg: #f3eee7;
  --text: #2b2420;
}

body.dark-mode {
  --bg: #1c1916;
  --text: #ede6dc;
}

body {
  background: var(--bg);
  color: var(--text);
  transition: background 0.3s, color 0.3s;
}
```

### 문항 2. 반응형 영역 : 헤더 메뉴(GNB)와 햄버거 버튼

**1) HTML 구조 (index.html, contact.html 공통)**

```html
<header class="header">
  <div class="header-inner">
    <a class="logo" href="index.html">GYEOLDAM</a>
    <nav class="gnb">
      <ul class="gnb-list">
        <li><a href="#about">브랜드 소개</a></li>
        ...
      </ul>
    </nav>
    <div class="header-btns">
      <button type="button" class="theme-btn">다크모드</button>
      <button type="button" class="menu-btn" aria-label="메뉴 열고 닫기">☰</button>
    </div>
  </div>
</header>
```

`div.header-inner`가 flex 컨테이너이고, 안에 로고 `a.logo`, 메뉴 `nav.gnb`, 버튼 묶음 `div.header-btns` 세 덩어리가 들어 있습니다.

**2) PC (미디어쿼리 밖 기본 스타일)**

- `.header-inner` : `display: flex`, `justify-content: space-between`, `height: 72px`라서 로고, 메뉴, 버튼이 한 줄에 양 끝으로 벌어져 있습니다.
- `.gnb-list` : `display: flex`, `gap: 40px`라서 메뉴 4개가 가로로 나란히 있습니다.
- `.menu-btn` : `display: none`이라서 햄버거 버튼은 보이지 않습니다.

**3) 태블릿 `@media (max-width: 1439px)`**

- `.gnb-list`의 `gap`만 `28px`로 줄였습니다. 화면이 좁아져도 메뉴가 한 줄에 들어가게 하려고 간격만 바꿨습니다.

**4) 모바일 `@media (max-width: 767px)`**

- `.header-inner` : `padding`을 `0 20px`로 줄이고, `flex-wrap: wrap`으로 줄바꿈이 되게 했습니다. `height`는 `auto`, `min-height`는 `64px`로 바꿔서 메뉴가 펼쳐지면 헤더 높이가 그만큼 늘어납니다.
- `.menu-btn` : `display: block`으로 바꿔서 ☰ 버튼이 나타납니다.
- `.gnb` : `display: none`으로 가로 메뉴를 숨기고, `order: 3`, `width: 100%`를 줘서 펼쳐질 때 로고와 버튼 아래 줄을 꽉 채우게 했습니다.
- `.gnb.open` : `display: block`이라서 `open` 클래스가 붙었을 때만 메뉴가 보입니다.
- `.gnb-list` : `flex-direction: column`으로 메뉴를 세로로 쌓고, `gap: 0`, `padding-bottom: 12px`로 간격을 다시 잡았습니다.
- `.gnb-list a` : `display: block`, `padding: 12px 0`, `border-top: 1px solid var(--line)`을 줘서 메뉴 한 줄 전체가 눌리는 칸이 되고 사이에 구분선이 생깁니다.

모바일에서 ☰ 버튼을 누르면 `common.js`에서 `gnbMenu.classList.toggle('open')`으로 `.gnb`에 `open` 클래스를 붙였다 뗍니다. 붙으면 세로 메뉴가 펼쳐지고 버튼 글자가 `✕`로 바뀌며, 다시 누르면 접히고 `☰`로 돌아옵니다. 메뉴 안의 링크를 눌러 이동할 때도 `gnbLinks`의 각 링크에 건 `click` 이벤트에서 `open` 클래스를 빼기 때문에 메뉴가 자동으로 닫힙니다.

화면 너비별로 보면 PC에서는 메뉴가 헤더 한 줄에 가로로 보이고, 태블릿에서는 간격만 좁아지며, 767px 이하에서는 메뉴가 숨겨지고 ☰ 버튼으로 여닫는 세로 메뉴가 됩니다.
