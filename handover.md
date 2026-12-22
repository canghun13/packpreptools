# Pack Prep Tools — handover.md

> 이 문서는 `packpreptools.com` 프로젝트의 기준 문서다.
> 회사와 집 어느 PC에서 작업하더라도 GitHub `main` 브랜치와 이 문서를 기준으로 이어서 진행한다.
> 작업 시작 전 전체를 읽고, 작업 완료 전 현재 상태·검증 결과·다음 작업을 갱신한다.

---

## 1. 확정 정보

| 항목 | 내용 |
|---|---|
| 사이트 | https://packpreptools.com/ |
| GitHub 저장소 | https://github.com/canghun13/packpreptools |
| Git remote | https://github.com/canghun13/packpreptools.git |
| 브랜드 | Pack Prep Tools |
| 공개 언어 | 영어 |
| 인수인계 문서 | 한국어 |
| 기술 스택 | 정적 HTML / CSS / Vanilla JavaScript |
| 호스팅 | GitHub Pages |
| DNS / CDN | Cloudflare |
| GA4 | G-XR7JWJ36CD |
| 연락 이메일 | canghun13@naver.com |
| 이미지 정책 | 원칙적으로 이미지 없이 구성 |
| 수익화 | Google AdSense 우선 |
| 기준일 | 2026-08-02 |

### 변경 금지

- 도메인, 브랜드, GA4 ID, 연락 이메일을 임의 변경하지 않는다.
- React, Vue, Next.js, Astro, PHP, CMS, 데이터베이스를 도입하지 않는다.
- 유료 API나 월 고정비 서비스를 추가하지 않는다.
- 기존 `CNAME`과 GitHub Pages 관련 설정을 임의 삭제하지 않는다.
- 다른 프로젝트의 HTML, CSS, 로고, 헤더, 카드, 계산기 UI를 그대로 복사하지 않는다.

---

## 2. 현재 저장소 상태

2026-12-22 기준 (Claude 인수 후 실측). 이 절은 항상 최신 상태로 덮어쓴다. 과거 수치는 §14 이후 날짜별 기록에 남긴다.

- 공개 HTML 92개 = 색인 91개 + 404(noindex) 1개 (2026-12-22 신규 계산기 2개 추가 후)
- 기본·허브·기타 12개: Home, Tools, Guides, Reference, About, Contact, Privacy, 404, 허브 4개(quality, adhesive, pack-instructions, film-testing)
- Tool 52개 = 계산기 44 + 기록(workflow) Tool 4 + Film 시험 Tool 4
- Guides 15개, Reference 13개, JavaScript 11개
- 원본: `scripts/generate-site.js`(+ `scripts/film-test-content.js`, `scripts/film-test-pages.js`). HTML을 직접 고치지 말고 생성기를 고친 뒤 `npm run build`
- 계산 로직: `assets/calculators.js`, `assets/workflow-tools.js`, `assets/film-tests.js`
- 검증: `npm test` (qa + calculators + workflows + film)
- sitemap `lastmod`는 생성기가 Git 기록에서 계산한다(마지막 커밋 날짜, 변경·신규 파일은 오늘). **얕은 clone(--depth)에서 build하면 날짜가 틀어지므로 전체 history로 작업**한다
- 배포: GitHub Pages(classic, Jekyll 처리) → Cloudflare. `_config.yml`의 `exclude`로 handover.md, README.md, research, scripts, package.json은 도메인에 게시하지 않는다(2026-12-22 추가, QA가 검사)
- 수익화 목표: Google AdSense 신청 예정. 광고 코드·ads.txt는 승인 후 실제 게시자 ID를 받은 뒤에만 추가한다

### 핵심 보호 규칙 (흩어진 기록에서 모음)

- 홈페이지 footer 뒤 디렉토리 배지 5개(KittyLaunch, sellwithboost, twelve.tools, findly.tools, BoostDomainRating)는 사용자 관리 영역. 수정·삭제·재배치 금지. 생성기가 기존 블록을 그대로 재사용하고 다르면 중단한다
- 도메인, 브랜드, GA4 ID, 연락 이메일 변경 금지. 프레임워크·유료 서비스 도입 금지(§1)
- 계산 결과는 계획용 추정치. 운송사 요금·인증·합격 판정을 주지 않는다

## 3. 사이트 목적

Pack Prep Tools는 온라인 판매자, 소형 브랜드, Etsy·Shopify·eBay·Amazon 판매자와 소규모 포장 작업자가 완성된 상품을 포장하고 출고 준비할 때 사용하는 계산기 및 참고 자료 사이트다.

> 실제 범위는 이후 소규모 포장·출고 운영(Quality, Pack Instruction, Hot-melt Adhesive, Film & Seal 시험 데이터)까지 확장됐다. 새 도구는 이 확장 범위 안에서만 검토한다.

### 핵심 범위

- 상품에 맞는 박스 크기
- Dimensional weight
- Length + girth
- 박스 내부 빈 공간
- 버블랩, 포장지, 테이프 사용량
- 폴리메일러 크기
- 주문당 포장 원가
- 포장 작업시간과 처리량
- 포장재 필요 수량과 재고 계획
- Case pack과 carton count

### 제외 범위

- 실시간 택배 요금 조회
- 운송장 구매와 배송 예약
- 특정 운송사 계약 요금
- 통관, 관세, 세금 자동 계산
- 위험물, 의약품, 식품, 냉장·냉동 규제 포장
- 법적 또는 규제 적합성 보증
- 로그인, 사용자 데이터 저장, 주문관리시스템
- AI 챗봇

---

## 4. Maker Print Tools와의 차별화

### Maker Print Tools 범위

- 3D 프린팅 제작
- 필라멘트 사용량과 비용
- 출력 시간
- 인필과 서포트
- 프린터 전기료
- 3D 출력물 판매가격과 손익분기

### Pack Prep Tools 범위

- 완성된 상품의 포장
- 박스와 메일러 치수
- DIM weight
- 완충재와 테이프 사용량
- 포장 원가와 인건비
- 포장 작업량과 출고 준비

### 금지

- 필라멘트, 프린터 설정, 출력 시간, 인필, 서포트, 3D 모델 스케일 계산기를 넣지 않는다.
- Maker Print Tools의 디자인과 구성요소를 복사하지 않는다.
- Pack Prep Tools는 shipping operations console, packing manifest, dispatch control sheet를 연상시키는 독립 디자인을 사용한다.

---

## 5. 회사·집 작업 방식

### 새 PC에서 최초 시작

```bash
git clone https://github.com/canghun13/packpreptools.git
cd packpreptools
git branch --show-current
git remote -v
git pull --ff-only origin main
```

`origin`은 반드시 다음 주소여야 한다.

```text
https://github.com/canghun13/packpreptools.git
```

### 매 작업 시작 전

```bash
git status
git branch --show-current
git remote -v
git log -5 --oneline
```

미커밋 변경이 없을 때만:

```bash
git pull --ff-only origin main
```

미커밋 변경이 있으면 먼저 확인한다.

```bash
git status
git diff
git diff --staged
```

### 금지

- `git reset --hard`
- `git checkout .`
- 의미를 확인하지 않은 stash
- 기존 사용자 수정사항 무단 삭제
- 다른 프로젝트 저장소에서 작업
- `origin`을 확인하지 않고 push

### 작업 완료 전

```bash
git status
git diff --check
```

QA 통과 후:

```bash
git add .
git commit -m "Describe completed Pack Prep Tools work"
git push origin main
```

### 운영 원칙

- GitHub `main`과 이 문서가 기준이다.
- 채팅 기억이나 로컬 메모를 기준으로 삼지 않는다.
- 작업 종료 시 미커밋 변경을 남기지 않는다.
- push 실패 시 정확한 원인과 사용자가 실행할 명령을 기록한다.

---

## 6. 디자인 방향

### 핵심 인상

Shipping operations console / packing manifest / dispatch control sheet

### 원칙

- 차가운 흰색·회색, 짙은 네이비, 선명한 블루를 기본으로 하고 앰버는 경고에만 제한한다.
- 밝은 2단 Header, 전폭 Hero, 상태선, 구획선, 수치 정렬로 배송 준비 화면의 인상을 만든다.
- Homepage 도구는 카드가 아니라 Quick Start 행과 운영 테이블로 표시한다.
- Tools, Guides, Reference 허브는 데이터·문서 인덱스 목록으로 구성한다.
- 계산기 입력은 상단 전폭 2~3열 manifest form, 결과는 그 아래 전폭 summary strip으로 구성한다.
- 문서 상세는 단일 본문과 목차를 사용한다.
- workbench, bench, workstation, rotated card, specimen panel, 격자 종이 효과를 사용하지 않는다.
- 일반적인 SaaS 랜딩페이지나 creator lab처럼 만들지 않는다.
- 모든 섹션을 같은 둥근 카드로 반복하지 않는다.
- 결과 영역은 포장 명세서나 출고 체크시트처럼 명확하게 만든다.
- 숫자와 단위 가독성을 장식보다 우선한다.
- 로고 영역이 줄바꿈되거나 눌리지 않게 한다.
- `%`, `in`, `cm`, `lb`, `kg`, `ft²` 같은 suffix를 입력값과 분리해 안정적으로 표시한다.
- 이미지 없이도 전문적인 포장 도구 사이트로 보이게 한다.

### 디자인 확장 순서

1. Homepage
2. 대표 계산기 1개
3. 1440px와 390px 검증
4. Header / Footer
5. 나머지 계산기와 문서로 확장

디자인 검증 전에 페이지를 대량 생성하지 않는다.

### 반응형 확인 폭

- 1440px
- 1280px
- 1024px
- 768px
- 390px

---

## 7. Phase 1 범위

### 기본 페이지 8개

- Homepage
- Tools
- Guides
- Reference
- About
- Contact
- Privacy
- 404

### 계산기 10개

1. Dimensional Weight Calculator
2. Length + Girth Calculator
3. Box Size Calculator
4. Box Volume Calculator
5. Void Fill Calculator
6. Bubble Wrap Calculator
7. Packing Paper Calculator
8. Tape Usage Calculator
9. Poly Mailer Size Calculator
10. Packaging Cost per Order

### Guides 4개

1. How to Measure a Box Correctly
2. Dimensional Weight Explained for Small Sellers
3. How Much Clearance Should Packaging Have?
4. How to Reduce Packaging Cost per Order

### Reference 4개

1. Package Measurement Terms
2. Common Packaging Materials and Uses
3. Dimensional Weight Divisors
4. Box Dimensions: Internal vs External

### 목표 공개 HTML

26개

Phase 1 품질 검증 전 Phase 2를 시작하지 않는다.

---

## 8. 계산기 페이지 기준

각 계산기 페이지 필수 구성:

1. 고유 H1
2. 용도 설명
3. 입력 라벨과 단위
4. Calculate 버튼
5. Reset 버튼
6. 결과 요약
7. 공식 또는 계산 방식
8. Worked example
9. 결과 해석
10. Assumptions and limitations
11. 관련 계산기 링크
12. Guide 또는 Reference 링크
13. Last reviewed 날짜
14. 필요한 경우 estimate only 안내

### 오류 처리

- 빈 값
- 0 또는 음수
- NaN
- Infinity
- 지나치게 큰 값
- 제품이 박스보다 큰 경우
- 단위 전환
- 소수점 반올림
- Reset 후 결과 초기화
- 모바일 숫자 키패드
- suffix 줄바꿈

---

## 9. GA4

모든 색인 가능한 공개 HTML의 `<head>`에 아래 코드를 넣는다.

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XR7JWJ36CD"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-XR7JWJ36CD');
</script>
```

### 검증

- 모든 공개 HTML에서 `G-XR7JWJ36CD` 존재 여부를 자동 검사한다.
- 다른 GA4 ID가 한 건이라도 있으면 QA 실패다.
- 사용자가 계산기에 입력한 실제 값은 Analytics로 전송하지 않는다.

---

## 10. SEO와 공통 구조

모든 색인 가능한 HTML에 적용:

- 고유 title
- 고유 meta description
- self-referencing canonical
- H1 1개
- viewport
- Open Graph
- favicon
- GA4
- Header / Footer
- 내부 링크
- 정적 JSON-LD

### Header

- Home
- Tools
- Guides
- Reference
- About

### Footer

- Tools
- Guides
- Reference
- About
- Contact
- Privacy

### 구조화 데이터

계산기:

- WebApplication
- BreadcrumbList

Guide / Reference:

- Article 또는 적절한 문서 schema
- BreadcrumbList

### 필수 파일

- `robots.txt`
- `sitemap.xml`
- `llms.txt`
- `404.html`

---

## 11. QA Quality Gate

### 자동 QA

- 공개 HTML 파싱 가능
- title 누락 없음
- meta description 누락 없음
- canonical 누락 또는 중복 없음
- H1 누락 또는 중복 없음
- GA4 누락 없음
- 잘못된 GA4 ID 없음
- 중복 ID 없음
- 깨진 내부 링크 없음
- 존재하지 않는 CSS / JS 참조 없음
- JavaScript 문법 오류 없음
- sitemap 누락 또는 중복 없음
- robots와 sitemap 연결 정상
- 404가 sitemap에 없음
- localhost, 임시 도메인, 다른 프로젝트 도메인 없음
- TODO, placeholder, lorem ipsum 없음

### 계산 검증

각 계산기마다 최소:

- 정상값 2개
- 경계값 1개
- 오류값 1개
- 단위 전환 양방향 검증
- 독립적으로 계산한 expected 값 비교

### 브라우저 QA

확인 대상:

- Homepage
- Tools
- Guides
- Reference
- 계산기 10개
- Guide 2개 이상
- Reference 2개 이상
- About
- Contact
- Privacy
- 404

확인 폭:

- 1440
- 1280
- 1024
- 768
- 390

### 완료 금지 조건

- 계산기 버튼 미동작
- NaN 또는 Infinity
- suffix 줄바꿈
- 헤더 로고 깨짐
- 모바일 가로 스크롤
- Footer 링크 누락
- About, Contact, Privacy 레이아웃 깨짐
- 다른 프로젝트 도메인 또는 GA4 ID 잔존
- sitemap과 실제 페이지 불일치
- JS 콘솔 오류
- 테스트하지 않은 계산 로직
- 얇은 계산기 설명

---

## 12. 이전 낭비 방지 규칙

### 디자인 재작업 방지

- 디자인 시스템을 먼저 확정한다.
- Homepage와 대표 계산기 1개를 먼저 완성한다.
- 1440px와 390px에서 확인한 뒤 확장한다.
- 대량 생성 후 전면 재설계하지 않는다.

### 페이지 누락 방지

- Header와 Footer 메뉴를 고정한다.
- 모든 페이지에서 About, Contact, Privacy 접근성을 검사한다.
- orphan page를 허용하지 않는다.

### 일괄 치환 오류 방지

- 전체 치환 전 `git diff`를 확인한다.
- canonical, JSON-LD, href, 계산기 ID는 치환 후 전수 검사한다.
- 다른 프로젝트 브랜드, 도메인, 이메일, GA4 ID를 검색한다.

### 계산식 복사 오류 방지

- 계산기별 실제 입력 ID만 읽는다.
- 존재하지 않는 DOM 요소를 공통 함수가 읽지 않게 한다.
- 계산 공식은 별도 검증 스크립트에서 다시 계산한다.
- 단위 변환 로직은 한곳에서 관리한다.

### 캐시 혼동 방지

화면이 이상해도 바로 코드를 다시 수정하지 않는다.

먼저 확인:

1. 원격 main 커밋
2. GitHub Pages 배포 상태
3. 실제 HTTP 응답
4. Cloudflare 캐시
5. 강력 새로고침
6. 시크릿 창

### 토큰 낭비 방지

- Phase 1 완료 전 Phase 2를 시작하지 않는다.
- 구조 확정 전 대량 페이지를 만들지 않는다.
- 통과한 영역을 이유 없이 전면 재작성하지 않는다.
- 범위를 벗어난 추가 개선을 임의로 하지 않는다.

---

## 13. 현재 작업

최신 작업과 다음 작업은 문서 맨 끝의 가장 최근 날짜 기록을 기준으로 한다. (2026-07-26 콘텐츠 감사 체크리스트는 완료되어 §14 기록으로만 남긴다.)

---

## 14. 작업 기록

### 최근 완료 내역

- 날짜: 2026-07-26
- 작업 환경: Windows / PowerShell / Codex Desktop
- 사용 모델: Sol
- 추론 강도: 중간
- 작업 범위: 기존 62개 공개 HTML의 콘텐츠 전수 감사와 계산기·Guide·Reference 심화. 새 페이지 및 기능 추가 없음
- 수정 전 감사: 충분 8개 — Homepage, Tools, Guides, Reference, About, Contact, Privacy, 404; 보강 필요 0개; 얇음 54개 — 계산기 32개, Guides 12개, Reference 10개
- 수정 후 감사: 충분 62개; 보강 필요 0개; 얇음 0개
- 보강한 계산기: 32개
- 보강한 Guides: 12개
- 보강한 Reference: 10개
- 계산기 콘텐츠: 계산 목적, 입력 선택법, 단계별 계산 흐름, 현실적인 worked example, 결과 해석, 고유한 common mistakes, 가정과 한계, 전후 workflow 링크를 각 도구별로 작성
- Guide 콘텐츠: 작업 준비, 순서, 판단표, 현실적인 scenario, 흔한 실수, close-out, 증거·소유권·재검토 조건, 체크리스트를 각 문서별로 작성
- Reference 콘텐츠: 운영상 의미, 정의, 적용 예제, 유사 용어 구분표, 사용 절차, 기록 유지, 검증 주의를 각 주제별로 작성
- 본문 분량: 계산기 471–707단어, 평균 573.2; Guides 712–858단어, 평균 775.0; Reference 532–602단어, 평균 571.3
- 반복 문구 제거: 기존 범용 템플릿 3종이 쓰인 43개 문단 인스턴스에서 원본 외 중복 40건을 제거. 최종 긴 본문 문단 반복 0, 긴 본문 문장 반복 0
- 콘텐츠 UI: 입력 선택표, 단계 목록, 예제 블록, 체크리스트, 공식 블록을 기존 shipping operations console 디자인 안에 추가. 680px 이하에서 표를 행 단위 레이아웃으로 전환
- 콘텐츠 QA: PASS — 빈 H2/무의미 섹션, placeholder/TODO/lorem ipsum, 짧은 본문 경고, worked example·assumptions·common mistakes·input guidance·related workflow·Last reviewed 누락 모두 0
- 자동 QA: PASS — 62 HTML, 61 sitemap URL, JavaScript 5개, 고유 title/description/canonical/H1, GA4 `G-XR7JWJ36CD`, JSON-LD, 중복 ID, 내부 링크, orphan page, 허브 도달성, robots/sitemap/llms, 404 noindex 검증
- 계산 검증: PASS — 계산기 32개, 독립 검사 160개
- 브라우저 QA: PASS — 공개 HTML 62개 × 1440/1280/1024/768/390 = 310 렌더 검사. 본문·표·공식·예제·체크리스트·관련 링크, Header/Footer, H1, 가로 넘침, 잘림, NaN/Infinity 실패 0
- 계산기 UI QA: PASS — Calculate 32개, Reset 32개, 오류 처리 32개, 모바일 suffix 32개, 모바일 메뉴, 콘솔 오류 0
- 기존 기능 회귀: PASS — `assets/calculators.js`와 `assets/site.js` 변경 없음. 공개 URL, 계산 공식, 단위 변환, 입력/결과 ID, manifest 입력, 전폭 결과, 네이비·블루 디자인, GA4, canonical, title/description 검색 의도, JSON-LD, 내부 링크 보존
- 최종 공개 HTML: 62
- 최종 계산기: 32
- 최종 Guides: 12
- 최종 Reference: 10
- 검색 파일: sitemap 61개 색인 URL과 404 제외 유지; robots와 llms를 동일 32/12/10 구조로 재생성
- 캐시 대응: favicon/CSS/site.js/calculators.js 자산 버전을 `20260726-content`로 갱신
- 변경 파일: 구현·생성 결과 65개와 handover 1개
- 구현 커밋: `acce90bf913e4d2c3759556156fb4ad63b5e218b` — Deepen calculator and document content
- push: `origin/main` push 완료
- 실배포 확인: GitHub Pages run `30198789151` build/deploy 성공. `https://packpreptools.com/`과 대표 계산기·Guide·Reference가 `20260726-content` 자산을 반환함. Dimensional Weight Calculator는 심화 섹션 8개와 576단어 본문, 기본 입력 계산 결과 `6.91 lb`, 콘솔 오류 0, 가로 넘침 0 확인. Master Carton Planning Guide는 748단어와 evidence 섹션, Pallet and Unit Load Terms는 578단어와 maintenance 섹션 확인
- 남은 문제: HIGH 없음, MEDIUM 없음. LOW — 운송사 divisor, 포장재 yield, 공급 리드타임, 작업 속도와 단가는 운영 데이터 및 최신 공식 조건에 맞춰 주기 보정 필요. Cloudflare HTML 캐시는 배포 직후 TTL 전파 차이가 날 수 있음
- 콘텐츠 포함 1차 완성 판정: 가능 — 수량, 고유성, 실무 깊이, 기능 회귀, SEO, 반응형 QA, 배포 기준 충족

### 다음 작업

- 작업: 콘텐츠 포함 1차 완성 운영 관찰과 실제 입력 가정 보정
- 권장 모델: Sol
- 추론 강도: 중간
- 일정: 배포 후 7일에 기본 URL 캐시·404·콘솔·모바일 확인, 30일에 GA4·검색 색인·도구 사용 분포 확인, 이후 분기마다 divisor·yield·lead time·labor pace·단가 검토
- 완료 조건: 운영 데이터와 최신 공식 조건으로 가정값 및 문서 검토일을 갱신하고, 기능 확장은 별도 승인된 범위에서만 시작

### 최근 검증 명령

```bash
node scripts/generate-site.js
node scripts/qa.js
node scripts/verify-calculators.js
git diff --check
git status
```

## 2026-07-29

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://kittylaunch.com, https://sellwithboost.com/에 등록 (내가 직접함)


## 2026-07-30

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://twelve.tools, https://findly.tools/에 등록 (내가 직접함)

## 2026-08-02 — Packaging Quality & Damage Control 클러스터 검토 및 구현

### 결론

- 구현 결정: 채택. 기존 32개 계산기와 핵심 계산 목적이 다른 반복 업무 도구 4개가 확인되었고, 무료·무계정·사용자 입력 기반으로 동일한 기록 경계를 유지하는 비교 도구라는 차별점이 있다.
- 구현 범위: 클러스터 허브 1개, 계산기 4개, Guide 1개, Reference 1개로 총 7페이지.
- 최종 수량: 공개 HTML 69개, 계산기 36개, Guides 13개, Reference 11개, sitemap 색인 URL 68개(404 제외).
- 안전 경계: 모든 결과는 관찰·기록·비교용 계획 자료다. AQL 합격/불합격, ISTA 인증·통과, 손상 방지 보증, 운송사 책임, 계약상 판정을 제공하지 않는다.

### 수요 및 검색 결과 검토

정확한 검색량 도구에는 접근하지 못했으므로 검색량 수치를 만들지 않았다. 다음 대표 검색어의 검색 결과 구성, 도구형 결과, 공식 절차, 현업 질문을 확인했다.

- `shipping damage rate calculator ecommerce packaging`
- `shipping damage rate formula calculator`
- `packaging failure cost calculator damaged shipments cost`
- `packaging trial comparison tool packaging test comparison cost damage rate`
- `pack out inspection checklist generator packaging quality`
- `package weight variance calculator shipping dimensions variance`
- `parcel weight dimension discrepancy checker shipping audit tool`
- `package testing software trial data packaging comparison SaaS`

확인된 반복 의도는 손상 건수의 기간별 비율화, 손상 1건의 직접 비용 범위 기록, 두 포장 시험안의 공통 기준 비교, 저장된 manifest와 재측정값의 차이 확인이었다. 검색 결과에는 계산기·템플릿·전문 시험 절차·기업용 감사 SaaS가 모두 존재해 실제 문제 상황은 확인되었지만, 네 가지 기록을 한 사이트에서 무료·무계정으로 연결하는 중립적 소형 도구 묶음은 드물었다.

### 확인한 주요 경쟁 도구·SaaS·전문 문서

- Smithers Package Testing Calculator — 포장비와 손상률로 시험 투자 효과를 설명하는 시험기관 계산기. https://www.smithers.com/en-gb/industries/packaging/manufacturers-and-users/distribution-testing/package-testing-calculator
- Boxes Etc Bottle Damage Calculator — 특정 포장 제품 제안과 결합된 손상 비용 계산기이며 자체 목표값을 사용한다. https://boxes-etc.co.uk/damage-calculator
- ISTA Test Procedures / PackSight — 공식 시험 절차와 시험 계획·보고 SaaS 범위. 7-Series는 둘 이상의 설계 상대 성능 비교를 다루지만 보호 적합성 판정 자체를 목적으로 하지 않는다는 경계가 있다. https://ista.org/test_procedures.php
- ISTA Getting Started with Design — 대표 미사용 시료, 손상 허용 정의, 복수 시험 비교, 일탈 기록, 현장 모니터링과 변경 시 재시험 절차를 확인했다. https://ista.org/getting_started_with_design.php#row-2
- FedEx Packaging Lab — 공식 시험 신청·절차를 제공하며 PASS도 손상·손실 방지 보증이 아니라는 경계를 확인했다. https://www.fedex.com/en-us/shipping/packaging/testing/application-instructions.html
- SafetyCulture Packaging Quality Control Checklist — 편집 가능한 검사 템플릿과 결함 분류 중심. https://safetyculture.com/library/transport-and-logistics/packaging-quality-control-checklist
- Jotform Packaging Line Quality Inspection Checklist — 폼 템플릿 중심. https://www.jotform.com/form-templates/packaging-line-quality-inspection-checklist-form
- GoAudits AI Checklist Generator — 범용 체크리스트 생성·감사 앱 범위. https://goaudits.com/ai-checklist-generator/
- DIMS-it — 중량·치수·바코드 캡처와 감사 추적을 제공하는 하드웨어·클라우드 제품. https://www.dims-it.com/
- LateShipment OneAudit — 운송사 청구 불일치, 감사와 환급을 다루는 기업용 SaaS. https://www.lateshipment.com/platform/oneaudit/

### 기존 페이지 중복 검토와 후보별 결정

- Shipping Damage Rate Calculator — 채택. 기존 계산기에는 정의된 배송 모집단의 손상 건수·비율·빈도를 계산하는 도구가 없었다.
- Packaging Failure Cost Calculator — 채택. 기존 Packaging Cost per Order는 정상 계획 원가이며, 이 도구는 기록된 실패 건수의 교체·재배송·반송·처리·지원 직접 비용을 계산하므로 목적과 입력 경계가 다르다.
- Packaging Trial Comparison Tool — 수정 채택. 두 시험안을 손상 건수/검사 수량, 재료비, 작업 시간, 인건비, 완성 중량으로 비교한다. 임의 종합 점수·승자·통계적 유의성·인증 판정은 넣지 않았다.
- Package Weight & Dimension Variance Checker — 수정 채택. 기존 DIM Weight·Box Size와 달리 저장 기록과 동일 상태의 재측정값 차이를 축별로 보여준다. 운송사 기본 허용오차는 제공하지 않고 사용자가 통제 문서의 허용오차를 입력한다.
- Pack-Out Inspection Checklist Generator — 기각. SafetyCulture, Jotform, GoAudits 등 무료 템플릿·생성기 경쟁이 강하고, 현재 범위에서 차별화하려면 검사 정책·저장·승인 워크플로가 필요해 정적 무계정 도구의 안전한 범위를 넘어간다. 페이지 수를 맞추기 위해 추가하지 않았다.
- 클러스터 허브 — 채택. 측정 → 보호 → 봉합 → 비용 → 카톤·팔레트 이후의 관찰 → 비용화 → 시험 비교 → 현장 재측정 흐름으로 연결했다.
- Guide / Reference — 각 1개 채택. 시험 계획과 손상 검토 절차, 관찰률·직접 비용·percentage point·variance·tolerance의 정의와 증거 경계를 분리했다.

### 구현 및 연결 범위

- 신규 페이지: `/quality.html`, `/tools/shipping-damage-rate.html`, `/tools/packaging-failure-cost.html`, `/tools/packaging-trial-comparison.html`, `/tools/package-weight-dimension-variance.html`, `/guides/packaging-trial-and-damage-review.html`, `/reference/packaging-quality-metrics.html`.
- `scripts/generate-site.js`의 도구·문서 원장과 생성 결과, Tools·Guides·Reference 목록, breadcrumb, 관련 페이지, sitemap, llms를 함께 갱신했다.
- 신규 도구는 모든 값과 허용오차를 사용자가 직접 입력한다. 빈 값, 0/음수, 분모 0, 손상 건수 초과, 빈 비교안, 과도한 값과 잘못된 기준값을 거부한다.
- 홈페이지에는 추가 홍보 블록을 만들지 않고 실제 도구·문서 수만 갱신했다.
- KittyLaunch, sellwithboost, twelve.tools, findly.tools 배지 HTML·링크의 diff는 0이며 기존 footer 다음 위치를 데스크톱과 모바일에서 확인했다.
- 구현 파일 변경: 75개. 이 handover 갱신을 포함한 전체 변경 파일: 76개.

### QA 결과

- 생성 및 자동 QA: PASS — 공개 HTML 69개, sitemap URL 68개, JavaScript 5개, title/description/canonical/H1/GA4/JSON-LD, 중복 ID, 내부 링크, orphan page, robots/sitemap/llms, 404 noindex 일치.
- 콘텐츠 QA: PASS — 계산기 36개, Guides 13개, Reference 11개, 긴 문단·문장 중복 0.
- 계산 검증: PASS — 계산기 36개, 독립 검사 181개. 신규 정상·경계·오류·결정성 사례 21개 포함.
- 브라우저 렌더 QA: PASS — 공개 HTML 69개 × 1440/1280/1024/768/390 = 345회. 가로 넘침, 잘린 조작 요소, H1/Header/Footer 누락, NaN/Infinity, 과도한 빈 본문 실패 0. 최종 생성 후 신규 7페이지 × 5개 폭 35회 재확인.
- 계산기 UI QA: PASS — 기존 32개와 신규 4개 모두 Calculate·Reset·오류 표시 통과. 신규 기준 결과는 1.12% observed damage rate, $867.60, Trial B 1.67 pp lower, Within entered tolerances.
- 모바일 QA: PASS — 36개 계산기의 입력 suffix, 모바일 메뉴 열림, 표·폼 변환, 가로 넘침 0.
- 콘솔 오류: 0.
- `git diff --check`: PASS.

### Git 및 배포

- 구현 커밋: `822989015e6e600fed11ba2010997e75e5a98b68` — Add packaging quality and damage control tools
- 조사·QA 기록 커밋: `abc0672d1d4bd7b05f9aee8ec0b1c7c09dbdd559` — Document quality cluster research and QA
- push: 위 두 커밋을 `origin/main`에 push 완료.
- GitHub Pages: run `30730939325`가 `abc0672d1d4bd7b05f9aee8ec0b1c7c09dbdd559` 기준 build/deploy 성공.
- 실배포 확인: `/quality.html`에서 신규 도구 4개와 `20260802-quality` 자산 확인. 390px 실도메인 Shipping Damage Rate Calculator에 1,250/14 입력 시 `1.12% observed damage rate`, 오류 0, 가로 넘침 0. 신규 Guide·Reference의 고유 title/H1/검토일 확인.
- 사용자 관리 영역: 실도메인 홈페이지에서도 footer 다음 위치와 KittyLaunch·sellwithboost·twelve.tools·findly.tools 링크 4개를 확인. 콘솔 오류 0.

### 남은 위험과 운영 관찰

- HIGH: 없음.
- MEDIUM: 정확한 검색량 자료 없이 검색 결과 구성과 실무 의도로 수요를 판단했다. 배포 후 GA4의 도구 진입·계산 실행 분포와 Search Console 노출/검색어로 실제 수요를 재평가해야 한다.
- MEDIUM: 관찰률과 비교 결과는 사용자 데이터의 모집단 정의, 신고 지연, 표본 크기, 원인 분류, 측정 장비와 단위 일관성에 민감하다. 계산기는 통계적 유의성이나 원인을 판정하지 않는다.
- LOW: 조직별 비용 경계와 허용오차가 다르므로 운영 문서의 최신 값으로 입력해야 한다. 운송사·시험기관·계약 규칙은 해당 공식 출처에서 별도 확인한다.
- 추후 확인 데이터: 신규 4개 도구별 진입·계산 실행, 빈 입력·오류 패턴, trial sample size 분포, damage definition 일관성, 재측정 tolerance 사용 범위, 관련 Guide/Reference 이동률.
- 다음 권장 작업: 최소 30일 운영 데이터를 수집한 뒤 클러스터 유지·보강·축소를 판단한다. 체크리스트 생성기는 저장·승인 워크플로 없이 재검토하지 않는다.
- 다음 권장 모델: Sol / 추론 강도 중간.


## 2026-08-06

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://boostdomainrating.com/ 에 등록 (내가 직접함)

## 2026-08-08 — 신규 소규모 클러스터 확장성 재검토

### 시작 상태와 실제 범위

- 시작 커밋: `471beaab34d29a86a73f35cc8225d6cb8b4ab6cd` (`origin/main`과 일치), 브랜치 `main`, working tree clean.
- origin: `https://github.com/canghun13/packpreptools.git`.
- 실제 공개 HTML 69개, 계산기 36개, Guides 13개, Reference 11개, sitemap 등재 URL 68개(404 제외)를 저장소에서 다시 확인했다.
- 최신 추가 범위는 Packaging Quality & Damage Control 허브 1개, 계산기 4개, Guide 1개, Reference 1개다. 이미 완료된 이 범위는 반복 구현하지 않았다.
- 홈페이지 footer 다음의 KittyLaunch, sellwithboost, twelve.tools, findly.tools, BoostDomainRating 배지 5개는 사용자 관리 영역이다. 이번 작업에서 HTML, 링크, 위치, 구조, 스타일, 생성 로직을 수정하지 않았다.

### 조사 방법과 한계

- 정확한 유료 검색량 도구에는 접근하지 못했으므로 검색량 수치를 만들지 않았다. 실제 검색 결과의 도구형 페이지 비중, 반복되는 장기 검색어, 최근 실무 질문, 무료 도구·SaaS의 입력/결과 범위를 근거로 판단했다.
- 대표 검색어: `ecommerce return processing cost calculator`, `reverse logistics calculator free`, `packaging supplier quote comparison calculator MOQ`, `packaging quantity discount price break calculator`, `pick pack error rate calculator`, `order accuracy calculator fulfillment`, `split shipment vs consolidated shipping cost calculator`, `packaging sustainability empty space calculator`.
- 조사 축: Returns & Reverse Logistics, Packaging Purchasing & Quote Analysis, Fulfillment Accuracy & Rework, Shipment Consolidation, Packaging Sustainability.

### 확인한 검색 수요와 주요 경쟁 범위

- Returns & Reverse Logistics: 반품률, 반품 1건 비용, 재입고 노동, 회수 가능한 상품 가치, 반품률 개선 효과를 계산하려는 반복 의도가 검색 결과와 실무 질문에서 확인됐다. 그러나 Calcrux Return Rate Calculator, Eightx Real Cost of Returns, Ecombone Return Cost, theCalcs Returns Cost Impact, ShipWave Returns Cost Calculator가 이미 무료로 연간 비용·건당 비용·회수 가치·개선 시나리오를 제공한다.
  - https://calcrux.com/tools/ecommerce/return-rate-calculator
  - https://eightx.co/tools/real-cost-of-returns-calculator/
  - https://ecombone.com/tools/return-cost
  - https://www.thecalcs.com/calculators/business-marketing/returns-cost-impact-calculator
  - https://shipwave.app/tools/returns-cost-calculator
- Packaging Purchasing & Quote Analysis: 실제 견적의 운임·수수료·MOQ·리드타임·셋업비와 수량 할인 때문에 표시 단가만 비교할 수 없다는 의도가 확인됐다. Packmatch와 HoleScale은 포장 공급업체 견적·MOQ·리드타임 비교를, ZentPak은 포장 가격 구간을, QuoteCostCalc·KeyBS·worowo는 복수 공급업체의 landed/true unit cost 비교를, MonsiTools는 MOQ·보관비·판매 속도 기반 손익 판단을 제공한다. Colorado Sun의 포장 계산기는 tooling amortization도 포함한다.
  - https://custompackagingcompare.com/
  - https://holescale.com/
  - https://zentpak.com/packaging-cost-calculator/
  - https://quotecostcalc.com/
  - https://keybs.io/calculator/supplier-quote-comparison
  - https://www.worowo.com/business-calculators/unit-price-comparison/
  - https://monsitools.com/tools/moq-break-even-finder/
  - https://resources.coloradosuninc.com/calculators/plastic-packaging/plastic-packaging-cost-calculator/
- Fulfillment Accuracy & Rework: 오류 없는 주문 비율, 오피킹 비용, 재작업 시간을 계산하려는 의도와 분모를 주문/품목/배송 중 무엇으로 정의할지에 대한 실무 질문이 확인됐다. Logiwa Picking Accuracy Calculator가 정확도 공식을 무료 제공하고, Luis Dev Studio Pick-and-Pack Cost Calculator는 오류율과 재작업 비용을 이미 총 pick-and-pack 비용에 포함한다. WMS·3PL SaaS가 실행 데이터와 연결하는 영역도 강하다.
  - https://www.logiwa.com/resources/free-calculators/picking-accuracy-calculator
  - https://luisdevstudio.com/tools/pick-and-pack-cost-calculator
  - https://www.abelwomack.com/wp-content/uploads/KR-CalculatingTrueCostofAccuracy-whitepaper.pdf
- Shipment Consolidation: 복수 주문을 따로 보내는 경우와 합배송하는 경우의 운송비·처리비·고객 부담·마진을 비교하려는 의도가 확인됐다. InstaSupport의 무료 도구가 해당 시나리오를 이미 직접 비교하며, Pack Prep Tools의 Bundle Packing Cost, Multi-Item Box Fit, Case Pack, Carton Count와도 입력·결과 경계가 겹친다.
  - https://instasupport.io/tools/bundling-consolidation-savings-calculator
- Packaging Sustainability: empty space, right-sizing, material use, CO2/환경 영향 의도는 확인됐다. Packsize는 박스 수·치수·빈 공간을 사용한 무료 sustainability calculator를 제공하고, Australian Recycling Label Marketplace도 소기업용 Packaging Impact Calculator를 제공한다. 환경 환산계수와 규정 판단을 독자 기본값으로 넣으면 검증·지역·시점 위험이 생긴다.
  - https://www.packsize.com/resources/sustainability-calculator
  - https://www.arlmarketplace.org.au/resources/The%20Packaging%20Impact%20Calculator

### 기존 페이지 중복 검토

- 반품 비용은 Shipping Damage Rate, Packaging Failure Cost, Order Packing Time, Packaging Cost와 비용·처리시간 입력이 겹치며, 반품 정책·매출·상품 회수까지 확장하면 Pack Prep Tools의 outbound packaging 범위를 벗어난다.
- 견적/MOQ 도구는 Monthly Packaging Spend, Packaging Material Budget, Packaging Supply Reorder Point, Packaging Waste Allowance와 구매량·사용량·현금·폐기 허용량이 겹친다. 복수 견적 정규화만 독립적이지만, 그 하나만으로 4개 이상의 강한 도구 클러스터가 되지 않는다.
- 정확도/재작업 도구는 Shipping Damage Rate, Packaging Failure Cost, Labor Capacity per Shift, Order Packing Time과 비율·비용·노동시간 계산이 겹치고, pick accuracy는 포장보다 WMS/warehouse execution 의도가 강하다.
- 합배송은 Bundle Packing Cost, Multi-Item Box Fit, Case Pack, Carton Count와 직접 연결되지만 별도 클러스터로 만들면 기존 계산을 다른 이름으로 재구성하게 된다.
- 지속가능성은 Box Utilization, Void Fill, Packaging Waste Allowance, Box Volume과 empty-space·재료량 핵심 계산이 겹친다. 검증된 지역별 환경계수 없이 탄소 결과를 추가하지 않는다.

### 후보별 판정

- Returns & Reverse Logistics — 기각. 실제 수요는 강하지만 무료 경쟁이 포화되어 있고, 최소 4개 도구를 만들면 기존 품질·비용·노동 계산과 중복되거나 반품 정책/매출 영역으로 벗어난다.
- Packaging Purchasing & Quote Analysis — 보류. 실제 견적 비교 의도는 명확하지만 전문 포장 견적 플랫폼과 무료 supplier comparison 도구가 강하다. Quote Comparison 한 개는 차별화 여지가 있으나 MOQ Coverage, Setup Amortization, Price Break, Purchase Schedule을 함께 만들면 기존 예산·reorder·waste 도구와 중복된다.
- Fulfillment Accuracy & Rework — 기각. 무료 정확도/비용 계산기와 WMS SaaS가 강하고 Pack Prep Tools의 포장 중심 범위보다 창고 피킹 운영에 가깝다.
- Shipment Consolidation — 기각. 강한 무료 직접 경쟁 도구가 있으며 기존 bundle/carton/fit 도구와 핵심 의도가 겹친다.
- Packaging Sustainability — 기각. 기존 right-sizing 도구와 중복되고, 환경 환산계수·규정 해석을 안전하게 유지할 근거와 운영 체계가 현재 없다.

### 최종 결정과 변경 범위

- 최종 결정: **NO-GO — 신규 클러스터와 공개 페이지를 구현하지 않음.**
- 구현 조건 중 `기존 계산과 실질적으로 다른 독립적 반복 사용 도구 4개 이상`과 `강한 무료 경쟁 대비 명확한 차별점`을 동시에 충족한 후보가 없다.
- 숫자를 맞추기 위한 약한 계산기, 이름만 바꾼 기존 계산, 설명용 허브·Guide·Reference를 추가하지 않았다.
- 프로덕션 HTML, CSS, JavaScript, 생성기, URL, sitemap, robots, llms, 페이지 원장, 사용자 관리 배지 영역은 모두 변경하지 않았다. 변경 파일은 이 `handover.md` 1개뿐이다.
- 최종 수량은 공개 HTML 69개, 계산기 36개, Guides 13개, Reference 11개, sitemap URL 68개로 유지한다.

### QA와 추후 재검토 조건

- 자동 QA: PASS — 공개 HTML 69개, sitemap URL 68개, JavaScript 5개, 계산기 36개, Guides 13개, Reference 11개, 긴 문단·문장 중복 0.
- 계산 검증: PASS — 계산기 36개, 독립 검사 181개.
- 변경 범위 확인: PASS — `git diff --check` 통과, 변경 파일은 `handover.md` 1개뿐이며 index/생성기/CSS/JavaScript/sitemap/robots/llms diff 0. 저장소의 사용자 관리 배지 링크 수 5개 유지.
- 브라우저 smoke QA: PASS — 실도메인 Homepage, Tools, Quality 허브, Shipping Damage Rate Calculator를 1440/1280/1024/768/390px에서 확인한 20개 조합 모두 가로 넘침 0, H1·Header·Footer 존재, NaN/Infinity 0.
- 계산기 UI: PASS — 390px 실도메인에서 1,250건 중 14건 입력 시 `1.12% observed damage rate`, Reset 후 기본 안내 복원, 10건 중 11건 입력 시 `Damaged shipments cannot exceed shipments reviewed.` 오류 표시, 콘솔 오류 0.
- 모바일/사용자 관리 영역: PASS — 390px 메뉴 열림과 `aria-expanded=true`, footer 뒤 KittyLaunch·sellwithboost·twelve.tools·findly.tools·BoostDomainRating 배지 5개 노출, 가로 넘침 0.
- 프로덕션 코드 변경이 없으므로 신규 계산 정상·경계·오류 테스트나 전체 69페이지 재렌더 대상은 없다. 위 회귀 검사와 대표 실도메인 5폭 smoke QA로 현 상태를 검증했다.
- HIGH 위험: 없음.
- MEDIUM 위험: 정확한 검색량·Search Console query·GA4 사용 데이터 없이 검색 결과 구성으로 판단했다. 이 기록은 수요 부재가 아니라 현재 차별화 근거 부족을 의미한다.
- MEDIUM 위험: `scripts/generate-site.js`에는 과거 사용자 관리 배지 4개가 포함되어 있고 현재 `index.html`에는 사용자가 추가한 배지 5개가 있다. 사용자 지시에 따라 이번 작업에서는 생성기와 배지 영역을 수정하지 않았다. 향후 사이트 생성 작업은 배지 영역을 먼저 별도 보존하고 생성 후 정확히 복원·비교해야 한다.
- 재검토 신호: Search Console에서 `packaging supplier quote comparison`, `packaging MOQ calculator`, `packaging price break calculator` 계열이 반복 노출되거나, 사용자 요청/GA4에서 복수 공급업체 견적 비교 요구가 확인될 때 Packaging Purchasing 단일 도구부터 다시 검증한다.
- 다음 권장 작업: 최소 30일의 기존 36개 계산기별 진입·계산 실행·검색어 데이터를 수집해 약한 기존 도구와 실제 수요 공백을 먼저 확인한다. 공개 페이지 수 확대보다 관찰 데이터에 근거한 보강을 우선한다.
- 다음 권장 모델: Sol / 추론 강도 중간.


## 2026-08-10 — 전체 사이트 재감사 및 사용자 관리 배지 재생성 보호

### 시작 상태와 실제 규모

- 시작 커밋: `38c89d498504f18aadd69a85c11ef75221b65dfe`, 브랜치 `main`, `origin/main`과 일치, working tree clean.
- 실제 공개 HTML 69개: 기본·허브 및 기타 9개, 계산기 36개, Guides 13개, Reference 11개.
- sitemap URL 68개(404 제외). `llms.txt`는 계산기 36개, Guides 13개, Reference 11개를 동일 URL로 열거한다.
- 계산기 분포: Package size and fit 7, Materials and usage 4, Cost and inventory 9, Labor and workflow 5, Master cartons 3, Pallet planning 4, Quality and damage control 4.
- 최신 추가 범위는 2026-08-02 Packaging Quality & Damage Control의 허브 1개, 계산기 4개, Guide 1개, Reference 1개이며 반복 구현하지 않았다.
- GSC/GA4 성과 데이터: 현재 작업 환경에 인증된 Search Console·GA4 데이터나 전용 연결이 없어 query, impression, CTR, landing, engagement, 계산 실행 수치를 확인하지 못했다. 숫자를 추정하지 않았다. 공개 페이지의 기존 GA4 ID `G-XR7JWJ36CD` 존재 여부만 저장소와 브라우저에서 검증했다.

### 감사 범위와 후보 비교

- 계산 정확성·기능: 전체 36개 계산기, 입력 검증, 단위, 반올림, Reset·오류 흐름과 독립 검사 181개를 확인했다. 대표 독립 교차계산은 DIM weight `960 ÷ 139 = 6.906... → 6.91 lb`, Box Size `10 + 2 × (0.5 + 0.25) = 11.5 in`, Shipping Damage Rate `14 ÷ 1,250 × 100 = 1.12%`, Packaging Failure Cost `(24 + 11 + 6 + (12 ÷ 60 × 21) + 3) × 18 = $867.60`과 일치했다. 즉시 수정할 계산 오류 근거는 없었다.
- 콘텐츠·결과 해석: 계산기 36개, Guides 13개, Reference 11개가 기존 깊이 기준을 통과했고 긴 문단·문장 중복 0, assumptions·limitations·worked example·관련 workflow 누락 0이었다. word count만 늘릴 근거가 없어 기각했다.
- UX·모바일: 라이브 홈페이지 1440/1280/1024/768/390px와 대표 계산기를 확인해 가로 넘침, Header/H1 충돌, NaN/Infinity, 콘솔 오류가 없었다. 390px 메뉴와 계산·Reset·오류 상태가 정상이라 공통 UI 변경을 기각했다.
- 내부 연결: 모든 계산기·Guide·Reference는 허브에서 도달 가능하고 고아 페이지가 없다. `tools/carton-cube.html`은 허브 외 직접 유입 링크가 없어 상대적으로 약한 후보지만 GSC/GA4 검색·사용 신호가 없고 기능 결함도 아니므로 이번에는 변경하지 않았다.
- 기존 검색 신호 페이지 보강: 실제 GSC/GA4 데이터 없이 특정 페이지의 CTR·순위·engagement 개선을 주장할 수 없어 기각했다.
- 신규 Tool·클러스터: 2026-08-08의 REJECT/HOLD 후보를 뒤집을 새 데이터가 없고 기존 페이지 개선보다 가치가 높다는 증거가 없어 재조사·구현하지 않았다.
- 사용자 관리 영역 보존: **채택.** 현재 `index.html`에는 KittyLaunch, sellwithboost, twelve.tools, findly.tools, BoostDomainRating 5개가 있으나 생성기 원본에는 4개만 있었다. 격리 복사본에서 기존 생성기를 실행하자 실제로 5개가 4개로 줄고 BoostDomainRating이 유실됐다. 추측이 아니라 재현 가능한 사용자 변경 손실 위험이며 다른 후보보다 우선순위가 높았다.

### 최종 결정과 구현

- 최종 결정: **GO — 사용자 관리 홈페이지 배지의 재생성 손실 방지.**
- `scripts/generate-site.js`가 생성 전 현재 `index.html`의 `</footer>`와 homepage `site.js` 사이 사용자 관리 영역을 읽어 그대로 재사용하도록 변경했다.
- 현재 파일이 없는 최초 생성용 fallback에도 기존 5개 배지를 현재 순서로 포함했다.
- 기존 홈페이지에서 사용자 관리 영역의 경계를 안전하게 찾지 못하면 생성 시작 전에 오류로 중단한다.
- 생성될 홈페이지의 사용자 관리 블록이 읽어 둔 원본과 정확히 일치하지 않으면 `index.html`을 쓰기 전에 오류로 중단한다. 향후 템플릿 변경도 조용히 배지를 삭제할 수 없다.
- 실제 `index.html`의 배지 HTML, href, 표시 텍스트, 이미지, 개수 5개, 순서, footer 다음 위치는 변경하지 않았다. 프로덕션 HTML·CSS·계산 JavaScript·URL·sitemap·robots·llms·registry 데이터도 변경하지 않았다.
- 변경 파일: `scripts/generate-site.js`, `handover.md` 2개.

### QA 결과

- 생성기 격리 회귀: PASS — 생성 전후 사용자 관리 블록 exact match, 배지 5개 모두 유지. 의도적으로 homepage 템플릿에서 사용자 관리 블록을 누락시킨 변형은 exit 1로 실패했고 `index.html` 해시는 쓰기 전후 동일했다.
- JavaScript syntax: PASS — `node --check scripts/generate-site.js`.
- 자동 QA: PASS — 공개 HTML 69개, sitemap URL 68개, JavaScript 5개, title/description/canonical/H1/GA4/JSON-LD, 중복 ID, 내부 링크, orphan, robots/sitemap/llms, 404 noindex 일치.
- 콘텐츠 QA: PASS — 계산기 36개, Guides 13개, Reference 11개, 긴 문단·문장 중복 0.
- 계산 검증: PASS — 계산기 36개, 독립 검사 181개.
- 로컬 브라우저: PASS — 홈페이지 1440/1280/1024/768/390px에서 배지 href·이미지 5개와 순서 유지, 가로 넘침 0, Header/Footer/H1/GA4 유지, NaN/Infinity·콘솔 오류 0. 390px 메뉴 `aria-expanded=true`와 navigation 노출 확인.
- 대표 계산기: PASS — 390px Shipping Damage Rate에서 1,250/14 입력 시 `1.12% observed damage rate`, Reset 후 기본 안내 복원, 10/11 입력 시 `Damaged shipments cannot exceed shipments reviewed.`, 가로 넘침·콘솔 오류·NaN/Infinity 0.
- 라이브 변경 전 기준: 홈페이지 5개 폭에서 배지 5개, 가로 넘침 0, Header/Footer/H1/GA4 유지. 대표 계산기 정상·Reset·오류와 콘솔 오류 0 확인.
- `git diff --check`: PASS. 사용자 관리 영역 및 `index.html` diff 0.
- 최종 규모: 공개 HTML 69개, 계산기 36개, Guides 13개, Reference 11개, sitemap URL 68개.

### 남은 위험과 재검토 조건

- HIGH: 없음. 재현된 5→4 배지 손실 경로는 보호했다.
- MEDIUM: GSC/GA4 성과 데이터가 없어 기존 페이지의 검색·사용 우선순위를 정하지 못했다. 최소 30일의 query·landing·계산 실행 데이터가 확보되면 기존 페이지 개선을 다시 비교한다.
- LOW: 사용자 관리 영역 경계가 `</footer>`와 homepage `site.js` 위치에 의존한다. 구조가 바뀌면 생성기가 실패하도록 설계되어 조용한 손실은 없지만, 의도적 공통 footer/script 구조 변경 시 보존 경계도 함께 갱신해야 한다.
- LOW: Carton Cube Calculator의 직접 내부 유입 링크는 허브 1개뿐이다. Search Console에서 carton cube·shipment cube query가 반복 노출되거나 GA4에서 관련 master-carton 흐름 이탈이 확인될 때 문맥 링크를 추가 검토한다.
- LOW: 운송사 divisor, 포장재 yield, 공급 리드타임, 작업 속도·단가는 최신 운영 자료로 주기 검토한다.
- 다음 시작 조건: GSC에서 기존 페이지가 5~30위 query 노출 또는 높은 impression·낮은 CTR을 보이거나, GA4에서 특정 계산기의 진입 대비 계산 실행·관련 이동이 약하거나, 사용자 관리 배지·footer·homepage script 구조를 의도적으로 변경할 때 재감사한다.


## 2026-08-10 — Packaging trial Decision guide mobile table repair

### Problem and cause

- Affected URL: `https://packpreptools.com/guides/packaging-trial-and-damage-review.html`.
- At a 390px mobile viewport, each `Observation` row header stayed at about 98.8px while its `Operational response` cell dropped to the next line at full width. This left roughly 256px of unused space to the right of the observation and visually separated the paired content, even though horizontal overflow was zero.
- The page is generated by `scripts/generate-site.js`; the generated guide HTML is not the authoritative source by itself.
- The shared mobile rule set `.content-table th, .content-table td { width: 100%; }`, but the more specific desktop rule `.content-table tbody th { width: 28%; }` continued to win in the cascade. Other Guide and Reference tables also depend on the shared `.content-table` behavior, so changing the global selector would have altered unrelated pages.

### Implementation scope

- `scripts/generate-site.js` adds `decision-guide-table` only to the Decision guide table for the `packaging-trial-and-damage-review` guide.
- `assets/styles.css` adds one rule inside the existing `max-width: 680px` breakpoint: `.content-table.decision-guide-table tbody th { width: 100%; }`.
- The target page receives a target-specific stylesheet cache version so the deployed page fetches the corrected CSS immediately without regenerating cache-query diffs across every page.
- `guides/packaging-trial-and-damage-review.html` was regenerated from the authoritative generator. No calculator, other Guide/Reference table, common table structure, footer, or user-managed badge markup was changed.

### Viewport QA

- 1440px: PASS — table width 880px; Observation about 246.1px and response about 632.9px; both remain `table-cell` in the same row; overflow, clipping, overlap, and console errors 0.
- 1280px: PASS — table width 880px; the same readable two-column layout is retained; overflow, clipping, overlap, and console errors 0.
- 1024px: PASS — table width 880px; the same readable two-column layout is retained; overflow, clipping, overlap, and console errors 0.
- 768px: PASS — table width 721px; Observation about 201.6px and response about 518.4px; both remain in the same row; overflow, clipping, overlap, and console errors 0.
- 390px: PASS — each data row is a 355px-wide card-like group; Observation and response are both about 353px wide and displayed as blocks with a 0px vertical gap. The prior empty area is reduced to the 1px table border, long response text wraps naturally, the shared mobile treatment visually hides the redundant `thead`, and horizontal overflow, clipping, overlap, and console errors are all 0.

### Regression and protection QA

- Homepage at 390px: PASS — horizontal overflow 0, console warning/error 0, and all 5 user-managed badges remain present: KittyLaunch, sellwithboost, twelve.tools, findly.tools, and BoostDomainRating.
- Tools listing at 390px: PASS — horizontal overflow and console warning/error 0.
- Shipping Damage Rate Calculator at 390px: PASS — 1,250/14 produces 1.12%, Reset clears both fields and restores the prompt, and 10/11 produces `Damaged shipments cannot exceed shipments reviewed.`; horizontal overflow and console errors 0.
- `guides/how-to-measure-a-box.html` and `reference/packaging-quality-metrics.html`: PASS at 390px and 1440px — both retain only the shared `content-table` class, have no horizontal overflow, and preserve their existing mobile and desktop behavior. The target-only class is absent.
- Generator badge preservation: PASS — the complete user-managed badge block is byte-for-byte identical before and after generation; badge count, href, images, order, and footer position remain 5 and unchanged. `index.html` diff is 0.
- Automated QA: PASS — JavaScript syntax; 69 HTML pages, 68 sitemap URLs, 5 JavaScript files; 36 calculators, 13 Guides, 11 References; duplicate long paragraphs/sentences 0.
- Calculation verification: PASS — 36 calculators and 181 independent checks.
- `git diff --check`: PASS.


## 2026-08-10 — Last reviewed 종료부와 Shipping Damage Rate 초기 입력 UX

### 조사 결과와 디자인 판단

- `meta-line`은 공개 HTML 63곳에서 63회 사용된다: Tools 36, Guides 13, Reference 11, About/Contact/Privacy 3. 모든 사용처의 내용은 `Last reviewed:`이며 다른 의미의 구분 요소에는 사용되지 않는다.
- 기존 `.meta-line`은 `margin-top: 2.5rem`, `padding-top: 0.8rem`, `border-top: 1px solid var(--slate-200)`였다. Related links가 이미 위쪽 2px 선과 각 항목의 아래쪽 1px 선으로 닫힌 뒤 40px 간격, 패딩, 별도 선이 다시 나와 모바일과 데스크톱 모두 중복 구분처럼 보였다.
- `Last reviewed`는 콘텐츠 구획이 아니라 보조 메타정보이므로 전용 공통 class에서 선과 패딩을 제거하고 24px 수직 간격만 유지하는 전역 수정이 가장 일관되고 안전하다고 판단했다. Related links와 다른 컴포넌트의 border는 변경하지 않았다.

### Calculator 기본값 감사와 구현

- 전체 Calculator 36개, 숫자 입력 182개를 감사했다. 32개 계산기는 현재 기본값만으로 정상 계산된다. `value="0"` 기본값과 placeholder만 있는 입력은 0개였다.
- 빈 값으로 시작하는 계산기는 최신 품질 도구 4개였다: Shipping Damage Rate, Packaging Failure Cost, Packaging Trial Comparison, Package Weight & Dimension Variance.
- 실제 수정은 Shipping Damage Rate 1개뿐이다. 두 입력은 의미가 단순하고 `100 reviewed / 1 damaged = 1%`가 즉시 이해 가능한 예시인 반면, 나머지 세 계산기는 실제 직접비·통제 시험·측정값과 조직별 tolerance가 필요해 임의값이 운영 기준으로 오해될 위험이 크므로 빈 상태를 유지했다.
- Shipping Damage Rate 기본값은 `Shipments reviewed = 100`, `Shipments with observed damage = 1`이다. 입력 패널에 `Example values are illustrative, not industry benchmarks.`를 표시해 업계 평균이나 권장 손상률이 아님을 명시했다.
- 첫 진입 결과 패널은 계산 완료로 표시하지 않고 기존 `idle` 안내를 유지한다. Calculate 후 정확히 `1% observed damage rate`, 99건 미기록 손상, 100건당 1건을 표시한다.
- Reset은 HTML form의 정의된 기본값 100/1로 복원하며 결과 패널과 오류는 기존 `site.js` 흐름으로 `idle` 상태와 `Enter your package details to begin.` 안내로 돌아간다.

### 변경 범위

- authoritative source: `scripts/generate-site.js`의 Shipping Damage Rate registry, 선택적 manifest note 생성, Last reviewed 사용 페이지용 stylesheet cache version.
- 공통 스타일: `assets/styles.css`의 `.meta-line`과 새 `.manifest-note`.
- 생성 HTML: Last reviewed를 사용하는 63개 페이지는 새 stylesheet version만 반영했고, Shipping Damage Rate에는 추가로 100/1과 예시 안내가 반영됐다. 홈페이지와 Last reviewed가 없는 허브·기타 페이지에는 의미 있는 diff가 없다.

### QA

- 로컬 브라우저 1440/1280/1024/768/390px: 홈페이지, Packaging Trial and Shipping Damage Review, Shipping Damage Rate, How to Measure a Box, Packaging Quality and Damage Metrics, Dimensional Weight, Packaging Failure Cost의 35개 조합을 확인했다. 모든 조합에서 horizontal overflow 0, 실제 clipping 0, overlap 0, input overflow 0, console error 0.
- Last reviewed: 5개 폭 모두 border-top 0px, padding-top 0px, Related links 다음 간격 24px. Guide/Reference/Tool에서 동일하게 자연스러운 종료 구조를 유지한다.
- Shipping Damage Rate: 첫 진입 100/1과 idle; Calculate 1%; 1,250/14 재계산 1.12%; 3/1 반올림 33.33%; Reset 100/1과 idle; blank·0 denominator·negative는 `Shipments reviewed must be greater than zero.`; 10/11은 `Damaged shipments cannot exceed shipments reviewed.`; NaN/Infinity는 finite-number 오류. 모든 상태에서 overflow와 console error 0.
- 390px 모바일 메뉴: `aria-expanded=true`, navigation 노출 정상.
- 대표 회귀 계산기: Dimensional Weight 기본값으로 6.91 lb, Reset 후 기존 기본값과 idle 복원. Packaging Failure Cost는 빈 초기 상태와 필수값 오류를 유지하고 예시 입력에서 $867.60. 콘솔 오류와 overflow 0.
- 자동 QA: PASS — 69 HTML, sitemap URL 68, JavaScript 5; Calculator 36, Guides 13, Reference 11; 긴 문단·문장 중복 0.
- 계산 검증: PASS — 36개 계산기, 독립 검사 181개. JavaScript syntax와 `git diff --check`도 PASS.
- 사용자 관리 영역: generator 실행 전후 홈페이지의 KittyLaunch, sellwithboost, twelve.tools, findly.tools, BoostDomainRating 5개 HTML/href/이미지/개수/순서/위치 보존. `index.html` diff 0.

### 남은 위험

- Shipping Damage Rate의 100/1은 입력 방법을 보여 주는 예시일 뿐 실제 운영 목표가 아니다. 안내 문구를 제거하거나 결과를 자동 계산 상태로 바꾸면 벤치마크로 오해될 위험이 다시 커진다.
- Last reviewed 전용 class라는 현재 계약이 바뀌어 다른 의미의 요소에 `meta-line`을 재사용할 경우 새 요소에는 별도 component class를 사용해야 한다.


## 2026-08-10 — Calculator 입력 설명 표 모바일 공통 수정

### 실제 문제와 전체 영향 범위

- 사용자가 확인한 URL은 `https://packpreptools.com/tools/shipping-damage-rate.html`과 `https://packpreptools.com/tools/dimensional-weight.html`이다.
- generator와 36개 Calculator HTML을 전수 조사한 결과, 모든 Calculator가 `How to choose the inputs` 아래에서 동일한 `<table class="content-table">`과 `tbody > tr > th + td` 구조를 사용했다. 전체 입력 설명 행은 182개다.
- 라이브 390px 기준 36개 모두 첫 `th`가 98.8px, 설명 `td`가 353px였다. 첫 셀은 행 폭의 27.8%만 차지한 채 block으로 남았고, 설명은 다음 줄 전체 폭으로 내려가 첫 셀 오른쪽에 255.2px가 비었다. horizontal overflow는 없지만 36개 모두 동일한 시각 결함이었다.
- 데스크톱 규칙 `.content-table tbody th { width: 28%; }`는 class + element 2개의 specificity를 가진다. 공통 680px 모바일 규칙 `.content-table th { width: 100%; }`보다 강해서 `display: block`은 적용되지만 첫 셀의 width만 28%로 남았다.
- 이전 Decision guide 수정은 `.content-table.decision-guide-table tbody th`만 대상으로 했으므로 `decision-guide-table` class가 없는 Calculator에는 적용되지 않았다. Guide와 Reference도 `.content-table`을 공유하므로 무제한 전역 override는 사용하지 않았다.

### 공통 구현과 문구 정리

- authoritative source인 `scripts/generate-site.js`가 모든 Calculator 입력 설명 표에 공통 `calculator-input-table` class를 생성한다.
- 기존 `max-width: 680px` 구간에 `.content-table.calculator-input-table tbody th { width: 100%; }`를 추가했다. `!important` 없이 데스크톱 규칙보다 높은 specificity로 Calculator component만 교정한다.
- 390px 수정 후 36개 Calculator, 182개 행 모두 `th`와 `td`가 353px로 행 폭 355px의 99.4%를 차지한다. 오른쪽 잔여는 1px 테두리뿐이고 두 셀의 vertical gap은 0px다. 실패 페이지, clipping, overflow, console error는 모두 0이다.
- `fieldAdvice()`가 모든 셀 앞에 Calculator 전체 제목을 반복하던 공통 접두사를 제거했다. 182개 행 모두 입력 이름 바로 아래에서 `Measure…`, `Count…`, `Enter…` 등 설명으로 시작하며 의미 정보는 유지된다. 공통 component 안내는 본문 고유성 검사에서 제외해 의도적 재사용과 실제 본문 중복을 구분했다.
- 새 CSS가 필요한 Calculator 36개만 `styles.css?v=20260810-calculator-inputs`로 cache version을 갱신했다. Guide, Reference, 홈페이지, 허브에는 의미 있는 diff가 없다.

### 자동 회귀 검사

- `scripts/qa.js`에 각 Calculator가 정확히 한 개의 `content-table calculator-input-table`을 가지는지 검사하는 규칙을 추가했다.
- 입력 안내에 `Calculator:` 제목 접두사가 다시 생성되면 실패한다.
- scoped CSS selector와 `width: 100%` override가 사라지면 실패한다.
- QA 출력은 `RESPONSIVE TABLE QA PASS — 36 calculator input-definition tables use the scoped mobile override`를 추가로 보고한다. 저장소에 브라우저 런타임 의존성을 추가하지 않고 기존 정적 QA 흐름에 자연스럽게 포함했다.

### 5 viewport와 회귀 QA

- 1440/1280/1024px: Calculator 표는 879px 행에서 `th` 246.1px, `td` 632.9px의 기존 2열 `table-cell` 구조를 유지했다.
- 768px: 720px 행에서 `th` 201.6px, `td` 518.4px의 2열 구조를 유지했다.
- 390px: 355px 행에서 `th`와 `td` 모두 353px block, vertical gap 0px, clipping/overlap/horizontal overflow 0.
- 필수 50개 조합: Shipping Damage Rate, Dimensional Weight, Packaging Cost, Pallet Utilization, Packaging Failure Cost, 대상 Decision guide, 다른 Guide, Reference, 홈페이지, Tools 허브를 5개 폭에서 확인했다. horizontal overflow, cell clipping, element overlap, input overflow, console error 모두 0. 모바일 메뉴도 정상이다.
- 390px 전체 Calculator 전수: 36/36 페이지, 182/182 행 정상. 동일 결함 잔존 페이지 0.
- Shipping Damage Rate는 100/1과 illustrative 안내, Calculate 1%, Reset 100/1 + idle을 유지했다. Dimensional Weight는 기존 기본값과 Calculate 6.91 lb, Reset idle을 유지했다.
- Decision guide는 390px에서 Observation/response 모두 353px로 유지됐다. `.meta-line`은 border-top 0px, margin-top 24px를 유지했다.
- 자동 QA PASS: 공개 HTML 69, sitemap URL 68, JavaScript 5, Calculator 36, Guide 13, Reference 11, 긴 본문 문단·문장 중복 0. 계산 검증 36개/181회와 `git diff --check` PASS.
- generator 실행 후 홈페이지 사용자 관리 배지 KittyLaunch, sellwithboost, twelve.tools, findly.tools, BoostDomainRating 5개의 HTML/href/이미지/개수/순서/위치가 보존됐고 `index.html`은 exact match, diff 0이다.

### 남은 위험

- `calculator-input-table`은 생성기 소유 Calculator 설명표 전용 계약이다. 향후 별도 Calculator template을 추가하면 새 표에도 이 class와 QA 규칙을 적용해야 한다.
- 정적 QA는 component class와 scoped CSS 계약을 보호하고, 이번 작업의 실제 computed width 전수 검증은 브라우저에서 수행했다. CSS cascade를 대규모로 재구성할 때는 390px computed width 전수 QA를 다시 실행한다.


## 2026-08-10 — 신규 검색 클러스터 재탐색 NO-GO

### 시작 상태와 실제 사이트 규모

- 시작 commit: `6c977689035b5078810ea741cc29f2949d4c4399`, branch `main`, `origin/main`과 일치, working tree clean.
- 실제 공개 HTML 69개: 기본·허브·기타 9, Calculator 36, Guide 13, Reference 11. sitemap URL은 68개다.
- Calculator 분포: Package size and fit 7, Materials and usage 4, Cost and inventory 9, Labor and workflow 5, Master cartons 3, Pallet planning 4, Quality and damage control 4.
- 이번 조사에서는 최근 검토된 Returns & Reverse Logistics, Packaging Purchasing & Quote Analysis, Fulfillment Accuracy & Rework, Shipment Consolidation, Packaging Sustainability와 이미 구현된 Packaging Quality & Damage Control을 제외했다. 이름이나 persona만 바꾼 변형도 신규 후보로 인정하지 않았다.
- GSC/GA4 query·impression·landing 데이터와 유료 keyword-volume 도구는 현재 환경에 연결되어 있지 않다. 따라서 정확한 월간 검색량 수치는 만들지 않았고, 실제 검색 결과의 존재·구성, exact-intent 제목, 무료 interactive tool의 입력·출력 깊이, 관련 질문과 커뮤니티 반복 문제만 사용했다.

### 새로 탐색한 후보와 검색어

1. **Packaging Automation & Equipment Economics**
   - 검색어: `packaging machine ROI calculator`, `packaging automation payback calculator`, `case sealer labor savings calculator`, `packaging line bottleneck calculator`, `manual vs automated packaging cost calculator`.
   - 가능한 Tool: automation payback, manual-vs-machine labor cost, case-sealer break-even, packaging-line bottleneck, equipment capacity comparison.
   - 가장 가까운 기존 Tool: Labor Capacity per Shift, Order Packing Time, Prep Batch Time, Packaging Cost per Order.
2. **Packaging Changeover & Downtime**
   - 검색어: `packaging changeover time calculator`, `changeover cost calculator packaging line`, `SMED calculator`, `packaging downtime cost calculator`.
   - 가능한 Tool: changeover cost, SMED time saving, downtime cost, batch-size/setup allocation, recovered capacity.
   - 가장 가까운 기존 Tool: Prep Batch Time, Labor Capacity per Shift, Order Packing Time, Packaging Failure Cost.
3. **Label Roll & Printer Runtime Planning**
   - 검색어: `label roll calculator`, `labels per roll calculator`, `label roll length calculator`, `label printer roll runtime calculator`.
   - 가능한 Tool: labels per roll, roll length from diameter, finished roll diameter, printer runtime, roll-change frequency.
   - 가장 가까운 기존 Tool: Label Cost, Insert Quantity, Packaging Supply Reorder Point.
4. **Stretch Film & Pallet Wrap Planning**
   - 검색어: `stretch wrap calculator`, `stretch film per pallet calculator`, `pallet wrap usage calculator`, `stretch wrap cost per pallet calculator`.
   - 가능한 Tool: film length per pallet, pallets per roll, cost per pallet, pre-stretch comparison, roll forecast.
   - 가장 가까운 기존 Tool: Tape Usage, Packaging Material Budget, Packaging Supply Reorder Point, Pallet Height/Utilization.
5. **Roll/Sheet Cut Yield & Layout Planning**
   - 검색어: `sheet yield calculator`, `packaging sheet cut layout calculator`, `roll material cut yield calculator`, `foam sheet cutting layout calculator`.
   - 가능한 Tool: rectangular parts per sheet, sheets required, waste/yield, roll pitch yield, cut-cost per part.
   - 가장 가까운 기존 Tool: Insert Quantity, Bubble Wrap, Packing Paper, Packaging Waste Allowance.
6. **Packaging Supply Storage & Space Planning**
   - 검색어: `packaging material storage space calculator`, `carton storage space calculator`, `packaging inventory storage capacity calculator`, `warehouse storage space calculator`.
   - 가능한 Tool: flat-carton storage cube, shelf/bin capacity, pallet-position requirement, days-of-supply footprint, storage cost.
   - 가장 가까운 기존 Tool: Box Volume, Carton Cube, Pallet planning tools, Packaging Supply Reorder Point, Packaging Inventory Basics.
7. **Corrugated Compression & Stack Planning**
   - 검색어: `box compression strength calculator`, `BCT calculator`, `ECT to BCT calculator`, `carton stacking strength calculator`.
   - 가능한 Tool: simplified McKee BCT, required ECT, stack load screen, stack-height screen, environmental derating comparison.
   - 가장 가까운 기존 Tool: Master Carton Weight, Pallet Height, Packaging Trial Comparison, Quality metrics.
8. **Gross/Tare/Pallet Weight Planning**
   - 검색어: `packaging tare weight calculator`, `gross net weight calculator`, `pallet gross weight calculator`, `shipment gross weight calculator`.
   - 가능한 Tool: net/gross/tare solver, packed-unit weight, pallet gross weight, shipment total weight.
   - 가장 가까운 기존 Tool: Master Carton Weight, Case Pack, Cases per Pallet, Dimensional Weight.
9. **Packing Station Layout & Capacity**
   - 검색어: `packing station layout calculator`, `packing station capacity calculator`, `pack stations needed calculator`, `packing bench space planner`.
   - 가능한 Tool: stations required, bench footprint, hourly queue capacity, peak staffing, material-position capacity.
   - 가장 가까운 기존 Tool: Labor Capacity per Shift, Order Packing Time, Prep Batch Time, Packing Station Workflow guide.

### 실제 SERP와 무료 경쟁

- **Automation / equipment:** `oeecalculator.app`의 무료 LineIQ는 machine별 rate·failure·repair 입력, line OEE, bottleneck, parallel equipment, accumulator placement ROI, equipment upgrade payback, scenario 저장과 PDF까지 제공한다. 3M-Matic calculator는 operator 수·burden labor·boxes/hour·machine cost로 cost/box, annual savings, payoff days를 계산한다. Viking Masek, PackVantage, PiP Automation, Link Pack 등도 무료 packaging-equipment ROI를 제공한다.
- **Changeover / downtime:** WorkCell의 무료 SMED calculator는 internal/external setup, target internal time, changes/week, machine rate로 time/cost/annual capacity를 계산한다. Symestic는 downtime 외에도 OEE, MTBF/MTTR, takt, SMED, first-pass yield, machine rate를 한 무료 suite로 제공하고 downtime tool은 duration, affected capacity, throughput, contribution margin, idle labor, overhead, one-off cost, annual events를 받는다. CalcBee도 packaging-line preset이 있는 setup-time calculator를 제공한다.
- **Label rolls:** Avery Dennison은 metric/imperial roll length, roll diameter, liner-caliper length comparison 세 계산기를 한 페이지에서 제공한다. HERMA, Flexcon, Mactac, Lauterbach, Label Plus도 core diameter·outer diameter·thickness·label repeat/gap 기반 도구를 무료 제공한다.
- **Stretch film:** LogisticsCalc의 무료 도구는 pallet footprint, load height, roll width/length/cost, pre-stretch, overlap을 받아 film/pallet, pallets/roll, cost/pallet을 한 번에 계산한다. Excelerate, WebTech360, Depako, Springpack 등도 같은 핵심 intent를 직접 해결한다.
- **Sheet/roll yield:** Interstate Plastics는 normal/rotated뿐 아니라 hybrid partition nesting까지 계산한다. Mantech는 spacing/kerf, job quantity, yield와 layout preview를 제공하고 CutWize는 mixed-part layout까지 제공한다. Innovapax는 packaging film의 roll length·pitch·lanes로 packs/roll과 cost/pack을 계산한다.
- **Storage:** Packlyt는 Warehouse Space, Storage Cost, Inventory Density, Rack Capacity의 4개 무료 cluster를 이미 제공한다. DimPack3D와 PalletShuttle도 pallet positions, floor area, levels, racking/aisle assumptions을 다루며, 검색 결과는 packaging-supply 전용보다 warehouse/self-storage intent가 우세했다.
- **Compression:** Westpak은 simplified McKee BCT calculator와 물리 시험 한계를 함께 제공한다. PackCalc는 BCT, required ECT, stack safety, humidity/time derating, report까지 제공한다. LogisticsCalc, Teal Packaging 등 exact-intent 무료 도구도 상위 결과에 다수다.
- **Weight:** SensorsOne과 Calculator Academy가 gross/net/tare를 직접 해결하고, Palletly·Warp·Freight Sidekick은 carton count, pallet tare, gross load, height/weight limit까지 계산한다.
- **Packing station:** exact calculator 결과보다 packing-bench buying guide, warehouse 2D/3D planner, broad warehouse-capacity 도구가 우세했다. calculator intent가 명확하지 않았고 기존 Pack Prep Tools 노동·workflow 도구와의 경계도 약했다.

### 후보별 판정

- **Packaging Automation & Equipment Economics — REJECT.** 실제 구매·payback 검색 의도와 5개 Tool 확장 가능성은 가장 강했다. 그러나 LineIQ가 packaging-line bottleneck·OEE·ROI·payback을 무료로 통합 제공하고, 장비사별 ROI 도구도 exact intent를 깊게 해결한다. 새 cluster는 기존 노동·시간·비용 Tool과도 상당 부분 중복된다.
- **Packaging Changeover & Downtime — REJECT.** 반복 측정 가치는 있으나 무료 SMED/downtime/OEE suite가 과포화되어 있고 packaging-specific long-tail도 WorkCell·CalcBee·Symestic가 직접 처리한다. 4개 Tool을 만들면 같은 `time × rate × frequency` 산술을 분할한 doorway 구조가 된다.
- **Label Roll & Printer Runtime — REJECT.** 실제 검색 의도는 명확하지만 강한 제조사 무료 도구가 length·diameter·comparison까지 한 페이지에서 해결한다. 후보 5개 중 3개가 동일한 roll geometry의 역산이고 Label Cost와도 겹친다.
- **Stretch Film & Pallet Wrap — REJECT.** 수요와 반복 사용성은 있으나 한 강한 무료 calculator가 usage, rolls, cost, pre-stretch를 이미 통합한다. 4개 페이지로 나누면 한 계산의 출력별 복제에 가깝고 containment 안전성을 계산 결과로 오해할 위험도 있다.
- **Roll/Sheet Cut Yield — REJECT.** 수요는 강하지만 무료 경쟁이 시각 layout, rotation, hybrid nesting, mixed parts, export까지 제공한다. Pack Prep Tools가 단순 grid 계산으로 진입하면 기능 열위이고, 고급 nesting을 구현하면 현재 사이트 범위를 크게 벗어난다.
- **Packaging Supply Storage & Space — REJECT.** warehouse-space 수요는 있으나 packaging-supply 전용 검색 의도는 약하다. 4개 Tool은 기존 cube, pallet, reorder 계산을 재조합하거나 rack/aisle 운영 SaaS 영역으로 넘어간다.
- **Corrugated Compression & Stack — REJECT.** 검색 의도와 formula는 강하지만 무료 전문 도구가 압도적으로 깊다. McKee estimate를 실제 stacking strength로 오해할 책임 위험이 높고 습도·creep·board variability·pallet support에는 검증 자료와 물리 시험이 필요하다.
- **Gross/Tare/Pallet Weight — REJECT.** 유용하지만 산술이 단순하고 무료 exact tools가 많다. 독립 Tool 4개를 만들면 기존 Master Carton/Pallet Tool의 입력·출력 변형이 된다.
- **Packing Station Layout & Capacity — REJECT.** exact calculator 검색 수요가 충분히 확인되지 않았고 layout은 2D/3D planner 또는 vendor bench guide intent가 우세하다. 수치 Tool은 기존 Labor Capacity, Order Packing Time, Prep Batch Time과 중복된다.

### 최종 결정

- **NO-GO — 신규 production HTML/CSS/JS, registry, sitemap, llms, hub를 변경하지 않는다.**
- 9개 신규 각도를 조사했지만 GO 조건 9개를 동시에 만족한 후보가 없다. 강한 수요가 있는 후보는 무료 직접 경쟁이 이미 전체 workflow를 해결하거나 engineering/안전 위험이 높았고, 경쟁이 약한 후보는 검색 의도와 4개 독립 Tool 확장성이 부족했다.
- 이번 조사에서 가장 가까웠던 후보는 Packaging Automation & Equipment Economics였지만, 2026년 현재 무료 LineIQ의 기능 깊이가 결정적인 기각 근거다. 이름이나 small-seller modifier만 바꿔 진입하지 않는다.
- production 파일은 변경하지 않고 이 handover 기록만 남긴다. 기존 36 Calculator, 13 Guide, 11 Reference와 최근 responsive table, Decision guide, Last reviewed, Shipping Damage Rate 기본값을 그대로 보존한다.

### 재검토 조건과 위험

- **HIGH:** 없음. 구현하지 않았으므로 신규 계산·규정·안전 노출이 없다.
- **MEDIUM:** 정확한 keyword volume과 GSC/GA4 first-party query 데이터가 없다. 이번 NO-GO는 실제 SERP 경쟁과 기능 깊이에 기반하지만 검색량 크기 자체를 수치로 검증한 것은 아니다.
- **LOW:** 검색 결과는 시간에 따라 바뀐다. 후보를 재검토할 때 동일 쿼리의 상위 10개 결과와 무료 도구 기능을 다시 확인한다.
- 재검토 신호: (1) GSC에서 위 exact long-tail이 여러 기존 페이지에 반복 노출, (2) GA4/사용자 요청에서 동일 workflow 요구 반복, (3) LineIQ·Avery·LogisticsCalc·PackCalc 같은 현재 강한 무료 도구가 폐쇄/유료화되거나 특정 기능을 제거, (4) 최소 4개 Tool에 서로 다른 input·logic·output·action을 정의할 수 있는 현장 데이터 확보.


## 2026-08-11 — 신규 클러스터 발굴 방법 심층 재검증 NO-GO

### 시작 상태, 원격 확인, 실제 사이트 범위

- 실제 checkout: 작업 공간 안의 `repo` 디렉터리. 바깥 디렉터리는 commit이 없는 래퍼 Git 저장소였으므로 작업 대상에서 제외했다.
- 시작 local HEAD: `7fc9728f3a598b7e3bed1d030066cfd5bb6ac1c5`; branch `main`; working tree clean.
- origin: `https://github.com/canghun13/packpreptools.git`.
- `git ls-remote origin refs/heads/main` 결과와 `git fetch origin main` 뒤 `origin/main`은 모두 `7fc9728f3a598b7e3bed1d030066cfd5bb6ac1c5`였다. ahead/behind `0/0`이므로 pull은 필요하지 않았다.
- 저장소에서 다시 센 실제 규모: 공개 HTML 69, Calculator 36, Guide 13, Reference 11, 기본·Hub·기타 9, sitemap URL 68(404 제외).
- 최신 추가 클러스터는 Packaging Quality & Damage Control(Hub 1, Calculator 4, Guide 1, Reference 1)이다.
- Calculator 36개와 핵심 목적: Package size and fit — Dimensional Weight(부피 기반 청구중량), Length + Girth(길이+둘레), Box Size(보호 여유를 포함한 최소 내부치수), Box Volume(직육면체 용적), Poly Mailer Size(두께·여유·플랩을 포함한 mailer 크기), Box Utilization(상품 부피 점유율), Multi-item Box Fit(동일 직육면체 상품의 6방향 grid fit); Materials and usage — Void Fill(빈 부피), Bubble Wrap(표면적·층·겹침), Packing Paper(사용자 yield 기반 sheet 수), Tape Usage(center/H-seal 길이); Cost and inventory — Packaging Cost per Order(재료+폐기+노동), Carton Count(필요 carton), Case Pack(총 사용 가능 unit), Packaging Material Budget(물량·재료비·폐기·예비비), Monthly Packaging Spend(월/기간 spend), Label Cost(수량·폐기·비용), Insert Quantity(인서트 수량), Packaging Waste Allowance(기초수량+폐기율), Packaging Supply Reorder Point(사용량·lead time·safety stock); Labor and workflow — Order Packing Time(batch 소요시간), Labor Capacity per Shift(인원·시간·utilization 기반 capacity), Prep Batch Time(setup+unit work+check), Kitting Cost(component·packaging·labor), Bundle Packing Cost(handling·material·labor); Master cartons — Master Carton Dimensions(layout 기반 내부치수), Master Carton Weight(단위중량+tare와 사용자 limit), Carton Cube(단일/총 cube); Pallet planning — Cases per Pallet(직선/회전 grid), Pallet Layer Count(필요 layer), Pallet Height(총 높이와 사용자 limit), Pallet Utilization(footprint utilization); Quality and damage — Shipping Damage Rate(관찰 손상률), Packaging Failure Cost(기록된 직접 실패비용), Packaging Trial Comparison(두 trial의 손상·원가·시간·중량 비교), Package Weight & Dimension Variance(기록/실측 편차와 사용자 tolerance).

### 이번 탐색에서 제외한 최근 후보

- 2026-08-08 이전 기록: Returns & Reverse Logistics, Packaging Purchasing & Quote Analysis, Fulfillment Accuracy & Rework, Shipment Consolidation, Packaging Sustainability 및 이름·persona만 바꾼 변형.
- 2026-08-10 기록: Packaging Automation & Equipment Economics, Packaging Changeover & Downtime, Label Roll & Printer Runtime Planning, Stretch Film & Pallet Wrap Planning, Roll/Sheet Cut Yield & Layout Planning, Packaging Supply Storage & Space Planning, Corrugated Compression & Stack Planning, Gross/Tare/Pallet Weight Planning, Packing Station Layout & Capacity.
- 이미 구현된 Packaging Quality & Damage Control도 신규 후보에서 제외했다. 이번 후보의 일부 workflow가 위 주제와 닿아도, 검색 의도·핵심 로직·결과 행동이 다른지 확인하기 전에는 자동 기각하지 않았다.

### 문제·의도 공간에서 만든 10개 신규 candidate family

| Family | 사용자 / 실제 문제 / 발생 시점 | 현재 workaround와 대표 검색 표현 | 가장 가까운 기존 Tool / 미해결 부분 | 예상 독립 Tool 수 |
|---|---|---|---|---:|
| Industrial Poly Bags, Liners & Covers | 소형 제조·wholesale shipper가 box, bin, drum, pallet에 맞는 liner/cover를 주문할 때 layflat·gusset·tie-off 치수를 혼동 | 공급사 표·샘플 주문·수식; `gusseted poly bag size calculator`, `box liner calculator`, `pallet cover bag size calculator`, `drum liner size` | Poly Mailer Size / 산업용 liner·cover의 gusset, overhang, tie-off, 원형 container가 없음 | 2–3 |
| Packaging Version Cutover & Obsolescence | 브랜드·co-packer가 새 label/carton artwork로 전환할 때 구재고 소진일, dual stock, scrap exposure를 관리 | Excel run-out 표·ERP·change-control 문서; `packaging inventory depletion`, `label changeover inventory`, `obsolete packaging calculator`, `artwork transition plan` | Reorder Point·Monthly Spend / old/new version effectivity·scrap·overlap 의사결정이 없음 | 3 |
| Point-of-use Consumable Replenishment | pack bench·small warehouse가 tape/labels/inserts를 line-side bin으로 보충할 때 stockout와 과다 WIP를 피함 | 2-bin card·Kanban spreadsheet·감; `kanban bin sizing calculator`, `line side inventory calculator`, `packaging consumables replenishment`, `container size sensitivity` | Reorder Point / warehouse purchase trigger가 아니라 station bin·card·route 주기 결정 | 2–3 |
| Order-mix & Dispatch Deadline Planning | peak-season seller·fulfillment operator가 single/multi-line/fragile 주문 mix와 carrier cutoff를 맞출 때 | 평균 minutes/order, 수작업 spreadsheet, WES; `order mix packing capacity`, `backlog clearance time`, `pack staffing for cutoff`, `batch release packing capacity` | Labor Capacity·Order Packing Time / mix 가중 workload, 기존 backlog와 deadline gap, release pacing이 없음 | 3 |
| Strapping & Edge-protection Consumption | wholesale shipper가 carton/pallet batch의 strap 길이·coil·corner board를 준비할 때 | pallet 둘레를 재고 수작업 곱셈·공급사 guide; `pallet strapping length calculator`, `boxes per strapping coil`, `strapping cost per pallet`, `edge protector quantity` | Tape Usage·Pallet tools / band path·grip/seal allowance·coil consumption·edge-board 수량이 없음 | 2–3 |
| Kit Component Availability & Shortage | subscription box·handmade seller가 component stock으로 완성 가능한 kit 수와 부족품을 판단할 때 | BOM spreadsheet, Shopify/ERP kit 기능; `kit availability calculator`, `maximum kits from inventory`, `BOM shortage calculator`, `components needed for batch` | Kitting Cost·Insert Quantity / 비용이 아니라 limiting component·available-to-build·shortage action | 2–3 |
| Corrugated Partitions & Divider Planning | fragile-item seller·small manufacturer가 box 내부 cell과 divider 수량을 주문할 때 | CAD, supplier quote form, mock-up; `box divider calculator`, `carton partition calculator`, `divider cells per box`, `partition strips required` | Multi-item Box Fit·Insert Quantity / protective cells, tolerance, blind cells, longitudinal/transverse strips가 없음 | 2 |
| Carton Assortment & Box Portfolio | multi-SKU seller가 재고 box 규격 수를 줄이면서 주문 coverage와 void를 유지할 때 | order export+Excel, WMS cartonization, consultant/SaaS; `carton assortment optimization`, `box size portfolio`, `packaging SKU rationalization`, `best stock box assortment` | Box Fit·Utilization·Box Size / 여러 SKU·주문과 여러 후보 box를 함께 최적화하지 않음 | 2–3 |
| Repack / Overpack Workload Planning | small manufacturer·warehouse가 label correction, damaged outer carton, overpack project의 노동·재료·완료일을 계획할 때 | rework order·Excel hours·별도 work center; `repack labor hours calculator`, `repacking workload planner`, `overpack project cost`, `rework queue clearance` | Prep Batch Time·Packaging Failure Cost / 원인별 disposition, 재사용/교체재료, 기존 queue와 completion date가 없음 | 2–3 |
| Mailing Tube & Cylindrical Pack Planning | poster·print·odd-size seller가 roll/tube의 diameter·usable length·end-cap allowance·shipping dimensions를 정할 때 | vendor chart, 샘플 roll, carrier guide; `mailing tube size calculator`, `poster tube diameter`, `tube capacity calculator`, `cylindrical package girth` | Length + Girth·DIM Weight·Box Size / roll diameter·cap seating·tube usable length·round product fit이 없음 | 2–3 |

### 후보별 롱테일 트리

1. **Industrial Poly Bags, Liners & Covers** → rectangular box liner with tie-off → gusseted pallet cover with overhang → round drum liner/cover → bag film weight by gauge and quantity.
2. **Packaging Version Cutover & Obsolescence** → old label stock depletion date → mandatory-date scrap exposure → dual-inventory overlap and storage → transition buy quantity before new version arrival.
3. **Point-of-use Consumable Replenishment** → two-bin packaging consumables → per-station container size → replenishment trip frequency/milk-run → peak-shift safety factor.
4. **Order-mix & Dispatch Deadline Planning** → weighted minutes for single/multi-line orders → existing backlog clearance → staffing to carrier cutoff → controlled release rate from pick to pack.
5. **Strapping & Edge Protection** → carton band length with allowance → pallet vertical/horizontal band path → coils for batch and remainder → edge/corner protector quantity and length.
6. **Kit Component Availability** → maximum complete kits from on-hand → target batch shortage by component → leftover components after build → shared-component allocation across two kits.
7. **Corrugated Partitions & Dividers** → cells per box with tolerance → blind-cell edge rows → dividers required for product quantity → longitudinal/transverse strip count and cut length.
8. **Carton Assortment & Box Portfolio** → demand-weighted box coverage → remove-one-size scenario → add-one-size void reduction → current-versus-proposed assortment cost/cube.
9. **Repack / Overpack Workload** → units by disposition path → labor/material hours and cost → queue completion date by workers/shift → old-versus-new method scenario.
10. **Mailing Tube & Cylindrical Pack** → rolled item diameter from thickness/layers → tube ID and cap clearance → items/circles per tube → outer shipping girth/DIM representation.

### 실제 검색과 SERP 수요 신호

- 정확한 keyword volume, GSC query, GA4 first-party 검색 데이터는 연결되지 않았다. 월간 수치를 추정하지 않았다.
- 실제 SERP에서 강한 exact tool intent가 확인된 것은 bag/liner sizing, Kanban sizing, carton/box optimization, divider configuration이었다. 이들은 여러 vendor calculator와 무료 독립 도구가 상위 결과에 반복됐다.
- packaging cutover는 run-out/depletion worksheet, ERP phase-out 문서, artwork management SaaS가 반복됐지만 calculator intent는 약했다. order-mix/backlog, repack, strapping, tube도 실무 문제·forum·manual formula 신호는 있었으나 4개 도구 묶음의 exact calculator SERP는 약했다.
- 반복 실무 신호 예: Reddit의 kit available-to-build/공유 component oversell 질문, Excel의 inventory run-out/BOM shortage 질문, manufacturing의 WIP buffer·two-bin 논의, SAP의 repack labor work-center 질문, 물류 forum의 tube 입력 방식과 pallet corner/strap 문제.
- 대표 query는 위 matrix와 롱테일 트리에 기록했으며, modifier `calculator`, `planner`, `tool`, `formula`, `worksheet`, `spreadsheet`, `how many`, `per shift`, `cost`, `capacity`, `quantity`, `waste`, `throughput`, `cutover`, `packing`, `warehouse`를 조합했다.

### 실제로 연 경쟁 Tool의 기능 범위

| Tool | 실제 입력 | 실제 출력·깊이 | 제약·workflow 판단 |
|---|---|---|---|
| Base Plastics Bag Size Calculator — https://www.baseplastics.com/about-base/bag-size-calculator/ | rectangular length/width/height; round diameter/height | box liner tie-off 6 in, 8 in overhang, pallet cover; drum liner/cover를 한 화면에서 계산 | 무료·로그인 없음·vendor quote 연결. 모바일 페이지에서 input/output 접근 가능. bag 변형을 별도 Tool로 나눌 여지가 작음 |
| Elements Supply / Poly Bags Online / Armor — https://elementssupply.com/pages/calculator-page , https://polybagsonline.co.uk/box-polybag-calculator.html , https://diginable.com/bag-calc/ | box/pallet L/W/H, layflat/gusset, closure | liner, pallet cover, layflat/gusset variants와 tie-off allowance | 여러 vendor가 같은 롱테일까지 무료로 커버. 일부는 quote 중심이지만 계산 자체는 공개 |
| CalcBee Kanban Sizing — https://www.calcbee.com/calculators/business/operations/kanban-sizing/ | daily demand, lead time, safety factor, container size, unit cost | cards, raw value, WIP, days supply, investment, minimum cards, buffer units; 6 safety-factor와 5 container-size scenario 표 | 무료·로그인 없음·자동 갱신·모바일 가능. supplier/withdrawal/line-side를 모두 설명하여 packaging modifier만으로 빈 공간이 생기지 않음 |
| Packwire Box Size Optimizer — https://packwire.com/box-size-optimizer | multi-product L/W/H/weight/qty, 추가 product, void-fill 종류 | 수백 arrangement·회전·layer heuristic, 최소 custom box, clearance/0.25 in rounding, DIM/billable weight 해석 | 무료·로그인 없이 계산 UI, vendor custom-box 연결. mixed SKU와 protection allowance 롱테일까지 깊음 |
| Gefache24 Divider Calculator — https://www.cardboard-dividers.com/ | box inner L/W/tolerance, product L/W/H/tolerance, material, blind cells, product qty/delivery mode | cells/divider, required dividers, longitudinal/transverse bars, cell sizes, material, assembled/flat delivery; quote·sample | 무료·로그인 없음·다재료·blind-cell까지 제공. 모바일은 길지만 usable. 독립 divider workflow 대부분을 한 도구가 해결 |
| BoxVolume / FractalPack / Boxtelligence — https://boxvolume.com/en , https://www.fractalpack.com/ , https://www.boxtelligence.com/ | mixed items·available boxes·order/carton dataset 또는 volume/cost sliders | 3D packing, best box, assortment suggestion, scenario/savings | BoxVolume은 무료 3D, 상용 서비스는 데이터 분석/API. 단순 calculator는 기능 열위, 진짜 portfolio 최적화는 현재 scope보다 큼 |
| ShipHero kit availability / Fabrikator planner — https://software-help.shiphero.com/hc/en-us/articles/4419344900749-Understanding-How-Kit-Availability-Is-Calculated , https://www.fabrikator.io/free-tool-raw-material-planner | component on-hand/BOM, recipes, production plan | limiting component 기반 kit availability; required/on-hand/need-to-order와 breakdown | kit intent는 존재하지만 packaging 전용이 아니고 ERP/production planner가 자연스러운 workflow. multi-kit allocation은 데이터·optimization 필요 |
| Fiddle/SAP/artwork SaaS — https://fiddle.io/help/inventory/depletion-plans , https://help.sap.com/saphelp_snc70/helpdata/en/be/ac6c42c6b29c60e10000000a1550b0/content.htm?no_cache=true , https://en.ennov.com/solutions/regulatory/artwork/ | stock, consumption, incoming supply, phase-out forecast, versions/approvals | run-out/reorder dates; surplus; controlled version, audit trail, approvals | cutover 문제는 실재하지만 단순 산술보다 lot/effectivity/approval/traceability가 핵심. 잘못 단순화하면 규제·label mix-up 위험 |
- 별도 상호작용 확인: Packwire는 product row 추가와 void-fill 선택을 노출하고 계산 원리를 상세 공개했다. CalcBee는 기본 입력으로 15 cards, 750 WIP, 3.8 days, $11,250 및 scenario 표를 즉시 표시했다. Gefache24는 기본 상태에서 6 compartments, 3 longitudinal/4 transverse bars, 88 mm cell 결과까지 표시했다. Base Plastics는 rectangular·round input과 6개 결과 필드를 실제 DOM에서 확인했다.

### 후보별 가능한 Tool 설계와 Input → Logic → Output → Action 비교

1. **Industrial Poly Bags, Liners & Covers**
   - Box Liner Size: box L/W/H + tie allowance → gusset/layflat geometry → bag W/G/L → stock size/quote 선택. Closest Poly Mailer; closure·container intent는 다르지만 독립.
   - Pallet Cover Size: pallet L/W/loaded H + overhang → cover geometry → W/G/L → cover 주문. Closest Pallet Height; logic/action 독립.
   - Drum Liner/Cover: diameter/H + tie/overhang → circumference-based layflat → bag W/L → drum liner 주문. Closest 없음; 독립.
   - Film Weight/Bag Quantity: bag W/G/L/gauge/density/qty → film area×thickness×density → weight/cost → freight/purchase 검토. Closest Packaging Material Budget; 산술·행동은 다름.
   - 그러나 앞의 3개는 같은 container-to-bag geometry의 형태별 출력이며 Base Plastics가 한 화면에서 이미 통합한다. Film Weight는 sizing보다 material purchasing cluster에 가까워 자연스러운 4번째가 아니다. 실질 독립 Tool은 3개 미만.
2. **Packaging Version Cutover & Obsolescence**
   - Depletion Date: old stock/daily use/date → stock÷use → run-out date → cutover schedule. Closest Reorder Point; output/action 독립.
   - Mandatory-date Exposure: old stock/forecast/mandatory date/unit cost → projected remainder → units/value at risk → consume/relabel/scrap 검토. Closest Monthly Spend; 독립.
   - Transition Buy: new material lead time/MOQ/usage/old stock → time-phased balance → first new buy/overlap → PO plan. Closest Reorder Point; 일부 logic 중복.
   - Dual-stock Space: old/new inventory/pack cube/overlap days → peak combined positions → storage flag → site readiness. Closest storage 후보·Carton Cube; 단순 cube 재조합.
   - 실제 핵심 action은 effectivity·lot·approval·line clearance이며 단순 계산이 이를 안전하게 대체하지 못한다. 자연스러운 반복 계산은 3개 이하이고 packaging-specific calculator SERP도 약함.
3. **Point-of-use Consumable Replenishment**
   - Kanban Cards: demand/lead/safety/container → ceil(demand×lead×factor/container) → cards/WIP → card 수 설정. Closest Reorder Point; station action 독립.
   - Two-bin Size: demand distribution/lead/service target → base stock/safety → bin qty/fill rate → bin 교체. Closest Reorder Point; data 요구와 action 일부 독립.
   - Replenishment Trips: stations×use/bin capacity/shift → refill events → trips/shift → milk-run 주기. Closest Labor Capacity; 독립.
   - Point-of-use Investment: bins×qty×unit cost → WIP value → cash/space → container scenario. Closest Material Budget; Kanban의 파생 출력.
   - CalcBee가 cards, WIP, days, investment, safety/container scenario를 이미 통합하며 trips만 남는다. 독립 Tool은 2개 정도.
4. **Order-mix & Dispatch Deadline Planning**
   - Weighted Pack Time: order classes/count/minutes → weighted workload → total hours/blended minutes → shift plan. Closest Order Packing Time; multi-class logic/action은 독립.
   - Backlog Clearance: backlog+arrival rate+net pack rate → queue balance → clearance time/never-clears flag → capacity 조정. Closest Labor Capacity; 독립.
   - Cutoff Staffing: class mix/deadline/current backlog/utilization → required labor minutes/available minutes → workers gap → staffing. Closest Labor Capacity; 여러 기존 output을 deadline 기준으로 역산.
   - Release Rate: pick rate/pack capacity/WIP cap → min downstream capacity, queue projection → safe batch release → wave size 조정. Closest Prep Batch Time; 독립.
   - 수학적으로 4개를 정의할 수 있으나 exact calculator SERP가 약하고 첫·셋째는 기존 두 노동 Tool의 multi-row/goal-seek 확장이다. release pacing은 live order priority와 cutoff를 가진 WES 영역이며 단순 static tool의 action 신뢰도가 낮다. 자연스러운 standalone은 3개 이하.
5. **Strapping & Edge Protection**
   - Strap Length: package dimensions/band paths/count/allowance → path perimeter sum → length/load → cut list. Closest Tape Usage; 독립.
   - Coils for Batch: length/load×loads+waste/coil length → ceil coils/remainder → coil issue/purchase. Closest Waste Allowance; 독립이지만 첫 Tool의 downstream.
   - Strap Cost: used length/coil cost or cost/foot → cost/load/batch → consumable budget. Closest Packaging Cost; 첫 Tool의 비용 출력.
   - Edge Boards: load H/corners/loads/stock length → pieces/linear length → bundles → stage material. Closest Insert Quantity; 독립.
   - 실질적으로 strap 계산 1개+edge board 1개이며 나머지는 output 분할이다. band 수·tension·containment을 추천하면 안전 검증 위험이 생기므로 사용자가 pattern을 입력하게 해야 하고, 그러면 4 Tool cluster가 성립하지 않는다.
6. **Kit Component Availability & Shortage**
   - Available-to-build: component on-hand/per-kit → min floor(on-hand/need) → max kits/limiter → 판매가능 수량 조정. Closest Kitting Cost; 독립.
   - Target Batch Shortage: target kits/BOM/on-hand/incoming → required-minus-available → shortage list → purchase/pick. Closest Insert Quantity; 독립.
   - Leftover After Build: build qty/BOM/on-hand → residual by component → leftovers → reuse/reorder. Closest Case Pack; 첫 두 Tool의 complementary output.
   - Shared Allocation: two kit demands/shared inventory/priority → constrained allocation → feasible kit mix → channel allocation. Closest 없음; 독립이나 optimization/rules 필요.
   - 반복 문제는 강하지만 packaging보다 generic BOM/ERP intent가 우세하다. 3번째는 같은 BOM balance의 출력이고 4번째는 단순 무료 static calculator 범위를 넘어선다. 자연스러운 Tool 2–3개.
7. **Corrugated Partitions & Dividers**
   - Cells per Box: box ID/product/tolerance/material caliper → floor grid → cells/cell size → divider layout. Closest Multi-item Box Fit; protective cell logic 독립.
   - Divider Quantity: items/cells per divider → ceil → divider qty/top-layer remainder → quote. Closest Insert Quantity; 독립.
   - Strip Cut List: rows/columns/box cell dimensions/notch → strip count/length → sheet/cut plan → fabricate. Closest Sheet Yield excluded 후보; manufacturing CAD 쪽.
   - Blind-cell Scenario: edge rows/material → usable cells/layout difference → compare protection/capacity → prototype. Closest Trial Comparison; 첫 Tool 옵션에 가까움.
   - Gefache24가 tolerance, material, blind cells, cell/strip counts, total dividers, delivery까지 한 도구에서 해결한다. 독립 Tool은 2개이고 구조 성능은 물리 검증 필요.
8. **Carton Assortment & Box Portfolio**
   - Coverage Matrix: SKU/order dimensions×box list → fit tests → coverage/exception → box mapping. Closest Multi-item Box Fit; dataset-level로 독립.
   - Remove-one-size: historical assignments/candidate boxes → reassign → void/DIM/cost delta → SKU rationalization. Closest Box Utilization; 독립.
   - Add-one-size: unserved order clusters/candidate dimension → objective improvement → best candidate → sourcing trial. Closest Box Size; optimization으로 독립.
   - Portfolio Compare: current/proposed box sets+frequency+cost → weighted cube/material/storage → delta → portfolio 결정. Closest Packaging Trial Comparison; 독립.
   - 겉보기에는 4개지만 모두 동일 historical order dataset과 3D/cartonization engine의 modes다. 정확한 결과에는 mixed-item packing, orientation, rules, protection, carrier rounding이 필요하다. Packwire/BoxVolume/FractalPack 수준보다 단순하면 기능 열위이고 고급 구현은 유지관리 범위를 초과한다.
9. **Repack / Overpack Workload**
   - Disposition Workload: units by action×standard minutes → labor hours → work-center load → assign labor. Closest Prep Batch Time; multi-path logic 독립.
   - Repack Material Need: units by path×materials+waste → materials → staging/PO. Closest Insert Quantity/Waste Allowance; 재조합.
   - Queue Completion: backlog/arrival/workers/rate/shift → projected balance → completion date → schedule. Closest backlog 후보/Labor Capacity; 독립.
   - Repack Cost Compare: path materials+labor+overhead → unit/total and method delta → approve method. Closest Packaging Failure Cost/Kitting Cost; 중복.
   - 최근 제외한 Fulfillment Accuracy & Rework와 본질적으로 맞닿고, calculator 검색 의도는 약하다. 독립 Tool은 workload와 queue 2개 정도이며 나머지는 기존 수량·비용 Tool의 재조합.
10. **Mailing Tube & Cylindrical Pack**
   - Rolled-item Diameter: sheet length/thickness/core → spiral area approximation → finished OD → tube 후보. Closest 없음; 독립이나 material compression/roll tightness 검증 필요.
   - Tube Size: roll OD/length/cap clearance → required ID/usable length → tube size → 샘플 주문. Closest Box Size; 형상·action 독립.
   - Circular Items per Tube: tube ID/item OD/length → circle packing/grid → count → pack quantity. Closest Multi-item Fit; 독립.
   - Shipping Girth/DIM: tube outer L/D/carrier-entered convention → circumference or bounding box → girth/DIM → label 입력 검토. Closest Length+Girth·DIM Weight; 기존 Tool과 같은 action.
   - 첫 Tool은 실제 material behavior 가정이 크고 네 번째는 기존 Tool 중복이다. usable tube sizing과 circular capacity 2개만 확실하며 exact 검색 결과도 vendor chart/guide 중심이다.

### 후보 비교와 판정

| Family | 수요/tool intent | 무료 coverage | 기존 Tool 독립성 | 자연스러운 반복 Tool | 복잡도·위험 | 판정 |
|---|---|---|---|---:|---|---|
| Industrial Bags/Liners | 강함 | 매우 높음, 형태 롱테일까지 통합 | 2–3개는 다름 | 2–3 | 낮음 | REJECT |
| Version Cutover | 문제 수요 중간, calculator 약함 | ERP/artwork workflow 높음 | 3개 정도 다름 | 3 | traceability·규제 위험 | REJECT |
| Point-of-use Replenishment | 강함 | CalcBee가 scenario까지 통합 | trip만 뚜렷 | 2 | 중간 | REJECT |
| Order-mix/Deadline | 문제 수요 중간, exact tool 약함 | WES/SaaS 중심 | 3개 정도 다름 | 3 | live data·우선순위 | HOLD |
| Strapping/Edge | manual formula 신호 | exact calculator 낮음 | 2개 다름 | 2 | containment 오해 위험 | REJECT |
| Kit Availability | 반복 문제 강함 | ERP/BOM planner 높음 | 2–3개 다름 | 2–3 | generic scope/공유 allocation | HOLD |
| Partitions/Dividers | exact intent 강함 | 한 무료 tool이 거의 전체 workflow | 2개 다름 | 2 | prototype 필요 | REJECT |
| Carton Portfolio | 상업 수요 강함 | 3D/optimization 경쟁 강함 | modes는 다름 | 2–3 engine modes | 구현·유지관리 매우 큼 | REJECT |
| Repack Workload | 문제 신호는 있음, calculator 약함 | ERP/work order 중심 | 2개 다름 | 2 | 최근 제외 후보 인접 | REJECT |
| Tube/Cylindrical | guide·forum 수요 중간 | charts/girth tools | 2개 다름 | 2 | roll behavior·carrier rules | REJECT |

### 최종 결정과 GO 조건 대조

- **NO-GO. production HTML/CSS/JS, generator, registry, sitemap, llms, Hub를 변경하지 않는다. 이번 commit은 `handover.md`만 변경한다.**
- 이번 조사는 이전처럼 메인 keyword와 경쟁 존재만 본 것이 아니다. 10개 문제 family를 사용자·재료·장비·상황·workflow에서 만들고, 각 family를 4개 롱테일 방향으로 분해했으며, 실제 SERP/커뮤니티/worksheet 신호와 대표 interactive tool의 DOM 입력·출력·scenario 깊이를 확인했다. 또한 family마다 4개 후보 Tool을 먼저 설계한 뒤 기존 36개 Tool과 Input → Logic → Output → User action을 대조했다.
- GO 조건 가운데 `실제 문제 수요`, `Pack Prep Tools 적합성`, `일부 공식 확보 가능성`은 여러 후보가 만족했다. 그러나 어느 후보도 `진입 가능한 미충족 롱테일`, `경쟁이 전체 workflow를 완전히 해결하지 않음`, `최소 4개의 자연스러운 독립 반복 Tool`, `과도하지 않은 유지관리`, `안전·인증 위험 없음`을 동시에 만족하지 못했다.
- 가장 가까운 후보는 **Order-mix & Dispatch Deadline Planning**과 **Kit Component Availability**다. 전자는 weighted workload/backlog/cutoff/release의 4개 모양을 만들 수 있으나 2개는 기존 노동 Tool의 multi-row/goal-seek 확장이고 release pacing은 live WES 데이터가 필요하다. 후자는 사용자 반복 문제와 available-to-build intent가 강하지만 자연스러운 계산은 availability/shortage 2–3개이고 shared allocation부터는 generic BOM/ERP optimizer가 된다.
- Industrial Bags/Liners와 Partitions/Dividers는 search intent가 가장 명확했지만, 실제 무료 vendor 도구가 형태별 롱테일과 downstream quote workflow까지 한 화면에서 커버했다. Carton Portfolio는 독립 decision modes가 많아 보였지만 모두 동일 3D/cartonization engine의 모드이고, 현재 범위에서 만들 수 있는 단순 버전은 무료 경쟁보다 현저히 얕다.
- 정확한 검색량 데이터는 확보하지 못했다. 이 NO-GO는 검색량 부재 자체가 아니라 실제 SERP 구성, 반복 문제 흔적, 경쟁 기능, 기존 Tool 대비 I→L→O→A, 4개 독립 Tool 성립 여부에 근거한다.

### 재검토 조건과 남은 위험

- Order-mix/Deadline: 실제 소형 seller의 order-class별 표준시간과 cutoff/backlog worksheet 사용 사례가 확보되고, 최소 4개 결과가 기존 노동 Tool의 단순 goal-seek가 아니라 서로 다른 현장 행동을 만들 때 재검토한다.
- Kit Availability: packaging/subscription-box query에서 반복 노출·요청이 확인되고, availability/shortage 외에 공유 component allocation과 channel reservation을 단순하고 검증 가능하게 정의할 수 있을 때 재검토한다.
- Bags/Dividers: 현재 무료 통합 도구가 폐쇄·유료화되거나 small-seller workflow에서 명확한 미지원 영역(예: stock-size comparison, multi-size batch export)이 반복 확인될 때 재검토한다.
- Carton Portfolio: 검증 가능한 order dataset, 공개 packing heuristic, scenario 기준, 충분한 유지관리 여력이 확보될 때만 재검토한다.
- HIGH 위험: 없음. production 변경과 신규 계산이 없다.
- MEDIUM: 정확한 keyword volume/GSC/GA4 데이터가 없어서 수요의 크기는 정량화하지 못했다.
- LOW: SERP와 무료 도구 기능은 바뀔 수 있다. 재검토 시 동일 long-tail query와 현재 대표 도구의 무료 범위·로그인·모바일·scenario 기능을 다시 연다.

### 기본 QA와 보호 영역 확인

- `node scripts/qa.js`: PASS — 69 HTML, sitemap 68, JavaScript 5; content QA 36 Calculator, 13 Guide, 11 Reference; duplicate long paragraph/sentence 0; responsive table QA 36/36.
- `node scripts/verify-calculators.js`: PASS — 36 Calculator, 181 independent checks.
- `git diff --check`: PASS. 변경 파일은 `handover.md` 하나뿐이며 production diff 0.
- 실도메인 390px: Decision guide 4행의 두 cell이 각각 353px block, clipping 0, horizontal overflow 0, console error 0. Last reviewed `.meta-line` border-top 0px.
- 실도메인 1440px: Decision guide는 246.1px + 632.9px의 기존 2열 table-cell, clipping/overflow/console error 0.
- Shipping Damage Rate 390px: 기본 100/1, illustrative 안내 유지; Calculate 결과 `1% observed damage rate`; Reset 뒤 100/1 + `Enter your package details to begin.` idle; overflow/console error 0.
- 홈페이지 사용자 관리 배지: repository anchor 5개, 실도메인 5개. 순서와 href/image는 KittyLaunch → sellwithboost → twelve.tools → findly.tools → BoostDomainRating으로 정확히 유지. generator·index HTML은 수정하지 않았다.

## 2026-08-13 — Master Carton / Carton Count 검색 신호 기반 기존 페이지 최적화

### 요청과 결정

- 주간 GSC 신호를 근거로 신규 cluster나 신규 URL을 만들지 않고 기존 Master Carton / Carton Count 경로만 재검토했다.
- 대상 URL: `/tools/master-carton-dimensions.html`, `/tools/master-carton-weight.html`, `/tools/carton-count.html`, `/tools/case-pack.html`, `/guides/master-carton-planning.html`, `/reference/master-carton-terms.html`, `/tools/carton-cube.html`.
- **GO**로 판정했다. 이유는 URL·canonical·indexability나 검색 의도 분리가 잘못된 것이 아니라, 검색 유입 흐름 안에서 확인 가능한 세 가지 품질 결함이 있었기 때문이다: Carton Count의 실제 결과와 worked example 불일치, guide/reference의 기계적인 generator 문장, 그리고 계산기 사이의 직접 workflow 링크 누락.
- title/H1, URL, canonical, robots, sitemap 구조는 유지했다. 새 페이지, redirect, noindex, 전역 CSS, 계산 공식은 추가하거나 변경하지 않았다.

### GSC 신호와 SERP 해석

- 페이지 신호: Master Carton Dimensions 4 clicks / 102 impressions / position 15.00, Master Carton Weight 1 / 52 / 12.33, Carton Count 0 / 49 / 7.78, Master Carton Terms 0 / 30 / 24.23, Case Pack 0 / 14 / 12.71.
- query 신호: `master carton size calculator` 1 / 11 / 6.91, `master carton calculator` 1 / 9 / 28.56, `master carton dimensions` 0 / 6 / 7.17, `carton quantity` 0 / 4 / 7.75, `master carton size` 0 / 1 / 10, `one carton is how many` 0 / 1 / 4, `how many are in a carton` 0 / 1 / 10.
- 정확한 검색량은 확보하지 않았으며 위 노출·클릭을 volume 추정값으로 과장하지 않았다.
- 10개 query의 실제 SERP를 확인했다. `master carton size calculator`와 `master carton calculator`는 product/layout 입력형 계산기 intent가 강했고, `master carton dimensions`와 `master carton size`는 규격·설명 문서도 함께 나타났다. `carton quantity`와 `carton count calculator`는 units-per-carton을 사용한 올림 계산, pallet carton capacity, MOQ/order rounding intent가 섞였다. `case pack calculator`는 보유 unit 환산, 주문 case 수, 제품 치수 기반 units-per-case가 혼재했고, `case pack quantity`는 용어 설명 intent가 강했다. `master carton weight calculator`는 Pack Prep Tools의 Tools index가 검색 노출됐지만 전용 무료 도구 경쟁은 상대적으로 얕았다.
- cannibalization 경계는 유지 가능하다고 판단했다: Master Carton Dimensions는 선택한 columns×rows×layers에서 최소 내부 치수를 설계하고, Multi-item Box Fit은 이미 정해진 box의 수용량을 검사한다. Carton Count는 unit demand→필요 carton 수이고 Case Pack은 sealed cases+loose reserve→보유 unit 수다. Guide는 절차, Terms는 정의, Weight는 gross packed weight, Cube는 finished external space를 담당한다.

### indexability / coverage 확인

- 운영 대상 7개 URL은 모두 HTTP 200, 정확한 self-canonical, meta noindex 없음, `sitemap.xml` 포함으로 확인했다.
- `robots.txt`는 `User-agent: *`, `Allow: /`, 운영 sitemap 선언을 반환했다.
- Search Console의 일부 `Crawled - currently not indexed` 기록과 실제 click/impression이 공존하므로 coverage 문구만 근거로 URL, canonical, robots, sitemap을 변경하지 않았다. 실제 검색 노출과 운영 응답을 우선했다.

### 확인한 문제와 원인

- `scripts/generate-site.js`가 authoritative source다. Calculator, Guide, Reference HTML과 indexes, sitemap, llms는 생성 결과다.
- Carton Count의 계산 로직은 기본값 125 units / 24 units per carton에서 6 cartons, 5 units in final carton을 정확히 반환했다. 그러나 generator의 worked example만 `19 units in the final carton`으로 적혀 있어 결과와 설명이 충돌했다.
- Master Carton Planning Guide는 모든 section 뒤에 `In Master Carton Planning Guide, document the define...` 같은 동일 template 문장을 붙였고 evidence/closeout/caution에서도 title을 반복했다. Master Carton Terms의 maintenance도 `Start by measure...`, title 반복, 첫 glossary term을 self-approving data로 취급하지 말라는 기계적 조합이었다.
- Master Carton Dimensions의 다음 단계는 weight와 cube 확인이라고 설명하지만 Carton Cube 직접 링크가 없었다. Carton Count는 다음 단계에 Master Carton Weight를 말하지만 직접 링크가 없었다. Case Pack의 두 번째 관련 Tool은 실제 흐름과 약한 Insert Quantity였다. Master Carton Terms의 Related calculator는 구체 Tool이 아니라 `/tools.html`로 향했다.

### 실제 수정

- Carton Count meta description/lede/schema/llms 설명을 `required units`와 `units per carton`으로 필요한 carton 수와 partial final carton quantity를 계산한다는 자연어로 명확히 했다. title과 H1은 유지했다.
- Carton Count worked example을 실제 계산과 맞는 `6 cartons with 5 units in the final carton`으로 수정했다. 계산 JavaScript는 변경하지 않았다.
- 이번 대상 5개 Calculator의 worked example에서 generator가 만들던 `Next action: After:` 중복 접두사를 `Next action:`으로 정리했다. 같은 formatter를 비대상 Calculator에는 적용하지 않았다.
- 관련 링크를 제한적으로 보강했다: Master Carton Dimensions→Weight/Cube/Carton Count, Carton Count→Case Pack/Dimensions/Weight, Case Pack→Carton Count/Dimensions, Master Carton Terms→Master Carton Dimensions.
- Guide/Reference generator에 optional per-page override를 추가했다. 해당 데이터가 있는 두 페이지만 section note, closeout/evidence, maintenance/caution 문장을 현장 record·prototype·revision 기준의 직접적인 문장으로 교체한다. 다른 12 Guides와 10 References는 기존 generic output을 유지한다.
- Master Carton Planning Guide와 Master Carton Terms의 reviewed/dateModified를 2026-08-13으로 갱신했다.

### 변경 범위

- authoritative source: `scripts/generate-site.js`.
- 생성 결과: `tools/carton-count.html`, `tools/case-pack.html`, `tools/master-carton-dimensions.html`, `guides/master-carton-planning.html`, `reference/master-carton-terms.html`, `llms.txt`.
- 기록: `handover.md`.
- 수정하지 않음: `assets/calculators.js`, `assets/styles.css`, URL/redirect/canonical/robots/sitemap 구성, Master Carton Weight/Carton Cube 계산식과 HTML, 다른 cluster의 문서 내용.

### QA

- `node --check scripts/generate-site.js`: PASS.
- `node scripts/qa.js`: PASS — 69 HTML, sitemap 68, JavaScript 5; content QA 36 Calculator, 13 Guide, 11 Reference; duplicate long paragraph 0, duplicate long sentence 0; responsive table 36/36.
- `node scripts/verify-calculators.js`: PASS — 36 Calculator, 181 independent checks.
- Master Carton Dimensions 1440 / 1280 / 1024 / 768 / 390px: 모두 horizontal overflow 0, viewport 밖 요소 0, 의도적으로 숨긴 mobile thead를 제외한 clipping 0, console error 0. 관련 링크는 Weight, Cube, Carton Count, Guide 순서로 노출됐다.
- 대상 7개 URL 전체를 1440px와 390px에서 확인했다. 각 14개 조합 모두 horizontal overflow 0, viewport 밖 요소 0, clipping 0, console error 0.
- Calculator 기본값 실제 결과: Dimensions `25.5 × 11.25 × 7.25 in` / 12 units; Weight `24 lb` / 6 lb remaining; Carton Count `6 cartons` / final 5; Case Pack `294 units`; Carton Cube `1.51 m³`, 모두 console error 0.
- 회귀 QA: homepage, Tools index, Dimensional Weight Calculator, Packaging Trial and Shipping Damage Review, Packaging Quality and Damage Metrics를 각각 1440px와 390px에서 확인했다. 10개 조합 모두 overflow/out-of-viewport/clipping/console error 0. Decision guide의 scoped mobile card layout과 calculator input table의 scoped full-width rule이 유지됐다.
- Shipping Damage Rate의 source/logic/default는 변경되지 않았고 기존 100/1, illustrative note, Calculate 1%, Reset initial+idle 동작을 자동 QA와 비대상 diff 0으로 보존했다.
- homepage 사용자 관리 영역은 generator 보호 assertion을 통과했고 repository의 footer 뒤/site.js 앞 anchor와 image가 정확히 5개다. 순서·href·image·위치는 KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating 그대로이며 `index.html` content diff는 0이다.

### 위험과 후속 관찰

- HIGH 위험: 없음. 공식·carrier limit을 새로 제시하지 않았고 계산식, canonical, indexability를 변경하지 않았다.
- MEDIUM: 7–28위 사이의 적은 impression 표본이므로 단기 rank/CTR 변화는 변동성이 크다. 최소 다음 주간 export에서 page/query 단위 clicks, impressions, position을 같은 기준으로 비교한다.
- LOW: SERP 구성은 바뀔 수 있다. `carton quantity`와 `case pack calculator`는 혼합 intent이므로 추가 title 변형이나 page consolidation은 후속 실제 query/page data가 쌓이기 전에는 하지 않는다.

## 2026-08-13 — 신규 workflow cluster 발굴 및 Pack Instruction & Job Release 구현

### 시작 상태와 실제 규모 복원

- 작업 폴더: `C:\Users\cangh\OneDrive\문서\packpreptools`.
- 시작 시 branch `main`, origin `https://github.com/canghun13/packpreptools.git`, working tree clean을 확인했다.
- 시작 local HEAD는 `38c89d498504f18aadd69a85c11ef75221b65dfe`, 시작 remote `origin/main`은 `84d25a5057506812787db350edbb63e67c444477`이었다. 미커밋 변경이 없어서 `git fetch origin`과 `git pull --ff-only origin main`으로 `84d25a5`까지 동기화한 뒤 작업했다.
- 최신 실제 상태는 69 public HTML, 36 Calculator, 13 Guide, 11 Reference, 기본·허브·기타 9, sitemap 68 URL이었다. authoritative source는 `scripts/generate-site.js`, 계산 로직은 `assets/calculators.js`, 검증은 `scripts/qa.js`와 `scripts/verify-calculators.js`다.
- 기존 36 Calculator의 title, description, input ID/type, Logic, Output, User action을 generator와 생성 HTML/JavaScript에서 다시 대조했다. 신규 후보가 단순 multi-row, goal-seek, 이름 변경, 문서 복제로 끝나는 경우를 제외했다.
- 직전 조사에서 이미 제외한 Returns & Reverse Logistics, Packaging Purchasing & Quote Analysis, Fulfillment Accuracy & Rework, Shipment Consolidation, Packaging Sustainability, Automation/Equipment Economics, Changeover/Downtime, Label Roll/Runtime, Stretch Film, Roll/Sheet Yield, Storage/Space, Compression/Stack, Gross/Tare/Pallet Weight, Packing Station Layout, Industrial Bags/Liners, Packaging Version Cutover, Point-of-use Replenishment, Order-mix/Deadline, Strapping/Edge Protection, Kit Component Availability, Partitions/Dividers, Carton Portfolio, Repack/Overpack, Mailing Tube family는 이번 candidate pool에 다시 넣지 않았다.

### 새로운 workflow family 12개와 Tool 가설

표의 `가장 가까운 기존`은 기존 36 Calculator 또는 직전 제외 범위다. 각 줄은 User/problem → Inputs → Logic → Output/action → 반복 사용 → 차이를 한 번에 기록한다.

#### F1. Shipping Label Print Setup & Calibration — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
|---|---|---|---|---|
| 4×6 Label Settings Checker | thermal printer를 처음 연결한 seller; 잘림·축소 방지 | PDF page size, stock, scaling, orientation → 조합 rule check → mismatch list; driver를 수정하고 test print | printer/driver/marketplace 변경 때 | 기존 없음 / 인쇄 설정 checker |
| Print Scale Correction Planner | 출력 치수가 목표와 다름 | target line, measured line → target÷measured×100 → scale%; print setting 조정 | printer·PDF source별 | Package Variance / 종이 출력 배율이지 package 측정 아님 |
| DPI & Label Pixel Planner | raster label 제작자; 해상도 부족 | physical size, DPI → pixel dimensions → canvas requirement; artwork 재출력 | label size·printer별 | Label Cost / 비용이 아니라 raster resolution |
| Thermal Label Symptom Troubleshooter | blank, faint, clipped, mirrored label | symptom, printer type, media, connection → decision tree → ordered checks; calibration/test 실시 | 장애마다 | Fulfillment Accuracy 제외 family와 다르나 hardware troubleshooting |

#### F2. Pack Instruction & Job Release — GO

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
|---|---|---|---|---|
| Pack Instruction Readiness Checker | small brand operations owner; 신규 instruction의 누락 발견 | SKU/ID/revision/material/step count/closure/label/verification/exception/owner → required-field 및 최소 step validation → gap list; trial 전에 보완 | 신규·개정 instruction마다 | Packaging Trial Comparison / trial 결과 비교가 아니라 trial 전 record completeness |
| Pack Instruction Builder | operator-facing method가 필요한 seller/3PL handoff owner | reusable identity, materials, ordered steps, close/label/verify/exception → validation·escaping·ordered render → printable draft; physical trial·owner review | SKU/variant revision마다 | Packing Station Workflow Guide / 설명 문서가 아니라 입력 기반 SKU record 생성 |
| Pack Variant Routing Planner | gift/promo/channel/item-count variant가 있는 operation | default instruction, observable conditions, route IDs, actions, priority → sort + exact duplicate-condition conflict check → routing matrix; 조건별 test 후 release | campaign·variant 변경마다 | Packaging Version Cutover 제외 family / 날짜·재고 전환이 아니라 주문 속성별 method 선택 |
| Pack Job Traveler Generator | defined batch를 instruction revision에 연결할 supervisor | job, SKU, revision, quantity, interval, station/operator, material lots → positive integer validation + checkpoints + final row → printable traveler; issue/check/close exceptions | batch/job마다 | Prep Batch Time / 시간을 계산하지 않고 execution record와 checkpoint를 생성 |

#### F3. Packaging Spec & Supplier Handoff — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
|---|---|---|---|---|
| Packaging Spec Completeness Checker | packaging buyer; supplier RFQ 누락 방지 | dimensions, tolerances, material, print, quantity, delivery → required/cross-field rules → gap report; brief 보완 | RFQ마다 | Purchasing/Quote Analysis 제외 family와 강하게 인접 |
| Supplier RFQ Brief Generator | custom package buyer; 비교 가능한 quote 요청 | product, format, size, substrate, print, finish, MOQ, ship-to → structured render → RFQ draft; suppliers에 별도 전달 | sourcing event마다 | 기존 없음 / 구매 문서 생성이나 supplier별 요구가 큼 |
| Artwork Handoff Packet Builder | designer/brand; 파일·승인정보 누락 | dieline version, file names, colors, fonts, barcode owner, proof contact → checklist assembly → handoff manifest; preflight 전달 | artwork revision마다 | Artwork Preflight family와 결합될 가능성 |
| Supplier Clarification Log Generator | packaging project owner; question/answer 추적 | question, owner, due date, decision, affected revision → status grouping → clarification log; unresolved hold | project마다 | Version Cutover / generic project log로 범위 확장 |

#### F4. Packaging Sample & Proof Approval — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
|---|---|---|---|---|
| Sample Request Builder | brand/buyer; 정확한 prototype 요청 | SKU, purpose, sample qty, material/print/finish, delivery → structured request → request form; supplier에 전달 | sample round마다 | Trial Comparison / sample 요청 단계 |
| Proof Review Completeness Checker | reviewer; dieline/copy/barcode/finish 누락 | proof revision, review areas, comment status → completeness rules → open review list; proof hold | proof revision마다 | Quality cluster / artwork 승인으로 scope 이동 |
| Sample Comparison Record | buyer; physical samples 비교 | candidate, dimensions, appearance, fit notes, observed defects, decision owner → same-field comparison → review table; next sample 선택 | sample round마다 | Packaging Trial Comparison / packaging performance 대신 commercial proof review |
| Approval Change Record Generator | owner; 승인 뒤 변경 추적 | approved revision, requested change, reason, affected files, reviewer → change manifest → supersession record; reopen approval | change마다 | Version Cutover 제외 family와 중복 |

#### F5. Shipping Label Placement & Surface Fit — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
|---|---|---|---|---|
| Label Face Fit Checker | packer; 4×6 label이 carton face에 맞는지 확인 | face L×W, label L×W, edge clearance → two-orientation fit → fit/orientation; 다른 face 선택 | box size별 | Box Size / product fit이 아니라 label rectangle fit |
| Barcode Obstruction Checklist | operator; seam/tape/edge 위 barcode 방지 | chosen face, seams, tape zones, curvature, old labels → rule list → obstruction warnings; 위치 이동 | pack method별 | 기존 없음 / 공식 carrier·GS1 rule 변동 의존 |
| Small Parcel Label Orientation Planner | poly mailer/tube/small box user | usable surfaces, label size, wrap allowance → orientation rules → placement sketch text; fold/overlap 방지 | format별 | Tube family와 일부 인접 |
| Multiple Label Zone Planner | hazmat/marketplace/internal labels가 공존하는 operation | surface, each label size/type, exclusion gaps → 2D strip allocation → overlap list; priority 조정 | label set마다 | 단순 rectangle packing engine으로 확장될 위험 |

#### F6. Carton Closure Troubleshooting — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
|---|---|---|---|---|
| Tape Seal Symptom Troubleshooter | flaps lift/tape peels; packer | symptom, board surface, dust/moisture/temp, application method → decision tree → inspection order; sample seal 재실시 | 문제 lot마다 | Tape Usage / 길이 계산이 아니라 adhesion 진단 |
| Seal Pattern Selector | pack designer; center/H seal 선택 | carton weight, flap gap, handling, user policy → user-rule mapping → pattern candidate; physical test | carton method마다 | Tape Usage가 pattern을 입력받음 / selector는 performance 오해 위험 |
| Closure Condition Checker | supervisor; application 조건 점검 | temperature, clean/dry, tape/board ID, pressure method → checklist → condition gaps; work hold/recondition | shift/setup마다 | Changeover 제외 family에 인접 |
| Tape Setup Record Generator | case sealer/hand tape owner | tape SKU/lot, head/dispenser setting, operator, sample observations → structured record → setup sheet; verify sample | roll/setup마다 | equipment-specific maintenance 영역 |

#### F7. Pack Sequence & Layered Presentation — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
|---|---|---|---|---|
| Pack Step Dependency Planner | multi-step gift pack owner | actions, prerequisites → topological validation → ordered/blocked steps; reorder method | method revision마다 | Pack Instruction Builder의 ordered steps보다 복잡한 동일 engine |
| Layer Build Sheet Generator | presentation pack operator | layer names, materials, orientation, insert points → ordered layers → printable layer sheet; prototype 비교 | variant마다 | Builder의 step/material output과 중복 |
| Unpack-order Checker | kitting/consumer experience owner | desired reveal order, entered pack order → reverse-sequence comparison → mismatch list; layers 재배치 | design마다 | Kit excluded family와 인접 |
| Sequence Time Comparator | operations owner; two sequences 비교 | per-step time/handling, repeats → sum and deltas → time comparison; trial 선택 | improvement trial마다 | Prep Batch Time/Trial Comparison의 단순 multi-row 확장 |

#### F8. Shipping Scale Verification & Weighment Record — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
| Repeated Reading Consistency Checker | packer; scale readings 흔들림 | repeated readings, user tolerance → range/mean/difference → stability flag; surface/power 재확인 | shift·scale issue마다 | Package Variance / recorded-vs-observed가 아니라 instrument repeat readings |
| Test-load Sequence Planner | scale owner; 확인 순서 기록 | capacity, user-owned test loads, points → ascending/descending sequence → worksheet; responsible check | periodic check마다 | calibration 절차·법적 계량 risk |
| Scale Resolution Selector | buyer; 표시 분해능 검토 | package min/max weight, desired increment → ratios → candidate display increment; spec 확인 | scale 구매마다 | 구매 recommendation 및 정확도 오해 가능 |
| Weighment Record Generator | dispatch team; final weight evidence | package ID, scale ID, readings, date/operator → structured render → weighment sheet; manifest update | shipment/batch마다 | Weight calculators와 달리 record generator지만 사용성 1–2개에 집중 |

#### F9. Dispatch Exception Triage & Escalation — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
| Exception Route Selector | packer; damaged/label/material/fit 예외 대응 | exception type, severity, user routes → decision map → hold/rework/escalate route; owner 호출 | 예외마다 | Fulfillment Accuracy & Rework 제외 family와 중복 |
| Hold Tag Generator | supervisor; held package 식별 | package/job, reason, time, owner, prohibited action → structured tag → print/attach | hold마다 | generic warehouse form |
| Escalation Completeness Checker | team lead; 정보 부족 escalation 방지 | problem, evidence, lot/order, action taken, requested decision → gap check → completeness list; 보완 후 전송 | escalation마다 | quality record와 중복 |
| Exception Closeout Record | owner; disposition 추적 | exception, disposition, rework/scrap qty, approver, recurrence action → summary → closeout record; batch traveler 연결 | 예외 close마다 | Packaging Failure Cost·Rework 제외 범위 인접 |

#### F10. Shipment Photo Evidence & Pack Record — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
| Photo Shot-list Generator | seller; 일관된 pack evidence 촬영 | product/package type, closure, label, serial/lot needs → selected shot templates → list; 촬영 | shipment class마다 | 정적 checklist 복제 위험 |
| Photo File-name Planner | operation; image 연결 실패 | job/order-safe ID, sequence, view, date → sanitized naming → filename list; local 저장 | shipment마다 | utility지만 포장 핵심과 약함 |
| Evidence Completeness Checker | reviewer; 필수 view 누락 | expected shots, captured names/notes → set difference → missing list; 재촬영 | exception/shipment마다 | quality cluster 및 privacy 문제 |
| Pack Record Cover Sheet | claim/QA owner; 사진·측정·material record 연결 | package ID, instruction, photo refs, measures, exception → manifest → cover sheet; 내부 보관 | issue마다 | carrier liability처럼 오해될 위험 |

#### F11. Packing Slip & Shipment Document Prep — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
| Packing Slip Generator | small seller; order document 필요 | seller/order/customer/items → totals/render → slip PDF/print; shipment 동봉 | order마다 | existing calculator 없음 / 개인정보·강한 무료 경쟁 |
| Carton Contents List Builder | multi-carton shipper | carton IDs, item rows/qty → grouping/totals → carton list; label carton | shipment마다 | Carton Count가 quantity만 계산 / document generator |
| Delivery Note Generator | B2B seller | sender/recipient/items/reference → structured render → delivery note; consignee 전달 | shipment마다 | generic document generator |
| Shipment Document Reconciliation | dispatch owner | order lines, slip lines, carton lines → keyed comparison → missing/mismatch list; hold shipment | shipment마다 | Fulfillment Accuracy excluded family와 직접 중복 |

#### F12. Packaging Artwork Preflight & File Handoff — REJECT

| Tool 가설 | User/problem | Inputs → Logic → Output/action | 반복 사용 | 가장 가까운 기존 / 실질 차이 |
| Print DPI Checker | packaging designer | placed image pixels, print size → px÷inch → effective DPI; asset 교체 | artwork asset마다 | label DPI candidate와 중복, specialist tool 강함 |
| Bleed/Safe-area Checker | designer; trim 위험 | artwork/dieline/bleed/safe dimensions → boundary comparison → deficit; layout 수정 | dieline마다 | file parsing 없이는 얕음 |
| Dieline File Handoff Builder | brand-to-printer | dieline version, layers, spots, fonts, linked assets → manifest → handoff checklist; package files | revision마다 | Supplier Handoff candidate와 중복 |
| Proof Revision Comparator | reviewer | two extracted checklists/metadata → field difference → change list; proof 검토 | proof마다 | real PDF visual diff 없이는 메모 표 수준 |

### 실제 검색 수요·SERP·경쟁 확인

- 정확한 keyword volume 도구 접근 권한은 없었다. 검색량 숫자를 만들지 않고, exact/long-tail SERP의 결과 구성, 무료 interactive tool 존재, vendor/SaaS 기능 범위, 공식·실무 문서, seller forum 문제 반복을 근거로 판단했다.
- Label setup query: `4x6 shipping label settings checker`, `thermal printer calibration shipping label`, `shipping label printing too small clipped`를 확인했다. LabelChop은 PDF size, driver stock, scaling, orientation, symptom을 한 checker에서 다루고 A4 converter, print scale, blurry barcode, blank label, test label까지 무료 suite로 제공한다. LabelHelper도 calibration/test pattern을 제공하며 seller forum에는 clipped/tiny/blank 문제가 반복됐다. 수요는 있으나 F1의 4개 가설이 이미 한 competitor suite에 수렴하므로 REJECT했다.
  - https://labelchop.com/tools/4x6-shipping-label-settings-checker
  - https://labelhelper.com/thermal-printer-calibration-shipping-label
- Pack instruction query: `packing work instruction template`, `pack out instruction template`, `pick pack ship SOP template`, `pack out guidelines SKU variant`, `manufacturing traveler template`를 확인했다. Portless는 SKU, materials, photo/video, ordered steps, insert, seal/label, return label을 포함한 SOP를 요구하고 MasonHub는 variant별 materials/quantity/placement/order-size/VAS rules를 요구한다. Docsie·Trupeer·WritingTools·Taskade는 generic template 또는 AI/video-to-SOP를 제공하고, PackAssistant·Metis는 instruction/traveler 문서 출력을 제공한다. 그러나 가입 없이 packaging-specific readiness → structured instruction → variant route conflict → batch traveler를 한 흐름으로 연결하는 무료 정적 도구는 대표 결과에서 확인하지 못했다.
  - https://support.portless.com/en/articles/13611841-creating-packing-sops-for-fulfillment
  - https://support.masonhub.co/hc/en-us/articles/360055543632-Pack-Out-Guidelines
  - https://www.docsie.io/solutions/templates/logistics-supply-chain/pick-pack-and-ship-sop/
  - https://www.trupeer.ai/tools/manufacturing-sop-software
  - https://writingtools.ai/tools/work-instructions-generator
  - https://www.metisautomation.co.uk/manufacturing-traveller-excel-template/
- Supplier/spec query: `packaging specification template`, `packaging RFQ template`, `packaging brief builder`, `packaging artwork handoff checklist`를 확인했다. Sparal이 pack spec, RFQ, artwork handoff, approval, reorder, launch template와 AI Packaging Brief Builder를 제공하며 dieline specialist도 강했다. F3는 Purchasing/Quote 및 Version 영역과 겹쳐 REJECT했다.
  - https://www.sparalpackaging.com/templates
  - https://www.sparalpackaging.com/tools/packaging-brief-builder
- Sample/proof query: `packaging sample request form`, `packaging proof approval checklist`, `packaging prototype approval`를 확인했다. Jotform의 conditional form/approval/storage와 packaging vendor proof process가 sample request와 approval workflow를 이미 제공한다. F4는 quality/version 관리 범위로 넓어져 REJECT했다.
  - https://www.jotform.com/form-templates/packaging-prototype-sample-request-form
- Label placement query: `shipping label placement checker box`, `shipping label on seam edge barcode`, `barcode placement packaging guide`를 확인했다. FedEx는 largest surface, seam/edge 회피, barcode 위 tape 금지를 안내하고 GS1 placement guide와 seller Q&A가 노출됐다. face-fit은 만들 수 있지만 나머지는 carrier/GS1-specific guide를 재진술하는 1–2개 기능이므로 F5를 REJECT했다.
  - https://www.fedex.com/en-us/shipping/create-shipping-label.html
- Closure query: `carton tape not sticking troubleshooting`, `case sealer tape troubleshooting`, `box flaps tape lifting`을 확인했다. 3M application monitoring과 equipment manual/vendor guides가 missing tape, cut, roll, adhesion symptom을 다룬다. material/board/application condition을 모르는 정적 selector는 성능 보증처럼 보일 수 있어 F6를 REJECT했다.
- Pack sequence query: `packing sequence planner`, `multi stage packing software`, `pack out sequence work instruction`을 확인했다. Paccurate multi-stage packing과 commercial packing/container planning products는 rules, sequence, layout, API/print를 제공한다. 정적 버전의 4개 후보는 동일 ordered-step engine의 mode이거나 기존 time/trial의 확장이므로 F7을 REJECT했다.
  - https://docs.paccurate.io/multi-stage-packing
- Scale query: `shipping scale verification worksheet`, `scale repeatability checker`, `weighment record template`를 확인했다. 검색 결과가 calibration worksheets, regulated calibration guidance, scale vendors에 집중됐다. repeat-reading checker와 record는 가능하지만 4개 독립 Tool이 되기 전에 calibration/compliance 판단으로 넘어가므로 F8을 REJECT했다.
- Exception/photo query: `packing exception escalation template`, `shipment photo evidence checklist`, `packaging photo record`를 확인했다. 결과는 WMS/QA/claims SaaS와 설명형 checklist가 중심이었다. static implementation은 generic forms, quality/rework 중복, privacy/claim 오해 위험이 커 F9/F10을 REJECT했다.
- Packing document query: `free packing slip generator`, `carton packing list generator`, `delivery note generator`를 확인했다. PackingSlip, PackingSlipGenerator, OneCart, Toolmatrix, Genvalo가 무료/no-login, CSV/bulk, PDF/print 범위를 이미 제공했다. F11은 강한 무료 경쟁과 개인정보 처리 때문에 REJECT했다.
- Artwork preflight query: `free packaging artwork preflight checker`, `dieline preflight online`, `packaging artwork bleed checker`를 확인했다. Preflight.art는 no-account 무료 preflight에서 dieline, spot, bleed, fonts, resolution, ink, barcode를 검사하고 Artwork Flow/Helqora 등도 file-based 검사를 제공한다. file parsing 없는 static checker는 현저히 얕으므로 F12를 REJECT했다.
  - https://preflight.art/

### GO 기준 판정과 최종 선택

| 기준 | Pack Instruction & Job Release 판정 |
|---|---|
| 최소 4개의 강한 독립 Tool | PASS — readiness, instruction generation, variant routing, batch traveler는 입력·logic·output·다음 행동이 각각 다름 |
| 기존 Tool/최근 제외와 비중복 | PASS — calculation, trial metric, timing, version cutover, fulfillment accuracy가 아니라 controlled operating record의 서로 다른 단계 |
| 실제 문제/검색 의도 | PASS — SKU pack-out instruction, variant guidelines, SOP, traveler query와 fulfillment documentation에서 반복 요구 확인 |
| competitor gap | PASS — generic AI/template/video SOP와 enterprise fulfillment system 사이에 no-account packaging-specific 연결 workflow가 비어 있음 |
| 정적 웹 구현 가능 | PASS — user-entered fields, deterministic validation/sort/checkpoint generation, HTML print; account/API/database 불필요 |
| 안전 경계 | PASS — readiness와 record organization만 제공; certification, approval, AQL, ISTA, damage prevention, legal disposition을 제공하지 않음 |

- **최종 결정: GO. Pack Instruction & Job Release cluster를 7페이지로 구현했다.**
- 4개 Tool은 하나의 giant form이나 동일 engine의 mode가 아니다. Readiness는 누락을 찾고, Builder는 reusable method draft를 만들며, Routing은 observable condition의 priority와 exact duplicate conflict를 검토하고, Traveler는 한 batch의 revision/material/checkpoint/closeout record를 만든다.
- 기본값은 instructional sample identity/steps 또는 기존 operation이 정해야 할 neutral blank다. checkpoint interval, materials, tolerance, approval threshold를 업계 평균으로 invent하지 않았다.
- 모든 output에 physical trial/current requirement/responsible owner 경계를 두었고, output을 인증·승인·성능 진단으로 표현하지 않았다.

### 구현 범위와 최종 원장

- 신규 hub: `/pack-instructions.html`.
- 신규 Tools: `/tools/pack-instruction-readiness.html`, `/tools/pack-instruction-builder.html`, `/tools/pack-variant-routing.html`, `/tools/pack-job-traveler.html`.
- 신규 Guide: `/guides/writing-pack-instructions.html`.
- 신규 Reference: `/reference/pack-instruction-record-fields.html`.
- authoritative data/templates/generation: `scripts/generate-site.js`.
- 신규 browser/pure logic: `assets/workflow-tools.js`; UMD API로 browser와 Node test가 동일 순수 함수를 사용한다.
- 신규 검증: `scripts/verify-workflow-tools.js`, `package.json`의 `test:workflows`; 정상·경계·오류·HTML escaping·determinism 46 checks.
- index/home 연결은 최소화했다. Homepage의 기존 operations button row에 cluster link 1개만 추가하고, Tools register에는 calculator table과 분리된 4-row workflow table을 추가했다. Guides/Reference index, breadcrumb, related links, sitemap, llms를 모두 갱신했다.
- 최종 공개 HTML **76개** = 기본·허브·기타 10 + Tool page 40(기존 Calculator 36 + workflow Tool 4) + Guide 14 + Reference 12. sitemap은 404를 제외한 **75 URL**.
- 기존 URL, canonical, GA4 `G-XR7JWJ36CD`, JSON-LD, robots, CNAME, Contact email, calculator logic/ID/result/error handling은 유지했다.
- 사용자 관리 homepage badge block은 생성 전·후 SHA-256가 모두 `1205454B420A7A14B16F66A984BF5217AF327B33F68FB9E30EBD48824198ED68`로 동일했다. anchor 5개와 순서·href·image·위치는 KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating 그대로다.

### 자동·계산·브라우저 QA

- `node --check scripts/generate-site.js`, `scripts/qa.js`, `scripts/verify-workflow-tools.js`, `assets/workflow-tools.js`: PASS.
- `node scripts/qa.js`: PASS — 76 HTML, sitemap 75 URL, JavaScript 7; 36 Calculator, 4 workflow Tool, 14 Guide, 12 Reference; broken internal link 0, duplicate ID 0, metadata/canonical/GA4/JSON-LD issue 0, duplicate long paragraph/sentence 0, responsive calculator input table 36/36.
- `node scripts/verify-calculators.js`: PASS — 기존 36 Calculator, 181 independent checks. 계산 로직 회귀 0.
- `node scripts/verify-workflow-tools.js`: PASS — 46 normal/boundary/error/safety/deterministic checks.
- in-app browser local QA, 1440/1280/1024/768/390px: Homepage, Tools, 신규 hub, 신규 Tools 4, 신규 Guide, 신규 Reference 총 9페이지×5폭 = 45 조합. horizontal overflow 0, visible out-of-viewport element 0, console error 0. Homepage badge는 모든 5폭에서 5개.
- 기존 회귀 browser QA: Quality hub, Shipping Damage Rate, Master Carton Dimensions, Packaging Trial Guide, Quality Metrics Reference 5페이지×5폭 = 25 조합. overflow/out-of-viewport/console error 모두 0.
- 실제 동작: blank Readiness는 12 gaps, negative step은 오류; Builder 기본은 `PK-014 / Rev B built for CND-01`, generated sheet visible, Reset idle, whitespace required error, injected `<script>`는 active script 0; Routing 기본 2 rules/0 conflict, duplicate condition은 1 conflict; Traveler 180/45는 4 checkpoints, 181 interval은 오류. 모바일 menu expanded/open/display grid.
- 보호 회귀: Shipping Damage Rate 390px에서 기본 100/1, Calculate `1% observed damage rate`, Reset 100/1 + idle. 최근 calculator input table, decision-guide card, `.meta-line`, master-carton content/link 변경은 generator source와 browser regression에서 유지됐다.

### 위험과 추후 관찰

- HIGH: 없음. certification/approval/performance 판정, 저장, 개인정보 전송, third-party API가 없다.
- MEDIUM: 정확한 keyword volume과 GSC/GA4 landing data가 아직 없다. release 후 `/pack-instructions.html`과 4 Tool의 impressions, query wording, engagement, generated-record/print intent를 최소 4–8주 관찰하고 cluster 확장은 실제 신호가 있을 때만 한다.
- MEDIUM: Routing conflict check는 case-insensitive exact condition duplicate만 찾는다. 서로 다른 문구의 논리적 overlap은 owner가 scenario test로 확인해야 한다. Boolean parser나 order-system integration은 현재 범위 밖이다.
- LOW: browser print pagination은 OS/browser와 record 길이에 따라 달라질 수 있다. 기능은 browser print를 호출하며 별도 PDF engine이나 saved audit trail을 약속하지 않는다.
- LOW: SOP/template/SaaS competitor의 무료 범위는 바뀔 수 있다. 다음 content review 때 no-account/free status와 packaging-specific workflow depth를 다시 확인한다.
- 배포 후 확인할 data: page/query별 clicks/impressions/position, Tools→cluster click, hub→각 Tool 이동, mobile engagement, print-button usage(현재 별도 event tracking 없음), 사용자가 요청하는 추가 field와 routing conflict 사례. 이 data 없이 5번째 Tool이나 static checklist 페이지를 만들지 않는다.

### Git / 배포 마감

- 구현 commit: `2ba624854da3b59c6230b94823451e41bd0dabe9` (`Add pack instruction workflow tools`).
- push: `origin/main`에 성공. 시작 remote `84d25a5`에서 구현 commit `2ba6248`로 진행했다.
- GitHub Pages Actions run `31708795032`: build job success, deploy job success. workflow의 별도 `report-build-status` job이 queued 상태여도 실제 deploy job은 2026-08-13T14:11:33Z에 success로 완료됐다.
- 실배포 hub `https://packpreptools.com/pack-instructions.html`: 정확한 title/H1, Tool link 4개, 1440px overflow 0, console error 0.
- 실배포 Builder `https://packpreptools.com/tools/pack-instruction-builder.html`: 390px에서 기본 Generate가 `PK-014 / Rev B built for CND-01`, generated sheet visible, overflow 0, console error 0.
- 실배포 Homepage: 신규 `4 workflow tools` 상태 표시, 사용자 관리 badge 5개와 기존 순서/href 유지, 390px overflow 0.
- 이 기록을 추가하는 closing commit을 push한 뒤 최종 local HEAD / origin/main 일치와 clean working tree를 다시 확인한다. closing commit은 public HTML 기능을 변경하지 않는다.

## 2026-08-13 — Pack Instruction cluster responsive UI correction

### 확인 URL과 정확한 원인

- Hub: `/pack-instructions.html`.
- Guide: `/guides/writing-pack-instructions.html`.
- Reference: `/reference/pack-instruction-record-fields.html`.
- Hub 원인: `process-track`과 `document-index`를 같은 muted section에 연속 배치했지만 두 컴포넌트 사이 margin이나 section boundary가 없었다. 실제 수정 전 rect 측정에서 process 하단과 document index 상단 간격은 1440px와 390px 모두 `0px`였다. 기존 Quality hub는 document index를 별도 section에 두므로 정상 section padding이 적용됐지만, Pack Instruction hub의 합쳐진 구조에는 그 리듬이 없었다.
- Guide/Reference 원인: 공통 desktop 규칙 `.content-table tbody th { width: 28%; }`가 mobile의 `.content-table th { width: 100%; }`보다 specificity가 높았다. 두 신규 문서의 표가 plain `.content-table`만 사용해 desktop 28%가 390px에도 남았다. 수정 전 390px의 row는 355px, `td`는 353px였지만 첫 `th`는 99px뿐이었다.
- 이전 수정이 덮지 못한 이유: 기존 Packaging Trial Decision guide는 `.decision-guide-table`, calculator input definition은 `.calculator-input-table`이라는 별도 class와 specificity가 같은 mobile override를 사용한다. 새 workflow Guide/Reference에는 어느 class도 적용되지 않아 그 두 보정의 적용 대상이 아니었다.

### 공통 수정과 영향 범위

- 생성 원본에서 Guide의 Decision guide와 Reference의 Key distinctions에 workflow 문서 전용 공통 class `.workflow-record-table`을 부여했다.
- 680px 이하에서 `.content-table.workflow-record-table tbody th { width: 100%; }`를 사용해 desktop selector를 정확히 덮었다. 전역 `.content-table` 규칙을 바꾸지 않아 다른 문서 표의 desktop/tablet 구조는 유지했다.
- Hub의 해당 document index에만 `.workflow-document-index`를 붙이고 `margin-top: clamp(2.5rem, 5vw, 4rem)`을 적용했다. 수정 후 실제 간격은 1440/1280px 64px, 1024px 51px, 768/390px 40px다.
- CSS cache key는 위 3개 URL에만 `20260813-workflow-layout`을 적용했다.
- 정적 회귀 검사에 hub spacing hook, workflow document table class 2개, mobile specificity override를 추가했다.
- 공개 HTML 변경은 위 3페이지다. 4개 workflow Tool page는 routing editor/generated sheet 전용 컴포넌트와 기존 mobile 규칙을 사용하며 `.content-table` 문제에 노출되지 않아 생성 결과를 변경하지 않았다.
- 390px before → after: Guide와 Reference 모두 `th` 99px / `td` 353px의 불균형에서 `th` 353px / `td` 353px의 한 grouped card row로 바뀌었다. horizontal overflow, 잘림, 겹침, 오른쪽 빈 영역은 0이다. 768px과 1440px에서는 `th` 약 28%, `td` 약 72%의 정상 2-column table-cell 구조를 유지했다.

### Cluster audit와 회귀 보존

- 7개 cluster page(hub, Tool 4, Guide, Reference)를 모두 검사했다. 표 specificity 결함은 Guide 1개 표와 Reference 1개 표에만 있었고, Hub의 리듬 결함은 process/document transition 1곳에만 있었다.
- 4개 Tool의 logic, field ID, Generate/Reset/Print, error state를 변경하지 않았다. 실제 browser interaction에서 Builder 기본 생성·whitespace required error·Reset, Routing 2 rules·duplicate-condition conflict 1개·Reset, Traveler 180/45의 4 checkpoints·Reset, Readiness blank 12 gaps·negative error·Reset을 확인했다. 각 Print 버튼은 visible 상태다.
- Shipping Damage Rate는 기본 100/1, illustrative note, Calculate `1% observed damage rate`, Reset 100/1 + idle을 유지했다.
- Dimensional Weight는 기본 Calculate `6.91 lb`, Reset idle을 유지했다.
- 기존 Packaging Trial Decision guide는 390px에서 `th`/`td` 각각 353px, `.meta-line` border-top `0px`를 유지했다. calculator input definition도 390px에서 양 셀 353px를 유지했다.
- Master Carton Dimensions는 1440/390px에서 overflow 0, Master Carton guide와 Weight tool link를 유지했다.
- Homepage 사용자 관리 badge block은 생성 전·후 SHA-256 `1205454B420A7A14B16F66A984BF5217AF327B33F68FB9E30EBD48824198ED68`, anchor 5개로 동일하다. HTML, href, image, 수, 순서, 위치를 변경하지 않았다.

### QA 결과

- syntax/generation: `node --check scripts/generate-site.js`, `node --check scripts/qa.js`, full generation PASS; generated diff는 의도한 공개 HTML 3개뿐이다.
- `node scripts/qa.js`: PASS — 76 HTML, sitemap 75 URL, JavaScript 7; 36 Calculator, 4 workflow Tool, 14 Guide, 12 Reference; internal link/metadata/canonical/GA4/JSON-LD/duplicate ID 회귀 0.
- `node scripts/verify-calculators.js`: PASS — 36 calculators, 181 independent checks.
- `node scripts/verify-workflow-tools.js`: PASS — 46 normal, boundary, error, safety, deterministic checks.
- `git diff --check`: PASS.
- Browser QA 1440/1280/1024/768/390px: 필수 11페이지(hub, Guide, Reference, workflow Tool 4, Homepage, Shipping Damage Rate, Dimensional Weight, Packaging Trial Guide) × 5폭 = 55 조합. horizontal overflow 0, visible out-of-viewport element 0, console error 0. Hub 간격과 table computed width는 위 수치로 확인했다.
- 모바일 menu: 390px에서 `aria-expanded=false` → click → `true`, navigation link visible.

### 남은 위험과 운영 확인

- HIGH: 없음.
- MEDIUM: 별도 device/browser font metric이나 OS별 browser print pagination은 local in-app browser와 다를 수 있다. 이번 CSS 변경은 print output 구조를 건드리지 않았지만 운영 시 실제 print sample을 계속 관찰한다.
- LOW: `.workflow-record-table`은 현재 두 controlled document에 의도적으로 제한돼 있다. 생성기에 유사한 workflow 문서 표를 추가할 때 이 class 또는 그 문서에 맞는 scoped component를 명시해야 한다.
- LOW: global stylesheet를 사용하므로 새 CSS를 도입할 때 plain `.content-table`보다 desktop selector의 specificity가 높은지 정적 QA와 390px computed width를 함께 확인한다.

## 2026-08-20 — New workflow cluster discovery (NO-GO)

### 시작 상태와 복구한 원장

- 실제 작업 checkout: 현재 작업 가능한 범위에서 발견한 `packpreptools/repo`; 새 clone이나 개발도구 설치는 하지 않았다. 바깥 디렉터리는 별도 빈 wrapper Git 저장소였으므로 실제 Pack Prep Tools checkout이 아니었다.
- 시작 local HEAD는 `84d25a5057506812787db350edbb63e67c444477`, 시작 remote main은 `3e85a6df50a8a534db4813c6eadd4d09ecd89197`였다. 작업 트리가 clean이고 3 commits behind인 것을 확인한 뒤 `git fetch origin main`과 `git pull --ff-only origin main`만 사용했다. 동기화 후 조사 시작점 local/origin/remote main은 모두 `3e85a6df50a8a534db4813c6eadd4d09ecd89197`였다.
- remote는 `https://github.com/canghun13/packpreptools.git`, branch는 `main`. 동기화 직후 최근 commit은 `3e85a6d Fix pack instruction responsive layout`이고 working tree는 clean이었다.
- 시작 사이트 규모를 generator registry, 생성 HTML, sitemap, QA로 다시 확인했다. 공개 HTML **76개** = 기본·hub·기타 10 + Tool 40(36 Calculator + 4 workflow Tool) + Guide 14 + Reference 12. sitemap은 404를 제외한 **75 URL**이다.
- Calculator 36개: Box Size, Box Utilization, Box Volume, Bubble Wrap, Bundle Packing Cost, Carton Count, Carton Cube, Case Pack, Cases per Pallet, Dimensional Weight, Insert Quantity, Kitting Cost, Label Cost, Labor Capacity per Shift, Length + Girth, Master Carton Dimensions, Master Carton Weight, Monthly Packaging Spend, Multi-item Box Fit, Order Packing Time, Package Weight & Dimension Variance, Packaging Cost per Order, Packaging Failure Cost, Packaging Material Budget, Packaging Supply Reorder Point, Packaging Trial Comparison, Packaging Waste Allowance, Packing Paper, Pallet Height, Pallet Layer Count, Pallet Utilization, Poly Mailer Size, Prep Batch Time, Shipping Damage Rate, Tape Usage, Void Fill.
- workflow Tool 4개: Pack Instruction Readiness Checker, Pack Instruction Builder, Pack Variant Routing Planner, Pack Job Traveler Generator.
- 현재 cluster: Package size and fit, Materials and usage, Cost and inventory, Labor and workflow, Master cartons, Pallet planning, Packaging Quality & Damage Control, Pack Instruction & Job Release. 최근 구현 cluster는 Pack Instruction & Job Release다.
- authoritative source는 `scripts/generate-site.js`의 registry/template/generation, calculator logic은 `assets/calculators.js`, workflow logic은 `assets/workflow-tools.js`다. 기존 QA는 `scripts/qa.js`, `scripts/verify-calculators.js`, `scripts/verify-workflow-tools.js`다.
- 사용자 관리 영역은 homepage footer 뒤 badge block이다. KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating의 5 anchors, href/image/order/position을 확인했다. 조사 시작 SHA-256은 `1205454B420A7A14B16F66A984BF5217AF327B33F68FB9E30EBD48824198ED68`이다.

### 제외 원장

- 2026-08-08 계열: Returns & Reverse Logistics, Packaging Purchasing & Quote Analysis, Fulfillment Accuracy & Rework, Shipment Consolidation, Packaging Sustainability.
- 2026-08-10 계열: Packaging Automation & Equipment Economics, Packaging Changeover & Downtime, Label Roll & Printer Runtime Planning, Stretch Film & Pallet Wrap Planning, Roll/Sheet Cut Yield & Layout, Packaging Supply Storage & Space Planning, Corrugated Compression & Stack Planning, Gross/Tare/Pallet Weight Planning, Packing Station Layout & Capacity.
- 2026-08-11 계열: Industrial Bags/Liners/Covers, Packaging Version Cutover & Obsolescence, Point-of-use Consumable Replenishment, Order-mix & Dispatch Deadline, Strapping & Edge Protection, Kit Component Availability, Corrugated Partitions & Dividers, Carton Assortment & Box Portfolio, Repack/Overpack Workload, Mailing Tube/Cylindrical Pack.
- 2026-08-13 discovery 계열: Shipping Label Print Setup & Calibration, Pack Instruction & Job Release, Packaging Spec & Supplier Handoff, Packaging Sample & Proof Approval, Shipping Label Placement & Surface Fit, Carton Closure Troubleshooting, Pack Sequence & Layered Presentation, Shipping Scale Verification & Weighment Record, Dispatch Exception Triage & Escalation, Shipment Photo Evidence & Pack Record, Packing Slip & Shipment Document Prep, Packaging Artwork Preflight & File Handoff.
- 이미 구현한 Packaging Quality & Damage Control 및 Pack Instruction & Job Release도 제외했다. 아래 후보는 위 family의 이름 변경이나 현재 calculator의 단위·사용자 변형으로 세지 않았다.

### 이번 신규 family와 52개 Tool 가설

각 행은 `Search intent → Inputs → Logic → Outputs → User action` 순서로 비교했다. “가장 가까운 기존”은 중복 여부를 보수적으로 확인하기 위한 것이며, 일부 입력 공유만으로 독립성을 인정하지 않았다.

#### N1. GS1 Logistic Unit Identification & Packaging Hierarchy — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| SSCC Structure & Check Digit Checker / Checker | wholesale shipper; 입력한 logistics ID 오류 / `SSCC validator check digit` | prefix·extension·serial 또는 18자리 → 길이·numeric·GS1 mod-10 → valid structure와 수정 위치 → ERP/label 원본 수정 | 새 serial block·오류마다 | 기존 없음; 식별자 검증이라 계산기와 독립 |
| SSCC Logistics Label Draft / Generator | pallet/carton shipper; 물류 단위 label draft / `SSCC pallet label generator` | SSCC·from/to·reference·label size → AI(00)와 barcode payload 구성 → printable label draft → test-scan·partner 확인 | logistics unit마다 | Label Cost와 달리 identifier artifact 생성 |
| Packaging Hierarchy Multiplier Checker / Checker | multi-level SKU owner; each-inner-case-pallet 수량 불일치 / `packaging hierarchy checker` | levels·parent qty·base qty → multiplier chain 재계산 → mismatch level → master data 수정 | SKU/pack change마다 | Case Pack은 한 단계 계산; multi-level consistency는 독립 |
| Hierarchy Identifier Handoff Sheet / Builder | data owner; level별 GTIN/SSCC 역할 혼동 / `GS1 packaging hierarchy worksheet` | level·trade/logistics role·identifier·qty → role/level rule mapping → hierarchy sheet와 gaps → GS1/trading partner 검토 | SKU onboarding마다 | Pack Instruction record와 목적·사용자가 다름; 단 official/account data 의존 |

- 실제 수요는 있으나 독립적으로 강한 Tool은 약 **3개**다. check digit/SSCC label/validator는 공식·무료 도구가 이미 해결하고, 4번째부터 GS1 계정·GDSN·trading-partner master data로 넘어간다.

#### N2. Export Carton Shipping Marks — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Carton Shipping Mark Batch Generator / Generator | exporter; carton별 mark 반복 작성 / `shipping mark generator carton` | main mark·destination·PO·carton range·weights·dims → carton 번호별 render → one-mark-per-carton print set → PDF/print | export shipment마다 | 기존 label calculator 없음; artifact는 독립 |
| Carton Range Gap Checker / Checker | export clerk; C/NO 중복·누락 / `carton number sequence checker` | carton IDs/ranges·expected total → set/interval 비교 → gap/duplicate list → packing list와 수정 | multi-carton shipment마다 | Carton Count는 수량 추정; 식별 sequence 검증은 독립 |
| Shipping Mark Layout Preview / Planner | operator; 긴 mark가 label face에 안 맞음 / `shipping mark layout preview` | paper/mark size·line text·font scale → line wrap/bounds 측정 → fit preview·overflow warning → 내용 축약·크기 조정 | mark revision마다 | Label placement 제외 후보와 인접하지만 surface placement가 아닌 print layout |
| Handling Mark Composer / Selector | shipper; handling symbols/words 선택 / `carton handling mark generator` | user-selected handling needs·language → icon/text set 조합 → side-mark block → consignee/carrier 확인 | shipment profile마다 | static decision tree에 가까워 독립 Tool 강도 낮음 |

- 강한 독립 Tool은 약 **2개**다. batch generation·range checking·layout·handling mark가 결국 하나의 mark editor mode로 수렴한다. Worowo와 GainingDocx가 no-login 입력, carton range, weights/dimensions, handling marks, per-carton preview, print/PDF/HTML까지 이미 제공한다.

#### N3. Parcel Billing Evidence & Adjustment Review — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Manifest vs Billed DIM Adjustment Checker / Comparator | ecommerce ops; billed dimensions가 manifest와 다름 / `dim weight adjustment audit` | manifested/billed dims·weights·divisor·charge delta → 두 billable weight 재계산 → adjustment delta/evidence gaps → 측정 record 확보 | invoice마다 | Dimensional Weight+Variance 입력을 쓰지만 청구 비교/action은 다름 |
| Parcel Surcharge Evidence Builder / Builder | billing owner; surcharge dispute 자료 누락 / `shipping surcharge dispute checklist` | surcharge type·invoice line·address/service facts·evidence refs → user rules와 completeness check → evidence map → carrier portal 검토 | disputed line마다 | generic document 성격; live carrier rule 없이는 판정 불가 |
| Duplicate Parcel Charge Detector / Checker | small shipper; tracking/charge 중복 / `duplicate shipping charge checker` | pasted invoice rows·tracking·date·amount → keyed duplicate grouping → candidate duplicates → 원 invoice 확인 | weekly invoice마다 | 기존 비용 계산기와 달리 row matching; bulk parser 필요 |
| Parcel Dispute Packet Generator / Generator | owner; 이메일/claim packet 정리 / `carrier dispute letter generator` | confirmed discrepancy·contract reference·photos/measures → structured summary → draft packet → 사용자가 계약·deadline 확인 후 제출 | confirmed case마다 | Packing document/exception 후보와 겹치며 legal/contract disposition 위험 |

- 강한 독립 Tool은 약 **3개**지만 정확한 audit는 invoice schema, contract rate, service event, current surcharge rule과 claims deadline이 필요하다. static estimate는 기존 DIM/Variance의 확장에 그치고, 실제 recovery는 계정 연결형 SaaS가 강하다.

#### N4. Irregular-item Measurement & Orientation Capture — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Irregular Bounding-box Measurement Sheet / Builder | irregular-item seller; 어디를 재야 할지 불명확 / `measure irregular package worksheet` | shape notes·max extents·measurement points·photos refs → axis/maximum capture order → measurement sheet → physical remeasure | item model마다 | Box Size는 rectangular result; evidence procedure는 독립이나 guide 성격 강함 |
| Orientation Capture Planner / Planner | packer; 회전 가능 방향 누락 / `irregular item orientation planner` | allowed orientations·upright/fragile/protrusion flags → candidate orientation set → capture/test order → physical fit trials | new item/pack마다 | Multi-item Box Fit과 달리 orientation constraints 기록; solver 없으면 얕음 |
| Protrusion & Non-machinable Review / Checker | seller; finished shape의 돌출·rolling 특성 누락 / `irregular parcel checker` | finished shape observations·user carrier thresholds → condition match → research flags → current carrier rule 확인 | service/pack change마다 | Length+Girth와 인접; proprietary live rules 없이 결론 불가 |
| Irregular Pack Trial Comparator / Comparator | fragile/odd item seller; 두 orientation trial 비교 / `irregular packaging test comparison` | trial orientations·finished dims·movement/damage observations → comparable-field delta → review table → pack trial 선택 | prototype마다 | Packaging Trial Comparison과 상당 부분 중복 |

- 강한 독립 Tool은 약 **2개**다. 정확한 shape capture와 placement는 AR/3D/hardware 영역이고, static web에서는 measurement worksheet와 기존 fit/trial 변형으로 축소된다.

#### N5. Package Dimension Drift & Measurement Process Control — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Spec-to-Sample Dimension Comparator / Comparator | packaging receiver; 여러 축의 spec 대비 편차 / `carton dimension tolerance checker` | nominal L/W/H·user tolerances·observations → per-axis delta/range → out-of-user-band observations → hold for owner review | lot/sample마다 | Package Variance는 planned/observed 1세트; multi-axis tolerance table은 확장 |
| Multi-sample Drift Summary / Checker | line owner; lot 내 trend 파악 / `packaging dimension drift spreadsheet` | timestamp/sample measurements → mean/range/trend → drift visualization → measurement process 조사 | run/lot마다 | Variance calculator의 bulk/statistics 확장; quality pass/fail 위험 |
| Repeated Measurement Consistency / Checker | operator; 측정자/도구 반복성 불명 / `package measurement repeatability checker` | repeated readings·operator/gauge IDs·user limit → within/between range → consistency note → method/gauge 재확인 | gauge/operator check마다 | Shipping scale verification 제외 후보와 같은 instrument-check pattern |
| Critical Dimension Inspection Record / Generator | small manufacturer; 측정 evidence 분산 / `carton inspection record template` | lot/spec/sample IDs·critical dims·observations → structured rows → inspection record → responsible quality owner disposition | receipt/production lot마다 | Quality cluster와 generic inspection form에 인접 |

- 강한 독립 Tool은 약 **2개**다. 통계 기능은 기존 Variance의 multi-row 확장이고, disposition을 제공하면 AQL/quality acceptance 영역으로 넘어간다. 업계 tolerance도 supplier/process별로 달라 user-provided 값만으로는 cluster depth가 부족하다.

#### N6. Corrugated Structural Style & Dieline Planning — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| FEFCO Style Needs Selector / Selector | seller/designer; 구조 code 선택 어려움 / `FEFCO box style selector` | access/closure/loading/flatness/user constraints → feature-to-style mapping → candidate styles·questions → converter 확인 | new pack마다 | Box Style glossary를 interactive tree로 감싼 수준이 될 위험 |
| Internal-to-Blank Dimension Planner / Calculator | converter-facing owner; panel/blank 초안 / `RSC blank size calculator` | internal dims·style·board caliper·user allowances → style geometry → panel/blank dimensions → converter review | size/style마다 | Box Size와 logic/output이 다르지만 manufacturing allowance 책임 큼 |
| Parametric Dieline Draft / Generator | designer; flat pattern 생성 / `free box dieline generator` | style·L/W/H·caliper·glue/bleed → cut/fold geometry → SVG/PDF/DXF draft → printer/die-maker verification | design마다 | 기존 없음; CAD-like engine이 필요 |
| Fold/Glue Handoff Checker / Checker | artwork owner; cut/crease/glue layer 누락 / `dieline handoff checker` | layer names·bleed/safe/glue values·file metadata → required-set comparison → missing/ambiguous list → converter preflight | revision마다 | Artwork Preflight 제외 후보와 직접 인접 |

- 강한 독립 Tool은 약 **2개**다. style selection은 glossary, blank/dieline은 한 geometry engine, handoff는 최근 제외한 artwork preflight다. 여러 무료 경쟁자가 live 2D/3D, board compensation, manufacturing score, sheet layout, SVG/PDF/DXF/PNG까지 제공한다.

#### N7. Packaging Material Receiving Inspection — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Receipt Inspection Readiness Builder / Builder | warehouse receiver; PO/spec/equipment 준비 누락 / `packaging receiving inspection checklist` | material type·PO/spec refs·available gauges·required evidence → selected preparation fields → dock worksheet → inspection 준비 | delivery마다 | Pack Instruction readiness와 다른 stage/user지만 같은 completeness engine |
| Sample Spread Planner / Planner | receiver; top layer만 검사 / `incoming inspection sampling worksheet` | lot/pallet count·user-selected sample count·risk locations → distribution algorithm → pull map → physical sampling | lot마다 | AQL 수를 invent하지 않으면 logistics helper로 독립 가능하나 scope 좁음 |
| Packaging Observation Recorder / Generator | inspector; dimensions/joint/print observations 분산 / `corrugated receiving inspection form` | lot IDs·spec refs·measurements·photo refs → structured record → observation report → quality owner review | receipt마다 | Quality/Damage record와 generic mobile form 경쟁 |
| Supplier Nonconformance Handoff / Generator | buyer; evidence handoff 불완전 / `packaging nonconformance report template` | confirmed issue·affected qty·evidence·requested response → completeness/render → NCR draft → supplier/owner disposition | issue마다 | Supplier handoff·exception 후보와 중복; contractual disposition 위험 |

- 강한 독립 Tool은 약 **3개**지만 4번째부터 supplier quality/NCR가 된다. 무료 forms/checklist builders와 mobile inspection SaaS가 barcode/PO scan, photos, conditional failure fields, sync/WMS integration까지 해결한다. static version은 기존 quality record와 generic form 사이에서 얕다.

#### N8. Cold-chain Pack-out Preparation — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Thermal Lane Intake Builder / Builder | food/pharma shipper; lane assumptions 누락 / `cold chain packaging planner` | product temperature band·transit·ambient assumptions·shipment format·validation refs → completeness only → lane brief → qualified packaging review | lane/season마다 | 기존 없음; 안전상 recommendation은 제공 불가 |
| Coolant Conditioning Schedule / Planner | operator; pre-conditioning timing 기록 / `ice pack conditioning schedule` | user-approved SOP times·freezer capacity·ship cutoff·pack counts → backward schedule → conditioning batches → 실행/record | dispatch batch마다 | Prep Batch Time과 scheduling logic이 겹치며 thermal 성능 근거는 외부 |
| Cold-chain Pack-out Checklist / Generator | packer; validated configuration 순서 누락 / `cold chain packout checklist` | user-owned validated configuration·components·sequence·logger → job checklist → printable record → pack execution | shipment/batch마다 | Pack Instruction Builder의 product-specific template variation |
| Logger Placement & Handoff Record / Generator | quality owner; logger ID/위치/수령 정보 누락 / `temperature logger placement record` | logger IDs·positions·start/stop·recipient instructions → structured manifest → handoff sheet → monitor/retrieve data | controlled shipment마다 | record는 독립이나 compliance/data logger workflow 의존 |

- 겉보기에는 4개지만 strong independent count는 약 **2개**다. packout/checklist는 Pack Instruction 변형이고 schedule은 Prep Batch Time 변형이다. recommendation·performance claim은 validated thermal data 없이는 안전하지 않다. WHO, vendor suites, route-risk services와 logger ecosystems가 더 깊다.

#### N9. Non-hazardous Liquid Containment Preparation — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Containment Layer Readiness Checker / Checker | liquid seller; primary/secondary/outer layer 누락 / `leak proof liquid packaging checklist` | user product classification·approved closure/barrier/outer pack·evidence → completeness → missing layer list → approved method 확인 | SKU/method마다 | quality readiness pattern; safety/legal classification 불가 |
| Absorbent Capacity Worksheet / Calculator | non-hazardous liquid seller; worst-case absorbent 기록 / `absorbent material calculator liquid shipping` | liquid volume·units·user-measured absorbency factor·allowance → capacity arithmetic → required user-calibrated amount → physical spill test | pack size마다 | Void Fill/Bubble Wrap과 다른 logic이나 performance guarantee 위험 |
| Closure Test Log Builder / Generator | brand; lot별 invert/squeeze test 기록 / `bottle leak test log` | closure lot·torque/user method·observations·time → structured log → exceptions → responsible owner review | closure lot마다 | Packaging Trial/Quality cluster와 겹침 |
| Liquid Pack Configuration Record / Builder | packer; bottle orientation·barrier·upright method 전달 / `liquid packout worksheet` | approved component IDs·orientation·secondary barrier·cushioning → ordered record → pack sheet → job release | SKU/variant마다 | Pack Instruction Builder의 material/step template variation |

- 강한 독립 Tool은 약 **2개**다. 다른 두 개는 Quality Trial과 Pack Instruction 변형이다. hazardous/non-hazardous 분류, carrier rules, closure/material compatibility와 performance 책임 때문에 static selector는 부적합하다.

#### N10. ESD Electronics Pack-out Control — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| ESD Packaging Requirement Intake / Builder | electronics seller; device sensitivity/handling facts 누락 / `ESD packaging worksheet` | device/approved control plan·contact/shield needs·handling stages → completeness → requirement brief → ESD owner/supplier 확인 | part/revision마다 | 기존 없음; device classification은 사용자 입력이어야 함 |
| Protective Packaging Configuration Checker / Checker | packer; bag/foam/tape/label 조합 mismatch / `ESD packaging checker` | approved material properties/IDs·contact sequence → user rule comparison → mismatch list → approved BOM 수정 | pack method마다 | Material selector처럼 보이나 verified electrical properties 없으면 판정 불가 |
| ESD Pack-out Record / Generator | operator; seal/symbol/lot/operator record 누락 / `ESD packaging record template` | part/lot·bag/foam/tape IDs·seal/symbol checks·operator → structured record → job sheet → shipment handoff | batch마다 | Pack Job Traveler의 specialized template |
| Shielding Bag Condition Log / Checker | warehouse; 재사용 bag condition 추적 / `ESD bag inspection checklist` | bag ID/use count·visual/seal observations·user rejection rules → condition record → quarantine/retest → owner disposition | reuse cycle마다 | Returns/Sustainability 및 quality inspection에 인접; test equipment 필요 |

- 강한 독립 Tool은 약 **2개**다. 표준은 ESD Association/IEC material tests와 control plan을 요구하고, 색상만으로 성능을 판단할 수 없다. static record/checker는 certification·safety 오해 위험이 크다.

#### N11. Accessible Package Opening Evaluation — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Opening Action Task Analyzer / Builder | package designer; pinch/twist/tool/multi-action barrier 기록 / `accessible packaging checklist` | opening steps·required actions·one-hand/tool flags → action taxonomy → barrier map → prototype redesign | prototype마다 | 기존 없음; usability workflow로 독립 |
| Opening Force Measurement Log / Generator | tester; 힘 측정과 조건 분산 / `package opening force test sheet` | instrument/readings·grip/opening point·conditions → summary only → measurement log → trained test review | test round마다 | Package Variance와 달리 usability measure지만 test method 필요 |
| Inclusive Feature Review / Checker | designer; contrast/tactile/instruction/entry-point 누락 / `inclusive packaging evaluation tool` | observed features·user-owned criteria → completeness/traceability → review matrix → user testing 계획 | design revision마다 | official Microsoft checklist를 UI로 감싼 수준 위험 |
| Prototype Accessibility Comparator / Comparator | brand; prototype A/B opening experience 비교 / `easy open packaging comparison` | user-panel observations·force readings·task success notes → side-by-side deltas → unresolved barriers → further user testing | prototype round마다 | Trial Comparison의 usability specialization |

- 강한 독립 Tool은 약 **3개**지만 official Microsoft free checklist가 이미 구체적이고, ISO 17480 및 Arthritis Australia certification은 instrument/user-panel testing을 요구한다. Pack Prep Tools가 정적 점수나 pass/fail을 제공하면 접근성을 잘못 보증할 위험이 있다.

#### N12. Wooden Crate & Export Pack Preparation — REJECT

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Cargo-to-Crate Clearance Estimator / Calculator | custom shipper; cargo+padding 외형 초안 / `shipping crate size calculator` | cargo dims·user-approved clearance/padding·panel thickness → nested dimension arithmetic → internal/external crate draft → crating engineer 확인 | job마다 | Box Size와 유사하나 crate panel/access output; 구조강도 없음 |
| Crate Material Takeoff Estimator / Calculator | crate shop; panel/slat 초도 물량 / `wooden crate material calculator` | crate dims·panel/slat coverage·thickness·user waste → surface/board-foot arithmetic → material estimate/empty weight → quote/stock check | crate마다 | Packaging material budget과 다른 fabrication logic |
| Crate Access & Opening Selector / Selector | equipment shipper; top/side/removable panel 선택 / `shipping crate selector` | cargo handling·lift points·unloading/access constraints → feature mapping → candidate opening scheme·questions → crating provider review | cargo type마다 | static vendor selector; engineering depth 낮음 |
| Export Wood Marking Readiness Record / Checker | exporter; ISPM 15 evidence/mark location 누락 / `ISPM 15 crate checklist` | destination/user requirements·material certification refs·mark observations → completeness only → missing evidence list → certified provider/broker 확인 | export job마다 | certification 판정을 피하면 단순 record; 법적/plant-health 유지관리 큼 |

- 강한 독립 Tool은 약 **3개**다. sizing/material takeoff/access/export check는 실제로 다르지만 crate strength, blocking/bracing, lifting, dangerous cargo와 ISPM 15 compliance 책임을 회피하면 cluster 핵심이 빠진다. free calculators와 professional CAD/quoting products가 이미 존재한다.

#### N13. Packaging Master Data Quality & Channel Mapping — REJECT (경계 후보)

| Tool / type | 사용자·문제 / 검색 의도 | I→L→O→A | 반복 이유 | 가장 가까운 기존 / 독립성 |
|---|---|---|---|---|
| Packaging Data Completeness Checker / Checker | SKU data owner; level별 필수 field 누락 / `packaging master data checklist` | user-defined channel schema·SKU/level fields → required-set comparison → gap matrix → PIM/ERP 보완 | SKU onboarding마다 | Pack Instruction Readiness와 engine 유사, 대상 data/action은 다름 |
| Unit-of-measure Chain Validator / Checker | data owner; each/case/pallet conversion 충돌 / `packaging UOM hierarchy validator` | level multipliers/base qty → chain products/cross-check → inconsistency list → master data 수정 | hierarchy change마다 | N1 hierarchy checker와 같은 logic이므로 별도 strong Tool 아님 |
| Channel Packaging Mapping Matrix / Generator | marketplace/wholesale brand; channel별 field 이름 연결 / `packaging data mapping template` | channel/user field names·source fields·transform notes → mapping table → unresolved fields → integration handoff | channel launch마다 | Supplier/spec handoff 제외 후보 및 generic PIM 영역에 인접 |
| Duplicate Configuration Finder / Checker | multi-SKU operator; 같은 identifier에 다른 qty/dims / `packaging master data duplicate checker` | pasted records·keys·dims/qty → group/conflict detection → duplicates/conflicts → source owner 확인 | bulk data refresh마다 | 기존 계산기와 독립이나 CSV schema/enterprise data 의존 |

- 강한 독립 Tool은 약 **2개**다. GS1 hierarchy와 supplier/spec handoff를 다시 묶은 경계 후보이며, 실제 가치가 있으려면 PIM/ERP/GDSN schema, versioning, user accounts와 data persistence가 필요하다. 따라서 12개 core family 숫자에는 의존하지 않고 추가로만 기록한다.

### 외부 검색·long-tail·경쟁 기능 확인

- keyword volume/GSC 신규 landing data에는 접근하지 못했다. 수치를 만들지 않았고 exact/long-tail SERP 반복, official/vendor documentation, 무료 interactive tool의 실제 field/output, SaaS scope, community 질문을 사용했다.
- 대표 query/long-tail: `SSCC label generator`, `GS1 packaging hierarchy checker`, `shipping mark generator carton range`, `dim weight adjustment audit small business`, `measure irregular item for shipping worksheet`, `carton dimension tolerance checker`, `free FEFCO dieline generator`, `packaging material receiving inspection form`, `cold chain packout checklist`, `liquid leak test log shipping`, `ESD packaging checklist`, `accessible packaging opening force test`, `wooden export crate calculator`, `packaging master data hierarchy validator`를 조사했다. small warehouse, manual, batch, multi-SKU, no-login, worksheet, spreadsheet, generator 변형도 함께 확인했다.
- N1: GS1 Logistic Label Guideline은 SSCC를 logistics unit의 mandatory identifier로 정의하고 구조·검증을 규정한다. GS1 Ireland check digit calculator, BoxTools, ShipmentSentry, JA Technology가 check digit, validator, GS1-128, batch pallet label까지 무료로 제공한다. hierarchy는 GS1 account/GDSN/Synkka/PIM 영역이다.
  - https://www.gs1.org/standards/gs1-logistic-label-guideline/1-3
  - https://www.gs1ie.org/tools-services/tools/check-digit-calculator/
  - https://boxtools.app/en/sscc-label-generator
- N2: Worowo는 Main Mark, destination, consignee, PO, SKU, origin, carton from/to, net/gross weight, measurement, notes, four handling marks를 받아 carton별 preview 20개와 Letter/A4 print/PDF를 no-login으로 제공한다. 실제 UI를 직접 열어 해당 inputs와 outputs를 확인했다. GainingDocx도 print/PDF/editable HTML 범위를 제공한다.
  - https://www.worowo.com/packing-shipping/shipping-mark-generator/
  - https://gainingdocx.com/tools/shipping-mark-generator
- N3: ShipWave 실제 UI는 monthly spend, parcel volume, carrier를 받아 late-delivery/address correction/DIM reclass/surcharge의 directional estimate를 내며, line-by-line audit는 실제 invoice와 shipment data가 필요하다고 명시한다. Last Mile Solutions는 PDF/JPEG/PNG upload 또는 line paste 후 surcharge category를 찾고 full dollar breakdown은 email gate다. LateShipment, ConData, ParcelClaims 등은 carrier account/invoice/contract/SLA 기반 자동 claim SaaS다.
  - https://shipwave.app/tools/carrier-invoice-audit
  - https://www.lastmile.us/audit
  - https://www.lateshipment.com/get-a-free-refunds-eligibility-audit/
- N4: Canada Post는 irregular item도 가장 큰 세 축, 즉 들어갈 수 있는 최소 직육면체 기준으로 재도록 안내한다. PackPilot는 AR capture, cylinders/soft bags/irregular gear, orientation/access constraints, 3D plan과 PDF를 제공하고 MobileDemand/xDIM 계열은 camera/hardware dimensioning을 제공한다. static worksheet만으로는 경쟁 깊이를 따라갈 수 없다.
  - https://origin-www.canadapost.ca/cpc/en/support/articles/abcs-of-mailing/how-to-cube-an-item-and-calculate-the-ve-of-its-actual-weight.page
  - https://packpilot.io/
- N5/N7: 실제 receiving guidance는 dimensions, squareness, joints, print, quantity, pallets/layers sampling과 photo evidence를 요구한다. Cargosnap 같은 mobile inspection SaaS는 PO/barcode scan, shipment-linked photo/video, structured checklist, real-time sync, WMS/ERP integration을 제공한다. Makeform과 Miratag는 no-code/free checklist, conditional failure evidence, Accept/Hold/Reject fields를 제공한다.
  - https://www.boxwaale.in/blogs/corrugated-packaging-quality-checklist
  - https://www.cargosnap.com/resources/blog/mobile-apps-for-incoming-goods-inspection-what-to-look-for
  - https://www.makeform.ai/tools/ai-material-inspection-checklist-generator
- N6: FEFCO official code는 국제 구조 분류다. PackagingTools.io 실제 UI는 seven structures, internal dimensions, material/flute/caliper, grain, bleed/safe/glue, order qty를 받아 2D/3D, engineering score, inside/outside/blank size, sheet optimization, cost estimate, SVG/PDF/DXF/PNG를 no-login으로 제공했다. PackMyMan, FreeBoxTemplate, Gráfico Impresores, vendor quote calculators도 free dieline/FEFCO options를 제공한다.
  - https://www.fefco.org/sites/default/files/files/FEFCO%20Code_WEB%287%29.pdf
  - https://packagingtools.io/design/dieline-generator/
  - https://www.packmyman.com/
- N8: WHO는 cold-room/equipment temperature mapping tool과 supported logger workflow를 배포한다. Tempk는 selector, ice/dry-ice calculators, coolant/insulation reference, checklist 등 cluster 전체를 제공하고 TempClarity는 hub/corridor weather 기반 route risk와 next safe ship date를 제공한다. 정적 추천은 validation을 대체할 수 없다.
  - https://www.who.int/publications/m/item/cold-chain-equipment-and-dry-store-temperature-mapping-tool
  - https://www.tempcontrolpack.com/cold-chain-tools/
  - https://www.tempclarity.com/
- N9: liquid SERP는 primary seal, absorbent secondary barrier, rigid outer pack, closure test를 반복하지만 product/carrier classification이 중요하다. 사용자 측 absorbency 값으로 산술 worksheet는 가능해도 safety/compliance cluster는 만들 수 없다.
  - https://www.packagetheworld.com/blog/how-to-ship-liquids-ecommerce-leak-proof-packaging-guide
- N10: DataScope의 ESD checklist는 shielding package, dissipative holder, markings, bag condition, ESD-compatible tape를 다룬다. ESD Association은 packaging material evaluation test methods를 standards bundle로 제공한다. verified material properties/control plan 없이 selector 결과를 내면 위험하다.
  - https://datascope.io/library/en/template/esd-controls-checklist
  - https://www.esda.org/store/standards/product/262/esd-manufacturing-essential-standards-bundle/
- N11: Microsoft의 free accessible packaging checklist 실제 페이지는 contrast, tactile wayfinding, plain language, opening force, one-hand/pinch/twist/grasp/tool, entry point, action sequence, tabs까지 이미 구체적으로 제공한다. ISO 17480은 instrument/user-based evaluation과 conformance를 다루고, Arthritis Australia는 testing/certification을 운영한다.
  - https://inclusive.microsoft.design/articles/creating-accessible-packaging
  - https://standards.iteh.ai/catalog/standards/iso/1ab55687-6974-43d9-8721-2ca0a4a9deaf/iso-17480-2015
- N12: CrateCalculator와 WoodworkingAdvisor는 size/clearance/panel/board feet/weight/cost를 무료 계산한다. BoxCalc는 item constraints, padding, weight, rotation, fragility, layer visualization, CSV/Excel, PDF/HTML/Excel export를 제공하고 Crate Pro는 design/cost/ISPM 15 tracking을 제공한다. 구조 안전을 제외한 작은 static subset만으로 4-tool cluster를 정당화하지 못했다.
  - https://cratecalculator.com/
  - https://box-calc.com/index_en.html
  - https://www.cratepro.com/
- N13: Phantm, AcuSpecs, PackR8, SAP/GS1 systems가 structured component/level records, completeness, validation, approval/versioning, supplier capture, compliance evidence, hierarchy rule checks를 제공한다. no-account static paste tool은 일부 duplicate/gap만 찾을 수 있어 generic data utility에 가깝다.
  - https://www.phantm.com/services/software
  - https://acuspecs.com/
  - https://help.sap.com/docs/SAP_S4HANA_MANUFACTURING_LOGISTICS/25996e2761154fefa67bfbefa4457bb7/9699a56b1f76402ebfce2c634891fa87.html

### 대표 competitor 실제 UI와 mobile 확인

- Worowo Shipping Mark Generator: login 없음, 위 12개 text/range fields와 handling marks, carton 1–20 자동 preview, Letter/A4, Print/Save PDF를 확인했다. generation·range·layout·handling 가설이 한 editor에 이미 결합돼 있었다.
- BoxTools SSCC Label Generator: Free/no-login, extension/prefix/serial/from/to/reference/existing SSCC/batch/label size inputs, mod-10 validation, AI(00), GS1-128, A6/4×6/100×150, Copy/SVG/PDF/batch HTML를 확인했다. `GS1 prefix는 할당하지 않는다`, production test-scan 필요 경계도 명시한다.
- PackagingTools.io Dieline Studio: free/no-sign-up, style/dimensions/flute/caliper/grain/manufacturing inputs, 2D/3D/engineering score/blank size/sheet utilization/cost와 four export formats를 확인했다. Pack Prep Tools가 만들 수 있는 static subset보다 현저히 깊다.
- 동일한 390px override 탭에서 대표 4개를 순차 재확인했다. browser content viewport는 375px였고 SSCC와 ShipWave overflow는 0, main inputs는 각각 301px와 277px의 한 열이었다. Worowo는 inputs 315px 한 열이지만 document overflow 8px, PackagingTools.io는 main selects 313px이나 document overflow 40px가 측정됐다. 경쟁 기능 깊이 판단과 별개로 두 competitor도 mobile polish가 완전하지는 않았다. ShipWave audit FAQ는 manifested dimensions, invoice, carrier commitments, published rules, account 연결을 요구한다.

### 후보별 gate 요약과 최종 판단

| Family | 확인된 intent/반복성 | 무료·전문 경쟁 | 기존 중복/안전·유지관리 | 강한 독립 Tool | 판정 / 실패 Gate |
|---|---|---|---|---:|---|
| N1 GS1 ID & hierarchy | shipment/SKU마다 높음 | official + multiple free labels/validators + PIM | standards/account/trading partner data | 3 | REJECT — competition, data dependency, 4-tool gate |
| N2 Shipping marks | export shipment마다 높음 | free batch mark/PDF/HTML | one editor modes, handling tree 약함 | 2 | REJECT — independence, competition |
| N3 Parcel billing evidence | weekly invoice마다 높음 | estimate tools + mature recovery SaaS | contract/live invoice/SLA dependency | 3 | REJECT — static fit, maintenance, safety |
| N4 Irregular measurement | new odd SKU마다 중간 | AR/3D/hardware tools | existing fit/trial overlap | 2 | REJECT — depth, independence |
| N5 Dimension drift | lot/run마다 중간 | spreadsheets/QMS/checklists | Variance expansion, AQL/pass risk | 2 | REJECT — overlap, safety |
| N6 FEFCO/dieline | design마다 높음 | strong free CAD-like tools | geometry modes + preflight excluded | 2 | REJECT — competition, independence |
| N7 Receiving inspection | receipt마다 높음 | free forms + mobile inspection SaaS | quality/NCR scope, generic forms | 3 | REJECT — independence, fit/safety |
| N8 Cold chain | lane/season/batch마다 높음 | WHO/vendor/logger/route suites | validated thermal performance required | 2 | REJECT — safety, static fit |
| N9 Liquids | SKU/closure lot마다 중간 | guides/vendor/carrier docs | Trial/Instruction overlap, classification risk | 2 | REJECT — overlap, safety |
| N10 ESD | part/batch마다 중간 | standards/checklist/specialist supply | electrical test/control plan required | 2 | REJECT — safety, evidence |
| N11 Accessible opening | prototype마다 중간 | Microsoft free criteria + formal testing | human-panel/certification boundary | 3 | REJECT — safety, 4-tool gate |
| N12 Wooden crate/export | job마다 높음 | free calculators + CAD/quote suites | structural/export responsibility | 3 | REJECT — safety, competition |
| N13 Packaging master data | onboarding/change마다 높음 | PIM/GS1/SAP platforms | recent spec-handoff adjacency, account/data | 2 | REJECT — non-new boundary, site fit |

- **최종 결정: NO-GO.** 12개 core family와 1개 boundary family, 총 52개 Tool 가설을 검토했지만 13개 GO 조건을 모두 통과하는 family가 없다. 가장 가까웠던 후보는 N3 Parcel Billing Evidence, N7 Packaging Material Receiving Inspection, N11 Accessible Package Opening, N12 Wooden Crate & Export Pack Preparation이었으나 각각 strong independent Tool이 최대 3개였고 live data/contract, quality disposition, human testing/certification, structural/export safety라는 결정적 gate를 실패했다.
- 따라서 production HTML/CSS/JS, generator/registry/manifest, sitemap/llms, navigation, calculator/workflow logic은 변경하지 않았다. 신규 page·cluster·artifact도 만들지 않았고 unrelated cleanup도 하지 않았다. 이번 commit 대상은 이 `handover.md` 기록뿐이다.
- 재검토 조건: (1) GSC/외부 문의에서 특정 long-tail의 반복 landing intent가 실제로 쌓이고, (2) 같은 family 안에서 account/API 없이 서로 다른 I→L→O→A를 가진 4개 Tool이 증명되며, (3) strong free suite가 해결하지 않는 small-operator gap이 실제 사용자 workflow로 확인되고, (4) pass/fail·certification·safety/contract 결론 없이도 각 output이 직접 다음 행동을 만들 때만 다시 GO 검토한다. 특히 parcel audit는 stable invoice CSV schema와 user-supplied contract rules, receiving은 disposition 없는 evidence workflow 4개, accessibility는 recognized open test method와 user-panel boundary, crate는 authoritative non-structural planning scope가 확보돼야 한다.

### 기본 QA와 보존 확인

- 현재 셸 PATH에 `npm`이 없어 `npm test` 첫 시도는 명령을 시작하지 못했다. 새 설치는 하지 않고, 현재 Codex 환경에서 이미 제공된 bundled Node executable을 확인한 뒤 동일 Node scripts를 직접 실행했다.
- JS syntax: `scripts/generate-site.js`, `scripts/qa.js`, `scripts/verify-calculators.js`, `scripts/verify-workflow-tools.js` 모두 `node --check` PASS.
- `node scripts/qa.js`: PASS — 76 HTML, sitemap 75 URL, JavaScript 7; 36 calculators, 4 workflow tools, 14 guides, 12 references; duplicate long paragraph/sentence 0; calculator input-definition responsive override 36/36.
- `node scripts/verify-calculators.js`: PASS — 36 calculators, 181 independent checks.
- `node scripts/verify-workflow-tools.js`: PASS — 46 normal/boundary/error/safety/deterministic checks.
- production generation은 NO-GO 규칙에 따라 실행하지 않았다. `index.html`을 수정하지 않았고 badge block SHA-256는 `1205454B420A7A14B16F66A984BF5217AF327B33F68FB9E30EBD48824198ED68`, anchors 5개, href/order가 그대로다.
- commit 전 `git diff --check`, staged diff, 변경 파일이 `handover.md` 하나뿐인지 다시 확인한다. commit/push 후 local HEAD, origin/main, `git ls-remote` main, branch, clean working tree를 이 section의 Git 마감에 추가한다.

### Git 마감

- 조사 시작 기준: `3e85a6df50a8a534db4813c6eadd4d09ecd89197` (local = origin/main = remote main after safe fast-forward).
- 조사 기록 commit: `7ae0237122d416d796d1001ee35cd6498893fa89` (`Research new workflow clusters and record no-go`). 변경은 `handover.md` 1개, 260 lines 추가뿐이다.
- `git push origin main` 성공 후 `git fetch origin main`과 `git ls-remote origin refs/heads/main`으로 확인했다. 이 조사 commit 시점 local HEAD = origin/main = remote main = `7ae0237122d416d796d1001ee35cd6498893fa89`, branch `main`, working tree clean이었다.
- 위 hash 검증 결과를 남기는 이 closing note도 `handover.md`만 변경한다. closing note commit/push 뒤의 최종 hash와 clean 상태는 작업 최종 보고에서 확정한다.

## 2026-08-20 Existing Search Asset Priority Review — OBSERVE

### 시작 상태와 실제 원장

- 실제 작업 경로: `C:\Users\cangh\OneDrive\문서\packpreptools`. 기존 checkout을 사용했고 새 clone, 도구 설치, 시스템 환경 변경은 하지 않았다.
- 시작 branch는 `main`, remote는 `https://github.com/canghun13/packpreptools.git`, working tree는 clean이었다. 시작 local HEAD와 시작 `origin/main`은 `3e85a6df50a8a534db4813c6eadd4d09ecd89197`, 실제 `git ls-remote origin refs/heads/main`은 `fadcb98db6a31b26773e909fe68be4249ee4412d`였다.
- `git fetch origin main` 후 local이 3 commits behind임을 확인하고 `git pull --ff-only origin main`만 사용해 `fadcb98db6a31b26773e909fe68be4249ee4412d`로 fast-forward했다. 최근 production commit인 `3e85a6d Fix pack instruction responsive layout`과 이후 discovery/push/mobile-audit 기록 commits를 모두 복원했다.
- 실제 시작 규모: 공개 HTML **76개** = 기본·hub·기타 10 + Tool 40(**Calculator 36 + workflow Tool 4**) + Guide 14 + Reference 12. sitemap은 404를 제외한 **75 URL**, JavaScript는 7개다.
- 현재 cluster는 Package size and fit, Materials and usage, Cost and inventory, Labor and workflow, Master cartons, Pallet planning, Packaging Quality & Damage Control, Pack Instruction & Job Release다. authoritative source는 `scripts/generate-site.js`, calculator logic은 `assets/calculators.js`, workflow logic은 `assets/workflow-tools.js`다.

### 최신 검색·유입 자료와 접근 범위

- 저장소와 현재 제공된 attachment 범위에서 CSV, ZIP, XLSX, TSV 형태의 GSC/Bing/GA4 export를 찾지 못했다. attachment registry에는 과거 작업 지시 text만 있었고 분석 export는 없었다.
- in-app browser의 Google Search Console 진입은 인증된 property가 아니라 공개 `/search-console/about` 페이지로 연결됐다. 인증된 GSC, GA4, Bing Webmaster 계정 또는 해당 API/connector에는 접근하지 못했으며 접근했다고 가정하지 않았다.
- 따라서 최신 수치나 검색량을 추정하지 않았다. 현재 사용할 수 있는 가장 최신 first-party 검색 자료는 이 문서에 기록된 **2026-08-13 주간 GSC snapshot**이다. 이번 2026-08-20 검토 시점의 새 성과 데이터는 아니다.
- 해당 snapshot의 page signal은 Master Carton Dimensions 4 clicks / 102 impressions / average position 15.00, Master Carton Weight 1 / 52 / 12.33, Carton Count 0 / 49 / 7.78, Master Carton Terms 0 / 30 / 24.23, Case Pack 0 / 14 / 12.71이었다. query signal은 `master carton size calculator` 1 / 11 / 6.91, `master carton calculator` 1 / 9 / 28.56, `master carton dimensions` 0 / 6 / 7.17, `carton quantity` 0 / 4 / 7.75, `master carton size` 0 / 1 / 10, `one carton is how many` 0 / 1 / 4, `how many are in a carton` 0 / 1 / 10이었다.
- 이 신호를 현재 수치처럼 사용하지 않았다. 특히 Master Carton/Carton Count는 같은 날 worked example, generator copy, related workflow가 이미 보강됐으므로 수정 이후의 새 export 없이 추가 title/H1/logic 변경 효과를 판단할 수 없다.

### 기존 영역 비교, SERP intent, 경쟁 결과

| 기존 영역 | 실제 intent와 SERP | 현재 페이지 상태 | 후보 범주 / 판단 |
|---|---|---|---|
| Master Carton Dimensions + Carton Count | `master carton size calculator`는 제품/내포장 치수와 layout에서 master carton size·cube·weight까지 계획하려는 calculator/planning intent다. `carton count calculator units per carton`은 required units를 full cartons와 partial remainder로 바꾸려는 calculator intent다. Poleview, Easy China Warehouse, PackCalc가 orientation·CBM·DIM weight·container/pallet까지 넓게 제공하고 Calculator Academy, Simple Calculator Tools가 carton arithmetic을 제공한다. Pack Prep Tools Tools hub도 해당 query 결과에 노출됐다. | 2026-08-13에 Carton Count 예제를 125 ÷ 24 = 6 cartons, final carton 5 units로 바로잡았고 Master Carton guide/reference boilerplate와 related links를 보강했다. title/H1/input/output과 live first screen은 intent에 맞고 새 post-change data가 없다. | A/E/F/G/H 검토 후 **J OBSERVE** |
| Packaging Cost per Order | SERP는 material component와 labor를 합치는 calculator intent가 중심이며 일부 결과는 monthly volume·damage trade-off까지 확장한다. The Calc Library, FoodCostCalculators와 여러 seller calculators가 경쟁한다. | live page는 box/mailer, cushioning, tape, label, other materials, material waste, packing minutes, hourly rate와 material/labor breakdown을 이미 제공한다. cost boundary, limitations, worked example, Monthly Packaging Spend next action이 있다. 신규 first-party signal이 없다. | B/C/D/F 검토 후 **J OBSERVE** |
| Pallet Utilization | `pallet utilization calculator carton` SERP는 case orientation, TI/HI, height/weight limits, diagrams까지 기대하는 planning/calculator intent다. SupplyScope, Fulfill.com, OneCart, FreightKit, ParcelCal 등 무료 결과가 밀집돼 있다. | 현재 Pallet Utilization은 user-entered cases per layer의 footprint utilization을 투명하게 계산하고, orientation/fit은 별도 Cases per Pallet과 Pallet Layer Count가 담당한다. intent→input→logic→output→action이 다른 페이지들이므로 cannibalization이나 오류로 단정하지 않았다. first-party signal 없이 3D/optimizer 범위를 붙일 근거가 없다. | A/B/D/F 검토 후 **J OBSERVE** |
| Box Size | SERP는 product dimensions + per-side cushioning에서 internal size를 구하는 기본 intent와 multi-item/standard box recommendation의 확장 intent가 혼재한다. BoxYourBrand, Cubit Packaging, ParcelCal, Commmerce, LoadBlok 등이 경쟁한다. | 현재 page는 product L/W/H, cushioning, clearance와 unit을 받아 minimum internal size를 계산하고 physical sample verification으로 연결한다. basic exact intent는 충족하며 확장 recommendation은 기존 Multi-item Box Fit과 역할이 다르다. 신규 first-party signal이 없다. | A/B/H 검토 후 **J OBSERVE** |
| Shipping Damage Rate | exact query는 전용 calculator보다 damage metric 설명, packaging guide, TCO 자료가 주로 나타났다. tool-shaped SERP 수요는 아직 약하다. | 100/1 illustrative defaults, benchmark가 아니라는 note, observed rate/unaffected count/frequency, error handling, limits와 quality workflow가 이미 있다. Quality cluster 출시 직후라 새 landing/query data가 없다. | C/D/G 검토 후 **J OBSERVE** |
| Pack Instruction Builder | `packing work instruction template packaging`은 Word/PDF template와 supplier work-instruction 문서 intent가 주류다. | Pack Prep Tools는 정적 template 복제가 아니라 선택 입력에서 재사용 가능한 record를 생성하는 4-tool workflow를 이미 제공한다. 2026-08-13 출시와 `3e85a6d` responsive fix 직후라 새 data 없이 copy/metadata를 바꾸지 않았다. | A/B/F/H 검토 후 **J OBSERVE** |
| Dimensional Weight | calculator intent는 명확하지만 Packwire, ParcelCal, DimWeightCalc 등 무료 carrier/divisor calculators가 매우 밀집돼 있다. | 기존 calculator와 reference가 core calculation/limitations를 제공하고 technical QA도 통과한다. 이번에 확인된 first-party growth signal은 없다. | A/G/I 검토 후 **J OBSERVE** |

- 검색량 수치는 확보하지 못했으며 만들지 않았다. 실제로 확인한 대표 query는 `master carton size calculator`, `carton count calculator units per carton`, `packaging cost per order calculator`, `pallet utilization calculator carton`, `box size calculator product dimensions packaging`, `shipping damage rate calculator packaging`, `packing work instruction template packaging`, `dimensional weight calculator package`다.
- 대표 경쟁/대체 결과:
  - https://www.poleviewfactory.com/tools/carton-calculator.html
  - https://calculator.academy/units-per-carton-calculator/
  - https://simplecalculatortools.net/business/carton-quantity-required-calculator.html
  - https://www.thecalclibrary.com/packaging-cost-calculator
  - https://supplyscope.io/tools/pallet-utilisation-calculator/
  - https://www.fulfill.com/pallet-calculator
  - https://parcelcal.com/pallet-calculator
  - https://boxyourbrand.com/tools/box-size-calculator/
  - https://parcelcal.com/box-size-calculator
  - https://www.template.net/editable/106786/packing-work-instruction

### 최종 결정과 가장 가치 있는 다음 작업 1개

- **최종 결정: OBSERVE / NO-GO.** production page, generator, calculator/workflow logic, navigation, sitemap, llms, CSS를 수정하지 않는다.
- 현재 가장 강한 search signal은 Master Carton/Carton Count지만 최신 자료가 이미 완료된 2026-08-13 보강 전후를 분리하지 못한다. page intent와 first-screen output, example, related workflow에 명백한 오류도 발견하지 못했다. 지금 title/meta/content를 다시 바꾸면 작은 과거 표본에 과잉 반응하는 셈이다.
- **현재 가장 가치 있는 다음 작업 1개는 2026-08-13 보강 이후 기간을 포함하는 새 GSC landing-page + query export를 확보한 뒤 Master Carton Dimensions와 Carton Count의 impressions, clicks, position, 반복 long-tail을 같은 기간으로 재비교하는 것**이다. 그 데이터가 오기 전에는 category J 관찰을 유지한다.
- GO 재검토 조건: (1) post-change export에서 같은 landing/query intent가 반복되고, (2) 최소한 query↔output/label/snippet/workflow의 구체적 mismatch가 확인되며, (3) 단순 CTR 변동이나 한 자릿수 impressions가 아닌 방향성 있는 증거가 있을 때다. Master Carton보다 다른 existing landing이 더 강한 반복 organic signal을 보이면 그 페이지를 같은 기준으로 우선한다.

### QA, live 확인, 보존

- 현재 shell PATH에는 `node`가 없어 첫 direct QA 명령은 시작되지 않았다. 새로 설치하지 않고 Codex workspace에 이미 bundled된 Node executable로 동일한 저장소 scripts를 실행했다.
- `scripts/qa.js`: **PASS** — 76 HTML, 75 sitemap URLs, 7 JavaScript files; 36 calculators, 4 workflow tools, 14 guides, 12 references; duplicate long paragraph/sentence 0; calculator input-definition responsive override 36/36.
- `scripts/verify-calculators.js`: **PASS** — 36 calculators, 181 independent checks.
- `scripts/verify-workflow-tools.js`: **PASS** — 46 normal, boundary, error, safety, deterministic checks.
- JavaScript syntax: `assets/calculators.js`, `assets/workflow-tools.js`, `assets/site.js`, `scripts/generate-site.js` 모두 `node --check` **PASS**.
- production 변경이 없으므로 수정 페이지 대상 1440/1280/1024/768/390 full browser matrix는 실행 대상이 아니었다. 대신 live site에서 Master Carton Dimensions, Carton Count, Packaging Cost, Pallet Utilization, Box Size, Shipping Damage Rate, Pack Instruction Builder의 7 pages를 1440px와 390px, 총 14 combinations로 확인했다. title/H1/form/action이 존재했고 horizontal overflow는 전부 0이었다.
- Shipping Damage Rate live interaction: 100 shipments / 1 damaged → **1% observed damage rate**, 99 unaffected, 1 per 100; shipments 0은 `Shipments reviewed must be greater than zero.`; Reset은 100/1로 복원; 390px overflow 0. 최근 default/reset/error behavior를 보존했다.
- repository homepage user-managed badge block은 기존 SHA-256 `1205454B420A7A14B16F66A984BF5217AF327B33F68FB9E30EBD48824198ED68`, anchors 5개다. live 390px에서도 KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating의 5 href/image/order와 footer 다음 위치, GA4 `G-XR7JWJ36CD`, overflow 0을 확인했다. `index.html`과 generator는 수정하지 않았다.
- 최종 사이트 규모는 시작과 동일한 공개 HTML 76개, Calculator 36, workflow Tool 4, Guide 14, Reference 12, 기본·hub·기타 10, sitemap 75 URL이다.
- 변경 파일은 `handover.md` 1개뿐이다. production generation은 실행하지 않았다. 남은 위험은 아래와 같다.
  - HIGH: 없음.
  - MEDIUM: 2026-08-13 이후 authenticated organic performance data 부재로 최근 보강 효과와 진짜 우선순위를 검증할 수 없다.
  - LOW: actual SERP는 시점·지역·개인화에 따라 달라질 수 있고, 경쟁 도구는 빠르게 확장 중이다. GA4 raw direct traffic은 자동 QA/본인 테스트와 분리되지 않아 이번 우선순위 근거로 쓰지 않았다.
- commit 전 `git diff --check`, 변경 파일 범위, badge block hash를 재확인한다. commit/push 뒤 local HEAD, `origin/main`, actual remote main, branch, clean working tree와 Pages 상태는 아래 Git 마감에 기록한다.

### Git 마감

- 조사와 QA 기준 동기화 hash: `fadcb98db6a31b26773e909fe68be4249ee4412d`.
- 조사 기록 commit: `f73402214b39aaa95ba53c489fb5c3572c65ad3b` (`Record existing search asset priority review`). 변경은 `handover.md` 1개, 72 lines 추가뿐이며 첫 `git push origin main`은 성공했다.
- 첫 push 직후 `git fetch origin main`과 `git ls-remote origin refs/heads/main`으로 local HEAD = `origin/main` = actual remote main = `f73402214b39aaa95ba53c489fb5c3572c65ad3b`, branch `main`, working tree clean을 확인했다.
- 이 Git 마감 note도 `handover.md`만 변경한다. closing-note commit/push 뒤 최종 hash와 clean 상태, Pages/live 확인은 작업 최종 보고에서 확정한다.

## 2026-08-24 — Pallet Utilization simple-grid cross-check upgrade

### 시작 상태와 우선순위 판정

- 실제 Pack Prep Tools checkout의 branch는 `main`, remote는 `https://github.com/canghun13/packpreptools.git`, 시작 working tree는 clean이었다. 시작 local HEAD `fadcb98db6a31b26773e909fe68be4249ee4412d`가 actual remote main `aff5498e77094283f2bdb476e6cf41962f7eca21`보다 3 commits 뒤인 것을 확인한 뒤 `git fetch`와 `git pull --ff-only origin main`만 사용해 `aff5498e77094283f2bdb476e6cf41962f7eca21`로 동기화했다.
- 저장소와 이번 attachment 범위에는 새 GSC/Bing/GA4 CSV·ZIP·XLSX·TSV export가 없다. 사용할 수 있는 최신 first-party 검색 자료는 2026-08-13 GSC snapshot이며, 같은 날 완료된 Master Carton/Carton Count 보강 이후의 성과를 분리할 수 없어 해당 검색 신호 페이지는 계속 OBSERVE로 두었다.
- Phase A에서 Master Carton/Carton Count, Packaging Cost, Box Utilization/Multi-item Box Fit, Packaging Supply Reorder Point, Quality Trial Comparison, Pallet Utilization/Cases per Pallet을 비교했다. 앞 후보들은 최근 보강 관찰 기간이 부족하거나 이미 결과 해석·다음 행동을 제공했다.
- **선정 작업:** `/tools/pallet-utilization.html`. 같은 기본 manifest인 48 × 40 pallet, 16 × 12 case에서 Pallet Utilization은 10 cases/layer를 기본값으로 `100% footprint utilization`만 출력하지만, 관련 Cases per Pallet은 single-orientation grid를 9 cases/layer로 계산했다. 본문에는 area-only 한계가 있었어도 핵심 결과에는 이 차이를 드러내는 패턴 검토 신호가 없어 사용자가 100%를 배치 증명처럼 읽을 수 있었다. Phase A에서 명확한 기능·의사결정 UX 결함을 찾았으므로 Phase B 신규 cluster 탐색은 실행하지 않았다.

### 원인과 구현 범위

- authoritative source는 `scripts/generate-site.js`, 계산 로직은 `assets/calculators.js`, 회귀 검증은 `scripts/verify-calculators.js`다. 생성된 `tools/pallet-utilization.html`만 직접 편집하지 않았다.
- `assets/calculators.js`의 Pallet Utilization은 기존에 case area × entered count와 pallet area만 비교했다. 각 footprint가 pallet에 직교 방향으로 놓이는지, 입력 count가 all-straight/all-rotated simple grid reference를 넘는지 계산하지 않았다.
- 기존 area utilization과 `rate > 100` guard를 유지하면서, Cases per Pallet과 같은 straight/90° rotated single-orientation capacity를 계산해 `Simple-grid reference`와 `Pattern check`를 결과에 추가했다. 입력 count가 reference 초과/일치/미만일 때 각각 명확한 행동 문구를 제공한다. 한 case도 어느 직교 방향으로 놓이지 않는 경우는 area가 100% 이하더라도 오류로 차단한다.
- 초과는 “불가능”으로 단정하지 않고 mixed-orientation 또는 engineered pattern 검증이 필요하다고 표시한다. 48 × 40 / 16 × 12 / 10 기본 예제는 100% area와 9-case simple-grid reference의 차이를 의도적으로 보여준다.
- generator의 formula, worked example, interpretation, mistakes, limitations, review date를 target page에만 보강했고 target page에만 `20260824-pallet-pattern` asset query를 적용했다. 기존 `Next action: After:` 중복 문구도 target 생성 경로에서 정리했다. 다른 calculator metadata, input, output, CSS, Guide/Reference, navigation, sitemap, workflow logic은 변경하지 않았다.
- 계산 검증에 reference 초과, 일치, 미만, 어느 방향으로도 case 1개가 놓이지 않는 입력을 추가해 independent checks를 181에서 186으로 늘렸다.

### 로컬 QA

| viewport | 기본 계산 결과 | simple-grid/pattern 결과 | horizontal overflow | text clipping | overlap / console |
|---|---|---|---:|---:|---|
| 1440px | 100% footprint utilization | 9 cases/layer, 10 entered review | 0 | 0 | 0 / 0 |
| 1280px | 100% footprint utilization | 9 cases/layer, 10 entered review | 0 | 0 | 0 / 0 |
| 1024px | 100% footprint utilization | 9 cases/layer, 10 entered review | 0 | 0 | 0 / 0 |
| 768px | 100% footprint utilization | 9 cases/layer, 10 entered review | 0 | 0 | 0 / 0 |
| 390px | 100% footprint utilization | 4개 결과 row가 317.8px 전체 폭으로 자연스럽게 줄바꿈, 9 cases/layer, 10 entered review | 0 | 0 | 0 / 0 |

- 실제 브라우저 interaction: 9 cases → `90%`와 `Matches the single-orientation simple-grid reference.`; 8 cases → `80%`와 `Below the 9-case simple-grid reference.`; 10 × 10 pallet에 12 × 4 case → orthogonal-fit 오류; 10 × 10에 6 × 6 case 3개 → area-overflow 오류; Reset → 48/40/16/12/10 기본값과 idle prompt 복원.
- 자동 QA PASS: 공개 HTML 76, sitemap URL 75, JavaScript 7; Calculator 36, workflow Tool 4, Guide 14, Reference 12; broken/duplicate/content 문제 0; responsive calculator input table 36/36. Calculator verification 36개/186 checks, workflow verification 46 checks 모두 PASS. `git diff --check` PASS.
- 회귀 browser QA: Homepage, Tools, Packaging Cost, Master Carton Planning Guide, Packaging Trial and Shipping Damage Review, Pallet and Unit Load Terms, Pack Instruction hub를 1440px와 390px에서 확인했고 14개 조합 모두 H1 정상, horizontal overflow 0, clipped text 0, console error 0이었다. Packaging Cost 기본 계산 `$2.69`, 음수 오류, Reset idle을 유지했고 390px mobile menu도 `aria-expanded=true`, display grid로 정상 열렸다.
- 사용자 관리 homepage badge block은 생성 전 기준과 동일한 SHA-256 `1205454B420A7A14B16F66A984BF5217AF327B33F68FB9E30EBD48824198ED68`, anchors 5개, `index.html` diff 0이다. 브라우저에서도 footer 바로 다음 위치와 KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating의 href/image/수/순서를 확인했다.

### Git·배포 마감

- 기능 commit `2ea283556a547ac0bd3b12a0cfe112e095ee3eb1` (`Add pallet pattern cross-check`)은 위 5개 파일, 86 insertions / 17 deletions이며 `origin/main` push에 성공했다. push 직후 local HEAD = origin/main = actual `git ls-remote` main = `2ea283556a547ac0bd3b12a0cfe112e095ee3eb1`, branch `main`, working tree clean을 확인했다.
- GitHub Pages `pages-build-deployment` run [32678974813](https://github.com/canghun13/packpreptools/actions/runs/32678974813)은 정확히 feature SHA `2ea2835`를 사용했고 build 21s, deploy 9s, report-build-status 4s, 전체 Success였다. artifact digest는 `sha256:8f905fc6c9390076595ea97a4367f31f847f026f9391f322fd013a074ecf0ddb`다. Node.js 20 deprecation warning 1개는 GitHub의 `actions/upload-artifact@v4` runtime 안내이며 build/deploy 실패나 site console error가 아니다.
- 실배포 `/tools/pallet-utilization.html`은 target-only asset `20260824-pallet-pattern`과 `Last reviewed: August 24, 2026`을 제공한다. 1440/1280/1024/768/390px에서 실제 `innerWidth`를 각각 확인하고 기본 Calculate를 실행했다. 전 폭에서 `100% footprint utilization`, `9 cases/layer`, 10 entered pattern-review 문구, horizontal overflow 0, clipped text 0, console error 0이었다. output card 폭은 각각 1240/1233/977/721/355px로 정상 축소됐다.
- 실배포 회귀는 Homepage, Tools, Packaging Cost, Master Carton Planning Guide, Packaging Trial and Shipping Damage Review, Pallet and Unit Load Terms, Pack Instruction hub를 1440/390px 총 14조합으로 다시 확인했다. H1 정상, overflow/clipping/console error 모두 0이고 Packaging Cost 기본 계산은 `$2.69`다. Homepage badge 5개의 href/image/order도 운영 사이트에서 그대로다.
- 이 배포 확인 closing note는 `handover.md`만 추가 변경한다. closing-note commit/push가 새 Pages run을 시작하더라도 production 기능 파일은 `2ea2835`와 동일하다. 최종 closing SHA의 local/origin/actual remote 일치, clean working tree, 마지막 Pages success는 작업 최종 보고에서 확정한다.

## 2026-08-24 — Aggressive new workflow cluster discovery (NO-GO)

### 시작 Git 상태와 실제 사이트 원장

- 실제 작업 경로: `C:\Users\cangh\OneDrive\문서\packpreptools`. 기존 checkout을 사용했고 clone, 도구 설치, 시스템 환경 변경은 하지 않았다.
- 시작 branch `main`, remote `https://github.com/canghun13/packpreptools.git`, working tree clean. 시작 local HEAD와 추적 `origin/main`은 `aff5498e77094283f2bdb476e6cf41962f7eca21`, 실제 `git ls-remote origin refs/heads/main`은 `bca2ffd84ae5041c8439e4afa6107d9218c28de0`였다.
- `git fetch origin main` 후 local이 2 commits behind인 것을 확인하고 clean tree에서 `git pull --ff-only origin main`만 실행했다. 시작 동기화 hash는 local = origin/main = actual remote main = `bca2ffd84ae5041c8439e4afa6107d9218c28de0`이다.
- 최신 상태는 공개 HTML **76개**, sitemap **75 URL**, Tool **40개** = Calculator **36개** + workflow Tool **4개**, Guide **14개**, Reference **12개**, 기본·hub·기타 **10개**, JavaScript **7개**다.
- 현재 cluster는 Package size and fit, Materials and usage, Cost and inventory, Labor and workflow, Master cartons, Pallet planning, Packaging Quality & Damage Control, Pack Instruction & Job Release다. 최신 Pallet Utilization은 9-case simple-grid reference와 10-case pattern review를 포함하며 계산 검증은 186 checks다.
- authoritative source는 `scripts/generate-site.js`, calculator logic은 `assets/calculators.js`, workflow logic은 `assets/workflow-tools.js`; 검증은 `scripts/qa.js`, `scripts/verify-calculators.js`, `scripts/verify-workflow-tools.js`다.

### Exclusion inventory

- 최근 handover의 source labels 51개를 합치고 이미 구현된 Pack Instruction 중복을 제거해 **50개의 distinct exclusion families**로 만들었다.
- 2026-08-08: Returns/Reverse Logistics, Packaging Purchasing/Quote, Fulfillment Accuracy/Rework, Shipment Consolidation, Sustainability.
- 2026-08-10: Automation/Equipment Economics, Changeover/Downtime, Label Roll/Printer Runtime, Stretch Film/Pallet Wrap, Roll/Sheet Cut Yield, Supply Storage/Space, Corrugated Compression/Stack, Gross/Tare/Pallet Weight, Packing Station Layout/Capacity.
- 2026-08-11: Industrial Bags/Liners/Covers, Version Cutover/Obsolescence, Point-of-use Replenishment, Order-mix/Dispatch Deadline, Strapping/Edge Protection, Kit Availability, Partitions/Dividers, Carton Portfolio, Repack/Overpack, Mailing Tube/Cylindrical Pack.
- 2026-08-13: Shipping Label Print Setup, Pack Instruction & Job Release, Supplier Handoff, Sample/Proof Approval, Label Placement, Closure Troubleshooting, Pack Sequence, Scale Verification, Dispatch Exception, Photo Evidence, Shipment Documents, Artwork Preflight.
- 2026-08-20: GS1 Logistic ID/Hierarchy, Export Carton Shipping Marks, Parcel Billing Evidence, Irregular-item Measurement, Dimension Drift/Measurement Process Control, FEFCO/Dieline, Material Receiving Inspection, Cold-chain Packout, Non-hazardous Liquid Containment, ESD Electronics Packout, Accessible Opening, Wooden Crate/Export, Packaging Master Data/Channel Mapping.
- 이미 구현된 Quality & Damage Control도 exclusion이다. 아래 후보에서 buyer/seller, product, material, carrier 이름만 바꾼 변형과 위 영역의 단순 재명명은 세지 않았다.

### 1차 discovery — 32 genuinely new families / 128 Tool hypotheses

아래 capsule은 `Tool name [type] — U(target user); P(problem); Q(search intent); I(inputs); L(core logic); O(output); A(next action); R(repeat-use); E(closest existing Tool); Δ(difference)` 순서다. 4개 가설은 탐색용이며, 같은 식의 역산이나 동일 generator의 분할은 strong independent Tool로 승격하지 않았다.

#### 1. Small-parts count-by-weight packout — 손계수 대신 중량으로 포장 수량을 준비·교차확인

- Average Piece Weight Builder [Calculator] — U small-parts seller; P 기준 단중 부재; Q `average piece weight calculator`; I sample count/weight/tare; L `(gross-tare)/count`; O APW; A scale reference 설정; R SKU/lot마다; E Weight Variance; Δ 출고 중량 편차가 아니라 count reference 생성.
- Parts Count by Weight [Calculator] — U packer; P 용기 안 수량 추정; Q `parts counting by weight calculator`; I gross/tare/APW; L net/APW rounding; O estimated pieces/remainder; A 수량 보충·제거; R pack마다; E Package Weight Variance; Δ expected-vs-actual package가 아니라 unknown count 추정.
- Target Pack Weight Builder [Planner] — U kitting/parts packer; P 목표 개수의 scale target 부재; Q `target pack weight piece count`; I APW/target count/tare/tolerance; L multiply + user tolerance; O target gross band; A checkweigher target 입력; R SKU/pack size마다; E Package Weight Variance; Δ variance 측정 전 목표 band 생성.
- Bulk-to-Packs Yield Planner [Planner] — U batch packer; P bulk stock으로 만들 full packs 수 불명; Q `bulk weight pack yield calculator`; I stock net/APW/units per pack; L floor twice + remainder; O packs/loose pieces/residual weight; A batch size 확정; R lot마다; E Carton Count; Δ cartons가 아니라 weight-derived units. **초기 판정: promising, 그러나 reciprocal weight engine 비중 큼.**

#### 2. Apparel assortment & prepack ratio planning — size demand를 정수 prepack으로 변환

- Size Curve Allocator [Planner] — U apparel buyer; P 총 buy를 size별 정수로 배분; Q `apparel size curve calculator`; I total + user size shares; L largest remainder; O size quantities/deviation; A PO 수량 확정; R style/buy마다; E Carton Count; Δ demand-share allocation.
- Prepack Ratio Generator [Builder] — U wholesaler; P carton ratio가 demand curve를 왜곡; Q `garment assortment pack ratio`; I shares/case capacity; L constrained integer allocation; O per-carton ratio/max gap; A ratio pack 지정; R style/carton마다; E Case Pack; Δ size mix 포함.
- Prepack Carton Requirement [Planner] — U distributor; P prepack ratio로 order 충족 시 overage; Q `prepack cartons required calculator`; I requested size quantities/pack ratio; L max ceiling by size; O cartons/overage by size; A pack count 또는 ratio 수정; R order마다; E Carton Count; Δ limiting size가 결정.
- Store-to-Prepack Fit Comparator [Comparator] — U multi-store allocator; P 여러 store curve에 한 prepack 적합도 비교; Q `prepack optimization store allocation`; I store demands/candidate ratios; L deviation/shortage matrix; O ranked ratio/store gaps; A ratio 분리·loose units 결정; R allocation cycle마다; E Trial Comparison; Δ apparel integer allocation. **초기 판정: promising, retail-planning 경계.**

#### 3. Shelf-ready retail display preparation — shelf opening·facing·case pack을 함께 검토

- Shelf Facing Capacity [Calculator] — U small wholesaler; P shelf에 몇 facing/depth가 놓이는지 불명; Q `shelf facing calculator`; I shelf/product dimensions; L orthogonal grid; O facings/depth/capacity; A display width 조정; R SKU/shelf마다; E Multi-item Box Fit; Δ retail shelf surface.
- Case-pack-to-Shelf Fit [Checker] — U retail supplier; P case pack이 shelf capacity와 불일치; Q `case pack shelf capacity calculator`; I case units/shelf capacity; L quotient/remainder; O full refills/leftover; A case pack 변경; R retailer/SKU마다; E Case Pack; Δ replenishment action.
- Display Tray Wall/Opening Planner [Planner] — U PDQ shipper; P tray cut-down 후 product retention/visibility 불명; Q `display tray size calculator`; I product/tray/opening/retain heights; L user-threshold dimensional checks; O clearance/visible area warnings; A sample tray 조정; R design마다; E Box Size; Δ open-display geometry.
- Shelf-ready Opening Trial Comparator [Comparator] — U supplier; P tear-open alternatives 비교; Q `shelf ready packaging trial checklist`; I trial time/damage/units/operator score; L normalized user-weight ranking; O comparison table; A sample 선택; R trial마다; E Packaging Trial Comparison; Δ retail opening task지만 동일 comparison core. **초기 판정: promising, 기존 geometry/quality overlap.**

#### 4. Security seal lifecycle & reconciliation — numbered seals의 issue→affix→return/used 흐름

- Seal Sequence Gap/Duplicate Checker [Checker] — U dispatch supervisor; P pasted serial list의 gap/duplicate; Q `seal number sequence checker`; I prefix/start/end/observed IDs; L parse/sort/range diff; O missing/duplicate/unexpected; A physical stock 확인; R receipt/audit마다; E Package Count Verification; Δ serialized consumable identity.
- Seal Inventory Reconciliation [Comparator] — U seal custodian; P opening + received가 issued/returned/destroyed와 안 맞음; Q `security seal inventory reconciliation`; I user-entered counts/lists; L stock ledger equation + set reconciliation; O expected vs observed discrepancies; A investigate rows; R shift/audit마다; E Packaging Supply Reorder; Δ chain-of-custody status.
- Issued-vs-Affixed Seal Match [Checker] — U dock verifier; P issued/affixed/departure IDs mismatch; Q `seal verification log`; I load/issued/affixed/verified IDs; L exact normalized match; O mismatch flags; A hold and follow site procedure; R shipment마다; E Pack Release Checklist; Δ serialized security handoff.
- Seal Issue/Return Record Builder [Generator] — U small freight operation; P paper log 누락; Q `security seal log template`; I seal/load/event/operator/time/status; L required-field/event-state rules; O printable record; A retain per policy; R event마다; E Pack Record Generator; Δ persistent lifecycle record가 핵심. **초기 판정: promising, audit/persistence 의존.**

#### 5. Moisture-controlled dry-pack preparation — barrier bag·desiccant·HIC 준비

- User-basis Desiccant Unit Calculator [Calculator] — U electronics/metal shipper; P supplier rule에서 unit 수 산정; Q `desiccant calculator packaging`; I bag area/volume/user coefficient/duration; L explicit supplied formula; O required units; A supplier rule와 대조; R pack design마다; E Cushioning Volume; Δ moisture load.
- Barrier Bag Allowance Planner [Planner] — U dry-pack operator; P product+seal margin에 필요한 bag size; Q `moisture barrier bag size calculator`; I product dims/seal/fold/margin; L flat-bag geometry; O min bag dimensions; A stock bag 선택; R SKU마다; E Poly Mailer Size; Δ barrier seal folds지만 geometry overlap.
- HIC/Desiccant Placement Sheet [Generator] — U packer; P indicator/desiccant placement 일관성; Q `dry pack checklist humidity indicator card`; I package/quantities/locations/sequence; L completeness rules; O job sheet; A pack/verify; R job마다; E Pack Instruction Builder; Δ dry-pack content지만 same generator core.
- Dry-pack Exposure Timer Worksheet [Planner] — U moisture-sensitive packer; P open exposure 누적 기록; Q `dry pack exposure time tracker`; I open/close intervals/user max; L elapsed sum; O remaining time/warning; A reseal/bake per own procedure; R lot마다; E none; Δ time-state logic. **초기 판정: weak-to-promising, standards and persistent timing.**

#### 6. Heat-seal operating-window preparation — temperature·pressure·dwell 시험을 실행 가능한 계획으로 변환

- Dwell/Conveyor Speed Calculator [Calculator] — U band/tunnel sealer operator; P seal zone 길이와 속도에서 dwell 불명; Q `heat seal dwell time conveyor speed calculator`; I heated length/speed; L distance/speed; O dwell or inverse speed; A machine starting point 설정; R job/equipment마다; E Packing Capacity; Δ physical exposure time.
- Heat-seal Trial Matrix Builder [Builder] — U small pouch packer; P temp/pressure/dwell 조합 시험 누락; Q `heat seal trial matrix template`; I user min/max/steps/replicates; L Cartesian matrix with limits; O numbered trial sheet; A physical seal tests 실행; R film/machine lot마다; E Packaging Trial Comparison; Δ test plan 생성이나 quality cluster와 연결.
- Tested Window Analyzer [Comparator] — U packaging technician; P trial 결과에서 acceptable region 불명; Q `heat seal process window analysis`; I tested settings + user pass observations; L group accepted contiguous ranges; O observed window/gaps; A confirmation trial; R film/machine마다; E Packaging Trial Comparison; Δ multi-factor window지만 same tested-data comparison.
- Seal Symptom Troubleshooter [Troubleshooter] — U operator; P weak/burned/wrinkled/contaminated seal의 next check 불명; Q `heat seal troubleshooting`; I symptom/material/machine/observations; L rule matrix; O cause candidates/ordered checks; A one-variable test; R exception마다; E Quality Checklist; Δ heat-specific diagnosis. **초기 판정: promising, 2개는 기존 Quality logic과 겹침.**

#### 7. Shrink-tunnel run setup — film·zone·speed 시험 준비

- Tunnel Dwell Calculator [Calculator] — U shrink operator; P tunnel 길이/속도에서 exposure 불명; Q `shrink tunnel dwell time calculator`; I tunnel length/conveyor speed; L distance/speed; O dwell; A supplier range와 비교; R setup마다; E Packing Capacity; Δ heat exposure.
- Zone Recipe Worksheet [Generator] — U operator; P multi-zone settings 기록 누락; Q `shrink tunnel setup sheet`; I zone temperatures/air/steam/speed/film; L required-field/config consistency; O printable recipe; A trial run; R SKU/film마다; E Pack Instruction Builder; Δ equipment recipe, same builder family.
- Shrink Trial Comparator [Comparator] — U small manufacturer; P wrinkles/dog-ears/burn across trials 비교; Q `shrink wrap trial comparison`; I settings/defect counts/throughput; L user-weight comparison; O ranked trials; A confirm candidate; R setup마다; E Packaging Trial Comparison; Δ shrink-specific observations only.
- Film Width/Cut Length Planner [Planner] — U manual shrink packer; P film blank size; Q `shrink film size calculator`; I product girth/length/overlap; L wrap geometry; O width/cut length; A cut film; R product마다; E Mailer/Bag calculators; Δ material mode. **초기 판정: weak, one engine plus existing overlaps.**

#### 8. Vacuum-compression pack planning — soft goods의 measured compression 결과를 출고 결정에 사용

- Compression Ratio Calculator [Calculator] — U apparel/bedding seller; P loose vs vacuum volume 변화; Q `vacuum compression ratio calculator`; I measured before/after dims; L volume ratio; O ratio/savings; A DIM 재측정; R SKU/bag마다; E DIM Weight; Δ measured compression stage.
- Vacuum Bag Fit Planner [Planner] — U soft-goods packer; P compressed target와 seal allowance fit; Q `vacuum bag size calculator`; I measured compressed dims/bag/seal margin; L geometry; O fit/clearance; A bag 선택; R SKU마다; E Poly Mailer Size; Δ vacuum state지만 same geometry.
- Recovery Trial Comparator [Comparator] — U brand QA; P 압축 시간별 rebound/damage 비교; Q `compression recovery test packaging`; I duration/recovered dims/condition; L change percentages + user ranking; O comparison; A max hold time 설정; R material trial마다; E Packaging Trial Comparison; Δ soft-goods outcome.
- Vacuum Pack Job Sheet [Generator] — U packer; P valves/folds/seal/recheck 순서; Q `vacuum packing checklist apparel`; I product/bag/target/recheck; L completeness/sequence; O instruction; A pack and verify; R SKU/job마다; E Pack Instruction Builder; Δ same generator core. **초기 판정: weak.**

#### 9. Pouch fill & headspace preparation — user-measured fill과 closure reserve를 계획

- Fill Height Calculator [Calculator] — U dry-goods seller; P target volume/area에서 fill height; Q `pouch fill height calculator`; I measured cross-section/fill volume; L volume/area approximation; O height; A sample fill; R SKU/quantity마다; E Bag Size; Δ content fill state.
- Headspace Reserve Checker [Checker] — U pouch packer; P fill이 seal zone 침범; Q `pouch headspace calculator`; I pouch height/fill height/seal/handling reserve; L remaining vs user minimum; O clearance warning; A fill/size 조정; R pack size마다; E Bag Size; Δ closure reserve.
- Bulk Fill-to-Pouch Yield [Planner] — U batch packer; P bulk volume/weight에서 pouch count; Q `pouch yield calculator`; I bulk net/target fill/waste; L floor and remainder; O full pouches/residual; A batch plan; R lot마다; E Material Waste; Δ product fill yield.
- Fill Trial Comparator [Comparator] — U seller; P pouch size/fill alternatives 비교; Q `pouch fill comparison`; I size/fill/headspace/cost/leak observations; L constraint + user score; O options; A sample choice; R SKU trial마다; E Trial Comparison; Δ pouch variables. **초기 판정: weak, one geometry/yield family.**

#### 10. Put-wall / cubby batch sort planning — mixed-order batch를 physical slots로 배치

- Cubby Capacity Checker [Checker] — U small fulfillment operator; P order cube/weight가 slot 초과; Q `put wall cubby capacity`; I order lines/cube/weight + slot limits; L constraint checks; O fit/fail reason; A reassign slot; R wave마다; E Multi-item Box Fit; Δ pre-pack sorting location.
- Batch-to-Cubby Allocator [Planner] — U batch picker; P orders를 available cubbies에 배정; Q `put wall slot allocation`; I order sizes/priority + slot capacities; L deterministic first-fit; O slot map/unassigned; A stage batch; R wave마다; E Carton Assortment none; Δ order-to-sort-slot allocation.
- Put-wall Wave Size Planner [Planner] — U supervisor; P cubby count/dwell에서 safe wave size; Q `put wall batch size`; I slots/occupied/expected completion/buffer; L capacity over time; O releasable orders; A release/hold wave; R wave마다; E Packing Capacity; Δ sort-wall WIP.
- Cubby Dwell Review [Comparator] — U supervisor; P long-held slots blocking flow; Q `put wall dwell time`; I order start/complete/exception times; L elapsed/rank vs user target; O stalled list; A clear/escalate; R shift마다; E Dispatch Deadline excluded; Δ slot occupancy. **초기 판정: promising, WMS state dependency.**

#### 11. Pick-tote/order-container allocation — batch pick에서 order separation 유지

- Tote Slot Fit [Checker] — U batch picker; P order cube/weight/lines가 tote slot 초과; Q `pick tote capacity calculator`; I order metrics/slot limits; L constraints; O fit reasons; A larger tote/split; R order마다; E Multi-item Box Fit; Δ pre-pack tote.
- Orders-to-Totes Allocator [Planner] — U small warehouse; P multiple orders를 tote set에 배정; Q `order tote allocation`; I orders/totes/capacity; L bin packing heuristic; O assignment; A label totes; R wave마다; E Multi-item Box Fit; Δ workflow container assignment.
- Tote Split Record [Generator] — U picker; P split order parts 누락; Q `split order tote sheet`; I order/SKUs/totes; L coverage check; O pick map; A pick/recombine; R split마다; E Pack Instruction Builder; Δ order location record.
- Tote Utilization Comparator [Comparator] — U supervisor; P tote sizes 비교; Q `picking tote utilization`; I order set/tote alternatives; L simulate fill; O count/utilization/overflow; A tote standard 선택; R assortment change마다; E Carton Portfolio excluded; Δ picking container. **초기 판정: weak, WMS/data and bin-packing overlap.**

#### 12. Dispatch staging-lane allocation — completed shipments를 dock lanes에 배치

- Lane Capacity Checker [Checker] — U dispatch lead; P staged pallets/carts가 lane limits 초과; Q `dock staging lane capacity`; I load footprint/count/lane area/user limits; L area/count constraints; O fit/warnings; A alternate lane; R dispatch마다; E Pallet Utilization; Δ dock WIP.
- Loads-to-Lanes Planner [Planner] — U small warehouse; P carrier/cutoff/load size별 lane assignment; Q `dispatch staging lane planner`; I loads/lanes/priority/capacity; L deterministic constraint allocation; O lane board/unassigned; A stage; R shift마다; E Order-mix/Deadline exclusion; Δ physical lane allocation.
- Lane Release Sequence [Planner] — U dock lead; P blocked sequence/door conflict; Q `dock staging sequence`; I departure order/lane access/move time; L dependency ordering; O release queue; A move loads; R dispatch wave마다; E Pack Sequence excluded; Δ dock-only dependency.
- Staging Congestion Scenario [Comparator] — U supervisor; P lane plan alternatives 비교; Q `dock staging capacity planning`; I load schedule/lane options; L peak WIP simulation; O peak occupancy/conflicts; A reschedule; R day plan마다; E Packing Capacity; Δ outbound buffer simulation. **초기 판정: promising but WMS/schedule data and exclusion proximity.**

#### 13. Packaging component lot genealogy — packaging lots를 finished job과 연결

- Component-to-Job Coverage Checker [Checker] — U small manufacturer; P job의 packaging lot 누락; Q `packaging lot traceability checklist`; I job/components/required lot fields; L set coverage; O missing/duplicate links; A complete record; R job마다; E Pack Release Checklist; Δ lot identity.
- Pack Lot Record Builder [Generator] — U pack operator; P container/closure/label lots가 흩어짐; Q `packaging batch record template`; I job + component lots/qty/operators; L completeness and safe escaping; O local printable/CSV record; A retain internally; R batch마다; E Pack Record Generator; Δ genealogy fields but same artifact core.
- Suspect Lot Impact Finder [Checker] — U quality coordinator; P pasted history에서 affected jobs 찾기; Q `lot traceability impact analysis`; I suspect lot + user-pasted records; L exact join/filter; O affected jobs/shipments; A follow own disposition; R exception마다; E Damage Rate none; Δ reverse trace.
- Lot Usage Reconciliation [Comparator] — U inventory/production; P issued quantity vs recorded jobs vs remainder; Q `lot usage reconciliation`; I opening/receipts/issues/scrap/observed; L ledger equation; O discrepancy; A recount/investigate; R batch/audit마다; E Supply Reorder; Δ lot ledger. **초기 판정: promising, persistence/compliance and strong free local tool.**

#### 14. Packaging component shelf-life/expiry staging — adhesive/ink/film 등의 user-supplied usable dates 관리

- Remaining-life Calculator [Calculator] — U pack material custodian; P job date까지 남은 기간; Q `material shelf life calculator`; I expiry/job date/user minimum; L date difference; O remaining days/gap; A choose another lot; R job/lot마다; E Reorder Point; Δ time suitability.
- FEFO Job Lot Selector [Selector] — U small pack operation; P 여러 lots 중 먼저 쓸 usable lot; Q `FEFO lot selector`; I lot IDs/expiry/qty/job qty/min life; L filter + earliest expiry; O selected/split shortage; A stage lots; R job마다; E Reorder Point; Δ per-job FEFO.
- Expiry Staging Board [Generator] — U supervisor; P near-expiry lots visibility; Q `expiry inventory spreadsheet`; I user lots/dates/qty/thresholds; L date buckets; O printable board; A use/review; R weekly; E Supply Reorder; Δ expiry focus.
- Life-at-Completion Checker [Checker] — U pack planner; P job finish/ship date에 minimum life 부족; Q `remaining shelf life check`; I lot expiry/planned dates/user rule; L compare; O gaps; A reschedule/substitute; R job마다; E none; Δ time constraint. **초기 판정: promising, 3 tools share date ledger and supplier validation.**

#### 15. Packaging tool/fixture issue readiness — jigs, gauges, cutters를 job에 준비

- Job Tool Readiness Checker [Checker] — U pack lead; P required fixture missing/out of service; Q `packaging line setup checklist tools`; I job requirements/available/status; L set/status match; O gaps; A stage/repair; R job마다; E Pack Release Checklist; Δ physical tooling.
- Fixture Issue Sheet [Generator] — U tool crib/packer; P 누가 어떤 jig를 가져갔는지 기록; Q `tool issue return log`; I job/tool/person/time/status; L state validation; O printable record; A issue/return; R movement마다; E Pack Record Generator; Δ asset custody but persistence needed.
- Shared Tool Conflict Planner [Planner] — U supervisor; P concurrent jobs가 같은 fixture 요구; Q `shared tool scheduling`; I jobs/times/tools; L interval conflicts; O collision list; A resequence; R schedule마다; E Packing Capacity; Δ discrete resource conflict.
- Setup Kit Comparator [Comparator] — U lead; P alternate fixture kits의 time/error 비교; Q `packaging setup tool kit`; I candidate kit/time/missing/error observations; L user score; O ranked kit; A standardize; R trial마다; E Trial Comparison; Δ tool set. **초기 판정: weak, generic operations not packaging-search-led.**

#### 16. Retention/reference sample pack management — 승인 기준 sample의 준비·대조·보관

- Retention Sample Quantity Planner [Planner] — U small manufacturer; P lots/periods별 sample 수량 부족; Q `retention sample quantity calculator`; I lots/user samples per lot/periods; L multiplication + user rules; O quantity/containers; A reserve units; R batch마다; E Carton Count; Δ retained not shipped.
- Reference Pack Contents Checker [Checker] — U quality lead; P reference pack 구성 누락; Q `reference sample checklist packaging`; I user-required components/observed; L set comparison; O missing/extras; A complete pack; R sample마다; E Pack Release Checklist; Δ retained evidence.
- Sample Location Index Builder [Generator] — U small operation; P sample 위치 기록 산재; Q `retention sample log template`; I lot/sample/location/date; L field validation; O printable/CSV index; A store; R batch마다; E Pack Record Generator; Δ ongoing ledger.
- Reference-vs-Current Comparator [Comparator] — U operator; P current pack와 approved reference 차이; Q `golden sample comparison checklist`; I user features/current observations; L field comparison; O differences; A hold/review per procedure; R job/change마다; E Package Weight/Dimension Variance; Δ broader qualitative configuration. **초기 판정: weak, sample approval exclusion and persistence.**

#### 17. Carton pre-erection buffer planning — 빈 carton WIP를 과다·부족 없이 준비

- Pre-erect Quantity Planner [Planner] — U manual line lead; P next interval에 필요한 erected cartons; Q `carton pre assembly planning`; I pack rate/horizon/current buffer/safety units; L demand-current; O erect quantity; A assign work; R interval마다; E Packing Capacity; Δ empty-carton WIP.
- Erected-carton Space Checker [Checker] — U small warehouse; P erected buffer가 floor/rack area 초과; Q `erected carton storage calculator`; I erected dims/count/stack/user space; L stack footprint; O space/fit; A reduce batch; R carton/job마다; E Supply Storage exclusion; Δ short-lived WIP but same space core.
- Erector-to-Packer Balance [Comparator] — U supervisor; P manual erection rate와 pack consumption imbalance; Q `carton erector throughput calculator`; I rates/buffer/shift; L flow balance; O starvation/accumulation time; A reassign labor; R shift마다; E Packing Capacity; Δ sub-process balance.
- Pre-erection Work Card [Generator] — U operator; P size/qty/closure prep 혼선; Q `carton setup work order`; I carton/job/qty/stack/hand-off; L completeness; O card; A erect/stage; R job마다; E Pack Instruction Builder; Δ same instruction core. **초기 판정: weak, existing capacity/storage/instruction.**

#### 18. Manual bagging/sealing cell balance — fill·seal·label/inspect handoff 속도 맞춤

- Station Balance Calculator [Calculator] — U manual pack lead; P fill/seal/inspect cycle imbalance; Q `packaging line balance calculator`; I cycle times/operators; L bottleneck/capacity; O rate/utilization; A rebalance people; R job마다; E Packing Capacity; Δ multi-step cell but automation/capacity exclusions.
- Buffer Size Planner [Planner] — U small manufacturer; P steps 사이 WIP buffer; Q `packaging line buffer calculator`; I upstream/downstream rates/disruption time; L rate gap × time; O units/space; A set WIP cap; R setup마다; E Packing Capacity; Δ inter-step buffer.
- Batch Handoff Card [Generator] — U operators; P partial batch count/state 손실; Q `packaging batch handoff sheet`; I job/from/to/qty/time/issues; L completeness; O handoff record; A transfer; R batch마다; E Pack Record Generator; Δ handoff artifact.
- Staffing Scenario Comparator [Comparator] — U lead; P operator 배치 alternatives; Q `packaging line staffing calculator`; I station times/operators/scenarios; L parallel capacity simulation; O throughput/wait; A assign staff; R shift/job마다; E Packing Labor; Δ same labor/capacity engine. **초기 판정: weak, exclusion overlap.**

#### 19. Postal flat/large-envelope physical preparation — dimensions·aspect·flexibility·uniformity 사전 점검

- Letter Aspect Ratio Checker [Checker] — U stationery/small mail seller; P address orientation이 machinability ratio를 벗어남; Q `USPS letter aspect ratio calculator`; I address-parallel length/height; L length/height vs current published range; O ratio/status; A rotate/design/official verify; R mailpiece마다; E Package Size; Δ mail processing orientation.
- Flat Size Class Checker [Checker] — U flat-mail sender; P letter/flat/parcel physical bounds 혼동; Q `USPS flat size checker`; I dimensions/thickness; L current rule boundaries; O candidate physical class; A use official postage tool; R format마다; E DIM Weight; Δ carrier classification, not billing weight.
- Flexibility Test Worksheet [Generator] — U commercial mail prep; P manual bend test 기록 불일치; Q `USPS flat flexibility test`; I dimensions/test orientation/deflection observations; L published procedure prompts; O test record; A official mailpiece review; R design/sample마다; E Quality Checklist; Δ carrier procedure.
- Uniform Thickness Checker [Checker] — U envelope packer; P contents bumps가 허용 variance 초과; Q `USPS uniform thickness flat`; I min/max thickness/edge zone/shape; L difference + rule checklist; O gap/candidate status; A redistribute contents/verify; R pack configuration마다; E Dimension Variance; Δ local surface variation. **초기 판정: promising demand, carrier-rule maintenance and same classification action.**

#### 20. Corrosion/VCI pack preparation — 금속 shipment의 user-specified VCI configuration 기록

- VCI Coverage Allowance Planner [Planner] — U metal-parts shipper; P supplier coverage rule 적용량; Q `VCI packaging calculator`; I surface/volume/user supplier ratio; L explicit user coefficient; O material quantity; A supplier data 확인; R SKU/package마다; E Cushioning Volume; Δ corrosion media.
- VCI Enclosure Gap Checker [Checker] — U packer; P VCI source와 surfaces 거리/closure 조건 누락; Q `VCI packaging checklist`; I user max distance/placement/enclosure; L rule checks; O gaps; A reposition/seal; R job마다; E Pack Release Checklist; Δ corrosion configuration.
- VCI Job Sheet [Generator] — U industrial packer; P clean/dry/wrap/date steps 일관성; Q `VCI packing procedure template`; I product/material/lot/placement/user rules; L completeness; O instruction; A pack; R job마다; E Pack Instruction Builder; Δ same instruction core.
- Corrosion Trial Comparator [Comparator] — U packaging engineer; P VCI alternatives의 observed outcomes/cost 비교; Q `VCI packaging test comparison`; I user test/cost/material/observations; L ranking; O comparison; A physical validation; R trial마다; E Packaging Trial Comparison; Δ material-specific. **초기 판정: weak, vendor-specific rules and existing workflow cores.**

#### 21. Magnetic-item shipment screening — carrier-defined magnetic field test 준비

- Distance Reading Worksheet [Generator] — U magnet seller; P specified distance/orientation readings 기록; Q `shipping magnets compass test`; I user procedure/distance/readings/orientation; L completeness; O test sheet; A carrier review; R SKU/pack마다; E Quality Checklist; Δ magnetic field evidence.
- User-threshold Field Checker [Checker] — U shipper; P measured field가 chosen carrier limit와 비교; Q `magnet shipping field strength limit`; I measured value/unit/user threshold; L unit convert/compare; O margin; A official acceptance check; R configuration마다; E none; Δ field measurement.
- Shielding Trial Comparator [Comparator] — U magnet shipper; P shielding configurations 비교; Q `magnetic shielding packaging test`; I materials/layers/field readings/weight/cost; L multi-metric table; O ranked observations; A test selected pack; R trial마다; E Packaging Trial Comparison; Δ magnetic metric.
- Magnet Pack Instruction [Generator] — U operator; P orientation/separation/shielding 순서; Q `how to pack magnets for shipping checklist`; I product/config/user carrier procedure; L completeness; O work card; A pack/measure; R job마다; E Pack Instruction Builder; Δ same generator. **초기 판정: reject, carrier/dangerous-goods-like responsibility and only one distinct measurement tool.**

#### 22. Cleanroom double-bagging preparation — nested bag layers와 transfer sequence 기록

- Layer Configuration Checker [Checker] — U clean assembly shipper; P required inner/outer layers·closure mismatch; Q `cleanroom double bagging checklist`; I user layer spec/observed config; L set/order checks; O gaps; A correct configuration; R job마다; E Pack Release Checklist; Δ contamination-control layers.
- Nested Bag Size Planner [Planner] — U operator; P each bag layer에 product+previous bag clearance; Q `double bagging size calculator`; I product/layer thickness/clearances/seal reserves; L iterative geometry; O min sizes; A select bags; R SKU마다; E Bag Size; Δ repeated layer mode of same geometry.
- Transfer Sequence Builder [Generator] — U cleanroom operator; P wipe/bag/transfer steps 누락; Q `cleanroom bagging procedure`; I user zones/layers/steps; L dependency ordering; O work instruction; A perform transfer; R process마다; E Pack Instruction Builder; Δ same builder.
- Layer Trial Comparator [Comparator] — U engineer; P bag sets의 time/tear/particle observations 비교; Q `cleanroom packaging validation`; I trials/results/cost; L compare; O table; A controlled validation; R change마다; E Packaging Trial Comparison; Δ regulated validation proximity. **초기 판정: reject, cleanroom/medical validation risk and overlap.**

#### 23. Powder/dust escape containment — dry particulate pack의 closure-zone cleanliness와 secondary containment

- Headspace/Dust-zone Checker [Checker] — U craft/mineral powder seller; P fill이 seal contamination zone 침범; Q `powder pouch headspace`; I measured fill/seal zone/user reserve; L clearance; O gap; A lower fill/larger pouch; R SKU마다; E Pouch Headspace family; Δ particulate risk.
- Secondary Containment Size Planner [Planner] — U nonhazardous powder seller; P primary pouch를 overbag에 넣을 fit; Q `powder packaging overbag size`; I primary dims/absorbent/user clearance; L geometry; O min bag; A select overbag; R pack size마다; E Poly Mailer Size/Repack exclusion; Δ product-specific variant.
- Dust Leak Trial Record [Generator] — U seller; P shake/invert trial observations 누락; Q `powder packaging leak test`; I user procedure/cycles/observations; L completeness; O record; A review pack; R trial마다; E Packaging Trial/Inspection; Δ same quality core.
- Cleanup/Rework Estimate [Calculator] — U operator; P leakage event labor/material cost; Q `powder packaging cleanup cost`; I event count/minutes/material; L cost sum; O expected rework cost; A compare pack; R period마다; E Failure Cost/Rework exclusion; Δ excluded cost core. **초기 판정: reject, exclusions and safety boundary.**

#### 24. Odor-containment pack preparation — user-observed odor barrier configuration 비교

- Layer Configuration Builder [Builder] — U scented-product seller; P inner/outer closure stack 일관성; Q `odor proof packaging checklist`; I product/layers/closures/user rules; L completeness; O pack instruction; A pack; R SKU마다; E Pack Instruction Builder; Δ material-specific.
- Odor Trial Comparator [Comparator] — U seller; P bag alternatives의 blind observation/cost 비교; Q `odor barrier packaging test`; I user panel observations/time/cost; L user scoring; O comparison; A physical confirm; R material change마다; E Packaging Trial Comparison; Δ sensory metric.
- Seal Perimeter/Material Planner [Calculator] — U packer; P barrier tape/seal length; Q `odor proof bag sealing`; I bag perimeter/layers/overlap; L length sum; O material length; A cut material; R bag size마다; E Tape Length; Δ same formula/material variation.
- Containment Recheck Schedule [Planner] — U seller; P storage timepoints 누락; Q `odor packaging test schedule`; I user timepoints/samples; L schedule enumeration; O recheck plan; A perform observation; R trial마다; E Inspection Checklist; Δ test scheduling. **초기 판정: weak, subjective outcome and existing cores.**

#### 25. Light-sensitive/opaque protection preparation — opacity layer와 light-exposure 기록

- Layer Opacity Checklist [Checker] — U photo/resin/cosmetic seller; P opaque barrier/config 누락; Q `light sensitive product packaging checklist`; I user material requirements/observed layers; L set checks; O gaps; A add approved barrier; R SKU/job마다; E Pack Release Checklist; Δ light exposure.
- Exposure Budget Worksheet [Planner] — U operator; P unpacked handling intervals 누적; Q `light exposure time tracker`; I user max + intervals; L elapsed sum; O remaining budget; A cover/repack; R lot마다; E none; Δ time state, persistence.
- Opaque Pack Trial Comparator [Comparator] — U small brand; P packaging alternatives의 measured transmission/user observations; Q `opaque packaging comparison`; I user measurements/cost/weight; L compare; O ranked table; A supplier/test verify; R material change마다; E Trial Comparison; Δ light metric.
- Light-protection Job Sheet [Generator] — U packer; P cover/transfer/label sequence; Q `light sensitive packing procedure`; I product/barrier/user steps; L completeness; O instruction; A pack; R job마다; E Pack Instruction Builder; Δ same builder. **초기 판정: weak, measurement equipment and overlap.**

#### 26. Spool/reel shipping preparation — flange, core, unwind direction, blocking 정보를 pack record로 연결

- Reel Flange Clearance Checker [Checker] — U cable/film supplier; P carton/cradle가 flange를 압박; Q `reel packaging dimensions`; I reel OD/width/flange + container clearance; L geometry; O gaps; A choose support; R reel/SKU마다; E Box Size; Δ cylindrical reel geometry, Mailing Tube exclusion proximity.
- Reel Count/Layer Planner [Planner] — U industrial shipper; P reels per layer/carton; Q `reel packing calculator`; I reel dims/carton/user orientation; L circle/grid approximation; O count/layout note; A sample fit; R carton/reel마다; E Master Carton; Δ circular packing but same fit family.
- Unwind-direction Pack Mark Sheet [Generator] — U converter; P reel direction/core/lot handoff 오류; Q `reel packaging label unwind direction`; I job/reel/unwind/core/lot; L required fields; O record; A attach internally; R reel/job마다; E Shipping Marks exclusion/Pack Record; Δ excluded documentation.
- Reel Protection Comparator [Comparator] — U engineer; P cradle/flange pad alternatives 비교; Q `reel shipping damage prevention`; I trial damage/cost/time/weight; L compare; O ranked options; A physical test; R change마다; E Trial Comparison; Δ product-specific. **초기 판정: reject, geometry/document/quality variants.**

#### 27. Cable/hose coil preparation — bend radius·coil diameter·ties를 출고 pack으로 변환

- Minimum Coil Diameter Checker [Checker] — U cable/hose seller; P coil이 user/supplier minimum bend radius 위반; Q `cable coil diameter calculator`; I user min bend radius/target coil diameter; L diameter vs 2R; O margin; A enlarge coil; R SKU마다; E Mailing Tube/Irregular exclusion; Δ bend constraint.
- Coil Length/Turns Planner [Calculator] — U packer; P required length의 approximate turns; Q `cable coil turns calculator`; I cable length/coil mean diameter; L length/circumference; O turns; A prepare coil; R order마다; E Material Length; Δ product winding.
- Coil-to-Box Fit [Checker] — U seller; P coil OD/height가 carton에 fit; Q `coil packaging box size`; I coil/carton/clearance; L dimensional fit; O fit/gaps; A choose box; R order마다; E Box Size; Δ cylindrical variant.
- Tie-position Work Card [Generator] — U operator; P tie count/locations/connector protection 누락; Q `cable coiling packaging instructions`; I user rules/coil/ends; L completeness; O card; A pack; R SKU마다; E Pack Instruction Builder; Δ same generator. **초기 판정: weak, only bend checker distinct.**

#### 28. Nested-product separator sequencing — nested items 사이 pad 위치와 removal order

- Nest Stack Height Planner [Calculator] — U cookware/container seller; P nested stack height; Q `nested product stack height calculator`; I first height/increment/count; L first + increments; O height; A carton select; R quantity마다; E Box Size/Carton Count; Δ nesting geometry.
- Separator Quantity Planner [Calculator] — U packer; P interleave pads 수; Q `interleave sheet quantity calculator`; I items/stacks/top-bottom rules; L adjacency count; O separators; A stage pads; R pack마다; E Material Quantity; Δ simple count.
- Nest Clearance Checker [Checker] — U seller; P separator thickness 포함 stack가 carton 초과; Q `nested packing calculator`; I stack/pads/carton/clearance; L sum/compare; O fit; A reduce count; R pack마다; E Multi-item Box Fit; Δ same geometry.
- Removal Sequence Sheet [Generator] — U packer; P orientation/handles/separators 순서; Q `nested product packing instructions`; I product/layers/user rules; L ordered artifact; O sheet; A pack; R SKU마다; E Pack Instruction Builder; Δ same generator. **초기 판정: weak, one geometry/count engine.**

#### 29. Fragile-surface interleave preparation — glass/finished surfaces 사이 보호재 수량·coverage·순서

- Interleave Sheet Quantity [Calculator] — U glass/print seller; P stack 사이 sheet 수; Q `interleaving sheets calculator`; I items/stacks/top-bottom; L adjacency; O sheet count; A cut/stage; R order마다; E Material Quantity; Δ specific material variation.
- Surface Coverage Checker [Checker] — U packer; P sheet가 protected face보다 작음; Q `interleaf sheet size calculator`; I face/sheet/edge reserve; L dimensional compare; O coverage margins; A resize; R SKU마다; E Box Size; Δ 2D coverage.
- Stack Pressure/Weight Worksheet [Calculator] — U shipper; P lower item에 쌓이는 user-allowed load; Q `glass stack packaging weight`; I item weights/count/user threshold; L cumulative load; O per-level max; A reduce stack; R quantity마다; E Master Carton Weight; Δ internal stack distribution.
- Interleave Sequence Builder [Generator] — U operator; P face orientation/pad/order 누락; Q `glass packing instructions`; I items/orientation/material/user steps; L sequence; O work card; A pack; R SKU마다; E Pack Instruction Builder; Δ product-specific. **초기 판정: weak, material/persona variations.**

#### 30. Garment-on-hanger shipment preparation — hanging width/rail/drape/cover를 계획

- Garments-per-Rail Planner [Calculator] — U apparel wholesaler; P hanger thickness로 rail capacity; Q `garments per rail calculator`; I usable rail length/average hanger pitch; L floor(length/pitch); O garments/unused rail; A assign rails; R style/load마다; E Carton Count; Δ hanging resource.
- Hanging Container Fit Checker [Checker] — U garment shipper; P garment drop/rail height/container clearance; Q `garment on hanger container dimensions`; I garment/rail/container/clearances; L dimension checks; O fit/gaps; A change container/fold; R style마다; E Box Size; Δ hanging orientation.
- Cover Quantity/Length Planner [Planner] — U GOH operator; P shrouds/covers 수량·길이; Q `garment rail cover calculator`; I garments per group/rail length/overlap; L grouping + length; O covers/material; A stage; R load마다; E Industrial Covers exclusion; Δ excluded material family.
- GOH Load Sheet [Generator] — U apparel operator; P rail/style/count handoff; Q `garment on hanger packing list`; I load/rail/styles/counts; L coverage; O record; A load/verify; R shipment마다; E Shipment Documents exclusion; Δ excluded artifact. **초기 판정: reject, 2/4 excluded variants.**

#### 31. Retail PDQ/display assembly preparation — display components를 조립·채움·cartonize

- Display Component Coverage Checker [Checker] — U promotional packer; P base/header/tray/fastener 누락; Q `PDQ display assembly checklist`; I user BOM/observed; L set comparison; O missing/extras; A complete assembly; R display마다; E Kit Availability exclusion; Δ same component availability.
- Product Facing Fill Planner [Planner] — U retail supplier; P display slots에 variant quantities 배분; Q `counter display product quantity calculator`; I slot rows/columns/user variant shares; L integer allocation; O variant map; A fill display; R campaign/SKU마다; E Apparel assortment; Δ display context.
- Display-to-Case Fit [Checker] — U shipper; P assembled/folded display가 case에 fit; Q `PDQ display shipping carton`; I display/case/clearance; L geometry; O fit; A fold/change case; R design마다; E Box Size; Δ same fit.
- Display Assembly Card [Generator] — U operator; P component/sequence/fill orientation; Q `PDQ assembly instructions`; I user BOM/steps/photos refs; L ordered record; O work card; A assemble; R job마다; E Pack Instruction Builder; Δ same builder. **초기 판정: reject, kit/fit/instruction recombination.**

#### 32. Serialized promotional insert collation — order groups에 numbered/coded inserts를 정확히 나눔

- Insert Range Splitter [Planner] — U small campaign shipper; P serial ranges를 batches에 배분; Q `serial number range splitter`; I start/end/batch sizes; L contiguous range partition; O ranges; A issue batches; R campaign마다; E Carton Count; Δ serialized ranges.
- Insert Duplicate/Gap Checker [Checker] — U operator; P scanned/pasted insert IDs 누락·중복; Q `number sequence gap checker`; I expected range/observed IDs; L set diff; O missing/duplicate; A recount; R batch마다; E Package Count Verification; Δ serialized list.
- Order-to-Insert Matcher [Checker] — U campaign fulfillment; P order group와 insert code mismatch; Q `insert code verification`; I user mapping/orders/observed codes; L exact mapping; O mismatches; A correct before release; R order/batch마다; E Pack Release Checklist; Δ routing configuration.
- Collation Batch Sheet [Generator] — U packer; P range/order/remaining handoff; Q `insert collation worksheet`; I job/ranges/counts/operator; L required coverage; O sheet; A collate/verify; R batch마다; E Pack Record Generator; Δ same record core and kit-like routing. **초기 판정: reject, Pack Instruction/Kit/verification recombination.**

### 1차 압축 결과

- 32 families와 128 Tool hypotheses를 `Intent → Input → Logic → Output → Action`으로 비교했다. 명백한 기존 family 재명명은 discovery 전 제거했고, 위 목록에서 추가로 **obvious REJECT 10**, **weak 12**, **promising 10**으로 압축했다.
- promising 10: Count-by-weight, Apparel assortment/prepack, Shelf-ready display, Security seal lifecycle, Moisture dry-pack, Heat-seal window, Put-wall/cubby allocation, Dispatch staging lanes, Packaging component lot genealogy, Postal flat preparation.
- weak 12: Shrink-tunnel setup, Vacuum compression, Pouch fill/headspace, Pick-tote allocation, Component shelf-life, Tool/fixture readiness, Retention samples, Carton pre-erection buffer, Manual bagging cell balance, Corrosion/VCI, Odor containment, Light-sensitive protection.
- obvious REJECT 10: Magnetic-item screening, Cleanroom double-bagging, Powder/dust containment, Spool/reel, Cable/hose coil, Nested separators, Fragile-surface interleave, GOH, Retail PDQ, Serialized insert collation. 사유는 safety/carrier responsibility, 이미 제외된 family 결합, product/material persona variation, 또는 동일 geometry/generator의 분할이다.

### 중간 후보 10개 검증

정확한 keyword-volume 도구, 인증된 GSC/GA4/Bing export에는 접근하지 못했고 수치를 만들지 않았다. Google 실제 SERP, 일반 web search, vendor calculator, 공식 문서, specialist software, forum/Reddit의 반복 문제를 함께 봤다.

| family | 반복 query/문제 신호 | 실제 경쟁 범위 | static/overlap 판정 | strong independent Tools | 중간 판정 |
|---|---|---|---|---:|---|
| Count-by-weight | `parts counting by weight calculator`, `average piece weight`, `counting scale sample size`; small parts를 10/25/50/100 samples로 잡는 scale workflow와 Reddit/제조 현장 질문 반복 | UP Scales가 tare/gross/APW→count를 무료로 완결; Calculator Academy가 APW/total/count 세 solve modes; Rice Lake가 sample adequacy guidance | static 가능, 그러나 APW/count/target은 같은 reciprocal equation; 기존 Weight Variance와 일부 연결 | 2 | finalist |
| Apparel assortment/prepack | `apparel size curve calculator`, `garment assortment pack ratio`, `prepack cartons required`, `store allocation prepack`; Excel로 total buy를 size shares에 배분하는 질문 반복 | Textile School이 largest-remainder ratio+cartons+overage 무료 제공; Retail Plan/RetailNorthstar live size curve; Oracle/ToolsGroup이 store/prepack optimization | static 가능하지만 retail planning으로 범위 확장; 4번째를 만들면 동일 integer allocation engine 또는 enterprise store data | 3 | finalist |
| Shelf-ready display | `case pack shelf facing calculator`, `shelf ready packaging trial`, `retail display tray size`; supplier guides는 많음 | PackCalc case builder/size tools, case-pack calculators, JA Technology류 shelf/case planning이 case pack+facings+days supply까지 결합 | 3개가 기존 Box Fit/Case Pack/Trial Comparison logic; opening trial만 독립성이 약함 | 2 | REJECT |
| Security seal lifecycle | `security seal log`, `seal inventory reconciliation`, `issued affixed seal verification`, `seal issue return tracker`; CTPAT job aid가 receipt log, issue update, periodic inventory reconciliation을 명시 | MangoApps 무료-view template; SealsLog/FlightSeal/STM이 issue→return→audit history, roles, photos, search, immutable events 제공 | local checker는 가능하나 유용한 cluster의 중심은 persistent append-only ledger, identity, permissions, retention | 3 | finalist |
| Moisture dry-pack | `desiccant calculator packaging`, `moisture barrier bag units`, `dry pack humidity indicator card`; vendor/support pages 다수 | Clariant, AGM, Desiccare, SCS/Desco, EXCOR가 무료 desiccant calculators; supplier/standard-specific coefficients와 HIC rules | 핵심 calculator가 이미 무료로 밀집; bag sizing/instruction은 기존 Tool; standards maintenance와 electronics/medical 오인 위험 | 1 | REJECT |
| Heat-seal window | `heat seal dwell time`, `temperature pressure dwell calculator`, `heat seal process window`, `heat seal troubleshooting`; film/machine별 시행착오 질문 반복 | GORTEF starting-setting calculator, PackFlow multi-input calculator, Steven Abbott thermal simulator, equipment inspection systems와 manuals | dwell은 static; trial matrix/window는 기존 Quality Trial, troubleshooter는 물리 test를 대체 못함 | 2 | finalist |
| Put-wall/cubby | `put wall slot allocation`, `put wall batch size`, `cubby dwell`; warehouse literature와 vendors가 30–50 order waves, slot dwell/mis-sort를 다룸 | JASCI/Warehouse Bridge 등 WMS/hardware가 live orders, capacity, scans, lights, dwell을 통합 | offline scenario는 가능하지만 real value는 live WMS order/slot state와 scan events; Dispatch/Capacity 영역과 인접 | 3 | REJECT |
| Dispatch staging lanes | `dock staging lane capacity`, `loads to lanes`, `staging congestion`; warehouse planning 문서 존재 | WMS/dock scheduling SaaS와 layout planners가 appointments, doors, live status를 통합 | 4 hypotheses 중 sequence가 Pack Sequence/Dispatch Deadline exclusion, capacity는 Pallet/Capacity 재사용; live schedule 의존 | 2 | REJECT |
| Packaging lot genealogy | `packaging lot traceability spreadsheet`, `batch packaging record`, `suspect lot impact`; spreadsheets와 제조 forum에서 packaging material lots 추적 반복 | Enerpize/Finite Field templates, Stocksmith SaaS; CapsuleM8는 account 없이 browser-local CSV register와 forward/back trace를 이미 무료 제공 | static 가능하지만 persistent multi-record ledger가 본체이며 recall/compliance 오인 위험; Pack Record와 Receiving Inspection 인접 | 3 | REJECT |
| Postal flat prep | `USPS flat size checker`, `letter aspect ratio calculator`, `flat flexibility test`, `uniform thickness`; USPS forum에서 flat/parcel 혼동 반복 | USPS Retail Postage Calculator, Postal Explorer/DMM/QSG, EDDM checker, mailer size checkers | static 규칙 가능하나 carrier-specific current-rule maintenance; 4 pages는 한 mailpiece classifier를 쪼개는 구조 | 2 | finalist |

### Finalist 5개 — Tool-level SERP 및 I→L→O→A 검증

#### A. Small-parts count-by-weight packout — **REJECT, strong 2**

| proposed Tool / actual query | SERP와 무료 Tool | independent I→L→O→A | 판정 |
|---|---|---|---|
| Average Piece Weight / `average piece weight calculator sample count` | Calculator Academy 한 page가 total/count→unit, unit/count→total, total/unit→count를 모두 제공; Rice Lake는 10 minimum, larger sample, 0.1% capacity guidance | sample count+weight → divide → APW → scale reference | 유용하지만 Count tool의 calibration step이며 별도 action이 약함 |
| Parts Count / `count parts by weight calculator tare gross` | UP Scales가 gross/tare/sample unit weight와 mixed units로 즉시 count | gross/tare/APW → subtract/divide → count → add/remove parts | **strong 1** |
| Target Pack Weight / `target pack weight calculator piece count` | exact result는 count scale 기능/일반 item weight solve modes가 지배 | APW/count/tare → multiply/add → target gross → scale target | same reciprocal equation; 독립 불인정 |
| Bulk-to-Packs Yield / `bulk weight pack yield calculator units per pack` | exact packaging-specific free result는 적지만 batch/yield calculators와 spreadsheets 존재 | stock net/APW/pack qty → estimated units + floor division → full packs/remainder → batch work | **strong 2** |

- Demand는 명확하고 small seller fit도 좋다. 하지만 4 URL을 만들면 APW/count/target이 같은 식의 solve mode가 된다. 변동성·scale resolution을 넣은 reliability checker는 물리 sample distribution과 scale specs가 필요하고 arbitrary confidence를 피하면 planning note 이상이 되기 어렵다.
- Closest existing: Package Weight Variance, Package Count Verification, Carton Count. Unknown count와 batch yield action은 다르지만 cluster Hard Gate 4에는 미달한다.

#### B. Apparel assortment & prepack ratio — **REJECT, strong 3**

| proposed Tool / actual query | SERP와 무료 Tool | independent I→L→O→A | 판정 |
|---|---|---|---|
| Size Curve Allocator / `apparel size curve allocation calculator order quantity` | Retail Plan/RetailNorthstar/Topology live tools와 spreadsheets | total+shares → largest remainder → integer size buy → PO | **strong 1**, 경쟁 강함 |
| Prepack Ratio Generator / `garment assortment pack ratio generator` | Textile School은 shares+capacity+order에서 ratio, deviation, cartons, overage를 무료로 한 화면에 제공 | demand curve+capacity → constrained ratio → pack composition → specify ratio | **strong 2**, direct competitor 완결 |
| Prepack Carton Requirement / `prepack cartons required calculator` | Textile School output에 cartons/overage 포함; wholesale/prepack docs | requested sizes+ratio → max ceilings → cartons/overage → adjust ratio | ratio engine의 downstream mode; 별도 불인정 |
| Store Fit Comparator / `store allocation prepack assortment optimization` | Oracle Retail/ToolsGroup/HIVERY가 store×SKU history, inventory, prepack constraints로 최적화 | multi-store demand+candidates → deviation matrix → store gaps → split ratios | **strong 3**이나 enterprise data 필요 |

- Long-tail은 size curve, size run, pack ratio, store allocation, footwear/apparel prepacks로 넓다. 다만 free core calculator가 정확히 존재하고, 4번째 독립 problem은 store-level demand/history를 요구해 Pack Prep Tools의 single-job static 범위를 벗어난다.
- Closest existing: Carton Count, Case Pack, Master Carton, Trial Comparison. 단순 carton math와는 다르지만 4-tool gate 미달 및 사이트가 retail assortment planning으로 흐른다.

#### C. Security seal lifecycle — **REJECT, strong 3**

| proposed Tool / actual query | SERP와 무료/유료 Tool | independent I→L→O→A | 판정 |
|---|---|---|---|
| Sequence Gap/Duplicate / `seal number sequence gap duplicate checker` | exact tool SERP는 약하고 generic sequence tools가 노출; seal vendor docs는 integrity/numbering 설명 중심 | expected+observed IDs → set diff → gaps/duplicates → count physical stock | **strong 1**, exact tool intent 약함 |
| Inventory Reconciliation / `security seal inventory reconciliation worksheet tool` | CTPAT job aid와 audit docs는 reconciliation을 요구; dedicated free calculator보다 logs/SaaS | opening+receipts-events+observed → ledger/set reconcile → discrepancies → investigate | **strong 2** |
| Issued/Affixed Match / `issued affixed seal number verification log` | MangoApps High-Security Seal Log가 issued/affixed/verified fields와 discrepancy flow를 무료로 보여줌 | three IDs+load → normalize/match → hold flag → site procedure | **strong 3** |
| Issue/Return Tracker / `security seal issue return tracker software` | SealsLog이 issue/return/outstanding/broken stock/search/roles/immutable audit를 제공; STM/FlightSeal도 full lifecycle | events+identity+time → persistent state machine → lifecycle/audit → retain/search | static one-shot record로는 core value 미충족 |

- CTPAT 자료는 inventory log와 periodic reconciliation을 명시해 문제는 실제다. 그러나 usable cluster가 되려면 append-only history, role separation, attachments, identity, retention과 cross-session search가 핵심이다. local form 4개로 쪼개면 audit trail처럼 오해되거나 records가 유실된다.
- Closest existing: Pack Release Checklist/Pack Record Generator/Exception Log. Serialized identity는 다르지만 fourth strong Tool이 account/database dependency Gate에서 실패한다.

#### D. Heat-seal operating window — **REJECT, strong 2**

| proposed Tool / actual query | SERP와 무료/전문 Tool | independent I→L→O→A | 판정 |
|---|---|---|---|
| Dwell/Speed / `heat seal dwell time conveyor speed calculator packaging` | TOSS speed calculation, GORTEF conveyor/heat tools, PackFlow | heated length+speed → distance/time → dwell/inverse speed → set starting point | **strong 1** |
| Trial Matrix / `heat seal trial matrix temperature pressure dwell` | process documents/templates; MangoApps verification log; physical test standards | user ranges → Cartesian trials → test sheet → run tests | existing Packaging Trial workflow의 test-plan mode |
| Tested Window / `heat seal process window analysis tool seal strength` | Steven Abbott thermal simulator와 scientific/QA tools; professional testers map seal-strength plateau | tested settings+observations → accepted ranges → observed window → confirmation trial | existing Trial Comparison의 multi-factor analysis; 독립 불인정 |
| Symptom Troubleshooter / `heat seal defect troubleshooting tool packaging` | manufacturer manuals and UGI guide repeat weak/open/burn/wrinkle/contamination causes; inline vision/thermal systems dominate assurance | symptom+conditions → rule matrix → ordered checks → one-variable physical test | **strong 2**, guidance only |

- 실제 시행착오·반복 수요는 충분하고 static implementation도 가능하다. 그러나 trial matrix/window는 이미 Quality & Damage Control의 Trial Comparison/Inspection과 본질적으로 겹치며, material presets를 넣으면 supplier/film-specific arbitrary values와 maintenance risk가 생긴다. 4 strong Tools가 아니라 2다.

#### E. Postal flat/large-envelope preparation — **REJECT, strong 2**

| proposed Tool / actual query | SERP와 공식 Tool | independent I→L→O→A | 판정 |
|---|---|---|---|
| Letter Aspect Ratio / `USPS letter aspect ratio calculator machinable` | USPS Publication 25가 length/height 1.3–2.5를 직접 설명; size checkers 존재 | oriented dimensions → ratio/range → candidate status → rotate/redesign | **strong 1** |
| Flat Size Class / `USPS flat size checker calculator large envelope` | USPS Retail Postage Calculator와 Postal Explorer가 dimensions/class를 무료 제공 | L/W/T → current boundaries → candidate class → official price/acceptance check | **strong 2**, official competitor |
| Flexibility Worksheet / `USPS flat flexibility test tool checker` | QSG/DMM official manual procedure가 중심이며 physical bending/deflection이 필요 | measurements+observations → prompts → record → postal review | calculator가 물리 판정을 증명 못함 |
| Uniform Thickness / `USPS uniform thickness flat mailpiece checker` | QSG가 edge exclusion과 1/4-inch variance를 한 physical standards flow에 포함 | min/max/location → variance/checklist → candidate status → redistribute | Flat Classifier의 한 constraint; 별도 Tool 불인정 |

- seller confusion과 recurring forum questions는 분명하다. 그러나 4 pages는 사실상 한 carrier mailpiece classifier의 dimension/aspect/flexibility/thickness sections다. carrier rule 업데이트와 현장 acceptance를 계속 책임져야 하며, official calculator/DMM보다 Pack Prep Tools가 제공할 workflow gap도 좁다.

### 대표 검색 결과·경쟁 출처

- Count-by-weight: https://upscales.buyweighingmachine.com/public/parts-counting-calculator.html, https://calculator.academy/item-weight-calculator/, https://www.ricelake.com/counting
- Apparel: https://www.textileschool.com/calculators/pack-ratio-assortment/, https://retail-plan.com/tools/size-curve-calculator, https://docs.oracle.com/cd/E75762_01/assortplan/pdf/140/ap-140-cc-ug.pdf
- Security seals: https://www.mangoapps.com/templates/forms/high-security-seal-log, https://www.sealslog.com/, https://www.cummins.com/sites/default/files/2024-07/CTPAT-Job-Aid-Seal-Security-Procedures-October-2021.pdf
- Heat seal: https://www.gortef.com.au/resources/tools/heat-seal-temperature-calculator, https://packflowcalc.com/heat-sealing, https://www.stevenabbott.co.uk/practical-mechanical/Heat-Seal.php
- Postal flats: https://pe.usps.com/businessmail101?ViewName=Flats, https://pe.usps.com/text/dmm300/101.htm, https://postcalc.usps.com/Calculator/ShapeAndSize?ccode=US&country=0
- Intermediate checks: https://www.jascicloud.com/features/putwall-picks-to-cart, https://www.capsulem8.com/tools/batch-lot-traceability-log, https://www.clariant.com/en/Business-Units/Care-Chemicals/Cargo-and-Device-Protection/Desiccant-Calculator

### 최종 판단

- **Final decision: NO-GO.** 32 genuinely new families, 128 Tool hypotheses, intermediate 10, finalists 5를 거쳤지만 모든 후보가 minimum 4 strong independent Tools Hard Gate에 실패했다.
- 가장 가까운 후보는 Apparel assortment와 Security seal lifecycle로 각각 strong 3이었다. Apparel의 fourth Tool은 store-level historical data/enterprise optimizer가 되었고, Security seal의 fourth Tool은 persistent audit ledger/account/roles가 필요했다.
- Count-by-weight는 검색·반복사용·small-seller fit이 강하지만 strong 2이며 4 pages로 만들면 동일 reciprocal formula를 분할한다. Heat seal과 Postal flats도 strong 2다.
- production 변경은 **0**이다. HTML, CSS, JavaScript, generator, registry, navigation, sitemap, llms, robots, content page, homepage badge block을 수정하지 않았고 generation도 실행하지 않았다. 변경 파일은 이 `handover.md` 1개뿐이다.
- GO 재검토 조건은 다음처럼 구체적이어야 한다.
  - Count-by-weight: reciprocal formula가 아닌 별도 search intent를 가진 두 작업(예: scale-resolution/sample-variation을 user-measured data로 안전하게 판단하는 독립 checker와 실제 pack reconciliation workflow)이 반복 query/free-tool gap으로 확인될 때.
  - Apparel: small operator용 fourth workflow가 store history/API 없이 독립 action을 만들고, Textile School/Retail Plan이 커버하지 않는 query가 GSC 또는 반복 SERP에서 보일 때.
  - Security seals: audit/compliance를 표방하지 않으면서 one-session paste/compare/export만으로도 4 independent actions가 확인되거나, 프로젝트가 persistent local record product를 명시적으로 허용할 때.
  - Heat seal: 기존 Quality Trial과 다른 2개 이상의 반복 task query가 확인되고 supplier presets 없이 user-measured data만으로 deterministic action을 낼 수 있을 때.
  - Postal flats: multi-carrier가 아니라 Pack Prep Tools 범위에 맞는 carrier-neutral physical prep 문제 4개가 독립적으로 확인될 때.

### Baseline QA·browser·보존

- 현재 PATH에는 `node`가 없어 새 설치는 하지 않았다. Codex workspace에 이미 포함된 bundled Node executable로 동일 scripts를 실행했다.
- JavaScript syntax: `scripts/generate-site.js`, `scripts/qa.js`, `scripts/verify-calculators.js`, `scripts/verify-workflow-tools.js`, `assets/calculators.js`, `assets/workflow-tools.js`, `assets/site.js` 모두 `node --check` **PASS**.
- `scripts/qa.js`: **PASS** — 76 HTML, 75 sitemap URLs, 7 JavaScript files; 36 calculators, 4 workflow tools, 14 guides, 12 references; duplicate long paragraphs/sentences 0; calculator mobile input-table override 36/36.
- `scripts/verify-calculators.js`: **PASS** — 36 calculators, 186 independent checks.
- `scripts/verify-workflow-tools.js`: **PASS** — 46 normal/boundary/error/safety/deterministic checks.
- production 변경이 없어 신규 page 5-width matrix는 대상이 아니다. 대신 실배포 Homepage, Tools, Pallet Utilization, Shipping Damage Rate, Pack Instruction hub를 1440px/390px 총 10 combinations로 확인했다. 모든 H1 정상, horizontal overflow 0, visible viewport escape 0, console errors 0.
- homepage 390px에서 user-managed badge는 footer 다음 위치의 5개이며 repository 기준 순서 KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating을 유지한다. 로컬 badge block SHA-256는 작업 시작 기준 `1205454B420A7A14B16F66A984BF5217AF327B33F68FB9E30EBD48824198ED68`이고 `index.html` diff 0이다.
- 남은 위험: HIGH 없음. MEDIUM — keyword-volume/GSC post-2026-08-13 first-party data 부재, security/apparel의 실제 small-operator demand 크기를 수치로 확인하지 못함. LOW — SERP는 지역·시점에 따라 달라지고 2026 검색 결과 중 신규 vendor/tool pages는 빠르게 변할 수 있음.

### Git·Pages 마감

- 조사 기준 동기화 hash: `bca2ffd84ae5041c8439e4afa6107d9218c28de0`.
- 조사 기록 commit: `37a85feb79d86da6f9e3e2da7625e129676b7224` (`Research new workflow clusters and record no-go`). 변경은 `handover.md` 1개, 366 lines 추가뿐이며 `origin/main` push에 성공했다.
- 해당 commit의 GitHub Pages `pages build and deployment` run [32725572668](https://github.com/canghun13/packpreptools/actions/runs/32725572668)은 정확히 `37a85feb79d86da6f9e3e2da7625e129676b7224`를 사용했고 **completed / success**였다.
- 실도메인 Homepage는 HTTP 응답과 H1 `Packaging decisions, ready for dispatch.`, 36 calculators, 기존 navigation/footer를 제공했다. production asset 변경이 없으므로 앞의 1440/390 browser regression 결과와 일치한다.
- 이 closing note도 `handover.md`만 변경한다. closing-note commit/push 뒤 최종 local HEAD, `origin/main`, actual remote main 일치와 clean working tree는 작업 최종 보고에서 확정한다.

## 2026-08-27 — 공격적 신규 workflow cluster 확장: Packaging Adhesive Application GO

### 시작 환경·동기화·실제 inventory

- 실제 작업 경로: `C:\Users\song\Documents\ChatGPT\packpreptools\repo` (경로를 사전 가정하지 않고 현재 workspace에서 remote를 확인해 선택). 상위 `packpreptools` 디렉터리는 별도의 빈 wrapper Git repository였고 실제 제품 checkout은 그 아래 `repo`였다.
- remote: `origin https://github.com/canghun13/packpreptools.git`; branch `main`; 시작 working tree clean.
- 시작 local HEAD: `bca2ffd84ae5041c8439e4afa6107d9218c28de0`; fetch 전 실제 remote main 및 `origin/main`: `7e0de008f8341f6e115e29e97ae7f8d1fb3e4df2`. 로컬이 2 commits behind이고 변경이 없어 `git pull --ff-only origin main`으로 안전하게 동기화했다. 조사·구현 기준 HEAD는 `7e0de008f8341f6e115e29e97ae7f8d1fb3e4df2`다.
- 시작 실제 public inventory: HTML 76, sitemap URL 75, Tool page 40 = Calculator 36 + Workflow Tool 4, Guide 14, Reference 12, hub/other 10. JavaScript 7. 활성 cluster는 일반 계산기 registry, Packaging Quality & Damage Control, Pack Instruction & Job Release다.
- authoritative source는 `scripts/generate-site.js`; 계산 로직은 `assets/calculators.js`; 생성된 HTML은 직접 편집하지 않았다. 검증 축은 content/responsive checks를 내장한 `scripts/qa.js`, `scripts/verify-calculators.js`, `scripts/verify-workflow-tools.js`다.
- 최근 production 상태인 calculator mobile input-description, Packaging Trial Decision Guide와 Pack Instruction tables의 scoped mobile layout, compact Last reviewed, Shipping Damage Rate defaults/Reset, Master Carton/Carton Count fixes, 두 workflow cluster, Pallet Utilization simple-grid/Pattern check를 baseline으로 고정했다.

### Underlying-problem exclusion inventory — 82 families

- 이전 기록 전체를 GO/implemented/HOLD/REJECT/MERGE/NO-GO 기준으로 거슬러 읽었다. 명칭이 아니라 workflow problem으로 합쳐 82개를 제외했다.
- 선행 50: Returns/reverse logistics; Purchasing/quote; Fulfillment accuracy/rework; Shipment consolidation; Sustainability; Automation; Changeover; Label-roll planning; Stretch film; Cut yield; Storage; Compression; Weight; Packing station; Industrial bags/liners/covers; Packaging version cutover; Point-of-use replenishment; Order mix/deadline; Strapping/edge protection; Kit availability; Partitions/dividers; Carton portfolio; Repack/overpack; Mailing tube; Label print setup; Pack Instruction/Job Release(implemented); Supplier handoff; Sample/proof approval; Label placement; Closure troubleshooting; Pack sequence; Scale verification; Dispatch exception; Photo evidence; Shipment documents; Artwork preflight; GS1 ID/hierarchy; Export marks; Parcel billing evidence; Irregular measurement; Dimension drift; FEFCO/dieline; Material receiving; Cold chain; Liquids; ESD; Accessible opening; Wooden crate/export; Packaging master data; Packaging Quality & Damage Control(implemented).
- 직전 32: Small-parts count-by-weight; Apparel assortment/prepack; Shelf-ready display; Security seal lifecycle; Moisture dry-pack; Heat-seal operating window; Shrink tunnel; Vacuum compression; Pouch fill/headspace; Put-wall/cubby; Pick tote; Dispatch staging lanes; Component lot genealogy; Component shelf-life; Tool/fixture readiness; Retention samples; Carton pre-erection; Bagging/sealing cell balance; Postal flats; VCI; Magnetic items; Cleanroom double-bag; Powder containment; Odor containment; Light protection; Spool/reel; Cable/hose coil; Nested separators; Surface interleave; Garment-on-hanger; Retail PDQ; Serialized insert collation.
- 이 때문에 예컨대 hot-melt 후보도 기존 **closure troubleshooting**을 다시 이름 붙인 것이 아니라, 증상 진단·결함 원인 분기와 분리된 **소모재 application 계획/측정/시간당 capacity/refill/output record**로만 평가했다.

### Discovery 40 families / 160 Tool hypotheses

표기: 각 Tool은 `이름[type] — q=likely query; I=input; L=logic; O=output; A=next action` 순서다. family 공통 열에 target user, repeat trigger, closest existing/delta를 기록했다. 따라서 모든 가설은 Tool name/type/target/problem/query/input/logic/output/action/repeat/closest/difference를 포함한다.

| # / genuinely new family와 실제 problem | target / repeat trigger / closest existing와 차이 | 최소 4 Tool hypotheses | rapid screen |
|---|---|---|---|
| 1. Hot-melt adhesive application — bead intent를 실제 소비·capacity·refill·output으로 연결 | 포장 셀 운영자·소규모 제조; SKU/run/pattern/equipment가 바뀔 때; Tape Usage/Closure Troubleshooting과 달리 adhesive consumable flow를 수치화 | Bead Volume **[calculator]** — q=`hot melt bead volume calculator`; I=diameter,length,paths,density; L=cylinder volume×density; O=mL,g/pack; A=trial. Batch Requirement **[planner]** — q=`hot melt adhesive consumption calculator`; I=packs,g/pack,allowance,container; L=batch mass+ceil; O=kg,containers; A=stage. Intermittent Savings **[comparator]** — q=`hot melt dotting savings calculator`; I=continuous,on/off,run; L=duty-cycle comparison; O=g/pack,kg delta; A=controlled trial. Melt-rate Capacity **[checker]** — q=`hot melt melt rate calculator`; I=g/pack,rate,allowance,melt rate; L=hourly demand/margin; O=utilization,flag; A=verify capacity. Refill Planner **[planner]** — q=`hot melt tank refill frequency`; I=tank,start,reserve,use,run; L=inventory depletion; O=time/refills; A=schedule check. Output Calibration **[checker]** — q=`hot melt glue output calculation g/min`; I=mass,time,nozzles,target,tolerance; L=flow+variance; O=g/min/nozzle,flag; A=inspect/retest | **FINALIST / GO**, strong 6 |
| 2. Gift-presentation wrapping — gift box/bag/wrap/ribbon components를 한 job으로 준비 | 소매점·선물 포장자; item/order/theme 변경; material calculators와 달리 presentation configuration | Wrap Sheet **[calculator]** — q=`gift wrap size calculator`; I=box LWH,overlap; L=net layout; O=sheet size; A=cut. Ribbon Length **[calculator]** — q=`ribbon length calculator gift box`; I=box,wrap style,bow; L=path+allowance; O=length; A=cut. Gift Bag Fit **[checker]** — q=`gift bag size calculator`; I=item,bag,gusset; L=usable-volume constraints; O=fit flags; A=size up. Tissue Count **[planner]** — q=`tissue paper calculator gift bag`; I=bag/item/fullness; L=coverage/yield; O=sheets; A=stage | exact free suite already exists; REJECT |
| 3. Package center of gravity/manual handling geometry — asymmetric pack의 balance point와 lift 표시 | pack engineer·warehouse lead; product position/configuration 변경; Weight/Box Fit과 달리 moments와 handle relation | CG Axis **[calculator]** — q=`package center of gravity calculator`; I=item masses,positions; L=weighted moments; O=x/y/z CG; A=reposition. Support Polygon **[checker]** — q=`center of gravity stability checker box`; I=base,CG projection; L=inside-margin test; O=edge margins; A=widen/reposition. Lift-point Balance **[planner]** — q=`lifting point balance calculator`; I=CG,strap/handle positions; L=reaction split; O=load shares; A=move points. CG Mark **[generator]** — q=`center of gravity shipping label template`; I=dimensions,CG coordinates; L=scale placement; O=printable mark; A=apply/verify | safety/structural interpretation and weak packaging SERP; REJECT |
| 4. Pick-and-pluck foam insert layout — cavity grid를 product footprint와 reserve에 맞춤 | case builder·small shipper; product/case/foam grid 변경; Partitions/Cut Yield와 달리 removable-cell cavity | Cavity Grid **[visualizer]** — q=`pick pluck foam layout calculator`; I=case,grid pitch,product; L=cell rounding; O=SVG cavity; A=pluck trial. Wall Thickness **[checker]** — q=`foam insert wall thickness calculator`; I=cavities,spacing,edge; L=min-gap scan; O=weak walls; A=re-space. Layer Planner **[planner]** — q=`foam insert layer thickness calculator`; I=item height,lid/base layers; L=stack-up; O=layer plan; A=select sheets. Multi-item Layout **[builder]** — q=`foam case layout tool`; I=footprints,rotations; L=deterministic grid placement; O=cell map; A=mark foam | partitions/cut-yield overlap; 3D/protection validation; REJECT |
| 5. Floor-loaded container/trailer planning — cartons를 pallet 없이 floor에 배치 | exporter·warehouse planner; carton/container/mix 변경; Pallet tools와 달리 floor-load orientations and axle/weight limits | Floor Grid **[visualizer]** — q=`container floor loading calculator`; I=container/carton dims; L=orientation grids; O=count/map; A=load plan. Mixed Load **[planner]** — q=`mixed carton container loading`; I=SKU dims/qty; L=heuristic packing; O=sequence/utilization; A=stage. Weight Zone **[checker]** — q=`container weight distribution calculator`; I=positions,masses,zones; L=zone sums; O=imbalance; A=reorder. Load Comparison **[comparator]** — q=`20ft 40ft container loading calculator`; I=cartons,container options; L=fit/cost-neutral capacity; O=counts/remainder; A=select | free 3D tools outperform static simple engine; transport-safety scope; REJECT |
| 6. Product sleeve/belly-band fitting — band blank와 overlap을 product stack에 맞춤 | DTC seller·converter; product/stack/overlap 변경; FEFCO/Dieline 제외 영역과 달리 simple wrap band | Sleeve Blank **[calculator]** — q=`belly band size calculator packaging`; I=wrapped perimeter,width,overlap; L=perimeter+overlap; O=blank W×L; A=prototype. Overlap **[checker]** — q=`paper sleeve overlap calculator`; I=blank,product,minimum; L=available overlap; O=margin; A=resize. Sheet Yield **[planner]** — q=`belly band print sheet yield`; I=sheet,blank,gap,qty; L=2D grids; O=pieces/sheets; A=order. Stack Sleeve **[visualizer]** — q=`product sleeve fit template`; I=item count/dims,orientation; L=bounding box+band path; O=diagram; A=test | BoxTemplate free template; one geometry split into modes; REJECT |
| 7. Nested-product stack height — tapered/nesting items의 compressed stack plan | housewares/industrial packer; item/count/nesting depth 변경; Compression/Case Pack과 달리 incremental nested pitch | Nest Pitch **[calculator]** — q=`nested stack height calculator`; I=single height,nested height/sample count; L=incremental pitch; O=pitch; A=record. Stack Height **[planner]** — q=`nesting product stack height`; I=first height,pitch,count; L=first+(n−1)pitch; O=height; A=choose count. Count-to-Limit **[checker]** — q=`how many nested cups fit box`; I=limit,first,pitch; L=floor inverse; O=count/headroom; A=set pack. Sample Reconciliation **[validator]** — q=`nesting ratio calculator packaging`; I=measured sample,predicted; L=variance; O=tolerance flag; A=remeasure | strong only 2–3; Zonos nesting feature but weak standalone search; HOLD |
| 8. Telescoping two-piece enclosure fit — base/lid overlap과 assembled height 계산 | custom carton user; product/base/lid 변경; Box Size와 달리 two-piece telescoping stack-up | Base/Lid Size **[calculator]** — q=`telescoping box size calculator`; I=product,clearance,board; L=inside/outside offsets; O=two blanks; A=prototype. Overlap Depth **[checker]** — q=`telescoping box overlap calculator`; I=lid/base depths,height; L=coverage; O=overlap/gap; A=adjust. Height Range **[planner]** — q=`adjustable telescopic box height`; I=component depth/min overlap; L=range; O=min/max pack height; A=select set. Component Match **[validator]** — q=`telescopic carton lid base fit`; I=base/lid dimensions,tolerance; L=clearance comparisons; O=fit flags; A=sample | Dieline/carton-fit adjacency; board allowances need expert data; REJECT |
| 9. Protective cap/plug allocation — product ends/openings별 reusable caps를 staging | industrial parts packer; part/end/qty 변경; Kit Availability와 달리 interface coverage | End Count **[planner]** — q=`protective cap quantity calculator`; I=parts,ends/cap,spares; L=multiply+allowance; O=cap qty; A=stage. Size Match **[selector]** — q=`plastic cap plug size selector`; I=ID/OD/interface,tolerance; L=user-entered range match; O=candidates; A=sample. Coverage Audit **[checker]** — q=`thread protector checklist tool`; I=required/assigned locations; L=set difference; O=missing/duplicate; A=correct. Reuse Cycle **[calculator]** — q=`reusable protective caps quantity`; I=daily jobs,return rate,cycle time; L=circulating stock; O=pool size; A=stock | vendor catalog dependency; kit/reuse logic overlap; REJECT |
| 10. Pallet-collar configuration — collar height/boards/layers를 load에 맞춤 | small warehouse/exporter; load/collar size 변경; Pallet Height와 달리 modular collar increments | Collar Count **[calculator]** — q=`pallet collar height calculator`; I=load height,base/top,collar height; L=ceil layers; O=collars/assembled height; A=stage. Volume **[calculator]** — q=`pallet collar volume calculator`; I=inside dims,count; L=volume; O=capacity; A=compare. Divider Grid **[planner]** — q=`pallet collar divider layout`; I=items/grid/walls; L=cell allocation; O=divider plan; A=assemble. Option Compare **[comparator]** — q=`pallet collar vs box capacity`; I=collar options,load; L=height/volume/remainder; O=fit table; A=choose | Pallet Height/Partitions combination; 4th not independent; REJECT |
| 11. Slip-sheet pull-tab/load preparation — tab orientation과 load footprint를 push-pull handling에 맞춤 | slip-sheet user; load/equipment/tab change; Pallet tools와 달리 sheet/tab geometry | Sheet Size **[calculator]** — q=`slip sheet size calculator`; I=load footprint,edge allowance; L=offsets; O=sheet dimensions; A=order. Tab Orientation **[selector]** — q=`slip sheet pull tab orientation`; I=handling direction/transfer count; L=rule map; O=tab sides; A=specify. Tab Clearance **[checker]** — q=`slip sheet tab clearance`; I=load,tab,fork/equipment envelope; L=clearance; O=conflicts; A=test. Load Diagram **[visualizer]** — q=`slip sheet pallet layout`; I=footprint/tab orientation; L=SVG plan; O=handling map; A=brief operator | equipment-specific and safe-handling responsibility; weak free-tool intent; REJECT |
| 12. Product anchoring/block positioning — crate/box 내 block 위치와 clearance 기록 | heavy-product pack planner; item/base/block changes; Wooden Crate excluded, but generic anchoring geometry considered | Block Coordinate **[builder]** — q=`shipping crate blocking layout`; I=base,item,block dims; L=coordinate placement; O=plan view; A=mark base. Clearance **[checker]** — q=`blocking bracing clearance calculator`; I=item/block/wall gaps; L=collision checks; O=flags; A=reposition. Fastener Map **[generator]** — q=`crate blocking fastener layout`; I=approved spacing/edges; L=user-rule placement; O=mark list; A=review. Scenario Compare **[comparator]** — q=`shipping restraint layout comparison`; I=two layouts; L=space/count delta; O=comparison; A=prototype | structural/transport safety and wooden-crate exclusion; REJECT |
| 13. Shipping skid/base layout — non-pallet machinery base footprint와 runner spacing 계획 | machinery shipper; machine/base/fork entry 변경; Pallet Fit과 달리 custom skid parts | Deck Size **[calculator]** — q=`shipping skid size calculator`; I=product footprint,clearance; L=bounding offsets; O=deck size; A=draw. Runner Spacing **[planner]** — q=`skid runner spacing calculator`; I=approved support points/fork width; L=geometry; O=positions; A=prototype. Fork Entry **[checker]** — q=`forklift entry clearance skid`; I=runner/opening/fork envelope; L=clearance; O=fit flag; A=verify truck. Cut List **[generator]** — q=`shipping skid cut list calculator`; I=deck/runners/member sizes; L=piece aggregation; O=cut list; A=source lumber | structural safety and Crate/Export overlap; REJECT |
| 14. Corrugated hand-hole/handle placement — manual handling opening 위치와 남은 board geometry | corrugated designer; carton/load/handle location 변경; Box Size와 달리 handle placement | Placement **[visualizer]** — q=`corrugated hand hole placement`; I=panel,opening,offsets; L=scaled SVG; O=diagram; A=sample. Edge Distance **[checker]** — q=`box hand hole edge distance`; I=user minimums,opening,score edges; L=clearance; O=flags; A=move opening. Grip Pair **[planner]** — q=`carton handle spacing calculator`; I=carton width,CG,hand spacing; L=symmetry; O=coordinates; A=mark. Open Area **[calculator]** — q=`hand hole area calculator`; I=shape/dims/count; L=shape area; O=removed area%; A=engineering review | ISO/ergonomics/structural safety; article intent dominant; FINALIST then REJECT |
| 15. Molded-pulp tray cavity utilization — cavity pitch와 sheet/tray footprint planning | molded-fiber buyer/designer; product/count/pitch change; Partitions differs by molded cavities | Cavity Pitch **[planner]** — q=`molded pulp tray cavity layout`; I=tray,item,gaps; L=grid orientation; O=cavity count/map; A=prototype. Nest Stack **[calculator]** — q=`molded pulp tray stack height`; I=first height,nesting pitch,count; L=nested stack; O=height; A=plan case. Material Footprint **[calculator]** — q=`molded fiber tray area calculator`; I=tray flange/cavity footprint; L=bounding area; O=sheet area; A=quote basis. Fit Comparator **[comparator]** — q=`molded pulp tray cavity size`; I=item envelope,two cavity options; L=clearance; O=margins; A=sample | custom tooling/engineering; Nest/partition overlap; REJECT |
| 16. Thermoformed blister/clamshell cavity planning — formed cavity draft/flange/seal-area envelope | packaging developer; product/cavity/tooling change; existing fit tools omit formed-web geometry | Cavity Envelope **[calculator]** — q=`thermoform cavity size calculator`; I=product,clearance,draft,depth; L=offset geometry; O=top/bottom envelope; A=prototype. Flange Width **[checker]** — q=`blister seal flange width`; I=tool outline,cavity,user minimum; L=perimeter clearance; O=minimum flange; A=review. Web Pitch **[planner]** — q=`thermoforming web pitch calculator`; I=cavity,lanes,margins; L=repeat layout; O=pitch/utilization; A=quote. Nest Height **[calculator]** — q=`thermoformed tray nesting height`; I=first/pitch/count; L=nested stack; O=shipping height; A=case plan | engineering/manufacturing upstream; material-specific validation; REJECT |
| 17. Carton window-film patch planning — die-cut window를 덮는 patch 크기와 roll use | folding-carton converter; window/patch/repeat/job changes; Label/Cut Yield differs by interior patch | Patch Size **[calculator]** — q=`carton window patch size calculator`; I=window,seal overlap; L=offset rectangle; O=patch dims/area; A=spec. Roll Usage **[planner]** — q=`window patch film consumption`; I=patch,pitch,qty,waste; L=length+area; O=roll length/area; A=stage. Coverage **[checker]** — q=`window patch overlap checker`; I=window/patch offsets,user minimum; L=edge margins; O=flags; A=recenter. Layout **[visualizer]** — q=`window patch layout tool`; I=panel/window/patch; L=SVG overlay; O=diagram; A=approve sample | converter niche; patch sizing/roll use same geometry, low site fit; REJECT |
| 18. Corrugated ventilation/open-area planning — vent holes의 총 open area와 placement conflict | produce/industrial carton designer; hole pattern/panel changes; not general box volume | Open Area **[calculator]** — q=`corrugated box vent area calculator`; I=shape,dims,count,panel; L=area ratio; O=open%; A=compare target. Pattern **[visualizer]** — q=`carton ventilation hole pattern`; I=panel,rows,columns,offsets; L=SVG grid; O=layout; A=prototype. Clearance **[checker]** — q=`vent hole score clearance box`; I=holes,scores,user clearances; L=collision test; O=flags; A=move. Pattern Compare **[comparator]** — q=`carton vent pattern comparison`; I=two patterns; L=open area/count/clearance; O=table; A=trial | structural/cooling performance cannot be inferred; article/CAD intent; REJECT |
| 19. Grease/oil barrier wrap coverage — coated sheet/wrap coverage and overlap for oily parts | industrial packer; part/sheet/overlap/job changes; Bubble Wrap differs by barrier wrap pattern | Wrap Size **[calculator]** — q=`greaseproof paper wrap size calculator`; I=item dims,fold,overlap; L=wrap net; O=sheet size; A=cut. Sheet Count **[planner]** — q=`oil barrier paper quantity calculator`; I=sheet yield,qty,waste; L=ceil batches; O=sheets/reams; A=stage. Overlap **[checker]** — q=`barrier wrap overlap checker`; I=sheet/item/min overlap; L=coverage margins; O=gap flag; A=size up. Pattern Compare **[comparator]** — q=`wrap pattern material comparison`; I=two wrap methods; L=area/folds; O=material delta; A=trial | material persona of existing wrap/coverage and VCI adjacency; REJECT |
| 20. Water-activated tape application planning — strip length, water use, roll/run, dispenser pace | carton sealing operator; carton/pattern/run/dispenser changes; Tape Usage lacks WAT activation/consumption | Strip Length **[calculator]** — q=`water activated tape length calculator`; I=carton seam,overhang,strips; L=path; O=length/carton; A=set cut. Roll Yield **[planner]** — q=`gummed tape roll yield calculator`; I=roll/strip/run/waste; L=floor/ceil; O=cartons/rolls; A=stage. Water Demand **[calculator]** — q=`water activated tape dispenser water usage`; I=manufacturer/user mL/strip,strips; L=multiply; O=water/run; A=refill plan. Pace **[checker]** — q=`gummed tape dispenser capacity`; I=strips/min,pack rate,verified capacity; L=demand margin; O=utilization; A=trial | core strip/roll is existing Tape Usage; water rate vendor-specific; strong 2; REJECT |
| 21. Carton staple/stitch closure pattern — user-approved spacing에서 fastener count와 pattern | industrial carton operator; seam/spacing/carton/run changes; Closure Troubleshooting differs from setup count | Stitch Count **[calculator]** — q=`carton stitching spacing calculator`; I=seam,edge offset,max spacing; L=ceil intervals; O=count/positions; A=set approved pattern. Pattern **[visualizer]** — q=`corrugated box staple pattern`; I=panels/positions; L=SVG marks; O=diagram; A=work instruction. Run Quantity **[planner]** — q=`carton staples quantity calculator`; I=count/carton,qty,waste; L=multiply/box ceil; O=staples; A=stage. Pattern Audit **[checker]** — q=`carton staple spacing checker`; I=observed positions,user tolerance; L=gaps/edge compare; O=flags; A=inspect | safety/board/equipment rules; count and audit one pattern engine; REJECT |
| 22. Carton glue-tab joint geometry — manufacturer joint overlap와 adhesive area | corrugated/folding carton converter; blank/tab/bead changes; Dieline/closure excluded family adjacent | Tab Width **[calculator]** — q=`carton glue flap width calculator`; I=panel/tab/overlap; L=geometry; O=joint dimensions; A=draft. Bond Area **[calculator]** — q=`carton glue area calculator`; I=tab,bead/coverage; L=area; O=nominal area; A=material plan. Joint **[visualizer]** — q=`carton manufacturer joint diagram tool`; I=panel/tab/bead offsets; L=SVG; O=joint view; A=sample. Clearance **[checker]** — q=`glue flap score clearance`; I=tab,score,application offsets; L=margin; O=conflicts; A=adjust | dieline and hot-melt overlap; engineering assumptions; REJECT |
| 23. Paperboard score/fold allowance — crease offsets를 folded dimensions에 변환 | paperboard prototype maker; caliper/fold/blank change; FEFCO/Dieline family already excluded but distinct converting math tested | Fold Allowance **[calculator]** — q=`paperboard fold allowance calculator`; I=caliper,angle,factor; L=bend allowance model; O=flat length; A=prototype. Score Position **[planner]** — q=`box score line calculator`; I=finished panels,allowances; L=cumulative offsets; O=score coordinates; A=mark blank. Fold Stack **[checker]** — q=`paperboard fold thickness calculator`; I=layers/caliper/gaps; L=stack-up; O=closed thickness; A=verify fit. Blank Compare **[comparator]** — q=`paperboard blank allowance comparison`; I=two allowance models; L=dimension delta; O=score shifts; A=sample | same dieline underlying problem; material-model risk; excluded/MERGE |
| 24. Corrugated blank caliper stack/feeder planning — flat blanks의 stack height와 replenishment cadence | case erector/print feeder operator; caliper/run/magazine changes; Carton Pre-erection excluded but flat-blank feeder distinct evaluated | Stack Height **[calculator]** — q=`corrugated sheets stack height calculator`; I=caliper,count; L=multiply; O=height; A=stage. Magazine Count **[calculator]** — q=`case erector magazine capacity cartons`; I=usable length,caliper,compression factor; L=floor; O=blanks/load; A=set batch. Refill Cadence **[planner]** — q=`carton magazine refill frequency`; I=capacity,rate,reserve; L=depletion; O=minutes/refills; A=schedule. Caliper Variance **[checker]** — q=`corrugated board caliper stack variance`; I=sample stack/count,target tolerance; L=mean/variance; O=flag; A=remeasure | pre-erection buffer/changeover/replenishment overlap; REJECT |
| 25. Corrugated flute-direction blank orientation — grain/flute direction을 load/score/orientation record에 연결 | carton designer/operator; SKU/blank/stack direction changes; no current directional tool | Orientation **[selector]** — q=`corrugated flute direction box`; I=load axis,score axis,handling; L=user-approved rule map; O=orientation; A=mark drawing. Arrow **[generator]** — q=`flute direction symbol template`; I=panel/view/direction; L=SVG annotation; O=print mark; A=attach spec. Rotation Audit **[checker]** — q=`corrugated blank orientation checker`; I=required vs observed direction; L=match; O=pass/flag; A=segregate. Sheet Yield **[comparator]** — q=`corrugated flute direction sheet layout`; I=sheet/blank,allowed rotations; L=orientation-restricted grid; O=yield; A=choose layout | rules need engineering; Cut Yield/Dieline overlap; strong intent weak; REJECT |
| 26. Flexographic ink coverage/consumption — artwork coverage와 press volume에서 job ink를 계획 | packaging printer; artwork/repeat/anilox/job changes; Artwork Preflight differs from consumable mass | Coverage **[calculator]** — q=`flexo ink consumption calculator`; I=print area,coverage,volume,qty,waste; L=area×deposit; O=L/kg; A=stage. Color Split **[planner]** — q=`flexographic ink quantity per color`; I=color coverages/repeats; L=per-color aggregation; O=color quantities; A=mix. Job Compare **[comparator]** — q=`ink coverage cost comparison flexo`; I=two artworks/coverage/cost; L=consumption delta; O=cost/material; A=quote. Actual-vs-plan **[checker]** — q=`flexo ink usage variance calculator`; I=issued/returned/waste/plan; L=net use+variance; O=flag; A=investigate | upstream print-production; exact calculators/vendor formulas; Pack Prep site-fit weak; REJECT |
| 27. Print-cylinder repeat/label count — circumference/teeth/repeat에서 impressions 산정 | label/flexo converter; cylinder/web/label/job changes; Label Roll excluded but converting repeat distinct | Repeat Length **[calculator]** — q=`flexo plate cylinder repeat calculator`; I=teeth,pitch; L=circumference; O=repeat; A=select cylinder. Labels Across/Around **[planner]** — q=`labels per cylinder repeat calculator`; I=repeat,label,gaps,web; L=floor grid; O=up count; A=layout. Gap Reconcile **[checker]** — q=`label repeat gap calculator`; I=repeat,count,label; L=remainder/gap; O=gap; A=adjust. Cylinder Compare **[comparator]** — q=`flexo cylinder teeth repeat chart`; I=candidates,desired repeat; L=error rank; O=closest options; A=proof | direct charts/tools; label-roll/print setup adjacency; REJECT |
| 28. Anilox volume/ink transfer — engraved volume와 coverage를 theoretical ink laydown으로 연결 | flexo technician; anilox/area/coverage changes; current tools none | Theoretical Transfer **[calculator]** — q=`anilox volume ink consumption calculator`; I=BCM/area/transfer%; L=unit conversion; O=volume; A=estimate. Coverage **[calculator]** — q=`anilox ink coverage calculator`; I=anilox volume,coverage,qty; L=deposit×area; O=ink demand; A=stage. Roll Compare **[comparator]** — q=`anilox bcm comparison calculator`; I=roll volumes/user target; L=deviation rank; O=candidates; A=trial. Unit Convert **[converter]** — q=`BCM cm3 m2 converter`; I=BCM or cm³/m²; L=fixed conversion; O=units; A=spec | specialized print-engineering, calculators already exist, safety low but site fit low; REJECT |
| 29. Plate-mounting register/step-repeat — repeat positions와 cumulative error worksheet | flexo prepress/mounter; job/repeat/plate changes; Artwork Preflight excluded but physical mounting math assessed | Step-repeat **[generator]** — q=`flexo step and repeat calculator`; I=web,repeat,lanes,gaps; L=coordinate grid; O=mount coordinates; A=mount. Register Error **[checker]** — q=`flexo registration tolerance calculator`; I=target/observed/user tolerance; L=vector error; O=flags; A=remount. Distortion **[calculator]** — q=`flexo plate distortion calculator`; I=cylinder,plate thickness,repeat; L=supplier formula inputs; O=scale factor; A=prepress. Mount Sheet **[builder]** — q=`flexo plate mounting worksheet`; I=job/colors/coordinates; L=structured record; O=print sheet; A=sign off | artwork/preflight/label print setup overlap and vendor-dependent formulas; REJECT |
| 30. Web-roll remaining length from OD/core — partial roll inventory를 geometry로 추정 | converter/warehouse; OD/core/caliper/material changes; Label Roll excluded but general web inventory still adjacent | Remaining Length **[calculator]** — q=`roll length calculator outside diameter core thickness`; I=OD,core,caliper; L=annulus/caliper; O=length; A=plan job. OD from Length **[calculator]** — q=`roll diameter calculator length thickness`; I=length,core,caliper; L=inverse annulus; O=OD; A=check storage. Weight Reconcile **[checker]** — q=`roll length from weight calculator`; I=gsm,width,net mass; L=mass/(gsm×width); O=length; A=compare OD estimate. Job Sufficiency **[planner]** — q=`remaining roll enough for job calculator`; I=estimated length,job,waste; L=margin; O=remaining/shortage; A=reserve roll | exact free competitors (Avery/HERMA/Filmquest/Calculator Academy); same reciprocal geometry; FINALIST REJECT |
| 31. Rewind-roll build diameter — job length를 finished roll OD/roll count로 변환 | slitter/rewinder; web/core/caliper/job changes; Storage/Label Roll adjacent | Build OD **[calculator]** — q=`rewind roll diameter calculator`; I=length,core,caliper; L=annular winding; O=OD; A=set roll. Max Length **[checker]** — q=`maximum roll length by diameter`; I=max OD,core,caliper; L=inverse; O=length; A=split job. Roll Count **[planner]** — q=`rewind rolls required calculator`; I=job length,max roll length,waste; L=ceil; O=rolls/last length; A=plan cores. Build Compare **[comparator]** — q=`core diameter roll build comparison`; I=core options/job; L=OD deltas; O=table; A=choose | same engine as #30 and direct free tools; MERGE/REJECT |
| 32. Roll-splice timing/runtime — remaining web가 splice point에 도달하는 시간과 planned waste | web press/packer; speed/remaining length/job changes; Changeover excluded but web-specific timer assessed | Time-to-splice **[calculator]** — q=`web roll change time calculator`; I=remaining length,speed; L=length/rate; O=time; A=prepare. Splice Position **[planner]** — q=`roll splice position planner`; I=repeat,remaining,protected window; L=modulo repeat; O=safe candidate positions; A=mark. Splice Waste **[calculator]** — q=`web splice waste calculator`; I=leader/tail/splices; L=sum; O=waste length; A=allow material. Job Finish **[checker]** — q=`will roll finish print job calculator`; I=remaining,job,splices,waste; L=net margin; O=sufficiency; A=stage roll | changeover/order-deadline/roll-length combination; 4th derives from same inventory equation; REJECT |
| 33. Slit-width/trim plan — master web에 slit widths와 edge trim 배치 | converter/planner; master roll/order widths/kerf change; Cut Yield excluded underlying problem | Width Fit **[calculator]** — q=`slitting width calculator`; I=master,slits,trim,knife loss; L=sum/margin; O=fit/trim; A=set knives. Pattern Finder **[planner]** — q=`roll slitting optimization calculator`; I=width demands/qty; L=cutting-stock heuristic; O=patterns; A=plan runs. Knife Positions **[generator]** — q=`slitter knife setup calculator`; I=ordered widths,edge trim; L=cumulative positions; O=setup sheet; A=position knives. Pattern Compare **[comparator]** — q=`slitting trim waste comparison`; I=two patterns; L=waste/change count; O=delta; A=choose | exactly Cut Yield/changeover underlying problem; excluded/MERGE |
| 34. Web-tension/load planning — tension per width와 zone target 기록 | web converting operator; material,width,zone target changes; no current equivalent | Tension/Width **[calculator]** — q=`web tension calculator pli`; I=total tension,width; L=divide/convert; O=PLI/N/cm; A=record target. Taper Profile **[planner]** — q=`rewind taper tension calculator`; I=start tension,user taper,diameter; L=user-defined curve; O=zone targets; A=trial. Load-cell Split **[checker]** — q=`web tension load cell calculation`; I=wrap angle,cell reading,geometry; L=force resolution; O=web tension; A=calibrate. Zone Compare **[comparator]** — q=`web tension zone calculator`; I=unwind/process/rewind readings,targets; L=variance; O=flags; A=inspect | equipment safety/control and specialist engineering; REJECT |
| 35. Coating add-on from wet/dry thickness — coated paper/film의 mass, solids, coverage 환산 | converter/coater; substrate/coating/solids/job changes; material budget differs from physical coating | Dry Coat Weight **[calculator]** — q=`coating weight calculator gsm thickness density`; I=thickness,density,solids; L=volume×density×solids; O=g/m²; A=set trial. Wet Pickup **[calculator]** — q=`wet coating add on calculator`; I=dry target,solids; L=dry/solids; O=wet g/m²; A=stage. Batch Volume **[planner]** — q=`coating consumption calculator area`; I=area,wet add-on,density,waste; L=mass/volume; O=kg/L; A=mix. Actual Add-on **[checker]** — q=`coating add on by basis weight`; I=uncoated/coated sample weights,area,tolerance; L=difference/area; O=g/m²,flag; A=adjust per procedure | Calcimator and Coatings & Adhesive Corp free suites; direct competition; FINALIST REJECT |
| 36. Laminating adhesive mix/pot-life planning — multi-part mix와 batch timing | laminating operator; ratio/job speed/pot life changes; hot-melt differs by reactive mix | Mix Quantity **[calculator]** — q=`laminating adhesive mix ratio calculator`; I=ratio,total batch; L=proportion; O=component masses; A=weigh. Coverage Batch **[planner]** — q=`laminating adhesive consumption calculator`; I=area,coat weight,solids,waste; L=mass; O=batch quantity; A=mix. Pot-life Schedule **[planner]** — q=`adhesive pot life batch size calculator`; I=usage rate,user pot life,reserve; L=max consumable batch; O=batch/time; A=schedule. Mix Reconcile **[checker]** — q=`adhesive mix ratio tolerance checker`; I=actual component weights,target,user tolerance; L=ratio variance; O=flag; A=quarantine/review | chemical handling/supplier instructions; existing free ratio tools; safety risk; REJECT |
| 37. Film gauge/roll-weight reconciliation — film thickness·width·length·density·weight 교차검증 | film buyer/converter; roll/spec/sample changes; Weight/Label Roll differs by film physical reconciliation | Roll Weight **[calculator]** — q=`plastic film roll weight calculator`; I=width,length,gauge,density,core; L=volume×density; O=net/gross mass; A=verify PO. Length from Weight **[calculator]** — q=`film length from roll weight`; I=net mass,width,gauge,density; L=inverse mass; O=length; A=inventory. Gauge Estimate **[calculator]** — q=`film thickness from weight calculator`; I=mass,area,density; L=inverse volume; O=gauge; A=sample check. Spec Reconcile **[checker]** — q=`film roll weight tolerance calculator`; I=label values,observed,target tolerance; L=cross-predict variance; O=flags; A=remeasure | one reciprocal physical engine and free supplier calculators; REJECT |
| 38. Bag-making cut length/web yield — finished bag depth/gusset/seal에서 repeat와 web use | bag converter; bag style/dims/seal/job changes; Industrial Bags excluded and Cut Yield adjacent | Cut Length **[calculator]** — q=`plastic bag cut length calculator`; I=bag height,flap,bottom fold,seals; L=style formula; O=repeat; A=set machine. Web Length **[planner]** — q=`bags per roll calculator cut length`; I=cut length,qty,waste; L=multiply; O=web/job; A=stage roll. Gusset Unfolded Width **[calculator]** — q=`gusset bag web width calculator`; I=finished width,gusset,seams; L=flat-web geometry; O=web width; A=spec. Yield Compare **[comparator]** — q=`bag size material usage comparison`; I=two styles/dims; L=area×qty; O=web delta; A=trial | industrial bags/cut yield and style formulas; excluded/MERGE |
| 39. Perforation repeat/count planning — web repeat 내 perforation 위치와 finished units 수 | converter/packing material maker; repeat/job/skip pattern changes; no current exact tool | Perf Count **[calculator]** — q=`perforation spacing calculator roll`; I=length,pitch,edge offsets; L=floor positions; O=count/remainder; A=set job. Position List **[generator]** — q=`perforation position calculator`; I=repeat,pitch,skip rules; L=coordinate generation; O=positions; A=setup sheet. Tear-off Yield **[planner]** — q=`perforated roll sheets calculator`; I=roll length,sheet repeat,waste; L=floor; O=sheets; A=label roll. Pattern Compare **[comparator]** — q=`perforation repeat comparison`; I=two pitches/job; L=count/remainder; O=yield delta; A=choose | three modes of one repeat division; low packaging-prep fit; REJECT |
| 40. Pouch-converting web repeat/gusset material — flat web와 finished pouch geometry translation | pouch converter; pouch dimensions/gusset/repeat/job changes; Pouch Fill excluded but upstream converting considered | Web Width **[calculator]** — q=`pouch web width calculator`; I=finished width,gussets,seals; L=unfold geometry; O=web width; A=spec. Cut Repeat **[calculator]** — q=`pouch cut length calculator`; I=height,bottom gusset,seals; L=style geometry; O=repeat; A=set job. Material Area **[planner]** — q=`pouch material consumption calculator`; I=web,repeat,qty,waste; L=area/length; O=web demand; A=stage. Layout **[visualizer]** — q=`pouch web layout diagram`; I=dimensions/folds/seals; L=SVG net; O=diagram; A=prototype | Pouch Fill plus dieline/cut-yield adjacency; style-specific engineering; REJECT |

### Rapid screen → Mid 12

- 40개 family를 160개 가설로 시작했고, 명백한 동일-engine 분할, 기존 exclusion과의 underlying overlap, vendor catalog/CAD/live data dependency, 안전·구조 판단, 이미 완성도 높은 exact free tool을 먼저 제거했다.
- Rapid reject 28: CG/manual handling, pick-pluck foam, floor loading, sleeve, telescoping enclosure, caps/plugs, pallet collars, slip sheets, anchoring, skids, molded pulp, thermoform, window patch, ventilation, barrier wrap, WAT, staples, glue tab, paperboard fold, blank feeder, flute direction, flexo ink, cylinder repeat, anilox, plate mounting, web tension, bag making, perforation, pouch converting. 이 중 #23/#33/#38/#40은 기존 Dieline/Cut Yield/Bags/Pouch underlying problem과 MERGE다.
- Mid validation 12: Hot-melt adhesive application, Gift presentation wrap, Package CG/manual handling, Pick-and-pluck foam, Floor-loaded container, Product sleeve/belly band, Nested-product stack, Protective cap/plug allocation, Pallet-collar configuration, Corrugated hand-hole, Web-roll remaining/build, Coating add-on.

| mid family | demand/long-tail | competition | overlap/static/safety | strong Tools | 판정 |
|---|---|---|---|---:|---|
| Hot-melt application | bead size, consumption, dotting, melt rate, refill, output queries가 manufacturer·operator 문서에서 반복 | 개별 calculator/marketing tool은 있으나 neutral end-to-end six-step cluster 없음 | user-entered values, deterministic; 기존 closure diagnosis와 분리; settings/strength를 주장하지 않으면 안전 | **6** | finalist |
| Gift wrap | wrap/ribbon/bag/tissue 자연 query 다수 | CraftCalcs/Hivly가 exact free no-login suite | static이나 free gap 없음 | 4 | finalist |
| CG/manual handling | balance/CG/lift-point query 존재 | engineering calculators/standards | structural/manual-handling safety; packaging search 좁음 | 3 | REJECT |
| Pick-pluck foam | forum/Reddit에서 cavity layout 반복 | case vendors/templates, CAD/manual layout | partitions/cut-yield overlap, protection guarantee 위험 | 3 | REJECT |
| Floor-loaded container | high search breadth, mixed load/20ft/40ft | DimPack3D, 3DContainer, FreightCalcs 등 무료 3D | simple static version이 경쟁보다 약하고 transport safety 포함 | 3 | finalist |
| Sleeve/belly band | template/size/search 반복 | BoxTemplate 등 exact generator | 한 wrap geometry를 네 mode로 분할 | 2 | REJECT |
| Nested stack | stack height/count query가 product docs와 fulfillment에서 존재 | Zonos nesting 기능, standalone exact tools 적음 | static 가능; pitch/height/count가 reciprocal | 3 | finalist |
| Caps/plugs | size selector/vendor support 검색 | vendor catalog selectors | catalog data 없이는 가치 약하고 Kit family와 인접 | 2 | REJECT |
| Pallet collars | height/volume/divider query | supplier guides/calculators | Pallet Height+Partitions의 결합 | 2 | REJECT |
| Corrugated hand-hole | placement/size/edge questions와 ISO/DTS guidance | design articles/standards | structural/ergonomic safety; independent calculator intent 약함 | 2 | finalist |
| Web-roll remaining/build | OD/core/thickness/weight query 매우 강함 | Avery, HERMA, Filmquest, Calculator Academy 무료 tools | reciprocal geometry, Label Roll exclusion과 인접 | 3 | finalist |
| Coating add-on | wet/dry/solids/GSM/coverage query 강함 | Calcimator 및 Coatings & Adhesive Corp가 full suite | static 가능하지만 direct free gap 없음; upstream fit | 4 | finalist |

### Deep finalists 5 — actual Tool SERP / functionality / I→L→O→A

| finalist | Tool별 실제 query와 competitor 기능 | closest existing / distinct I→L→O→A | repeat/static/maintenance/safety | 결정 |
|---|---|---|---|---|
| Hot-melt application | `hot melt bead volume calculator`: Loctite manual은 bead diameter/length→volume와 container/day/year까지 계산 예시. `hot melt adhesive consumption calculator`: PUR Adhesives는 measured consumption 우선, bead geometry 및 unit/hour/year 계산. `hot melt dotting savings calculator`: Hotmelt.com은 tanks/hoses/modules 뒤 application data를 받는 3-step lead-oriented calculator. `hot melt melt rate consumption`: Hot Melt Technologies는 actual usage가 melt rate를 넘지 않아야 하고 tank capacity가 refill frequency를 좌우한다고 설명. `hot melt output monitoring`: Graco는 observed consumption monitoring과 abnormal variance를 설명 | Bead: geometry→mL/g→trial. Batch: measured g/pack→kg/containers→stage. Intermittent: on/off duty→g/pack/kg delta→physical test. Capacity: pack rate×use→kg/h/margin→verify equipment. Refill: starting usable mass/rate→time/events→schedule. Output: timed mass/nozzles→g/min/variance→inspect/retest. Tape Usage/Trial Comparison/Closure guide와 input·logic·output·action이 모두 다름 | SKU/run/pattern/rate/tank/sample마다 반복. Pure JS. Vendor rates/targets are user-entered; formula maintenance low. No temperature/pressure/material recommendation, no bond/closure guarantee | **GO, strong 6** |
| Gift presentation | `gift wrap size calculator`, `ribbon length calculator gift box`, `gift bag size calculator`, `tissue paper calculator`: CraftCalcs가 Gift Bag, Gift Wrap, Ribbon, Box, Tissue, Tag를 무료로 한 suite에서 제공; Hivly와 Calculator Academy도 대응 | wrap/bag/ribbon/tissue I→geometry/yield→cut quantity→prepare는 독립적으로 보이나 Pack Prep의 Material calculators와 일부 인접 | 반복/static/safe는 통과. 그러나 exact free no-login/mobile alternative가 family breadth까지 이미 충족 | **REJECT, strong 4 but free-gap gate fail** |
| Floor-loaded container | `container loading calculator`, `mixed carton container loading`, `20ft 40ft load calculator`, `container weight distribution`: DimPack3D/LandedCost/3DContainer/FreightCalcs가 dimensions, mixed items, rotation, 3D visualization, load plans을 무료 또는 freemium으로 제공 | existing Pallet Fit과 floor volume은 다르지만 simple grid output은 실제 query 기대인 mixed 3D packing보다 현저히 약함; weight-zone action은 safety 책임 | repeat yes; robust bin packing/3D and weight safety increase complexity. Static toy version prohibited | **REJECT, strong 3** |
| Web-roll remaining/build | `roll length calculator OD core thickness`, `roll diameter calculator`, `roll length from weight`, `will roll finish job`: Calculator Academy/Avery/HERMA/Filmquest가 OD/core/caliper and mass variants를 정확히 제공 | Remaining/build/weight are same annulus or mass equation modes; job sufficiency is downstream subtraction. Label Roll already excluded | repeat/static yes, maintenance low, safe. 4 independent URLs fail; free competition exact | **REJECT, strong 3** |
| Coating add-on | `coating weight calculator thickness density`, `wet coating add on calculator solids`, `coating consumption area`, `coating add on basis weight`: Calcimator는 wet/dry thickness, density, solids, coverage 변환; Coatings & Adhesive Corp도 adhesive/coating use and cost calculators 제공 | Dry add-on, wet pickup, batch amount, observed basis-weight variance는 distinct actions이나 site가 converting chemistry로 이동 | repeat/static possible; density/solids user-entered. chemical process wording and direct comprehensive alternatives create maintenance/fit cost | **REJECT, strong 4 but free-gap/site-fit gates fail** |

### Demand evidence, long-tail, competitor inspection, keyword-volume access

- 정확한 keyword volume, GSC, GA4, paid keyword database에는 접근하지 못했고 어떤 volume 숫자도 만들지 않았다. 대신 실제 SERP wording, 서로 다른 manufacturer/technical sources, calculator UI, manuals, community/problem repetition을 조합했다.
- browser에서 실제 기능을 연 competitor:
  - Loctite X manual, **Calculating Adhesive Bead Size** — round bead volume, container consumption, daily/yearly consumption 예시: https://www.loctitex.com/en/manuals/bonding/5.3.2-calculating-adhesive-bead-size/
  - Hot Melt Technologies, **Adhesive Consumption** — usage rate, melt rate capacity, tank/refill relationship: https://www.hotmelt-tech.com/adhesive-consumption/
  - Hotmelt.com, **Hot Melt Stitching and Dotting Savings Calculator** — 3-step inputs, application use/savings output, vendor/quote funnel: https://www.hotmelt.com/pages/dotting-savings-calculator
  - PUR Adhesives, consumption/cost guide — measured use, bead geometry, intermittent application, cost/unit/hour/year: https://pur-adhesives.com/hot-melt-adhesive-consumption-cost-per-unit/
  - Graco, **Precisely Monitor Your Hot Melt Adhesive Dispense** — consumption monitoring and abnormal-use signal: https://www.graco.com/gb/en/in-plant-manufacturing/solutions/articles/precisely-monitor-your-hot-melt-adhesive-dispense.html
  - Henkel, tank refill practice and operating consequences: https://next.henkel-adhesives.com/ch/en/articles/hot-melt-tank-refilling.html
- 대표 auxiliary competitor: CraftCalcs gift suite, BoxTemplate sleeve templates, DimPack3D/LandedCost/3DContainer container-loading tools, Avery/HERMA/Filmquest roll calculators, Calcimator and Coatings & Adhesive Corporation coating calculators. 결과 제목만 보지 않고 가능한 페이지는 inputs/logic/outputs/login/free/vendor-dependency/mobile/workflow breadth를 확인했다.
- selected family의 자연 long-tail branches는 bead diameter/volume, grams per package, run kg/container count, continuous vs dot/stitch, hourly demand/melt rate, tank refill timing, timed output/nozzle flow, consumption variance다. 한 head keyword를 6 Tool demand로 확대하지 않고 각 action query와 supporting source를 따로 확인했다.
- enterprise system 없이 한 SKU/job을 다루는 gap은 명확했다: 기존 자료는 한 계산만 제공하거나 vendor lead form/제품 설명에 묶여 있고, free no-account neutral workflow로 **predict → measure → compare → capacity → refill → verify**를 연결한 cluster는 확인하지 못했다.

### 최종 선정과 구현 범위

- **Final decision: GO — Packaging Adhesive Application.** Minimum 4 Hard Gate를 여유 있게 통과하는 strong independent Tools 6개가 각각 다른 search intent, input, logic, output, next action을 가진다. recurring problem, long-tail breadth, small-operator gap, browser-only determinism, manageable maintenance와 safe scope를 함께 통과했다.
- 구현 public URL 9개:
  - Hub `/adhesive.html`
  - `/tools/adhesive-bead-volume.html`
  - `/tools/adhesive-batch-requirement.html`
  - `/tools/intermittent-bead-savings.html`
  - `/tools/adhesive-melt-rate-capacity.html`
  - `/tools/adhesive-tank-refill.html`
  - `/tools/adhesive-output-calibration.html`
  - Guide `/guides/packaging-hot-melt-setup.html`
  - Reference `/reference/hot-melt-adhesive-planning-terms.html`
- 각 Tool은 clear purpose, labeled inputs/units, input acquisition guidance, validation, deterministic result, interpretation, worked example, limitations, next action, related workflow, Reset을 갖는다. 계산기가 장비를 제어하지 않고 사용자 입력 온도/압력조차 받지 않는다.
- source 변경: `assets/calculators.js`(6 engines/registry), `scripts/generate-site.js`(registry/content/hub/Guide/Reference/relations/SEO/sitemap generation 및 신규 Guide/Reference에만 기존 scoped mobile-card table class 적용), `scripts/verify-calculators.js`(fixtures), `scripts/qa.js`(exact inventory). 생성 결과는 hub+6 Tool+Guide+Reference와 `index.html`, `tools.html`, `guides.html`, `reference.html`, `sitemap.xml`, `llms.txt`다. CSS와 global table layout은 변경하지 않았다.
- Hub는 단순 링크 나열이 아니라 Predict → Measure → Plan → Verify 순서와 Guide/Reference를 연결한다. homepage/tools hub에는 cluster entry만 제한적으로 추가했다. GA4, canonical, breadcrumbs, JSON-LD, navigation/footer current pattern을 재사용했다.
- formula boundaries:
  - round bead: `π(d/2)^2 × length × paths`, inch→cm 후 `1 cm³ = 1 mL`, allowance와 user density 적용.
  - batch: `packs × measured g/pack / 1000 × (1+allowance)`, whole container `ceil`.
  - intermittent: `on/(on+off)` duty cycle; bead cross-section 동일 가정.
  - capacity: `g/pack × packs/hour /1000 × allowance`, entered verified melt-rate와 margin.
  - refill: `(starting fill − reserve)/observed kg/h`, run requirement과 discrete full-refill events.
  - output: `collected g / seconds × 60 / nozzles`, entered target 대비 signed variance와 tolerance flag.
- safety: 결과는 plan/record/flag일 뿐 adhesive selection, temperature, pressure, nozzle, maintenance diagnosis, minimum bead, bond strength, equipment capacity guarantee, closure acceptance, distribution performance를 정하지 않는다. supplier/equipment instructions와 controlled physical trial로 다음 action을 명시한다.

### Automated QA 및 local browser QA

- bundled Node만 사용했고 설치/환경 재설정은 하지 않았다.
- `scripts/generate-site.js` regenerate 후 `node --check` 대상 generator/calculator/site/workflow/QA scripts PASS.
- `scripts/qa.js`: **PASS — 85 HTML, 84 sitemap URLs, 7 JavaScript files**. 내부 links/IDs/title/meta/H1/canonical/robots/sitemap/llms/structured data/GA4 포함.
- `scripts/qa.js` 내 content QA: **PASS — 42 calculators, 4 workflow tools, 15 guides, 13 references; duplicate long paragraphs 0; duplicate long sentences 0**.
- `scripts/qa.js` 내 responsive table QA: **PASS — 42 calculator input-definition tables** scoped mobile override.
- `scripts/verify-calculators.js`: **PASS — 42 calculators, 218 independent checks**. 신규 6개 각각 normal, alternate/boundary, impossible/error, deterministic를 포함하고 capacity exceed와 output variance signal을 별도 assertion했다.
- `scripts/verify-workflow-tools.js`: **PASS — 46 normal/boundary/error/safety/deterministic checks**.
- 실제 browser interaction at 390px: 6/6 Calculate 성공, output은 각각 `10.42 mL per pack`, `6.221 kg for the run`, `2.133 g per pack`, `1.584 kg/h required`, `6 h to reserve`, `72 g/min per nozzle`; `data-state=ready`, form error 0, horizontal overflow 0, console error 0. Output Calibration의 collection time=0은 `Collection time must be greater than zero.`와 error state를 내고 Reset은 기본 20초/idle/result placeholder/error blank로 복구했다.
- 신규 9 pages 전부 1440/1280/1024/768/390 = 45 combinations: H1 정상, horizontal overflow 0, visible viewport escape 0, console error 0. 390px에서 Hub와 Tool을 full-page/viewport로 육안 확인했다. 첫 육안 검사에서 신규 Guide/Reference의 일반 `.content-table`이 `tbody th` 28% 규칙 때문에 제목 옆 빈 공간을 남기는 것을 발견했고, generator에서 두 신규 slug에만 기존 `decision-guide-table`/`workflow-record-table` class를 적용했다. 재생성 후 두 표의 모든 `th`/`td`는 각각 `display:block`, 폭 353px(390 viewport content width), 같은 left 11px로 쌓였고 cards/inputs/buttons/result/text wrap/table에 clipping·overlap·overflow가 없었다. 1px clipped `thead`는 접근성용 visually-hidden pattern이다. 모바일 Menu도 `aria-expanded false→true`, nav `data-open=true`, console warning/error 0으로 동작했다.
- 기존 대표 7 pages (`/`, `/tools.html`, Dimensional Weight, Quality hub, Pack Instruction hub, Packaging Trial Guide, Packaging Quality Metrics Reference) × 5 viewports = 35 combinations: H1 정상, horizontal overflow 0, visible escape 0, console error 0. Packaging Trial responsive Decision Guide도 390px card structure 유지.
- 추가 회귀 대상인 Pallet Utilization, Shipping Damage Rate, Carton Count, Pack Instruction Guide는 automated exact fixtures/content/responsive QA로 PASS이며 공통 CSS/workflow JS를 변경하지 않았다.
- homepage user-managed badge block은 generator 전/후 base와 whitespace-normalized exact semantic comparison **true**. 5개, footer 다음 위치, HTML/href/image/order가 모두 보존됐다: KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating. 외부 badge images가 localhost 브라우저에서 5개 모두 로드 차단/실패했지만 source block은 baseline과 동일하고 production asset 변경 대상이 아니다.

### 현재 inventory와 남은 작업

- 최종 생성 inventory: public HTML 85, sitemap URL 84, Tool page 46 = Calculator 42 + Workflow Tool 4, Guide 15, Reference 13, hub/other 11.
- 현재까지 HIGH risk 없음. MEDIUM: exact keyword volume/GSC가 없어 demand 크기를 수치화하지 못함; theoretical round-bead model은 measured use로 교체해야 함; source가 설명하는 operating relationship을 generic calculator로 제한했으므로 equipment-specific transients는 제외됨. LOW: external SERP/vendor UI 변화, external homepage badge images의 localhost load failure.
- 이 기록 시점에는 local implementation/QA가 완료됐고 Git commit/push/Pages/production verification은 아래 closing note에서 실제 hash와 run을 확정한다.

### 2026-08-31 회사 PC 재개 — Git/Pages/production closing note

- 재개 시 actual path `C:\Users\song\Documents\ChatGPT\packpreptools\repo`, branch `main`, working tree clean. local HEAD `411c6fd31e62ef6c82d0616cbddcf002e9ddba9b`, `origin/main` 및 `git ls-remote origin refs/heads/main`은 `7e0de008f8341f6e115e29e97ae7f8d1fb3e4df2`; ahead 1 / behind 0이었다. 즉 회사 PC에만 있던 유효한 GO 구현 commit이었고 remote에 별도 변경은 없었다. reset/stash/pull/rewrite 없이 그대로 보존했다.
- implementation/research commit: `411c6fd31e62ef6c82d0616cbddcf002e9ddba9b` — `Add packaging adhesive application cluster`. `origin/main` push 성공 후 local HEAD = origin/main = actual remote main, ahead/behind 0/0을 확인했다.
- GitHub Pages `pages build and deployment` run [33345385940](https://github.com/canghun13/packpreptools/actions/runs/33345385940)은 정확히 `411c6fd31e62ef6c82d0616cbddcf002e9ddba9b`를 사용해 **completed / success**였다.
- production HTTP: Hub, Tool 6, Guide, Reference 총 9 URLs 모두 **200**. live `sitemap.xml`도 200, URL 84개, 신규 9개 누락 0.
- production browser 1440/390 × 신규 9 pages = 18 combinations: distinct H1/canonical 정상, GA4 `G-XR7JWJ36CD` 유지, horizontal overflow 0, visible viewport escape 0, console error/warning 0.
- production 390px actual Tool interaction 6/6 정상: `10.42 mL per pack`, `6.221 kg for the run`, `2.133 g per pack`, `1.584 kg/h required`, `6 h to reserve`, `72 g/min per nozzle`; ready state, form error 0. Output Calibration에서 time=0은 expected error를 표시했고 Reset은 20초/default placeholder/idle/error blank로 복구했다.
- production Guide의 Decision Guide와 Reference의 Key Distinctions는 390px에서 각 row의 `th`/`td`가 block/full-content-width/same left edge로 쌓이고 overflow 0이다. mobile menu는 `aria-expanded false→true`, nav open true, console issue 0이다.
- production homepage user-managed badge block은 footer 바로 다음에 5개를 보존했다. href/src/alt/order는 KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating이며, repository baseline과 동일하다. 외부 badge hosts의 image는 browser session에서 로드되지 않았지만 console issue는 0이고 site-owned HTML은 변경되지 않았다.
- 남은 risk: HIGH 없음. MEDIUM — first-party keyword volume 부재와 theoretical bead→measured-use transition 필요. LOW — 외부 SERP/vendor 문서와 badge-host availability 변화. 이 closing note 이외 production code 변경은 없다.

## 2026-09-07 Google Crawl / Discovery / Indexation Path Audit

### 시작 상태와 자료 범위

- actual working path: `C:\Users\song\Documents\ChatGPT\packpreptools\repo`; branch `main`; 시작 working tree clean.
- starting local HEAD = `origin/main` = `git ls-remote origin refs/heads/main` = `d1e7397bc2b81608f6afc3a11fd0b4ea00df6240`; ahead 0 / behind 0. `git fetch origin main` 후에도 동일했고 pull은 필요하지 않았다.
- 시작 inventory를 현재 source/QA에서 다시 계산했다: public HTML **85**(indexable sitemap URL 84 + noindex 404 1), Tool **46**(Calculator 42 + Workflow Tool 4), Guide **15**, Reference **13**, indexable hub/other **10**, JavaScript **7**. 최근 cluster는 Packaging Adhesive Application, Pack Instruction & Job Release, Packaging Quality이며 generator authoritative source는 `scripts/generate-site.js`, 계산 logic은 `assets/calculators.js`와 `assets/workflow-tools.js`다.
- 이 세션에 실제 URL-level GSC export 파일은 없었다. 사용 가능한 최신 자료는 사용자가 제공한 이번 주 요약값(정확한 export 날짜 미제공): Google Performance 약 **7 clicks / 1,145 impressions**(이전 7 / 1,120), `Discovered - currently not indexed` **36**, `Crawled - currently not indexed` **8**다. Discovered는 이전부터 남은 **27** + 최근 Adhesive **9**로 설명됐다.
- exact old-27 URL identities, URL별 last crawl/export date, URL별 GSC impressions, Bing URL export는 제공되지 않았다. 따라서 이를 추측하거나 36개 표를 허위로 만들지 않았다. 대신 old 27을 모두 포함하는 superset인 **84개 전체 indexable URL**을 live HTTP 및 local graph로 전수 감사했다. `1970-01-01` 값은 이번 자료에서 직접 확인되지 않았으며, 향후 export에 있으면 actual crawl date가 아니라 missing crawl record signal로 해석한다.

### URL grouping과 search-signal 해석

| 그룹 | 확인 가능한 수 | 기술 audit 범위 | 결과 |
|---|---:|---|---|
| A. 오래된 existing Discovered | 27 | exact identities 미제공으로 84 indexable URL superset 전수 검사 | blocking defect 없음; URL별 GSC status 재매핑은 export 필요 |
| B. 최근 Packaging Adhesive Application | 9 | Hub 1 + Tool 6 + Guide 1 + Reference 1 직접 graph/live 확인 | 모두 200/indexable/sitemap/self-canonical/non-orphan; recent — observe |
| C. 기타 최근 생성 URL | 자료상 0 | 현재 inventory/history 교차 확인 | 별도 reported group 없음 |
| Crawled—not indexed | 8 | exact identities 미제공; coverage label을 단독 truth로 사용하지 않음 | 일부 Performance impressions/clicks가 있다는 사용자 자료 때문에 reporting mismatch 가능성을 우선 |

- 과거 handover의 URL-level Performance 예: Master Carton Dimensions 4 clicks / 102 impressions, Master Carton Weight 1 / 52, Carton Count 0 / 49, Master Carton Terms 0 / 30, Case Pack 0 / 14. Coverage가 crawled-not-indexed라고 표시한 URL에도 impressions/clicks가 있다는 제공 정보와 함께 보면 label lag/mismatch가 존재한다. 이 때문에 Master Carton title/H1/content/canonical은 변경하지 않았다.
- Bing visibility는 technical accessibility의 보조 신호일 뿐 Google indexing 보장은 아니며, IndexNow 방식이나 비공식 Google ping을 추가하지 않았다. 84 URL 규모에 enterprise crawl-budget 설명도 적용하지 않았다.

### Technical Crawl Path audit

| 검사 | 전체 indexable URL 결과 | 판정 |
|---|---|---|
| HTTP / response | live sitemap 84개 전부 HTTP 200, redirect 0, content-type `text/html`; 최소 body 4,846 bytes; H1 정확히 1개 | empty/thin-response 또는 soft-404 proxy signal 없음 |
| Canonical | 84/84 expected HTTPS `.html`/root URL과 exact self-canonical; sitemap과 일치 | mismatch, alternate canonical, trailing-slash conflict 없음 |
| Robots/indexability | 84/84 page meta noindex 없음; non-empty `X-Robots-Tag` 0; `robots.txt` 200, `User-agent: *`, `Allow: /` | block 없음; 의도된 404 noindex만 sitemap 밖에 존재 |
| Sitemap | `sitemap.xml` 200 / XML / 84 unique URLs; live URL과 정확히 대응; robots sitemap declaration 정상 | missing, duplicate, obsolete, noindex URL 없음; lastmod 인위 갱신 안 함 |
| Structured/template proxy | 84/84 complete HTML, unique title/description/canonical, valid JSON-LD, one H1; duplicate long paragraph/sentence 0 | severe duplicate/malformed discovery signal 없음 |

### Internal-link graph / architecture 비교

- 84 indexable pages의 실제 HTML `<a href>` graph를 생성했다. zero-incoming **0**, incoming=1 near-orphan **0**, max homepage click depth **2**다. depth distribution은 0: 1 page, 1: 49 pages, 2: 34 pages다. Header/footer를 제거한 contextual graph에서도 모든 Tool/Guide/Reference가 서로 다른 page로부터 최소 **2**개의 incoming links를 가진다. 링크는 JS interaction 없이 HTML에 존재한다.
- type별 incoming/contextual minimum과 max depth: Tools 46 = 2/2/depth 2, Guides 15 = 2/2/depth 1, References 13 = 2/2/depth 1, indexable hub/other 10 = incoming min 3/depth 2. 모든 Tool은 Tools hub, 모든 Guide/Reference는 각 index hub membership을 통과했다.
- incoming=2인 낮은 쪽 16 pages의 예로 Carton Cube, Case Pack, Box Utilization, Bubble Wrap, Intermittent Bead, Pack Instruction Readiness/Job Traveler/Routing, Weight/Dimension Variance가 있으나 모두 contextual incoming 2와 depth <=2라 orphan/navigation defect가 아니다.
- search visibility 비교: Carton Cube incoming 2/depth 2, Case Pack 2/2, Carton Count 3/2, Master Carton Weight 4/1, Master Carton Dimensions 8/1. Visibility가 있는 page도 architecture의 낮은 link-count 범위에 걸쳐 있어 단순 link count 차이를 원인으로 단정할 수 없다.
- Adhesive 9 pages: Intermittent Bead 2/depth 2, Adhesive hub 3/depth 1, Tank Refill 3/depth 2, Batch Requirement 4/depth 2, Output Calibration 4/depth 2, Reference 5/depth 1, Bead Volume 5/depth 2, Melt Rate Capacity 5/depth 2, Guide 7/depth 1. sitemap/canonical/robots/HTTP/hub/related linkage 모두 정상이다.

### Generator/registry와 QA

- `scripts/generate-site.js`의 registry/category assignment, Tools/Guides/Reference hub generation, cluster hub/related links, canonical, sitemap, `llms.txt`, navigation source를 generated output과 교차 확인했다. registry omission, wrong hub assignment, sitemap omission, canonical source mismatch, JS-only link 또는 broken internal link는 발견되지 않았다.
- crawl-specific checks 중 sitemap completeness, sitemap→public HTML, self-canonical, accidental noindex, hub/registry membership은 기존 `scripts/qa.js`가 이미 자동 검사한다. zero-incoming/depth는 이 감사에서 전체 graph로 별도 확인했지만 defect가 0이고 사이트가 작고 정적이어서 QA framework 변경의 재발 방지 이익보다 범위 확대가 컸다. 새 framework는 추가하지 않았다.
- baseline QA: `scripts/qa.js` **PASS** — 85 HTML, 84 sitemap URLs, 7 JS; content QA **PASS** — 42 calculators, 4 workflow tools, 15 guides, 13 references, duplicate long paragraph/sentence 0; responsive tables 42/42 **PASS**. `scripts/verify-calculators.js` **PASS** — 42 calculators / 218 checks. `scripts/verify-workflow-tools.js` **PASS** — 46 checks. `git diff --check` PASS.
- existing UX source는 변경하지 않았다: calculator responsive inputs, Decision Guide mobile cards, compact Last reviewed, Shipping Damage Rate defaults, Master Carton/Carton Count, Pack Instruction, Pallet Utilization Pattern check, Adhesive cluster 모두 starting commit과 동일하다.
- live accessibility: `https://packpreptools.com/`, `/tools.html`, `/tools/master-carton-dimensions.html`, `/adhesive.html`, `robots.txt`, `sitemap.xml`을 확인했고 전체 sitemap 84 URLs의 direct HTTP sweep도 모두 200이었다. 현재 live `tools.html` source에는 Adhesive hub와 Adhesive tools가 존재한다. 별도 crawler의 4주 전 Tools snapshot과 최근 Adhesive/Master Carton snapshot이 서로 다른 freshness를 보였지만 이는 current live omission이 아니라 crawl/report timing 차이의 보조 신호다.
- homepage user-managed badge area는 수정·재생성하지 않았다. `index.html`은 HEAD와 byte-for-byte 동일하고 footer 다음 badge block SHA-256은 `1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`다. QA로 5개 HTML/href/image/order를 확인했다: KittyLaunch → Sell With Boost → Twelve Tools → Findly.tools → BoostDomainRating; 위치도 footer 다음으로 보존됐다.

### 결론, 변경 범위, 재감사 조건

- **Final decision: TECHNICALLY HEALTHY / OBSERVE.** 84개 전체를 old-27의 superset으로 검사했는데 HTTP, canonical, robots, sitemap, HTML links, click depth, hub membership, generator/registry 어디에도 Google crawl/discovery를 막는 실제 technical defect가 없었다.
- technical defects: **0**. Production 변경 파일: **0**. 신규 cluster/content/title/H1/internal-link/footer/schema/URL/sitemap lastmod 수정: **0**. 따라서 Google scheduling/reporting 상태를 코드 변경으로 억지로 해결하지 않았다. 이번 commit 대상은 이 audit 기록인 `handover.md`뿐이다.
- remaining uncertainty: exact URL-level GSC export 부재 때문에 old 27과 crawled 8을 개별 GSC label, last-crawl, impressions, Bing visibility에 join하지 못했다. 이는 site-wide technical audit 결과를 바꾸지는 않지만 다음 감사에서 reporting mismatch를 URL별로 정량화하는 데 필요하다.
- 다음 재감사 조건: (1) validation start/end date와 export timestamp가 포함된 최신 URL-level Coverage export 및 같은 기간 Performance page export 확보, (2) old 27 중 동일 URL이 충분한 관찰 기간 뒤에도 지속, (3) URL이 200이 아니거나 redirect/soft-404/content-type 변동, (4) self-canonical/noindex/robots/sitemap 불일치 발생, (5) zero/one incoming 또는 homepage depth >2 발생, (6) hub/registry membership 회귀. 자료가 오면 old 27 / Adhesive 9 / crawled 8을 URL key로 join하고 impressions가 있는 coverage-labeled URL을 reporting mismatch로 명시한다.

## 2026-09-25 — 검색 신호 기반 Label Cost / Bundle Packing Cost 기존 페이지 품질 개선

### 시작 상태와 범위

- actual path: `C:\Users\cangh\OneDrive\문서\packpreptools`; branch `main`; origin `https://github.com/canghun13/packpreptools.git`.
- starting local HEAD = `origin/main` = actual remote main = `8e180625ead151cb9667e1cfab3e1e8828b4ec47`; ahead/behind `0/0`; working tree clean. 이전 턴 뒤 local 또는 remote 변경이 없음을 다시 확인했다.
- 시작 원장: public HTML **85**, sitemap URL **84**, Tool page **46** = Calculator **42** + Workflow Tool **4**, Guide **15**, Reference **13**, indexable hub/other **10** + noindex 404 **1**, JavaScript **7**.
- 최근 Google crawl/indexation audit의 `TECHNICALLY HEALTHY / OBSERVE` 결론은 반복하지 않았다. 신규 cluster/page, Carton Count, Master Carton, Adhesive cluster도 이번 범위에서 제외했다.
- 이번 주 별도 GSC/Coverage/Bing/GA4 export 파일은 checkout 또는 제공 attachment에서 확인되지 않았다. 사용자가 제공한 최신 Bing 신호만 방향 근거로 사용했다: Label Cost 약 9 impressions / 평균 위치 약 5.22 / label material·unit-cost 계산 intent; Bundle Packing Cost 약 4 impressions / 평균 위치 약 1.5 / hourly labor rate와 bundle packing cost intent. 작은 표본을 title/H1 변경 근거로 사용하지 않았다.

### 실제 page/source audit와 query intent 비교

- 두 URL 모두 title, H1, meta description, canonical, input set, formula, 결과 JavaScript는 intent와 일치했다. 따라서 해당 요소를 검색어에 맞춰 바꾸거나 exact query를 삽입하지 않았다.
- Label Cost는 order count × labels/order에 waste를 더해 whole-label quantity를 만든 뒤 unit cost를 적용하며, 결과에 total cost, labels to plan, base labels, cost/order를 제공한다. 핵심 계산 intent는 충족했지만 input table의 `Count order count`, `Validate the Label Cost Calculator manifest`, 계산기명 반복, `Next action: After:`가 읽기를 방해했고, usable label unit cost와 supplier roll 전환 설명이 충분히 직접적이지 않았다.
- Bundle Packing Cost는 items × handling cost + material + minutes/60 × hourly rate로 per-bundle cost와 handling/material/labor subtotals를 제공한다. 핵심 계산 intent는 충족했지만 generic method가 minutes→hourly labor relationship을 드러내지 않았고, batch/monthly bundle quantity에 per-bundle result를 어떻게 적용할지 설명이 약했다. `manifest`, 계산기명 반복, `Next action: After:`도 동일하게 존재했다.
- 전체 영향 조사: 수정 전 `Validate the … manifest`는 Calculator **42/42**, `Next action: After:`는 **36/42**에 존재했다. 공통 template이지만 페이지별 formula/input/action 문맥이 다르고 이번 search signal 대상이 두 URL뿐이므로 global rewrite를 하지 않았다. 두 페이지에 scoped content override를 적용한 뒤 잔여 범위는 각각 **40**, **34**페이지다. 이는 별도 content-quality sweep 후보이지 이번 작업의 자동 수정 대상이 아니다.

### authoritative 수정과 생성 결과

- authoritative source `scripts/generate-site.js`의 profile에 optional scoped details(`fieldAdvice`, `methodSteps`, `nextAction`, `caution`)를 허용하고 두 slug에만 값을 제공했다. 기본 40 Calculator rendering은 이전과 동일하다.
- `/tools/label-cost.html`: eligible orders, labels/order, usable unit cost, measured waste의 입력 취득을 직접 설명했다. method를 good-label demand → observed waste/whole-label rounding → total/cost-per-order review로 정리했다. next action을 usable on-hand stock, supplier rolls, replenishment trigger로 연결하고 related Tool을 Supply Reorder Point로 맞췄다.
- `/tools/bundle-packing-cost.html`: finished items, incremental handling, bundle-only material, per-bundle observed minutes, direct/loaded labor-rate basis을 분리했다. method에서 labor = minutes ÷ 60 × hourly rate를 명시하고 per-bundle subtotal을 planned bundle quantity에 적용하는 다음 행동을 설명했다. Monthly Packaging Spend 연결을 추가했다.
- `scripts/qa.js`에 두 target만 대상으로 `Validate the … manifest`, `Next action: After:`, `Count order count` 재발 금지 및 핵심 method/next-action 문구 존재 검사를 추가했다. QA framework 전체를 리팩터링하지 않았다.
- generated output은 target HTML 2개만 변경됐다. title, H1, meta description, URL, canonical, visible formula 문자열, field ID/default, `assets/calculators.js`, validation/Reset logic, sitemap/llms와 다른 production page는 변경하지 않았다. 두 page의 Last reviewed는 `September 25, 2026`으로 갱신했다.

### 계산·자동·브라우저 QA

- syntax/generation: `node --check scripts/generate-site.js`, `node --check scripts/qa.js`, `node scripts/generate-site.js` PASS. 실제 content diff는 `scripts/generate-site.js`, `scripts/qa.js`, target HTML 2개뿐이다.
- `scripts/qa.js`: **PASS — 85 HTML, 84 sitemap URLs, 7 JavaScript files**. content **PASS — 42 Calculator, 4 Workflow Tool, 15 Guide, 13 Reference; duplicate long paragraph/sentence 0**. responsive table **PASS — 42/42**.
- `scripts/verify-calculators.js`: **PASS — 42 Calculator, 218 independent checks**. `scripts/verify-workflow-tools.js`: **PASS — 46 checks**. `git diff --check`: PASS.
- independent target fixture: Label Cost 기본값 1000 orders × 2 labels × 3% waste × $0.04 = **2,060 labels / $82.40 total / $0.08 per order**. Bundle 기본값 4 × $0.18 + $0.55 + 3/60 × $18 = **$2.17 per bundle**, subtotals **$0.72 handling / $0.55 materials / $0.90 labor**.
- Windows UI `computer-use`는 이전 턴에 browser URL safety check가 중단시켰으므로 재시도하거나 우회하지 않았다. 이미 설치된 Playwright와 system Edge의 headless browser만 사용해 local generated pages를 실제 렌더링했다.
- browser QA: target 2 pages × 1440/1280/1024/768/390px = **10/10 PASS**. 각 조합 HTTP 200, horizontal overflow 0, visible viewport escape 0, clipping 0(390px 접근성용 visually-hidden table header 제외), console error 0, page error 0, revised long text wrap 정상, Calculate 기본 결과 정상, Reset default+idle 정상. 390px에서 0 입력 error state/message와 mobile menu expanded/open도 정상이다.
- 최근 UX 회귀 보호: CSS, `assets/calculators.js`, workflow JS 및 비대상 generated HTML의 실제 diff가 0이다. 따라서 Calculator mobile input table, Decision Guide, compact Last reviewed, Shipping Damage Rate, Master Carton/Carton Count, Pack Instruction, Pallet Utilization, Adhesive Application은 기존 source/output을 유지한다.
- homepage managed badge block은 generator 전후 footer 다음/site.js 앞 anchor **5개**, 순서와 HTML/href/image/position 유지. normalized SHA-256는 전후 모두 `1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`이다.

### 결정과 관찰 조건

- **Final decision: EXISTING-PAGE QUALITY GO.** 계산 intent와 기능은 옳았고, 두 검색 신호 대상에 실제 사용자 방해 문구와 설명 공백이 있었으므로 scoped content/source/QA만 수정했다.
- HIGH risk: 없음. formula/JS/title/H1/meta/URL/indexability는 변경하지 않았다.
- MEDIUM: 공통 boilerplate가 아직 40/34 Calculator에 남아 있다. 일괄 교체는 별도 전수 문맥 검토와 diff gate가 있을 때만 한다. 이번 두 URL의 Bing impressions/query가 작은 표본이므로 순위·CTR 인과를 단정하지 않는다.
- LOW: headless Edge로 layout/function을 검증했지만 실제 OS font/zoom 조합은 다를 수 있다. production 배포 뒤 target 2 URL의 HTTP, revised content, calculation, reset, 1440/390 overflow/console을 다시 확인한다.
- 다음 관찰: 같은 기준의 다음 Bing page/query export에서 두 URL의 impressions, clicks/CTR, average position과 query wording을 비교한다. GSC/GA4 page-level engagement가 제공되면 함께 보되, 새 URL이나 title/H1 변경은 명확한 새 intent 또는 기능 gap 없이는 하지 않는다.
- 이 기록 시점에는 implementation/QA가 완료됐고 commit/push/Pages/production 결과는 아래 closing note에서 실제 hash와 상태를 확정한다.

### 2026-09-25 Git / Pages / production closing note

- implementation + research record commit: `c67c408518d12e63d187b710c4ebcbc13dbd4a17` — `Improve cost calculator guidance`; `origin/main` push 성공.
- GitHub Pages `pages build and deployment` run [36097021177](https://github.com/canghun13/packpreptools/actions/runs/36097021177)은 정확히 `c67c408518d12e63d187b710c4ebcbc13dbd4a17`을 사용해 **completed / success**였다.
- production target 2 pages × 1440/390px = **4/4 PASS**. 두 URL 모두 HTTP 200, exact self-canonical, 기존 title/meta/H1, revised target copy, horizontal overflow 0, viewport escape 0, clipping 0, console error 0, page error 0이었다.
- production function: Label Cost 기본 Calculate는 `$82.40`, Bundle Packing Cost는 `$2.17`; 두 page 모두 Reset 후 default inputs + idle placeholder로 복구했다.
- production verification 중 formula, field IDs, calculation JavaScript, validation, target URLs, canonical, GA4, sitemap과 managed badge block은 변경하지 않았다. 이 closing note는 production code를 추가 변경하지 않는다.
- closing commit을 push한 뒤 local HEAD / `origin/main` / actual remote main, ahead/behind, branch, clean working tree를 최종 확인한다.

## 2026-10-01 — Weekly review: Master Carton Dimensions 정수 layout 검증 FIX

- 상세 기록: `research/weekly-growth-review-2026-10-01.md`. 현재 세션에 지정된 6개 report를 직접 읽고 ZIP 내부 CSV를 분류했다. 보고서 디렉터리 검색이나 도구 설치/환경 재설정은 하지 않았다.
- starting local HEAD / cached origin/main `8e180625ead151cb9667e1cfab3e1e8828b4ec47`; actual remote main `8c842d532558f733bb8cf65a150f7a8bf0f5c5ef`; main, clean, ahead 0 / behind 2. fetch 후 `pull --ff-only`로 remote의 Sep 25 Label/Bundle 개선을 보존하며 `8c842d5`에 동기화했다.
- GSC Performance daily range **2026-07-25–09-28**, filter last 3 months: **7 clicks / 1,172 impressions**. 최근 7일 Sep 22–28 = **0 / 3**, 직전 Sep 15–21 = **0 / 9**. 이전 handover 7/1,145 대비 누적 impressions +27이지만 이전 기간 미상으로 WoW 성장률로 해석하지 않았다.
- Coverage chart **Aug 5–Sep 21**: Discovered **36 = old 27 + Adhesive 9**, Crawled **10**(Sep 18까지 8, Sep 19부터 10). Crawled 10 URLs 모두 Performance에 역사적 impressions가 있다. `1970-01-01`은 missing crawl record이고 과거 실제 날짜가 아니다. Coverage로 title/canonical/sitemap 변경을 유도하지 않았다.
- Bing page export **36 rows / 325 impressions / 11 clicks / weighted position 4.52**, keyword export **220 / 297 / 11 / 4.60**. 두 export에 actual start/end가 없어 기간 비교를 만들지 않았다. Keyword의 unescaped quoted query 때문에 naive CSV import는 12 clicks로 오집계한다; 오른쪽 4개 numeric column을 검증해 **11**로 복구했고 page/query coverage 차이는 유지했다.
- GA4 **Sep 3–30**: active/new users **61/60**, average engagement **6 seconds**, events **264**; Bing organic **7 first-user users / 9 sessions**, Google organic row 미제공. Direct 49 first-user users/48 sessions와 Singapore 16 users 등에 QA/self/automation 가능성이 있어 raw views로 성장 판단하지 않았다. ChatGPT 2 users/5 sessions, Twelve Tools 2/2, DuckDuckGo 1/1은 보조 referral/organic 신호다.
- strongest asset Master Carton Dimensions: GSC **4/102/position 15**, Bing **7/113/4.15**. Other candidates Carton Count/Carton Cube는 명확한 더 높은 ROI defect 미발견; Label/Bundle은 Sep 25 개선을 다시 쓰지 않고 관찰한다.
- **Final decision: FIX — technical defect corrected.** 실제 production browser에서 `columns=2.5, rows=2, layers=2`가 `21.38 × 11.25 × 7.25 in`, 10 units, `2.5 columns`를 정상 ready로 출력했다. 양수 검사만 하고 integer validation이 없던 것이 원인이다. Hard defect 우선순위 때문에 expansion branch와 신규 discovery에는 진입하지 않았다; 기존 exclusion boundary는 유지한다.
- authoritative 수정: `assets/calculators.js`의 Master Carton count 3개만 existing `whole()`로 검증; generator에서 해당 field 3개만 numeric/min1/max10000/step1, short note와 axis별 whole-count guidance 적용. 대상 reviewed/cache version 갱신. generated public 변경은 `tools/master-carton-dimensions.html` **1개**뿐이며 CSS/site JS/title/H1/meta/slug/canonical/sitemap 및 다른 public page 내용은 그대로다. 소수 치수/clearance/gap은 계속 허용한다.
- independent fixtures **42 calculators / 246 checks PASS**(28 추가: fractions/zero/negative/blank/NaN/Infinity/max/decimal lengths/metric/deterministic). static/content **85 HTML / 84 sitemap / 7 JS / 42 calc / 4 workflow / 15 Guide / 13 Reference**, duplicate long paragraph/sentence 0 PASS; responsive input tables 42/42 PASS; workflow 46 PASS; generation/syntax/diff-check PASS.
- 실제 local browser target **1440/1280/1024/900/768/600/480/390**: valid default `25.5 × 11.25 × 7.25 in`, fraction error, Reset/default/idle 확인. overflow/viewport escape/text clipping/header overlap 각각 **0**. 390에서 Rows/Layers 분수 오류와 stale result details 삭제, rerun, mobile menu, console error/warning 0 확인. Screenshot/bounding box도 확인했다.
- regression browser: Label `$82.40`, Bundle `$2.17`, Adhesive Bead `10.42 mL per pack` × 1440/390 정상/overflow 0/console 0. Homepage390 overflow0, Decision Guide390 four row cards 유지(TH/TD block, same left, width353px).
- representative live HTTP homepage/target/Label/sitemap/robots 모두 HTTPS 200, canonical/indexability 정상. target normal vs Googlebot user-agent 200/body 동일(실제 Googlebot crawl 검증은 아님). 이전 complete architecture audit 이후 새 indexing defect는 발견되지 않아 반복 crawl rewrite는 하지 않았다.
- managed homepage badges **5**개 exact HTML/href/image/order/footer 다음 위치 보존. SHA-256 전후 `1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`. 현재 inventory **85 public HTML / 84 indexable / 42 Calculator / 4 Workflow / 15 Guide / 13 Reference / 11 hub-other(includes404) / JS7** 그대로다.
- HIGH 없음. MEDIUM: Google 새 click 정체, Coverage/Performance 시점차, Bing export period 미상, GA4 direct/QA 오염 가능성. LOW: 브라우저 Reset 비동기 동작은 화면 상태 확인 후 검증; 계산 결함은 별개로 수정 완료. initial attachment read 후 exact-reference 재독은 file-not-found였지만 읽어 확보한 자료로 분석했고 다른 report를 검색/대체하지 않았다.
- 다음 상태 최대3: (1) 기간 일치 Bing Master Carton/Count/Cube 신호 비교, (2) Sep25 Label/Bundle 변화 관찰, (3) Coverage를 Performance와 교차하며 새로 재현되는 defect만 감사. 다른 discrete count validator는 별도 scoped functional audit 후보이며 이번 수정에 자동 확장하지 않았다.
- 이 시점 implementation/local QA 완료; commit/push/Pages/production 검증은 아래 closing note에서 확정한다.

### 2026-10-01 Git / Pages / production closing note

- implementation + weekly research commit: `8b13ae294f7cf6a0cc5709dc923e7f6563b381d8` — `Require whole master carton layout counts`; origin/main push 성공. push 뒤 local HEAD = origin/main = actual remote main, main, ahead/behind 0/0, clean을 확인했다.
- Pages run [36798528405](https://github.com/canghun13/packpreptools/actions/runs/36798528405)은 정확히 implementation hash를 사용했고 **completed / success**였다. live target HTTP200, HTTPS apex URL, self-canonical, `20261001-whole-layout` asset과 revised whole-count advice를 직접 확인했다.
- actual production browser target **1440/390**: valid default `25.5 × 11.25 × 7.25 in`; `2.5` columns 입력은 `Columns must be a whole number.`, error state, stale result values empty. overflow/viewport escape/clipping 모두 **0**, canonical 정상.
- production390에서 Rows/Layers 각각 `1.5`도 named whole-number error를 출력했다. Reset은 counts `[3,2,2]`와 idle placeholder로 복귀했고 re-run은 정상 결과로 복구했다. mobile menu expanded true, console error/warning **0**. Copy/Print는 이 calculator에 없는 기능으로 해당 없음이다.
- production code는 이 closing note에서 추가 수정하지 않는다. 최종 기록 commit/push 후 세 hash, main, ahead/behind, clean은 최종 사용자 보고로 확정한다. 다음 세션 시작점은 이번 closing note commit이며 구현은 `8b13ae2`다.

## 2026-10-09 — Weekly FIX: Carton Count 정수 수량 검증

- 시작 local HEAD/cached origin/main `8c842d532558f733bb8cf65a150f7a8bf0f5c5ef`; actual remote main `026879ff60493c512018acef97e802d416a841a1`; main, clean, fetch 후 ahead/behind 0/2. 안전한 `git pull --ff-only origin main`으로 actual remote와 동기화했다. 기존 작업 삭제·stash·reset·환경 설치는 하지 않았다.
- 현재 세션의 첨부 6개를 exact reference로 모두 읽었다: Oct9 GSC Performance ZIP, Coverage ZIP 2개, Bing Page Traffic/Keyword CSV, `보고서_개요.csv`. Downloads 검색이나 과거 파일 대체는 하지 않았다. 보고서 내용은 데이터로, 별도 pasted weekly request는 지시로 구분했다. 상세 기록: `research/weekly-growth-review-2026-10-09.md`.
- 실제 기간: GSC Performance Jul25–Oct6; Coverage Aug5–Oct4; Bing 두 CSV는 기간 메타데이터 없음; GA4 Sep11–Oct8. 파일명 날짜를 보고 기간으로 사용하지 않았다.
- GSC **7 clicks / 1,187 impressions**; 최신 Sep30–Oct6 **0/12**, 직전 Sep23–29 **0/6**. Oct1 export(끝 Sep28) 대비 누적 +15 impressions, click 변화0이며 모든 click은 초기 역사적 기간이다. 작은 최근 표본으로 성장 추세를 확정하지 않는다.
- Bing Page **14/471**, weighted position4.90, 40rows; Keyword **14/399**, position4.92, 292rows. 직전 export Page11/325, Keyword11/297이지만 기간 미상이라 WoW 성장률로 해석하지 않는다. Master Dimensions8/148/4.61, Count0/70/5.20, Cube2/52/4.02. 실제 query: `carton count`0/12/4.58, `carton cube calculator`0/8/3, `master carton size calculator`3/5/2.4. GSC Count0/55/7.04, Dimensions4/102/15.
- Coverage discovered **36**, crawled **37**. 이전 export 끝 Sep21의10에서 현재 chart Sep22에37로 변한다. Crawled37 중34URL에 역사적 Google impressions가 있으므로 label만으로 새 site-side indexation defect를 단정하지 않았다. 대부분 lastcrawl Jul26–29, 4개Sep28; discovered1970은 missing으로 처리했다. 기존 Sep7 전수 crawl audit를 숫자 때문에 반복하지 않았다.
- GA4 active32/new28, 평균 참여82.53s/events179. Google first-user1/session1, Bing5/6, chatgpt1/3, DuckDuckGo1/1, Twelve1/1, leafplk1/1(품질 미확인); direct22/21, Singapore11. 직전 Sep3–30 window와 겹치므로 raw 감소/engagement 증가를 WoW나 tool 인기로 해석하지 않았다.
- 대표 live Homepage/Count/Dimensions/robots/sitemap HTTPS apex200, self-canonical 정상, unintended noindex 없음; Count normal/simulated Googlebot UA body 동일200. UA 모사는 실제 Googlebot crawl 관측이 아니다.
- **Final decision: FIX — technical defect corrected.** live Count에서 units125.5/perCarton24 → 6cartons/final5.5가 재현됐다. Node에서도 capacity24.5 → fractional final2.5가 재현됐다. count 기반 dispatch에 부분 kit/eaches가 허용되는 실제 validation 결함이므로 editorial/expansion보다 우선했다.
- authoritative `assets/calculators.js`: Count의 두 field만 기존 `whole()`로 검증, 기존 max100,000,000/1,000,000 유지. 반올림으로 숨기지 않는다. generator는 target만 numeric/min1/max/step1, 짧은 정수 안내와 fieldAdvice, review date/cache version을 적용했다. generated public HTML 변경 **1개**. title/H1/URL/canonical/공식/default/IDs/CSS/site.js/GA4/schema/robots/sitemap/llms/다른 공개 페이지는 보존했다.
- baseline246개 PASS여도 fractional coverage가 없었다. 독립 expected를 사용하는25 assertions 추가로 **42Calculator/271checks PASS**; QA에 generated count attribute/note 재발 검사를 추가했다. Workflow **46 PASS**; generate/static85HTML/84sitemap/JS7 PASS; content42calc/4workflow/15guide/13ref, duplicate long paragraph/sentence0; responsive table42/42 PASS; diff check PASS, massdiff 없음.
- 실제 설치된 Edge/Playwright 브라우저 target **1440/1280/1024/900/768/600/480/390**: 정상125/24→6/final5, exact48/24→2/final24, max100,000,000/1; 두 field 소수/0/음수/blank/max+1 총80 error cases, stale detail clear, Reset/default/idle/error clear, rerun, visible mobile menu PASS. Screenshot·bounding box·text range 검사, overflow/escape/detected clipping/header overlap/input misalignment/console error **0**. QA analytics 요청은 차단해 self-traffic 추가를 피했다. Copy/Print 해당 없음.
- 대표 control1440/390: Dimensions25.5×11.25×7.25in, Label$82.40, Bundle$2.17, Cube1.51m³, Adhesive10.42mL 계산/Reset 정상. Box-vs-Poly Guide와 Master Carton Terms Reference도 양 폭 확인, 390표 직접 렌더링 확인.
- inventory 재확인 **85public HTML/84indexable/42Calculator/4Workflow/15Guide/13Reference/11hub-other(404포함)/JS7**, 변경 없음. 사용자 관리 badge5 HTML/href/image/order/position 원문 보존; rawSHA256 `1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`; homepage Git content diff없음, generator guard/QA PASS.
- Expansion branch **미진입**: hard defect 우선. 최신 boundary는 Adhesive/Instruction/Quality 및 최근 NO-GO를 보존한다. 전체 historical exclusion set 재작성/40-family discovery는 이번 분기에 수행하지 않았다. 최신 Existing Upgrade는 Sep25 Label/Bundle이며 반복하지 않았다; Count generic manifest/method 문구도 이번 correctness fix에 묶어 전역 수정하지 않았다.
- HIGH: 이번 수정 범위 없음. MEDIUM: 새Google click 희소, Coverage timing mismatch, Bing period미상, GA4 window/self traffic, 기타 discrete-count validator 별도 scoped audit 필요. LOW: 남은 generic boilerplate는 별도 content task 후보.
- 다음 최대3: (1) 기간표기 Bing으로 Count/Cube/Dimensions 및 Label/Bundle 비교, (2) 다른 discrete count validator 별도 한정 감사, (3) Coverage/Performance교차와 실제 새결함만 확인. 구현·localQA 완료이며 Git/Pages/production은 다음 closing note에서 확정한다.

### 2026-10-09 Git / Pages / production closing note

- implementation/research commit `b54a15d964dfad2ad988cbfc222970e368283438` — `Require whole unit counts for carton demand`; **7files** 변경(public HTML1, calculationJS1, generator1, QA1, fixture1, research1, handover1). origin/main push 성공; 직후 local HEAD=origin/main=actual remote main, main, ahead/behind0/0, clean 확인.
- Pages [37889346290](https://github.com/canghun13/packpreptools/actions/runs/37889346290)은 해당 구현 hash로 **completed/success**. 실제 production target HTTPS apex200, self-canonical, newasset `20261009-whole-cartons`와 whole-count note 반영 확인; normal/Googlebot UA 모사 body동일200.
- 실제 운영 브라우저 **1440/1280/1024/900/768/600/480/390** 전부 PASS. 정상125/24→6cartons/final5, exact48/24→2/final24, max100,000,000/1, 각폭10invalid(총80) 오류, stale detail empty, Reset/default/idle, rerun/menu 정상. console error/overflow/escape/detected clipping/header overlap/input alignment문제 **0**. production screenshot으로1440/390 result, error, input-table도 직접 확인했다. Copy/Print 해당없음.
- 이 closing note는 docs만 변경한다. 최종 기록 commit/push와 마지막 Pages/세hash/main/ahead-behind/clean은 최종 사용자 보고로 확정한다. 다음 세션 시작점은 이 closing 기록의 final docs commit, production implementation은 `b54a15d`다.

## 2026-10-09 — 후속 완료: discrete-count validation 전수 감사

- 사용자의 “마저해” 요청에 따라 직전 보고에서 남긴 다른 계산기의 discrete-count validator 감사를 완료했다. 검색 데이터 재분석·신규 cluster·전역 문구 정리는 범위에 넣지 않았다. 상세 field별 근거: `research/discrete-count-audit-2026-10-09.md`.
- 시작 main, origin `https://github.com/canghun13/packpreptools.git`, local HEAD/origin/main/actual remote main 모두 `4fdea3392c586e7e18bf2595fb8cbfc48593df2c`, clean. fetch 후 ahead/behind0/0; 사용자 변경 삭제나 stash/reset 없음.
- 42개 계산기의 실제 입력 의미를 대조했다. 실제 개수여야 하는 18개 계산기/24field가 분수를 받던 결함을 확인했다. live Case Pack reserve5.5→293.5units, Pallet Layer Count cases85.5→top5.5cases를 재현했다. validator를 기존 `whole()`로 한정 변경하고 기존 최대값·0허용 정책·공식·정상 결과를 보존했다.
- 새 검증 대상: Void Fill, Tape Usage, Case Pack, Box Utilization, Multi-item Box Fit, Label Cost, Insert Quantity, Order Packing Time, Labor Capacity per Shift, Prep Batch Time, Kitting Cost, Bundle Packing Cost, Master Carton Weight, Carton Cube, Cases per Pallet, Pallet Layer Count, Pallet Height, Pallet Utilization.
- 기존 정수 검증 9개 계산기/17field도 확인했다. `whole()`가 blank/null을 Number coercion으로0 취급하지 않도록 보완했다. reserve/damaged/failures/damagedA/damagedB의 명시적0은 허용한다. 총27개/41field를 explicit registry로 관리하고 generator·static QA가 동일 min/max/step1/numeric 조건을 검증한다. 기존 Carton Count와 Master Dimensions 전용 안내는 보존했다.
- forecast orders, months, supply 평균사용량/stock, waste material, 문서상 partial wrap layers와 치수·중량·금액·시간·rate는 소수를 계속 허용한다. `count` suffix 전체를 무조건 정수화하지 않았다. 보존 fixture도 추가했다.
- generated public diff는 registry 대상27 HTML뿐이다. title/H1/meta/URL/canonical/JSON-LD/GA4/수식/input IDs/default/internal href는 HEAD와 동일; CSS/site.js/Guide/Reference/hubs/sitemap/robots/llms 및 사용자 관리영역은 변경하지 않았다. reviewed/cache version만 해당 페이지에 갱신했다.
- 검증: regenerate PASS; calculator **42/849 independent checks PASS**(이전271), workflow **46 PASS**; static/content/link/meta/canonical/sitemap/syntax/duplicate IDs QA **85HTML/84sitemap/JS7 PASS**, content42calc/4workflow/15guide/13ref, duplicate long paragraph/sentence0; responsive calculator tables **42/42 PASS**, `git diff --check` PASS.
- 실제 설치된 Edge local QA **27×8폭=216renders PASS**, 폭1440/1280/1024/900/768/600/480/390. fraction 및 blank/negative/max+1/prohibited0 총**646invalid PASS**; allowed0, 정상 계산, stale detail clear, Reset/default/idle/error clear, rerun/mobile menu 정상. overflow/escape/detected clipping/header overlap/input alignment/console/pageerror **0**. 비대상15개×1440/390 **30control renders PASS**. 모든390 form과 대표 desktop screenshot을 확인했다. tall element screenshot의 off-screen fixed skip-link 캡처 artifact는 실제 viewport에서 top-80px/비focus 상태를 확인했고 CSS를 건드리지 않았다.
- managed homepage badge5 raw SHA256 `1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`, 원문/순서/href/image/footer다음 위치 동일, index diff0. inventory **85public HTML/84indexable/42Calculator/4Workflow/15Guide/13Reference/11hub-other(404포함)/JS7** 그대로다.
- HIGH: 이 수정 범위의 알려진 미해결 결함 없음. MEDIUM: Google click 희소·Bing export기간 미상·GA4 selftraffic 및 겹치는 기간은 기존 weekly 관찰사항, 소수 허용 continuous input의 별도 validation 정책은 이번 count 감사 범위 밖이다. LOW: 남은 generic boilerplate는 별도 editorial task이며 이 기능 감사에 합치지 않았다.
- 다음: 기간을 맞춘 검색 성과 관찰, 실제 사용자 오류 재현 시 한정 검증 추가. 다음 권장 모델 Sol/추론 중간. implementation commit/push/Pages/운영 브라우저 결과는 아래 closing note에서 확정한다.

### 2026-10-09 discrete-count audit — Git / Pages / production closing note

- implementation `108849739bc3c1396e40e97ab710d7f52c1b9872` — `Validate discrete counts across packing calculators`, **33files**(27publicHTML + calculationJS/generator/QA/fixture/research/handover). origin/main push 성공. Pages [37892223942](https://github.com/canghun13/packpreptools/actions/runs/37892223942)은 정확한 implementation hash로 **completed/success**.
- 실제 production Edge **27개×1440/1280/1024/900/768/600/480/390=216renders PASS**, **646invalid input PASS**. HTTP200/self-canonical/newasset `20261009-discrete-counts` 전 대상 확인. 정상 결과/allowed0/stale detail clear/Reset/default/idle/error clear/rerun/menu PASS; overflow/escape/detected clipping/header overlap/input alignment/console/pageerror **0**. 대표1440/390 정상 결과·표·오류 화면 확인; 긴 form 3개의 실제 settled viewport에서 skip-link top-80px/비focus/겹침없음도 별도 확인했다.
- 기존 live 결함 reserve5.5/cases85.5는 각각 named whole-number error로 거부되고 stale values는 empty다. Label 기본$82.40/2060labels, Bundle$2.17 정상. 명시적0허용 5field는 정상이며 blank는 오류다.
- live Homepage/Label/Bundle/sitemap/robots/llms/calculation asset HTTPS apex200; 계산JS는 줄바꿈 정규화 후 로컬 source와 동일. Case Pack normal/Googlebot UA 모사응답 동일200(실제 Googlebot crawl 확인은 아님).
- live managed badge5 block도 trim+CRLF→LF 정규화 후 원문/순서/이미지/링크/footer다음 위치 동일; 해당 normalizedSHA256 `d8d3f76a3cf30bda883237d3e48bf55d767c8a41dc7a8741ddc3325190a8326f`. 위 local rawblock hash와는 정규화 방식이 다르며 각 비교에서 원본보존을 확인했다.
- 이번 후속 기능 감사와 local/production QA는 완료다. 이 closing note는 research/handover만 변경한다. final docs commit/push 후 Pages와 local HEAD/origin/main/actual remote main/ahead-behind/main/clean을 최종 보고로 확정한다. 다음 세션 시작점은 final docs commit이며 실제 계산 구현은 `1088497`이다.

## 2026-10-15 — Weekly Existing Upgrade: Carton Cube per-carton conversions

- 상세 기록 `research/weekly-growth-review-2026-10-15.md`. Current-session 첨부6개 exact reference를 모두 읽고 ZIP CSV/metadata/날짜를 확인했다. 데이터는 증거, 별도 pasted weekly request는 지시로 구분했다. 보고서 디렉터리 검색/대체/설치/환경 재설정 없음.
- 시작 main/clean, local HEAD/cached origin/main `026879ff60493c512018acef97e802d416a841a1`; actual remote main `716872f55bf302c2970fb3b5be6b26d25e7786d5`; fetch후 ahead0/behind4. `pull --ff-only`로 Oct9 Carton Count 및 discrete-count audit을 보존하며 동기화했다. 구현 기준은 `716872f`다.
- actual inventory 재집계 **85 public HTML/84 indexable/42 Calculator/4 Workflow/15 Guide/13 Reference/11 hub-other(404포함)/JS7**. 최신 cluster Adhesive, 이전 existing copy upgrade Sep25 Label/Bundle, Oct1/9 count fixes 및 Sep7 crawl baseline을 복원했다.
- GSC Performance **Jul25–Oct12**, Web(text-based)/last3months: **7 clicks/1,200 impressions**. latest **Oct6–12 0/14**, previous **Sep29–Oct5 0/14**. Oct9 export의7/1,187(끝Oct6)에 더해진 six daily rows가0/13; 새Google click은 없음.
- Coverage chart **Aug5–Oct9**: metadata상 `(1).zip`이 Discovered36(old27+Adhesive9), suffix없는ZIP이 Crawled37. 이전36/37과 동일. Crawled37 중34URL에 역사적 Google impressions; Discovered는 Google page row없음, 1970은 missing crawl records. label만으로 현재 index 상태나 새기술결함을 단정하지 않았다.
- Bing Page **43rows/14 clicks/547 impressions/weighted position5.06**, Keyword **335/14/463/5.07**. 이전14/471 및14/399보다 각각+76/+64 impressions지만 export period미상이라 WoW성장률이 아니다. quoted/comma query는 trailing4 numeric fields를 검증해 전행 파싱했고 원문긴business query는 repository에 재게시하지 않았다.
- strongest assets: Dimensions Bing8/164/4.58(이전8/148), Count0/84/5.26(0/70), Cube2/65/4.77(2/52). Google Dimensions4/102/15, Count0/55/7.04, Cube0/14/43.86 그대로. Cube query `carton cube calculator`0/8/3, `case cube calculator`0/7/8.57, `cube calculator for shipping`0/4/9.50, clicked `how to calculate carton cube`1/2/4, `how to calculate pack cube`1/1/1. 작은 개별 query를 keyword volume으로 확대하지 않았다.
- GA4 **Sep17–Oct14** active33/new29/avg engagement80s/events182; Google first-user1/session2, Bing6/7, ChatGPT1/2, DuckDuckGo1/1, leafplk1/1(quality미확인). Direct22/21, Singapore11/CouncilBluffs1. 이전Sep11–Oct8 window와 겹치고 QA/selftraffic가능성이 있어 rawpageview/유저증감을 성장인과로 사용하지 않았다.
- current baseline QA **42Calculator/849 checks**, Workflow46, static/content/responsive PASS. representative live Homepage/Cube/Dimensions/robots/sitemap HTTPSapex200/self-canonical/noindex정상; normal/simulatedGooglebot Cube body동일200(실제Googlebot 관측아님). 새crawl/discovery blocking defect 미발견; Coverage수치로 전수감사/SEOrewrite를 반복하지 않았다.
- **Final decision: EXISTING-UPGRADE GO — Carton Cube.** 실제 live 결과가 raw per-carton `4608 in³`와 shipment총계만 제공했다. 반복되는 cubic-feet/per-carton 의도에 맞춰 박스당 m³/ft³ output공백을 우선개선했다. Dimensions/Count는 완료된검증을 보존, Label/Bundle은 Sep25개선을 관찰한다. 더 높은ROI의 existing gap을 선정해 expansion branch 미진입/전체exclusion universe재구축·40family탐색 미실시; 기존경계 유지.
- `assets/calculators.js`의 Cube engine만 변경: rawcube보존, **Cubic meters per carton / Cubic feet per carton** 2outputs추가(최대6decimals), primary/total출력3decimals보존. ft³는 in³/1728 또는 cm³/28316.846592를 사용해 unrounded값×count로 total계산. NIST부피변환과 exactinternationalfoot 관계로 검증했다.
- authoritative generator targetprofile만 fieldAdvice/methodSteps/CBM정의/정확한example/rounding해석/sizegroup nextaction/caution갱신. Cube reviewed/cacheversion Oct15/`20261015-carton-cube`; countaudit의 Oct9날짜override에서 Cube만 제외해 최신날짜보존. generated public diff **tools/carton-cube.html 1개**, CSS/title/H1/meta/slug/canonical/JSON-LD/GA4/inputID-default/정수registry/기존href/sitemap/robots/llms/다른publicpage는 불변이다.
- Default24×16×12in: percarton **0.075512m³ / 2.666667ft³**, count20 primary **1.51m³**, total **53.333ft³**. 60.96×40.64×30.48cm동일; 100cmcube는1m³/35.314667ft³. `scripts/verify-calculators.js` 독립19assertions추가로 **42/868 checks PASS**; targetcopy QA재발검사도 추가. regenerate/syntax/static85HTML/84sitemap/JS7/content42calc/4workflow/15guide/13ref/duplicate0/responsive42/42/workflow46/diffcheck 모두PASS; massdiff없음.
- actual in-app browser **1440/1280/1024/900/768/600/480/390**: default per/total 정상, fractional count error/staledetails삭제, Reset/default/idle/rerun PASS. bbox/textwidth overflow/escape/detectedclipping/headerH1overlap **0**, consoleerror/warning0. metric100cmcube×1440/390, screenshotresult/입력설명wrap/mobilemenu 확인. Copy/Print는 기존미제공/추가안함.
- regressions1440/390: Dimensions25.5×11.25×7.25in, Count6cartons, Label$82.40, Adhesive10.42mL; overflow/console0. Homepage390정상, DecisionGuide/AdhesiveReference390표는 block/sameleft11/width353px/overflow0. 기존 계산엔진변경없음과 fullfixtures로 countaudit회귀보호.
- managed homepage badges5 HTML/href/image/count/order/footer다음위치 exact보존; rawtrimblockSHA256 전후 `1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`; index Git contentdiff0/generatorguardPASS.
- HIGH 알려진변경범위결함없음. MEDIUM sparseGoogleclick/Coverage시점/Bingperiod미상/GA4overlap-selftraffic. LOW displayedrounding차이는 target에서설명하고 내부는unrounded값사용. 다음최대3: 기간일치Cube성과확인, 기존Master/Count/Label/Bundle관찰, 실제새결함만감사. 구현/QA완료이며 commit/push/Pages/live결과는 아래closing note에서 확정한다.

### 2026-10-15 Git / Pages / production closing note

- implementation/research commit `2dfc76df4e228e8e8deaef227722ca58d3423202` — `Add per-carton cubic volume conversions`; 7files(publicHTML1/calculationJS/generator/QA/fixture/research/handover) 변경. origin/main push성공, 직후 local=origin/main=actual remote main, ahead/behind0/0/main/clean을 확인했다.
- Pages [38693607198](https://github.com/canghun13/packpreptools/actions/runs/38693607198)은 해당 구현hash로 **completed/success**. live Cube HTTPSapex200/self-canonical/newasset `20261015-carton-cube`/reviewedOct15 반영을 확인했다.
- actual production browser **1440/390**: default primary1.51m³, percarton0.075512m³/2.666667ft³, raw4608in³, total53.333ft³; fractioncartons2.5→namedwholeerror/staledetails empty. overflow/escape/detectedclipping **0**, consoleerror/warning0.
- 두폭 모두 cm전환100×100×100/count1→primary1m³, percarton1m³/35.314667ft³, total35.315ft³. Reset→inch/defaultcount20/idleplaceholder, rerun→1.51m³, 390Menu expandedtrue 정상. 실제 mobile result screenshot을 확인했다. Copy/Print는 해당없음이다.
- 이 closing note는 docs만 변경한다. finaldocs commit/push후 세hash/main/ahead-behind/clean/최종Pages상태는 최종 사용자보고에서 확정한다. 다음 세션 시작점은 이번 closingcommit, 실제Cube구현은 `2dfc76d`다.

## 2026-10-23 — Weekly Existing Upgrade: Carton Count full/partial plan

- 상세 원장 `research/weekly-growth-review-2026-10-23.md`. 현재 세션 첨부6개 exact references 모두 읽음, ZIP CSV/metadata/실제기간 확인. 보고서 셀/검색어는 증거이고 pasted weekly request는 지시로 구분. 파일 탐색/대체보고서/설치/환경재설정 없음.
- 시작 branch main/clean. local HEAD = cached origin/main = actual remote main **`3f42100b27dc6810011171b026e131072395414b`**, 실제 remote를 먼저 확인한 뒤 fetch, ahead0/behind0 유지. pull/통합 불필요; 보존할 미커밋·미푸시 변경없음. reset/stash/clean/덮어쓰기 없음.
- 실제 재집계 **85 public HTML/84 indexable/42 Calculator/4 Workflow/15 Guide/13 Reference/11 hub-other(404포함)/JS7**, 변경없음. 최신 cluster Adhesive, 직전 Existing Upgrade Oct15 Cube, 기존 Count/Dimensions 정수검증 및 Sep25 Label/Bundle 개선 보존.
- GSC Performance **Jul25–Oct20** Web(text-based): **7 clicks/1,220 impressions**. 이전Oct12종료7/1,200보다 추가8일0/20. 동일export 인접7일 **Oct14–20 0/16 vs Oct7–13 0/17**, 희소하여 추세/개선효과 주장없음. Google click은 계속Jul30–Aug5에만 존재.
- Coverage metadata 기준 `(1).zip` Discovered36, suffix없는ZIP Crawled37, chart **Aug5–Oct16**. 이전36/37과 동일. Discovered36은1970 missing crawl record/Googlepage row없음; Crawled37중34URL은 역사적Googleimpressions존재. label을 절대적현재색인상태로 해석하지 않고 전수crawl/SEO수정을 반복하지 않음.
- Bing Page **48rows/15clicks/633impressions/weightedposition5.09**, Keyword **378/15/537/5.10**; 전행trailing4numericfields파싱/누락0. 이전14/547,14/463대비+1click/+86,+74imp는 기간미상export차이이며 WoW성장아님. raw긴business/document query는 공개문서에 재게시하지 않음.
- Dimensions Bing8/167/4.54(이전8/164), Count0/98/5.21(0/84), Cube2/83/5.02(2/65), Weight1/23/4.13. Google상위tool누적값은이전동일. Bing `carton count`0/18/4.44(이전0/13), `case cube calculator`0/12/8.67(0/7), `carton cube calculator`0/10/2.8(0/8). query-pagejoin없는개별질문을 특정page에단정귀속하지 않음.
- GA4 **Sep25–Oct22** active55/new52/engagement58.47s/events274. Google first-user1/session2, Bing6/8, Findly.tools1/1(mediumnotset), ChatGPT1/1,DuckDuckGo1/1,leafplk1/1(quality미확인). Direct44/46,Singapore27,CouncilBluffs1. 이전Sep17–Oct14와겹치고 self/QA오염가능성이 있어 rawview/active증가를 검색성장으로 해석하지 않음. 번역된title/0view행은 새공개URL 증거아님.
- 시작baseline QA static/content/responsive PASS, calculators42/868/workflow46. liveHome/Count/Cube/robots/sitemap HTTPS200/selfcanonical/noindex정상. normal/simulatedGooglebot Count200/body동일/XRobots없음(실제Googlebot관측아님). Pages38693932778success/startHEAD일치. 새hardtechnicaldefect미발견.
- **Final decision: EXISTING-UPGRADE GO — Carton Count full/partial packing plan.** strongest반복Countfamily의 실질출력/해석공백을선정. 기존ceil/정수검증은정상이나 부분carton존재여부/미사용unit자리수미표시, exactdivision시finalcarton이Fullcartons에포함된다는설명없음/genericmethod잔존. Dimensions/Weight는새로운더큰gap미발견, Cube는직전conversion완료이므로관찰.
- **Expansion considered No**, 우선순위B의한page영역선정. 최신AdhesiveGO/82exclusions+40explored기록과기존Quality/Instruction/HOLD/REJECT경계보존; 전체historicalexclusion재구축/40familyfreshdiscovery미실시, 신규NO-GO조사주장없음. 저organicvolume을futureexpansion금지근거로사용하지 않음.
- logic `assets/calculators.js`의 **cartonCount()만** 변경: 기존outputs/bounds보존 + **Partial cartons(0/1)**, **Unused capacity in final carton(unitplaces)**. remainder있으면perCarton−remainder,없으면0. 125/24→6total,5full,1partial,final5,unused19,capacity144. 48/24→2full/0partial/final24/unused0. unitplaces는cubicvoid/재고부족/추가출고승인아님.
- authoritative generator Countprofile만 quotient/remainder/exactdivision/reconciliation/method/example/interpretation/nextaction/caution갱신. CountreviewedOct23/cache`20261023-carton-count`; 과거Oct9dateoverride에서Cube처럼Count도제외. generatedpublicdiff **tools/carton-count.html하나**. CSS/siteJS/workflowJS/SEOtitle-H1-meta-canonical-schema/GA4/inputID-default/정수registry/기존href/sitemap/robots/llms/다른publicHTML/사용자footer불변.
- sixexactfixtures확장 및22assertions추가: boundary23/24/25,47/49,1대1000000,100000000대999999,outputreconciliation/deterministic. calculators **42/890 PASS**,workflow46,build/syntax/static85HTML84sitemapJS7/content42calc4workflow15guide13ref/duplicate0/responsive42/42/diffcheck PASS. targetcopy QA에genericmanifest방지 및specificmethod/example필수검사추가.
- actual localbrowser **1440/1280/1024/900/768/600/480/390**: default125/24,exact48/24,fraction48.5error/staledetails삭제,Reset/idle/default/rerun 모두PASS. overflow/escape/detectedclipping/headerH1overlap0,consoleerror/warning0. desktop/mobile결과screenshots확인. 추가390상한remainder/용량소수/빈값오류/menu PASS. Copy/Print는기존미제공/추가안함.
- regressions1440/390: Dimensions25.5×11.25×7.25in,Cube1.51m³,Weight24lb,CasePack294units,Label$82.40,Adhesive10.42mL,Damage1%,Pallet100% Calculate/Reset PASS. Home/Tools/DecisionGuide/AdhesiveReference layout PASS;390표cellsblock/left11/width353,desktop246.1+632.9tablecell. 실제Guide/Referencecard스크린샷확인. overflow/clipping/overlap/console0.
- 사용자관리badge **5개** HTML/href/image/order/footer다음위치보존. generator기존exactblockguard유지/생성후rawtrimblockSHA256 **`1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`** baseline동일; indexGitcontentdiff0/lineending-normalizedwholepage동일. KittyLaunch→SellWithBoost→TwelveTools→Findly.tools→BoostDomainRating 순서그대로.
- HIGH변경범위알려진결함없음. MEDIUM sparseGoogle/Bing기간부재/Coverage시점/GA4겹침·QA오염,효과인과주장없음. LOW unusedcapacity는실물voidfill이나주문변경승인아님. 다음최대3: (1)기간일치Count성과/partial질문확인, (2)Cube·완료된기존개선관찰, (3)실제새기술결함만감사/더강한existinggap없으면broadexpansion분기진입.
- 구현/localQA완료. commit/push/Pages/live결과는아래closingnote에서실제확정한다.

### 2026-10-23 Git / Pages / production closing note

- implementation/research commit **`c67add2178cf485edfa74662119186e919cae62b`** — `Clarify full and partial carton packing plans`;7files(publicHTML1/calculationJS/generator/QA/fixture/research/handover) 변경. origin/main push성공, 직후local=origin/main=actualremote/main/ahead-behind0/0/clean확인.
- Pages [39886504235](https://github.com/canghun13/packpreptools/actions/runs/39886504235)은해당구현hash로 **completed/success**. productiontargetHTTPSapex200/selfcanonical/noindex없음/newasset`20261023-carton-count`/reviewedOct23/targetmethod반영.
- actualproduction1440/390:125/24→6total/5full/1partial/final5/unused19/capacity144;48/24→2full/0partial/final24/unused0. capacity24.5→namedwhole-numbererror/staledetails빈값. Reset→125/24/idle/placeholder,rerun→defaultplan. overflow/escape/detectedclipping/headerH1overlap0,consoleerror/warning0.390menuexpandedtrue,실제mobile결과screenshot확인/저장(repository외부).
- productionhomepagebadgeanchor5/HTML·href·순서·footer다음위치유지,local보존block과lineending-normalizedexact동일. 이closingnote/research갱신은docs만변경하며추가productioncode변경없음. finaldocscommit/세hash/clean/최종Pages결과는최종보고에서확정한다. 다음세션은이closingcommit부터시작하되실제기능구현은`c67add2`를기준으로한다.

## 2026-10-29 — Weekly FIX: Master Carton Weight 소수 동률 경계값

- 상세 원장: `research/weekly-growth-review-2026-10-29.md`. 현재 첨부6개 exact references를 모두 읽고 ZIP metadata/CSV/실제 기간으로 분류했다. 보고서 셀은 증거, pasted weekly request는 지시로 구분. 보고서 폴더 탐색·대체 자료·설치·환경 재설정 없음.
- 시작: product checkout `repo/`, origin `https://github.com/canghun13/packpreptools.git`, branch main/clean. local HEAD = cached origin/main = actual remote main **`cd6faf81b2acafc85901d5bc63647d5d2d6d457b`**. 실제 remote 확인 후 fetch, ahead/behind0/0 유지. pull/통합 불필요, 미커밋·미푸시 작업 없음; reset/stash/clean/덮어쓰기 없음.
- actual inventory **85 public HTML/84 indexable/42 Calculator/4 Workflow/15 Guide/13 Reference/11 hub-other(404포함)/JS7**, 변경 없음. 최신 cluster Adhesive, latest Existing Upgrade Oct23 Count 및 Oct15 Cube, 기존 Oct1/9 정수 검증/Sep25 Label·Bundle/모바일 표/Pallet pattern/Instruction·Quality 보존.
- GSC **Jul27–Oct26**, Web(text-based): **7 clicks/1,233 impressions**. 이전 Jul25–Oct20의7/1,220과 시작일도 다름. 새 Oct21–26은0/15, 빠진 Jul25–26은0/2 → 순증+13. 동일 export 인접7일 **Oct20–26 0/18 vs Oct13–19 0/17**. 새 Google click 없으며 모든 click은 Jul30–Aug5에만 있음.
- Coverage metadata상 `(1).zip` Discovered36, suffix없는ZIP Crawled37, chart **Aug5–Oct23**. 이전36/37 그대로. Discovered1970은 missing crawl record, Google page row0; Crawled37중34URL은 역사적 Google impressions 존재. Coverage 수치로 전수 crawl/SEO rewrite 반복하지 않음.
- Bing Page **49rows/17clicks/712impressions/weightedposition5.12**, Keyword **432/17/603/5.15**. trailing4numericfields 전행 검증, unparsed0. 이전15/633,15/537 대비 +2click/+79,+66imp는 기간미상 export차이이며 WoW 성장 아님; page/query totals 합산 금지. raw긴business/document query 재게시 안 함.
- 상위 Bing: Dimensions8/175/4.64(이전8/167), Count0/109/5.22(0/98), Cube2/97/4.92(2/83), CasePack0/30/5.70(0/18), Weight1/25/4.16(1/23). `carton count`0/19/4.58, `carton cube calculator`0/12/3, `case cube calculator`0/12/8.67, `master carton weight`0/6/2.83. Google 주요 tool 누적 수치 동일. query-page join 없는 개별 query를 landing에 단정 귀속 안 함.
- GA4 **Oct1–Oct28**, active57/new54/engagement53.39s/events309. Google first-user1/session3, Bing5/7, Findly.tools1/1(notset), ChatGPT1/1, leafplk1/1(품질미확인), DuckDuckGo row없음. Direct48/50, Singapore28/Ashburn1. 이전 Sep25–Oct22와 겹침/self·QA오염 가능성 때문에 rawview/active증감을 성장 인과로 사용하지 않음. 번역 title/0view는 새 공개 URL 증거 아님.
- 시작 baseline static/content/responsive PASS, calculators42/890/workflow46. liveHome/Weight/Count/robots/sitemap HTTPS200/selfcanonical/noindex 정상. normal/simulatedGooglebot Weight200/body동일/XRobots없음(실제Googlebot관측아님). Pages39886831004success/startHEAD일치. 새 crawl/discovery 결함은 미발견.
- **Final decision: FIX — technical defect corrected.** actual live390과 Node에서 **3 ×0.1lb +0tare, maximum0.3lb**가 잘못 초과 오류를 냈다. binary total `0.30000000000000004`, difference `5.551115123125783e-17`, 기존 strict `total > max`가 원인. 새 exact-ceiling fixture가 수정 전 실패하여 재현 입증.
- `assets/calculators.js`의 **masterCartonWeight()만** 수정: unrounded `total−max`를 최종 **`2×Number.EPSILON×Math.max(total,max)`**와 비교, product와sum의 누적 표현 오차 반영. scale/운영 중량 허용오차를 새로 정하지 않는다. near-equal allowance는0으로 clamp. 실제 초과는 기존 오류 유지; 표시용 소수2자리 rounding으로 판정하지 않음. count bounds/whole validation/zero tare/outputshape/labels/units/다른41engine/registry 불변. MDN magnitude 원리 링크는 research에 기록.
- 최초singleEPS guard/901fixture/commit `556fb75f1f645b479ef97ac1351227e0db9c7c21`는0.3을 고쳤고 Pages40818199183/live1440·390 검증도 통과했으나, 마지막 독립 **1,010,000-case cents grid에서557개 compound equality 실패**를 발견했다(worst1.584EPSscale). `3×0.1+0.17=0.47`이 실제0.4700000000000001인 사례. 새 named fixture도 refinement 전 실패; **twoEPS 최종안은 동일101만 grid 실패0**. 첫 구현/배포를 최종안으로 쓰지 않는다.
- independent **13named assertions**(ceiling7/genuineexcess4/default/deterministic) + integer-scaled **93,000 decimal grid**(small/normal/large3scales) 추가. **903ordinary+93,000grid=42calculators/93,903checks PASS**, workflow46 PASS. build/syntax/static85HTML84sitemapJS7/content42calc4workflow15guide13ref/duplicate0/responsive42/42/diffcheck PASS. staticgraph84/84reachable/orphan0/maxdepth2; 전체livecrawl반복 안 함.
- authoritative generator Weight reviewedOct29/finalcache **`20261029-weight-ceiling-2`**만 갱신, 과거 Oct9 date override에서 이 target 제외. weekly-start 대비 generated public diff **tools/master-carton-weight.html의 review/cache 2줄만**. CSS/siteJS/workflowJS/본문copy/SEO/GA4/inputID-default/links/sitemap/robots/llms/CNAME/다른publicHTML/사용자footer 불변. boilerplate 정리는 이 correctness fix에 묶지 않음.
- finalasset actual localbrowser **1440/1280/1024/900/768/600/480/390 모두 재검증**: default24lb/allowance6, exact0.3lb/allowance0, combined0.47lb/allowance0, real excess(tare0.170000000001) 오류/staledetails삭제, fractional-unit 오류, Reset/default/idle/rerun 모두 PASS. overflow/escape/detectedclipping/headerH1overlap/consoleerror·warning0. 초기 desktop/mobile0.3 screenshot·390menu 및 최종390의0.47 screenshot 확인.
- 초기 sandbox loopback 연결 timeout은 같은 bundled server를 loopback-only로 외부 실행하고 HTTP200 및 정상 새 tab/viewport handle로 복구했다. browser policy/방화벽/보안 설정/프로그램 설치·환경 변경 없음; 최종 browser QA 제한 없음.
- regressions1440/390: Dimensions25.5×11.25×7.25in, Count6cartons, Cube1.51m³, CasePack294units, Label$82.40, Adhesive10.42mL, Damage1%, Pallet100% Calculate/Reset PASS. Home/Tools/DecisionGuide/AdhesiveReference layout PASS;390표 cells block/left11/width353, desktop246.1+632.9. 실제 table screenshots 확인, overflow/clipping/overlap/console0.
- managed badges **5개** HTML/href/image/count/order/footer다음위치 보존. generator exact-block guard 유지, index Git content diff0/normalized whole-page 동일. raw trim block SHA256 전후 **`1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`**. KittyLaunch→SellWithBoost→TwelveTools→Findly.tools→BoostDomainRating 순서 그대로.
- Expansion considered **No — Priority A**. latest AdhesiveGO/82exclusions+40explored와 Quality/Instruction/기존 HOLD·REJECT·NO-GO 경계 보존. 전체 exclusion 재구축/신규40family discovery 미실시, 새 NO-GO 조사 주장 없음. 기존 성장 후보 Dimensions/Count·Cube/CasePack은 이번 결함보다 우선하지 않으며 저organicvolume을 future expansion 금지 근거로 쓰지 않음.
- HIGH 변경 범위 알려진 미해결 결함 없음. MEDIUM sparseGoogle/rolling·mismatched periods/Bing기간부재/GA4겹침·QA. LOW numeric equality는 실물중량 검증·compliance·handling안전 보증이 아님. 다음 최대3: decimal-ceiling 회귀 유지/새 실패만 감사; 기간일치 existing검색 관찰; 더 높은 우선순위 없으면 broad genuinely-new discovery.
- 구현/local QA 완료. commit/push/Pages/live 결과는 다음 closing note에서 실제 확정한다.

### 2026-11-03 — 이전 Weight FIX의 미완료 배포 기록 마감

- 이전 세션은 최종 구현 **`d78f5f8ff9a90a631fb60672936b4204e3deb6f6`** push 뒤 중단됐다. Nov3에 Pages [40819537848](https://github.com/canghun13/packpreptools/actions/runs/40819537848) completed/success/hash일치 및 liveHTTPS200/selfcanonical/noindex없음/asset`20261029-weight-ceiling-2` 확인.
- actual1440/390: default24lb, combined0.47lb 동률ready, tare0.170000000001의 실제 초과는 원래 오류/staledetails빈값, Reset-idle/rerun24lb. overflow/escape/clipping/headerH1overlap/console0. Nov3 관측이며 Oct29로 소급하지 않는다. 이미 push된 유효한 구현을 보존했고 Weight 코드 재구현·광범위 수치 탐색 반복 없음. Oct29 research에 동일 closing evidence 추가.

## 2026-11-03 — Weekly Existing Upgrade: Master Carton Dimensions 입력·축별 설명

- 상세 `research/weekly-growth-review-2026-11-03.md`. 현재 supplied exact references **5개 모두 접근**: Bing Page/Keyword CSV, Coverage ZIP2, GA4 overview. GSC Performance는 사용자가 보냈다고 답했으나 추가 파일 참조가 전달되지 않았다. 재첨부만 요청, 폴더 검색/경로 추측/과거 report 대체 없음. 현재 Google click/impression/recent7/query/page는 **미제공**,0 또는 지난 주 값으로 채우지 않음.
- 시작 product checkout `repo/`, origin `https://github.com/canghun13/packpreptools.git`, main/clean. local HEAD = cached origin/main = actualremote **`d78f5f8ff9a90a631fb60672936b4204e3deb6f6`**, ahead0/behind0. actualremote 먼저 확인 후 fetch일치; pull/통합 불필요. 기존 미커밋·미푸시 없음, reset/stash/clean/덮어쓰기/설치·환경reset 없음.
- actual inventory **85HTML/84indexable/42Calculator/4Workflow/15Guide/13Reference/11hub-other(404포함)/JS7**, 전후 동일. 최신 cluster Adhesive, 기존 Quality/Instruction/Pallet pattern/mobile table/Label·Bundle/Oct1·9wholecounts/Oct15Cube/Oct23Count/Oct29Weight2EPS 보존.
- Coverage metadata상 `(1).zip` Discovered36, suffix없는 ZIP Crawled37, chart **Aug5–Oct23** 그대로. filename11/3을 데이터 기준일로 쓰지 않음.1970은 missingcrawlrecord. 이번 Performance 미제공으로 새 URL-level Performance join 없음; 수치만 보고 전체livecrawl/SEO·sitemap·link rewrite 반복 안 함.
- Bing Page **53rows/19clicks/763impressions/weightedpos5.07/CTR2.49%**, Keyword **467/19/645/5.10/CTR2.95%**, unparsed0. 이전17/712와17/603 대비 +2click/+51·42imp는 **기간미상 export차이**, 주간성장 아님. totals합산·정확한keywordvolume·query→landing단정 없음; 긴business/document식별자 재게시 안 함.
- 상위 Bing: Dimensions **8/177/4.65**(이전8/175), Count0/119/5.15(0/109), Cube3/103/4.83(2/97), CasePack0/33/5.76(0/30), Weight1/28/4.46(1/25), InternalExternalRef0/38/6.32(0/37). `master carton size calculator`3/5/2.4, `master carton dimensions`0/4/3.5, `carton count`0/19/4.58, cube calculator0/12/3. 기존개선의 효과로 click증가를 인과 해석하지 않음.
- GA4 **Oct6–Nov2**, active61/new57/engagement79.33s/events393. 이전 Oct1–28 active57/new54/53.39s/309와 겹치는28일 비교. Google first-user1/session3, Bing5/7 둘다 동일. Direct52/57(이전48/50), Findly.tools1/1(notset), ChatGPT1/1, YahooIndia1/1(referral·품질미확인). Singapore29/Ashburn1과 Weight16views/3active, Guide7/1·Reference5/1은 알려진Oct29QA와 겹치므로 rawview를 수요로 사용하지 않음. 번역0viewtitle도 새 공개URL 아님.
- baseline QA85HTML/84sitemap/JS7/content42calc4workflow15guide13ref/dup0/responsive42, calculators42/93,903/workflow46 PASS. liveHome/Dimensions/Weight/robots/sitemap HTTPS200/selfcanonical/noindex정상. normal/simulatedGooglebot Dimensions200/body동일/XRobots없음(실제Googlebot관측아님), Pages성공startHEAD일치. staticgraph84reachable/orphan0/maxdepth2. 새 harddefect 미재현.
- **Final decision: EXISTING-UPGRADE GO — Master Carton Dimensions.** 강한 반복검색 page의 실제 generic method/clearance-gap 입력설명 모호성을 개선. units/count/layout/volume 출력은 이미 있어 새 기능 누락으로 가장하지 않음. Count·Cube는 최근완료 gap을 반복개선하지 않음; CasePack33imp/0click은 더강한새gap 증거 부족.
- authoritative generator **Dimensions profile/data만**: packed axes↔columns/rows/layers 측정, per-wallclearance와n−1gap/divider/board구분, length/width/height3식과casepack확인, 25.5/11.25/7.25in·12units 독립산술 예제, internalvolume≠externalshippingcube, prototype nextaction/caution. reviewedNov3 및 이전Oct9 override에서target제외. generated public diff **tools/master-carton-dimensions.html1개**; 계산engine·JS/CSS·defaults/inputIDs/wholecountbounds/output/titleH1metaURLcanonicalOGschemaGA4/links/sitemap/robots/llms/CNAME/기타public/footer 불변.
- targetscoped contentQA는 구HTML에서8건실패를 먼저 확인하고 생성 후 PASS. 새 full-result fixture4(default/zeroallowances/singleunit-gap1000무시/asymmetriccm) 추가: **907ordinary+93,000Weightgrid=42calculators/93,907checks PASS**, workflow46. build/syntax/static/content/responsive/diffcheck PASS, unexpectedmassdiff없음.
- actual local **1440/1280/1024/900/768/600/480/390** 모두 default25.5×11.25×7.25/12units/2079.84in³, zero24×10×6, single9×6×4, cm41×31.5×5.5/6units/7103.25cm³, fractionalcolumns오류/staledetails빈값, Reset-idle/default재계산 PASS. method/예제390직접screenshot확인. overflow/escape/clipping/headerH1overlap/console0. Copy/Print는 target기존기능없음, 억지추가안함.
- regressions1440/390: Count6/Cube1.51m³/CasePack294/Label$82.40/Bundle$2.17/Adhesive10.42mL/Damage1%observeddamagerate/Pallet100%footprintutilization Calculate/Reset PASS. Home/Tools/JobTraveler/Guide/Reference layout PASS.390표 block/left11/width353, desktop246.1+632.9; 실제표screenshot확인. Traveler는layoutcontrol이며 새 Copy/Print전수감사 주장이 아님.
- 사용자관리 badge **5개** exact-block generator guard PASS, index Gitdiff0/normalizedHEAD동일, rawblockSHA256 **`1205454b420a7a14b16f66a984bf5217af327b33f68fb9e30ebd48824198ed68`**. HTML/href/image/count/order/footer다음위치 그대로 KittyLaunch→SellWithBoost→TwelveTools→Findly.tools→BoostDomainRating.
- Expansion considered **No — higher-ROI Priority B**. 최신 cluster/경계기록 확인만; 전체exclusion재구축·40신규family탐색·새SERP score/NO-GO판정 없음. 기존82underlyingproblems+40explored/GOHOLDREJECTNO-GO 경계 보존. 저organic/staleCoverage로 future expansion 금지하지 않음.
- HIGH 변경범위 알려진미해결결함없음. MEDIUM GSCPerformance참조부재/Bing기간미상/Coverage지연/겹친GA4와QA. LOW 단순internaldimension계획은fit/strength/stability/handling안전·certification보증 아님. 다음3: currentPerformance참조오면기간일치분석; Dimensions검색·입력질문관찰/최근결과보존; 높은ROIexisting없으면전체exclusion재구축후broad신규탐색.
- 구현/local QA 완료. 새 commit/push/Pages/actual live 결과는 다음 closing note에서 확정한다.

### 2026-11-03 — Dimensions Git / Pages / production closing note

- implementation **`66b565e73dc381d866009a04723d977989ebbd3c`** — `Clarify master carton dimension inputs and axis calculations`;7files(공개HTML1/generator/QA/fixture/이번research/이전Weightclosingresearch/handover). Main push 성공 직후 local=origin/main=actualremote,0/0,clean 확인.
- Pages [41597018220](https://github.com/canghun13/packpreptools/actions/runs/41597018220) **completed/success**, 구현hash일치. actual target HTTPSapex200/selfcanonical/noindex없음/reviewedNov3/새3축 method 반영.
- actual production **1440/390** default25.5×11.25×7.25in/12units/2079.84in³, zero24×10×6, single9×6×4, cm41×31.5×5.5/6units/7103.25cm³, fractionalcolumns namederror·staledetails빈값, Reset-idle/rerun기본결과 모두 PASS. overflow/escape/clipping/headerH1overlap/consoleerror·warning0.390menu expandedtrue/overflow0 후닫음. desktop/mobile 새본문 screenshot 확인·외부저장. target Copy/Print기존전용기능없음.
- liveHomepage200/managedanchors5·images5/normalized전체block localexact일치/footer직후순서유지. 이마감은docs만변경하며공개code추가변경없음. 최종문서commit/마지막Pages/세hash·clean은최종보고에서실측확정한다. 다음세션은이closingcommit부터시작, Dimensions 실제구현66b565e·Weight실제구현d78f5f8 기준. GSCPerformance추가참조는여전히전달되지않아이번Google수치를만들지않음.

## 2026-11-06 — 신규 workflow GO: Flexible Packaging Film & Seal Test Data

- 상세 탐색·SERP·경쟁 비교: `research/workflow-cluster-discovery-2026-11-06.md`. 시작 `main` clean, ahead/behind 0/0, local HEAD = `origin/main` = GitHub actual main `39d2f7e3926584cea85b3398e7cd5cc012fee009`. 현재 checkout의 미커밋·미푸시·stash·alternate worktree 없음; 다른 PC의 상태는 추정하지 않았다. 설치·설정 변경·reset·덮어쓰기 없음.
- Quality, Pack Instruction, Adhesive 완료 클러스터와 이전 NO-GO/HOLD 기록을 보존했다. 44개 신규 underlying problem을 탐색했다. 기존 ink/anilox/roll, seal-setting, receiving, liquid containment, cold-chain packout 후보는 중복 집계하지 않았다. Barrier/Leak/Board/Transit/Closure 대안과 비교하고 최종 Tool 4개의 의도를 개별 검증했다. 검색량이나 신규 클릭은 확인하지 않았으며, 측정값을 직접 정리하려는 롱테일 기회로 GO했다.
- 공개 URL 5개: `/film-testing.html` + `/tools/film-coefficient-of-friction.html` (정·동 마찰 계수), `/tools/film-tensile-strength.html` (peak MPa 및 파단 신율), `/tools/film-dart-impact.html` (fixed-step 순서 검증, 탐색적 50% 실패 질량 및 질량별 tally), `/tools/flexible-package-seal-strength.html` (폭 정규화 및 입력한 검토 기준 미만 시편). 인증, 안전·성능 보장, 장비 제어, 출하 승인 판단은 하지 않는다.
- 원본 `scripts/film-test-content.js`, `scripts/film-test-pages.js`, `scripts/generate-site.js`; 전용 로직 `assets/film-tests.js`. Tools 목록에서 각 Tool과 허브 직접 연결, canonical/JSON-LD/sitemap/llms 추가. 공개 diff는 5개 새 HTML, Tools 목록, sitemap/llms, 전용 JS만. 기존 CSS/Calculator/Workflow/Guide/Reference/homepage/robots/공통 footer 변경 없음.
- Build/QA PASS: 90 HTML/89 sitemap/11 JS, 42 계산기·4 기록 Tool·4 Film Tool·15 Guide·13 Reference, 중복 문장/문단 0, scoped responsive table 42/42, 기존 계산 93,907·기록 46·새 Film 30 checks. 실제 로컬 390/1440: 신규 네 Tool 예제·개별 결과·입력 변경에 따른 이전 결과 제거·오류·Reset/재실행 PASS; horizontal overflow/escape/감지된 clipping/header–H1 겹침/console error·warning 0. 기본 예제 COF 0.3059/0.2039, tensile 40 MPa/40%, dart 105 g, seal 6 N/15 mm 및 1/3 검토 기준 미만.
- 390/1440 회귀 확인: 홈페이지, Tools, 새 hub(직접 Tool 링크 4개), Master Carton Dimensions 기본 25.5 × 11.25 × 7.25 in, Trial Decision guide(390 카드/1440 2열), Hot-Melt Reference 모두 정상. 사용자 관리 배지 5개 HTML/href/image/개수/순서/footer 직후 위치 그대로. 로컬 post-footer normalized SHA-256 `d8d3f76a3cf30bda883237d3e48bf55d767c8a41dc7a8741ddc3325190a8326f`; 시작 Git 내용과 exact 일치.
- 다음 운영 체크: 각 신규 URL의 발견·색인 여부와 노출을 확인하고, 비교 가능한 기간과 실제 검색 쿼리가 쌓이면 도구별 성과를 판단한다. 근접 시험 이름만으로 페이지를 더 만들지 않는다.

### 2026-11-06 — Film & Seal Git / Pages / production closing note

- 구현 `77041afaa8281440d31139aabd6824a3a10f86dd` — `Launch flexible packaging film and seal test tools` (17 files). Push 성공 직후 local HEAD = `origin/main` = actual remote main, ahead/behind 0/0, `main` clean 확인.
- GitHub Pages [42184959490](https://github.com/canghun13/packpreptools/actions/runs/42184959490) 해당 구현 SHA로 completed/success; build/deploy/report-build-status 전부 success. 운영 신규 5개 URL HTTPS 200, self-canonical, noindex 없음, 실제 sitemap 89 URLs에 모두 포함.
- 운영 브라우저 390/1440 모두 COF 0.3059/0.2039, tensile 40 MPa, dart 105 g, seal 6 N/15 mm. 개별 결과, 입력 변경, 오류, Reset, 재계산 통과. 가로 넘침/escape/감지된 clipping/header–H1 겹침/콘솔 오류·경고 0. 390에서 대표 기존 페이지도 회귀 확인. 사용자 관리 배지 5개 운영 post-footer HTML이 로컬 원본과 줄바꿈 정규화 후 exact 일치.
- 이 마감은 문서만 갱신한다. 다음 세션은 최신 main부터 이어가되, 실제 클러스터 구현은 위 SHA를 기준으로 한다.

## 2026-11-10 — Weekly FIX: Pallet Height 소수 동률 경계

- 상세 원장 `research/weekly-growth-review-2026-11-10.md`. 현재 첨부6개 exact references 모두 읽고 ZIP CSV/metadata/기간 확인. 보고서는 근거, pasted weekly request는 지시로 구분. 폴더 검색/과거 report 대체/설치·환경 재설정 없음.
- 시작 `main` clean, local HEAD = cached origin/main = actual remote main **`92bf626bcb912b554e119cbd1abf66f40ccc86f4`**, ahead/behind0/0. actual remote 확인 후 fetch일치; pull/통합 불필요, 미커밋·미푸시 작업 없음. 다른 PC 상태를 추정·재구성하지 않고 reset/stash/clean/덮어쓰기 없음.
- 실제 inventory **90HTML/89indexable/42Calculator/4InstructionRecord/4FilmTest/15Guide/13Reference/12hub-other(404포함)/11JS**. 최근 cluster Nov6 Film & Seal, latest Existing Upgrade Nov3 Dimensions 및 기존 Quality/Instruction/Adhesive·모바일표·기존 계산 개선 보존.
- GSC Web/text-based last3months **Aug8–Nov7: 0click/163impressions/weightedpos74.15**; country/device도0/163. URL합계0/182와query0/111은 다른 집계로 합산하지 않음. 같은 export 인접7일 **Nov1–7 0/14 vs Oct25–31 0/5**. 직전Nov3 committed원장은 Performance미제공이므로 Google WoW를 만들지 않음. Oct29의7click(Jul30–Aug5)은 현재window밖이며 신규장애로해석하지 않음.
- Coverage metadata상 (1)zip Discovered36/다른zip Crawled37, chart **Aug14–Nov6**. 36/37불변; historicalPerformance URLjoin0/36과13/37. 1970은missingcrawlrecord. 신규Film URL은Google/Bing/Coverage에없으나 launch시점·지연때문에 차단으로단정안함.
- Bing Page **54rows/21click/838imp/weightedpos5.14/CTR2.51%**, Keyword **512/21/708/5.17/2.97%**, unparsed0. 직전19/763와19/645대비+2click/+75·63imp는 기간미상export차이이며 WoW성장아님. Dimensions8/183/4.73, Count0/138/5.33, Cube3/115/4.79, CasePack0/37/5.76, Weight2/33/4.61, PalletHeight0/21/5.57. `carton count`0/20/4.5, `carton cube calculator`0/16/3.19, `pallet height checker`0/5/5.2. query→page단정없음.
- GA4 **Oct13–Nov9** active84/new81/engagement62.77s/events548. Googleorganic session1/firstuser row없음, Bing5firstuser/7sessions; Yahooorganic1/1, YahooIndiareferral2/2, Findly1/1(notset). Direct75/85, Singapore30/Ashburn16 및 Film4–6views/2active는 Nov3·6QA와 겹침. active61→84나 새Film조회로 수요·성장효과 주장안함.
- liveHome/CasePack/PalletHeight/FilmDart/robots/sitemap HTTPSapex200/selfcanonical/noindex없음, normal/simulatedGooglebot PalletHeight body동일200(실제Googlebot관측아님). 시작Pages42185329290success/hash일치. staticgraph89/89reachable/orphan0/maxdepth2. Coverage때문에 전수livecrawl/SEOrewrite 반복없음.
- **Final decision: FIX — technical defect corrected.** 실제운영390과Node에서 **5+10.1×7+1.4=77.1in**을 strict `total > max`가 잘못거부. 내부77.10000000000001,차이1.4210854715202004e-14. 새fixture수정전실패입증. 기존Weight수정과별개로미수정PalletHeight결함.
- `palletHeight()`에만 **3×EPSILON×max(total,max)** 비교잡음상한, 미세음수remaining0clamp. oneproduct+twosums 표현오차만대상이며 physicalclearance·운영허용오차아님. 실제1e-12초과는기존오류유지; 표시소수2자리반올림으로판정하지않음. 다른41engine·countregistry·defaults·bounds·출력shape/labels 불변.
- generator targetreviewNov10/cache`20261110-height-ceiling`, 과거Oct9reviewoverride에서target제외. generatedpublicdiff **tools/pallet-height.html review/cache2줄만**. CSS/site/workflow/FilmJS/본문/SEO/GA4/links/sitemap/robots/llms/다른HTML/footer 불변.
- 신규23named+65,280integer-oracle equality/clearance/genuineexcess checks. 총 **42calculators/159,210checks**(930ordinary+93,000Weight+65,280Height), workflow46/Film30 PASS. build/static90HTML89sitemap11JS/content/responsive42/42/diffcheck PASS. 실제로컬 **1440/1280/1024/900/768/600/480/390** default68in/4remaining,동률77.1in/0,metric0.47cm/0,실제초과오류/staledetails삭제,fractionallayer오류,Reset-idle/재실행 PASS; overflow/escape/clipping/headerH1overlap/console0.
- 회귀1440/390 기존7Calculator Calculate/Reset,4Film analyze,Home/Tools/Traveler/Guide/Reference정상. TrialGuide390block/left11/width353,1440two-column그대로. usermanagedbadge5 exactgeneratorguardPASS/homeGitdiff0; 배포후원문비교는closing에기록.
- Expansion considered **No — Priority A**. Nov6 44family와기존경계보존, 이번에전체exclusion재작성/40신규탐색/새SERP점수/신규NO-GO판정안함. 저organic만으로futureexpansion금지하지않음.
- 다음최대3: decimalheight회귀/실물높이검증, 기간일치기존carton검색관찰, Nov6Film발견·노출관찰(QA조회제외). 구현commit/Pages/live검증은관측후closing에기록한다.

### 2026-11-10 — Pallet Height Git / Pages / production closing

- 구현 **`ec7be55ae1137e81c7e01dc6fd26c7f2414f0ace`** — `Fix decimal equality at the pallet height ceiling`,6files. Main push성공, 직후 local=origin/main=actualremote/ahead-behind0/0/main/clean확인.
- Pages [42732353822](https://github.com/canghun13/packpreptools/actions/runs/42732353822) completed/success/hash일치. 운영target/newscript200/selfcanonical/reviewNov10/`20261110-height-ceiling`/actual3EPScomparison확인. 최초브라우저는옛HTML을재사용했으나 normalreload로새asset·날짜확인후재검증; code재수정·보안/캐시설정변경없음.
- actualproduction1440/390 default68in/4, 동률77.1in/0,metric0.47cm/0,실제1e-12초과오류/staledetails삭제,소수layer오류,Reset-idle/기본값/재실행PASS. 실제screenshot확인·모바일외부저장,390menuopen-close정상. overflow/escape/clipping/headerH1overlap/consoleerror-warning0.
- 운영390기존7계산·4Film·Home/Tools/Traveler/Guide/Reference회귀PASS. managedbadge5원문/링크/이미지/순서/footer직후위치exact보존(normalizedSHA256 `d8d3f76a3cf30bda883237d3e48bf55d767c8a41dc7a8741ddc3325190a8326f`). preview서버/tab종료. 이closing은docs만변경; 다음세션은최신main부터,실제구현위SHA기준.

## 2026-11-18 — Weekly Existing Upgrade: Master Carton Weight 계수·tare·상한 설명

- 상세 `research/weekly-growth-review-2026-11-18.md`. 현재 supplied exact references6개 모두 읽음: GSC Performance, CoverageZIP2, BingPage/Keyword, GA4overview. 보고서 셀은 증거, pasted weekly request는 지시로 구분. Downloads검색/과거raw대체/설치/환경reset 없음.
- 시작 existing product checkout `repo/`, origin `https://github.com/canghun13/packpreptools.git`, main/clean. local HEAD = cachedorigin/main = actualremote **`b797e740942a5381f40614f15b61287e5c99fb36`**, ahead0/behind0. actualremote 먼저 확인후fetch일치; commit전재확인도동일. pull/통합 불필요, 시작미커밋·미푸시없음, reset/stash/clean/덮어쓰기없음. 다른PC에만있을수있는작업을추정복원하지않음.
- inventory **90HTML/89indexable/42Calculator/4record/4Film/15Guide/13Reference/12hub-other(404포함)/JS11** 불변. Nov6Filmcluster/Nov10Heightfix/Nov3Dimensions/Quality·Instructions·Adhesive·모바일표·기존개선과GO/HOLD/NO-GO경계보존. latestbroad44family원장유지.
- GSC **Aug16–Nov15** Web/text-based last3months **0click/154imp/weightedpos78.23**; country/device0/154. page합계0/161,query0/110은다른집계이며합산금지. 인접7일 **Nov9–15 0/6 vs Nov2–8 0/12**. 직전Aug8–Nov7의0/163과rolling시작8일이동,−9를주간하락으로단정안함. 새8일Nov8–15는0/6,Google신규click없음.
- Coverage metadata (1)Discovered41/다른ZIPCrawled37, chart **Aug21–Nov13**. 이전36/37대비Discovered+5,실제Filmhub+4tool모두포함,1970은missingrecord. FilmCrawled/Performance/Bingpagerow없음. positivePerformancejoin0/41과6/37,이전13/37감소는다른rollingwindow이므로7개신규deindex단정안함. 전수livecrawl/SEOrewrite반복안함.
- BingPage **55rows/21click/924imp/5.23/CTR2.27%**, Keyword **569/21/783/5.19/2.68%**, unparsed0. 이전21/838,21/708대비+86/+75imp·click동일은기간미상export차이. Dimensions5/172/5.06(이전8/183),Count0/161,Cube4/132,CasePack0/42,Weight **2/41/4.80**(2/33),PalletHeight0/21. query`master carton weight`0/6/2.83,calculator1/1/1,lbs1/1/1은독립관측이며pagejoin단정없음. 긴businessidentifier재게시안함.
- GA4 **Oct21–Nov17** active126/new123/engagement43.29s/events743(이전84/81/62.77/548). Googleorganic1session/firstuserrow없음(0아님),Bing5/7,Direct114/129(75/85),Singapore20/Ashburn19. YahooIndia2/2,Findly1/1notset,BoostDomainRating1/1notset,DDG1/1,TwelveTools1/1directory,Yahoo1/1. 겹치는28일·Nov10QA·Direct집중때문에growth인과주장없음. Film7–10views/tool도검색수요아님. keyeventdata없음.
- baseline모든QA통과,새harddefect미재현. liveHome/Weight/Height/Filmhub/robots/sitemapHTTPSapex200/selfcanonical/noindex없음. normal/simulatedGooglebotWeight200/body동일(실제Googlebot관측아님). startPages42732749715success/HEAD일치. staticgraph89reachable/orphan0/maxdepth2.
- **Final decision: EXISTING-UPGRADE GO — Master Carton Weight.** 반복검색과실제`Weigh maximum planned weight`오안내,manifestgenericmethod,finishedunit↔outertare경계모호성개선. Oct29수치fix재작업아님. Dimensions·Count·Cube는완료gap반복안함,CasePack42imp/0click보다Weight실제문제우선.
- authoritative`generate-site.js`Weightprofile/data만: each/retail/innercountinglevel,lb변환책임,포장중복계상금지,documentedceiling,Productweight≠bareproductnet,estimatedgross≠DIM/billable,zeroallowance/실물검증. 독립산술12×1.8=21.6,+2.4=24,30−24=6lb. reviewedNov18. generatedpublicdiff **tools/master-carton-weight.html1개**. engine/fieldID/default/bound/outputlabelshape/CSS/site·workflow·FilmJS/SEO/URL/links/sitemap/robots/llms/footer불변,cache`20261029-weight-ceiling-2`보존.
- targetcopyguard기존HTML에서10fail입증후build통과. independentfulloutputfixture3추가,기존Weight93000/Height65280grid유지. build/test/static90HTML89sitemapJS11/content42calc4record4Film15Guide13Reference/dup0/responsive42/42/diffcheckPASS. **42calculators159,213checks/workflow46/Film30** PASS.
- actual local **1440/1280/1024/900/768/600/480/390** height900:default24lb/6,retail16.25/3.75,inner12.5/0,decimal0.47/0,actualexcess오류/staledetails삭제,fractional·blankcount오류,Resetidle/default/재실행PASS. overflow/escape/detectedclipping/headerH1overlap0,consoleerror/warning0. 모바일inputcard/desktop2열screenshot직접확인,menuopen-close정상.
- regressions1440/390기존7CalculatorCalculate/Reset,Home/Tools/TrialGuide/HotMeltReference PASS. TrialGuide390cellblock/left11/width353보존. 사용자badge **5개** homepageGitcontentnormalizedexact동일/HTML·href·image·순서·footer직후위치보존,normalizedtrimblockSHA256 `d8d3f76a3cf30bda883237d3e48bf55d767c8a41dc7a8741ddc3325190a8326f`. generatorguardPASS.
- Expansion considered **No — Priority B**. 새40family탐색/SERPscore/clusterGO·NO-GO주장없음,loworganic만으로향후공격적확장금지안함. HIGH변경범위미해결재현결함없음/MEDIUMsparseGoogle·Bing기간미상·GA4QA/LOW계산은실물검증대체아님. 다음최대3:Weight설명·ceiling회귀보존,기간일치기존검색관찰,Film발견→검색관찰및higherpriority없을때신규broad탐색. 구현commit/Pages/live는관측후closing기록.

### 2026-11-18 — Weight guidance Git / Pages / production closing

- 구현 **`8c5e069795900c6cf1f19c9c4c08df008f09e723`**,6files. origin/main정상push,직후local=origin/main=actualremote/ahead-behind0/0/main/clean확인.
- Pages [44242355353](https://github.com/canghun13/packpreptools/actions/runs/44242355353) completed/success/구현SHA일치. 운영target200/selfcanonical/noindex·XRobots없음,전체HTMLgenerated와CRLF정규화후exact동일,reviewNov18/cache기존key보존확인.
- actualproduction1440/390 target7cases·Resetidle/default/rerun·새copy/옛오안내제거PASS. overflow/escape/detectedclipping/headerH1overlap0,consoleerror/warning0. 운영390기존7Calculator/Home/Tools/TrialGuide/HotMeltReference/menuopen-closePASS. screenshot직접확인했으나영구저장은현재readonlyfilesystem의EPERM으로거부됨;저장/최종이미지첨부나권한우회를주장하지않음. 브라우저QA관측은완료.
- 운영homepagebadge5HTML/href/image/order/footer직후위치normalizedexact보존,위SHA동일. viewportreset/ownedtab종료/loopbackserver종료. 이closing은docs만변경,최종closingSHA/Pages/세hash/clean은최종보고에서실측. 다음은최신main부터이어가되실제기능변경기준은구현SHA.

## 2026-11-30 — Weekly Existing Upgrade: Carton Cube 소량 표시

- 상세 `research/weekly-growth-review-2026-11-30.md`. 이번 첨부 6개(GSC Performance/Coverage2종, Bing Page/Keyword, GA4 overview) 모두 사용; 보고서 셀은 증거만. 시작 main/clean, local HEAD = origin/main = actual remote main `a61e386da9cceda52914efdd18d36acef3051bdc`, actual remote 확인 후 fetch, ahead/behind 0/0, pull/덮어쓰기/설치 없음. 시작 Pages 44242813502 성공 일치.
- 실제 inventory 90 HTML / 89 indexable / 42 계산기 / 4 기록 / 4 Film / 15 Guide / 13 Reference / 12 hub-other / 11 JS 유지. 최근 cluster Nov6 Film & Seal, 이전 개선 Nov18 Weight. Nov6 44family 및 이전 exclusion/HOLD/NO-GO 경계 유지.
- GSC Aug29–Nov28 Web 0click/154imp/pos76.81, 최근 Nov22–28 0/13 vs Nov15–21 0/9. 이전 154는 다른 rolling 기간. Coverage Sep4–Nov27 Discovered41/Crawled37 불변, Film 5URL 전부 Discovered, 1970 missing record; Performance join 0/41 및 5/37, 차단·deindex 단정 없음.
- Bing 기간 미표기 Page59/20click/1,079imp/5.31, Keyword658/20/887/5.27, unparsed0. 이전 21/924와 21/783은 다른 snapshot. Count0/203·Dimensions3/152·Cube6/146·CasePack0/50·Weight2/47. Cube query 1/21/3.57, cm 변형 1/1/1; query→page 조인 아님. GA4 Nov2–29 active262/new261/15.29s/events1208; Direct252/268, Bing4/5, Google row 없음, Singapore50/Ashburn19, 겹치는 기간과 QA 때문에 성장 인과 없음.
- 운영 대표 HTTPS200/selfcanonical/noindex·XRobots 없음, Cube normal/simulatedGooglebot 동일, graph89 도달/orphan0/maxdepth2. 사이트 차원의 기술 수정 불필요.
- **EXISTING-UPGRADE GO — Carton Cube.** 기존 Math는 유지. 10×5×5 cm 한 상자의 주요 출력 0m³ 재현, 새 fixture 수정 전 실패. 기존 표시 반올림이 양수를 0으로 만들 때만 최대 유효숫자 3자리. 정상 출력/경계/단위/입력/다른 엔진 유지. Oct15 변환 개선 재작업 아님. Generator와 Cube HTML만 날짜/설명/cache `20261130-cube-small-volume` 갱신. 신규 Tool/Cluster 0. 이번 Priority B이므로 broad discovery나 새 NO-GO 없음.
- build/diff/static/content/responsive PASS, 42 calculators 159218 checks / workflow46 / Film30. local 실제 1440/1280/1024/900/768/600/480/390에서 기본/소량/경계/오류/Reset PASS; overflow·잘림·헤더 겹침·콘솔 오류0. 모바일 기존4계산/홈/Tools/Guide/Reference 회귀 PASS. 사용자 배지5 원문·링크·이미지·순서·footer 위치 normalized exact, SHA256 `d8d3f76a3cf30bda883237d3e48bf55d767c8a41dc7a8741ddc3325190a8326f`.
- 다음: Cube 실사용 결과·기간일치 검색 관찰, Film 발견→노출 관찰, 우선 이슈 없을 때 신규 broad discovery 재개. 구현·Pages·실운영 확인은 closing에 실측 기록.

### 2026-11-30 — Cube deployment closing

- 구현 `36f12f6f61ba9928ac441f3fc48ef2a0e8e33af1` 정상 push, origin/main/actual remote/local 일치·clean. Pages [46382025545](https://github.com/canghun13/packpreptools/actions/runs/46382025545) 성공/구현 SHA 일치.
- 실제 운영 1440/390에서 소량·기본·경계·오류 6개 및 Reset/재실행 PASS, 모바일 메뉴 정상, 측정 넘침/잘림/겹침과 콘솔 오류/경고 0. 운영 390px 스크린샷 저장소 외부 저장. Production HTML/버전 JS HTTPS200 및 로컬과 line-ending-normalized exact; 홈페이지 사용자 배지 5개 운영 원문 일치.
- 이 closing은 문서만 변경. 다음 세션은 최신 main에서 시작, 기능 변경 기준은 위 구현 SHA. 최종 문서 SHA와 Pages는 최종 보고에서 실측.

## 2026-12-08 — Weekly FIX: pallet footprint 정확한 소수 경계

- 상세 `research/weekly-growth-review-2026-12-08.md`. 현 세션 첨부 6개 전부 읽음. 시작 main/clean, local HEAD = origin/main = actual remote main `4c00961c8d2391fd8e1241ad80ea8d3f2fce3a26`, 실제 ref 확인 후 fetch, ahead/behind 0/0, pull/설치/덮어쓰기 없음. 첫 Pages 46382448926 성공/SHA 일치. 90 HTML/89 indexable/42 계산/4 기록/4 Film/15 Guide/13 Ref/12 기타/11 JS 유지.
- GSC 9/7–12/6 0click/133imp/78.53. 동일 export 11/30–12/6 0/3 vs 11/23–29 0/11. 이전 154는 다른 rolling window. Coverage 9/14–12/4 Discovered41 그대로, Crawled37→46, 최종 crawl 최고 날짜는 9/28. Film 5URL 전부 Discovered 그대로, Performance page row는 Home만. 숫자만으로 새 deindex·장애 단정 없음.
- Bing 기간 미표기 Page62/18/1123/5.37, Keyword681/18/919/5.33, 미파싱 0. Count0/218, Dimensions2/150, Cube5/145, Weight2/52, CasePack0/52, CasesPerPallet0/30. GA4 11/10–12/7 활성304/신규303/5.63s/1,194events; Direct296/308, Bing4/5, Google 행 없음. 날짜 불일치/Direct/QA로 성장 인과 없음.
- 대표 live HTTPS200/selfcanonical/noindex·XRobots 없음, HTTP301, robots Allow, 정상·모의 Googlebot Cases 동일, graph89/orphan0/depth2. site-side indexing 결함 증거 없음.
- **FIX — technical defect corrected.** 실제 운영 390에서 79.8×80 / 26.6×40 cm 6개가 이진 부동소수점 내림 때문에 4, Utilization도 잘못된 reference. 47.4×39.2 / 15.8×19.6 6개는 정확 면적 일치인데 잘못 과면적으로 거부. 검증된 Number의 소수 표현을 공통 BigInt 스케일로 변환해 그리드·면적 비교와 표시 반올림에 사용. 실제 초과·기존 정수 검증·기본값/출력/단위 유지. 혼합 배치나 물리 승인 아님. HTML 2개 검토일/캐시 `20261208-pallet-decimal-grid`만 변경, 나머지 HTML/전역 CSS/SEO/sitemap 불변.
- RED fixture 입증, 신규 21개 named + 5,760 integer-oracle 경계, 자동 42엔진/164999 checks, Workflow46, Film30, build/static/content/responsive/diff PASS. local 1440/1280/1024/900/768/600/480/390에서 각 도구 6개 및 Reset/재실행 PASS; 콘솔 오류·감지 넘침/잘림/겹침 0. 대표 계산기5/홈/Tools/Guide/Ref 390 회귀 PASS. 관리 배지5 normalized exact, SHA256 `d8d3f76a3cf30bda883237d3e48bf55d767c8a41dc7a8741ddc3325190a8326f`.
- 신규 확장 미실시(Priority A), 새 NO-GO 아님. 최신 클러스터 Nov6 Film & Seal, 이전 Existing Upgrade Nov30 Cube, Nov6 44-family 및 이전 exclusion/HOLD/NO-GO 기록 유지. 다음: 팔레트 경계 회귀, 일치기간 검색 및 Film crawl→노출, 우선 결함 없을 때 broad discovery. 배포/운영 검증 실측은 closing에 기록.

### 2026-12-08 — Pallet footprint deployment closing

- 구현 `0e206e1212eb5cd9a32d02b30d4b477a5dd3357e` 정상 push, local/tracking/actual remote 일치, clean 0/0. [Pages 48011203699](https://github.com/canghun13/packpreptools/actions/runs/48011203699) completed/success SHA 일치.
- 운영 실제 1440/390 양쪽 도구 6개 및 Reset/default 정상, 최초 옛 HTML 캐시는 정상 새로고침 후 새 버전으로 재검증. 운영 390 기존 5계산/4레이아웃/메뉴 PASS, 측정 오류·콘솔 오류/경고 0. 운영 모바일 screenshot 저장소 외부 저장, HTML2·versioned JS normalized exact, 배지5 동일 순서·원문. 임시 viewport/tab/loopback 정리.
- 이 closing은 문서만 변경. 최종 문서 SHA와 Pages 및 세 ref/clean 상태는 최종 보고에서 실측. 기능 구현 기준 위 SHA.

## 2026-12-22 — Claude 인수, 내부 문서 비공개 처리

- 작업 주체가 Codex에서 Claude(claude.ai 채팅)로 바뀌었다. 시작 main `a21d276`, clean. `npm test` 전부 PASS, 생성기 재실행 결과가 커밋된 HTML과 동일함을 확인.
- 인수 감사 결과: 기술 결함(링크·canonical·sitemap·모바일 390/1440·기본값 계산)은 0. 문제는 (1) handover.md·research·scripts·package.json이 실제 도메인에서 열림(예: /handover.md, robots 전체 허용), (2) 도구 34~38쪽에 템플릿 문구 반복("Validate the … manifest", "Next action: After:", "… estimate only: verify the …", "surface named here"), (3) Reference 12쪽 공통 문단 문법 오류, Guide 15쪽 동일 H2 골격, 비용 절감 Guide 2개 의도 중복.
- 이번 변경: `_config.yml` 추가(Jekyll exclude), `scripts/qa.js`에 exclude 검사 추가, §2·§3·§13 요약을 실제 상태로 갱신. HTML·CSS·JS·sitemap 변경 없음.
- 다음: 템플릿 문구 전체 정리 → Reference/Guide 정리 → AdSense 심사 대비(Privacy 광고 쿠키 고지, About/Contact 보강).

## 2026-12-22 — 도구 페이지 템플릿 문구 전체 정리

- 생성기 기본 경로(`calculatorPage`)의 템플릿 문구를 고쳤다. 개별 `methodSteps`·`nextAction`·`caution`·`fieldAdvice`가 있는 페이지는 그대로다.
  - "Validate the … manifest / Calculate … / Review the … breakdown" 3단계 목록 → 공식 아래 한 문장(전체 정밀도 유지, 표시값만 반올림)
  - "Next action: After: …" → 개별 nextAction이 없으면 생략(같은 문장이 Related workflow에 이미 있음)
  - "<Tool> estimate only: verify the <Tool> …" → "Planning estimate only: confirm the result with a real test pack before you buy, price, or ship."
  - 길이 입력 설명 "…surface named here…" → "Enter … in the selected unit. Use a measured value where you can, and keep every length field in the same unit."
- `scripts/qa.js`: 6쪽에만 있던 금지 규칙을 모든 tools/ 페이지로 확대.
- 결과: 해당 문구 0쪽(이전 34~38쪽). 변경 HTML 36개, 계산·JS·CSS·URL·sitemap 불변. `npm test` 전부 PASS, 로컬 390/1440 전 90쪽 렌더·기본값 계산 이상 0.

## 2026-12-22 — Guide·Reference 템플릿 채움 문단 제거, 비용 Guide 역할 분리

- Guide 14쪽(sectionNotes 없는 기본 경로): 각 섹션 뒤 "In <Guide>, document the <heading> choice…" 문장, "Close <Guide> only after…" 문장, 제목만 바꿔 끼운 "Evidence, ownership, and review triggers" 섹션(+목차 링크) 제거. "<Guide> planning note: validate the <Guide> method…" → "Test first: try this method on your real product before you adopt it." 개별 sectionNotes/evidence가 있는 Guide는 그대로.
- Reference 12쪽(maintenance 없는 기본 경로): 문법이 깨진 "Record structure and maintenance" 섹션(+목차 링크) 제거, reference note를 짧은 "Check the source" 문구로 교체. Master Carton Terms는 개별 문단 유지.
- `scripts/qa.js`: Guide 필수 섹션에서 evidence, Reference 필수 섹션에서 maintenance 제외.
- 비용 Guide 2개는 URL 유지, 도입 문단으로 역할 분리 + 상호 링크: How to Reduce = 팩 방식 1개의 주문당 원가 분해 / Checklist = 전체 SKU·자재 정기 점검.
- 결과: 위 채움 문구 0쪽. 단어 수 경고(QA 경고일 뿐 실패 아님)가 Guide 13쪽(386–544단어), Reference 9쪽(369–417단어)에 생겼다. 채움 대신 실제 내용(실측 예시, 수치 표)을 더해 보강하는 것이 다음 콘텐츠 작업 후보다.
- `npm test` 전부 PASS, 로컬 390/1440 전 90쪽 이상 0.

## 2026-12-22 — AdSense 심사 대비: Privacy·About·Contact

- Privacy: Advertising 섹션 추가(Google 등 제3자 쿠키로 이전 방문 기반 광고, Google Ads Settings·aboutads.info 거부 링크, Google partner-sites 정책 링크, EEA·UK·스위스 동의 요청), Cookies에 광고 포함, Children 항목 추가, 시행일 2026-12-22. AdSense 프로그램 정책의 개인정보처리방침 필수 고지를 충족하도록 작성.
- About: 제공 범위(계산기·기록 도구·Guide·Reference), 계산 검증 방식(공식·예시·가정 공개, 독립 계산 사례로 테스트, 변하는 값은 사용자 입력), 하지 않는 일, 독립 운영·제휴 없음, 정정 절차, 광고가 결과에 영향 없음.
- Contact: 처리 절차(공식·테스트 사례로 확인 후 수정, 검토일 갱신)와 제안 환영 문구 추가.
- 생성기 `basicPage`가 페이지별 `reviewed`를 사용하도록 변경(세 페이지 2026-12-22).
- 아직 하지 않은 것(승인 후 사용자/다음 세션): AdSense 코드 삽입과 `ads.txt`는 실제 게시자 ID(pub-…)를 받은 뒤 추가. EEA·UK 트래픽용 동의 메시지는 AdSense 화면의 "개인정보 보호 및 메시지"에서 Google 인증 CMP를 켜는 방식이 가장 간단하다.

## 2026-12-22 — 배포 확인과 다음 작업

- 오늘 커밋 4개(`9f7edf2` 내부 문서 비공개, `9b00aa5` 도구 템플릿 문구, `0b180ed` Guide·Reference 채움 문단, `5077cb6` Privacy·About·Contact) 모두 GitHub Pages 배포 성공.
- 실제 사이트 확인: /handover.md, /research/*.md → 404. box-size 공식 아래 새 문장, Validate·Next action 문구 없음. void-fill Guide에 Evidence 섹션 없음, Test first 문구. Privacy 시행일 2026-12-22와 Advertising 섹션. 홈페이지 배지 5개 순서 그대로.
- 다음 후보(우선순위 순): (1) 단어 수 경고가 뜬 Guide 13쪽·Reference 9쪽에 실제 예시·수치 표 보강, (2) 단위가 cm여도 입력칸 옆 표시가 "in / cm"로 고정된 문제, (3) 홈페이지 CSS 캐시 키(20260802-quality)가 다른 페이지와 다른 점 정리, (4) AdSense 승인 후 광고 코드와 ads.txt 추가.

## 2026-12-22 — 주간 리뷰(앞당김): Google 색인 현황, 신규 계산기 2개, lastmod

- 상세 원장 `research/weekly-growth-review-2026-12-22.md`. 근거는 사용자가 준 GSC 성과·색인 2종, GA4 개요(11/24–12/21), Bing 페이지·키워드 보고서뿐.
- **핵심 사실:** GSC 노출 201회는 전부 홈페이지에서 나옴(클릭 0, 평균 순위 69). 색인 안 됨 = 크롤링됨 46 + 발견됨 41 = 87개 / 색인 대상 89개. 사실상 Google 색인은 홈페이지뿐. 크롤링 날짜는 모두 7/26–9/28로, 오늘 템플릿 정리 이전 버전 기준 판정이다. 반면 Bing에서는 64쪽이 노출되고 클릭은 약 18회(carton-count 236회, carton-cube 153회·클릭 5, master-carton-dimensions 131회·클릭 2). GA4는 Singapore 117명이 홈 이탈률 96%인 자동 트래픽이고, 실제 검색 유입은 극소량이다.
- **수익화 판단:** AdSense 승인과 수익의 병목은 Google 색인이다. (1) 정리된 페이지 재크롤 유도, (2) Bing에서 검증된 롱테일 의도에 맞춘 도구 추가, (3) 노출 많은 master-carton 클러스터 보강 순서로 정했다.
- **GO, 신규 계산기 2개(Master cartons 카테고리):**
  - `/tools/inner-pack-breakdown.html`: 단위 수를 master carton + inner pack + eaches로 분해한다. 소수 master 환산, 다음 master까지 남은 수량도 보여준다.
  - `/tools/case-order-quantity.html`: 요청 수량을 full case로 내림·올림하고 MOQ(단위)를 적용한다. 서로 다른 두 case pack의 최소공배수와, 요청 이상인 첫 공통 수량도 계산한다.
  - 중복 확인: carton-count(1단계, 부분 carton 허용), case-pack(케이스→총수량 역방향)과 역할이 다르다. 본문 첫 단락에 차이를 명시했고, 네 도구를 서로 링크했다.
  - 경쟁 확인(웹 검색): 두 의도 모두 상위권이 용어 설명 글·ERP 문서·Excel 공식뿐이고 전용 무료 계산기는 없다. 경쟁이 센 head 키워드("master carton calculator", container loading)는 피하고, Bing 실제 검색 문구 계열의 롱테일을 노린다.
- **보강:** Master Carton Terms에 Inner pack, Pack configuration, Full-case quantity 행을 추가하고 신규 도구 링크를 넣었다(검토일 12/22). Box Style Glossary에 Score line을 추가했다. carton-count·case-pack의 관련 도구 링크에 신규 2개를 추가했다.
- **lastmod:** sitemap에 Git 기준 실제 변경일을 넣었다. 오늘 바뀐 73쪽은 2026-12-22, 나머지는 실제 마지막 커밋일이다.
- 검증: `npm test` 전부 PASS(계산 44개·194,800여 검사, 신규 도구 정수 오라클 포함), QA 92 HTML/91 sitemap. 로컬 390/1440 전 92쪽 이상 0. 신규 2쪽 계산·재계산·소수 입력 오류·Reset 정상, 결과 패널 390px 줄바꿈 정상. `assets/calculators.js` 캐시 키는 신규 2쪽만 `20261222-pack-quantity`(기존 페이지는 기존 키 유지).
- **사용자 조치 권장:** GSC URL 검사 → 색인 생성 요청을 하루 한도 안에서 순서대로 진행. 우선순위는 carton-count, carton-cube, master-carton-dimensions, case-pack, master-carton-weight, case-order-quantity, inner-pack-breakdown, reference/internal-vs-external-box-dimensions, guides/how-much-packaging-clearance, cases-per-pallet. sitemap도 다시 제출한다.
- 다음: 위 페이지의 GSC 색인 상태 변화 확인(재크롤 날짜가 12/22 이후인지), Bing에서 carton-count 노출 236회·클릭 0(순위 5.7)의 title/description 개선 여부 검토, Guide 13·Reference 9쪽 실측 예시 보강.
- 후속: case-order-quantity 입력 라벨에서 "(0 if none)"을 빼고 입력 설명에만 남겼다. 입력칸 아래 안내 문구에 괄호가 겹쳐 나오던 문제 수정. 실제 사이트에서 기본값 계산(371 cases = 8,904 units) 확인.
