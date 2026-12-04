# 기획서

<div align="center">

### 결담 인테리어 &nbsp;·&nbsp; GYEOLDAM Interior

나무의 결처럼, 사는 사람의 결을 담는 집

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Swiper](https://img.shields.io/badge/Swiper-6332F6?style=flat-square&logo=swiper&logoColor=white) ![AOS](https://img.shields.io/badge/AOS-2B2420?style=flat-square) ![Flatpickr](https://img.shields.io/badge/Flatpickr-569FF7?style=flat-square)

</div>

<br>

## 1. 주제 · 브랜드명 · 타깃

| 주제 | 브랜드명 | 타깃 |
| :---: | :---: | :---: |
| 기업·서비스 <br><sub>아파트 인테리어 디자인 스튜디오</sub> | 결담 인테리어 <br><sub>GYEOLDAM Interior · 가상 브랜드</sub> | 첫 집을 꾸미는 20~30대 <br><sub>1인 가구 · 신혼부부</sub> |

> 시공 사례와 평형별 패키지를 보여 주고, 상담 문의로 연결하는 것이 목표입니다.

**디자인 방향** <sub>월넛 우드 · 웜 화이트 · 올리브 그린의 따뜻하고 차분한 주거 공간</sub>

| 구분 | 색상 |
| --- | --- |
| 라이트 | ![](https://img.shields.io/badge/배경-F3EEE7?style=flat-square) ![](https://img.shields.io/badge/글자-2B2420?style=flat-square) ![](https://img.shields.io/badge/월넛-6B4A35?style=flat-square) ![](https://img.shields.io/badge/올리브-5F5E3A?style=flat-square) |
| 다크 | ![](https://img.shields.io/badge/배경-1C1916?style=flat-square) ![](https://img.shields.io/badge/카드-2A2521?style=flat-square) ![](https://img.shields.io/badge/글자-EDE6DC?style=flat-square) |

- 공간 사진은 Unsplash의 한 작가 사진으로 통일해 색감 · 조명의 일관성을 유지
- 히어로는 큰 브랜드명 글자가 배경을 지운 소파 **뒤로** 들어가는 레이아웃

<br>

## 2. 페이지 구성 (섹션 4개 이상)

**메인 페이지** `index.html`

| | 섹션 | 내용 | 레이아웃 |
| :---: | --- | --- | --- |
| 01 | 히어로 | 큰 브랜드명 + 글자 앞의 소파 + 슬로건 · 키워드 태그 | 글자 · 가구 겹침 |
| 02 | 브랜드 소개 | 공간 철학 문장 + 시공 실적 숫자 4개 | 좌우 분할 + 숫자 4칸 |
| 03 | 시공 사례 | 공간별 시공 사진, 클릭 시 상세 모달 | 슬라이더 |
| 04 | 평형별 패키지 | 20평대 · 30평대 · 40평대 패키지 | 세로형 둥근 카드 3개 |
| 05 | 진행 과정 | 상담 → 실측 · 디자인 → 시공 → 입주 | 번호형 가로 단계 |
| 06 | 상담 배너 | 상담 유도 문구 + 문의하기 버튼 | 사진 배경 전체 폭 배너 |

<sub>※ 섹션마다 레이아웃을 다르게 구성해 디자인 중복을 피함</sub>

**문의하기 페이지** `contact.html`

| 입력 항목 | 필수 | 검사 |
| --- | :---: | --- |
| 이름 | ✔ | 빈 값 |
| 이메일 | ✔ | 빈 값 · 이메일 형식 |
| 연락처 | ✔ | 빈 값 |
| 평형 | | - |
| 상담 희망일 | | 달력에서 선택 |
| 문의 내용 | | - |

<sub>검증 실패 시 입력창에 에러 표시 · 에러 메시지 / 통과 시 성공 모달 표시 (실제 전송 없음)</sub>

**공통**

- 헤더 : 로고 · GNB · 다크모드 토글 · 모바일 햄버거 메뉴
- 푸터 : 브랜드명 · 주소 · 연락처(가상) · 사진 출처
- 로고를 누르면 메인으로, GNB의 문의하기를 누르면 문의하기 페이지로 이동

<br>

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 위치 | 이유 |
| --- | --- | --- |
| **Swiper** | 메인 · 시공 사례 | 사진이 핵심인 인테리어 사례를 좁은 공간에서 넘겨 볼 수 있도록 |
| **AOS** | 메인 · 각 섹션 | 스크롤할 때 섹션이 차례로 나타나 공간을 둘러보는 느낌을 주기 위해 |
| **Flatpickr** | 문의 · 상담 희망일 | 날짜를 달력에서 골라 형식 오류와 입력 실수를 줄이기 위해 |

<br>

## 4. 필수 요건 배치 계획

| 요건 | 적용 위치 |
| --- | --- |
| 반응형 | 두 페이지 모두 PC · 태블릿 · 모바일 대응, 모바일에서 GNB → 햄버거 메뉴 |
| 다크모드 | 헤더 토글 → body에 `dark-mode` 클래스, CSS 변수로 두 페이지 전체 색상 전환 |
| 모달 | 메인 시공 사례 상세 모달 · 문의 제출 성공 모달 |
| 폼 에러 확인 | 이름 · 이메일 · 연락처 필수 검사 + 이메일 형식 검사 + 에러 메시지 |
| 라이브러리 | Swiper · AOS · Flatpickr |

<br>

<details>
<summary><b>이미지 출처</b> <sub>Unsplash 무료 사진</sub></summary>

<br>

| 위치 | 사진 |
| --- | --- |
| 히어로 (배경 제거) | [4Co4l84sJWg](https://unsplash.com/photos/4Co4l84sJWg) |
| 브랜드 소개 | [VZ2z8ozzy10](https://unsplash.com/photos/VZ2z8ozzy10) |
| 시공 사례 | [t0uOEEuAy1M](https://unsplash.com/photos/t0uOEEuAy1M) · [1Uw-a7Os5rk](https://unsplash.com/photos/1Uw-a7Os5rk) · [vYlmRFIsCIk](https://unsplash.com/photos/vYlmRFIsCIk) · [kE6Luqa4bBQ](https://unsplash.com/photos/kE6Luqa4bBQ) · [So4OCymi_c4](https://unsplash.com/photos/So4OCymi_c4) · [mqlKz6qnafk](https://unsplash.com/photos/mqlKz6qnafk) |
| 평형별 패키지 | [khtBWc3U57Q](https://unsplash.com/photos/khtBWc3U57Q) · [qBlGjl1Taq0](https://unsplash.com/photos/qBlGjl1Taq0) · [KyWwFZkcaUU](https://unsplash.com/photos/KyWwFZkcaUU) |
| 상담 배너 | [bf-PEKzhBSA](https://unsplash.com/photos/bf-PEKzhBSA) |

</details>
