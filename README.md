# LifeOS-kr/projects — 프로젝트·데모 모음

여러 데모 프로젝트를 폴더로 분리해 관리합니다.

- 공개 루트 **[index.html](index.html)** 은 프로젝트 목록이 없는 **최소 안내 페이지**입니다.
- 프로젝트 허브(전체 데모 목록)는 **관리자 전용**이며 **[admin.html](admin.html)** 에서 **비밀번호**로만 열립니다.

🔗 공개 루트: https://lifeos-kr.github.io/projects/
🔒 관리자 허브: https://lifeos-kr.github.io/projects/admin.html (비밀번호 필요)


> **저장소 구분** — 공식 홈페이지 **www.lifeos.ai.kr** 와 그 제품 페이지(LifeOS · Life CareOS · LifeOS Profile 데모)는 [`LifeOS-kr/lifeos-site`](https://github.com/LifeOS-kr/lifeos-site) 에서, 그 밖의 프로젝트·데모는 이 저장소에서 관리합니다.
> LifeOS 제품: [LifeOS](https://www.lifeos.ai.kr/lifeos/) · [인터뷰 코파일럿 데모](https://www.lifeos.ai.kr/lifeos/lifeos-demo/) · [Life CareOS](https://www.lifeos.ai.kr/lifecareos/) · [운영 콘솔](https://www.lifeos.ai.kr/lifecareos/app.html)

## 프로젝트 (관리자 허브에 표시)

| 프로젝트 | 폴더 | 설명 | 링크 |
|---|---|---|---|
| 🐾 **Pet Lifebook** | [`/pet-lifebook`](pet-lifebook/) | 반려동물의 흩어진 기억(사진·영상·음성·GPS·진료기록)을 AI가 읽어 한 권의 라이프북으로 엮는 Pet Memory OS | [제품소개](https://lifeos-kr.github.io/projects/pet-lifebook/) · [사용자화면](https://lifeos-kr.github.io/projects/pet-lifebook/app.html) · [브로셔](https://lifeos-kr.github.io/projects/pet-lifebook/brochure.html) |
| 💼 **알바ink** | [`/albaink`](albaink/) | 구인·구직(알바) 매칭 데모 — 구직자/구인자/관리자 + 모바일 앱 | [앱](https://lifeos-kr.github.io/projects/albaink/app.html) · [관리자](https://lifeos-kr.github.io/projects/albaink/admin.html) |
| 📄 **BriefOS** | [`/briefos`](briefos/) | 조직 커뮤니케이션을 1페이지로 재정의하는 B2B AI SaaS — 긴 보고서·공지를 AI가 독자 관점에서 재구조화해 1페이지로 압축하고 읽힘 데이터로 개선. 소개(사업계획서 v0.2) + AI 압축 엔진·템플릿·읽힘 분석·연동 인터랙티브 데모 | [소개](https://lifeos-kr.github.io/projects/briefos/) · [데모](https://lifeos-kr.github.io/projects/briefos/demo/) |
| 👶 **SunBaby 2.0** | [`/sunbaby`](sunbaby/) | 썬베이비(아기 로봇 HW) 기반 AI 육아돌봄 데이터 플랫폼 시뮬레이터 — 센서 13종·이벤트 18종 Rule Engine 판정 + AI Coach(3단계) + AI Report(표준·코호트·반복 실습 3대 비교), HW 판매→AI 구독 전환 모델, 표준 육아돌봄 모델, 기관 백오피스, 공공데이터 결합 지역 대시보드(CareGraph), 개인화(베이비내비), 로드맵 | [시뮬레이터](https://lifeos-kr.github.io/projects/sunbaby/) |
| 🪞 **Re:SELF 돌아봄** | [`/reself`](reself/) | AI 기반 학교폭력 가해학생 자기성찰 · 특별교육 이행관리 플랫폼 — 사업모델 소개(매출 시뮬레이터 · 트랙 조합 · 시장 · 로드맵) + 학생 MIRROR 성찰 세션(5층위 되물음 · 분기형 리허설 · 약속 협상 · 문장별 승인 · 삭제 의식) · 교사 이행관리 · 보호자 PARENTs · 교육청 비식별 통계 인터랙티브 데모 | [소개](https://lifeos-kr.github.io/projects/reself/) · [데모](https://lifeos-kr.github.io/projects/reself/demo/) |
| 🥚 **영서전 · MZZ** | [`/mzz`](mzz/) | 젊은 세대의 진행형 자서전 모바일 앱(PWA) MVP — 질문 카드 → 사진 → 30초 말하기(원본 녹음 + 실시간 받아쓰기) → AI 후속 질문 → 1인칭 정리·수정·승인 → egg nest(시기·주제별, 빈 챕터 표시) → 간이 Hatch(3개 이상 챕터 미리보기·책 뷰어·인쇄) · 목소리 아카이브 · 내보내기/전체 삭제 · 로컬 베타 지표. 모든 데이터는 기기(IndexedDB)에만 저장 | [앱](https://lifeos-kr.github.io/projects/mzz/) |

## 폴더 구조

```
projects/
├─ index.html            # 공개 루트 — 최소 안내 페이지 (프로젝트 목록 없음)
├─ admin.html            # 🔒 관리자 허브 — 비밀번호 게이트(내용 암호화)
├─ app.html, brochure.html  # (옛 링크 호환) → pet-lifebook/* 로 자동 이동
├─ pet-lifebook/         # 🐾 Pet Lifebook
│  ├─ index.html app.html brochure.html comparison.html
│  └─ assets/{haru, brochure}/
├─ albaink/              # 💼 알바ink
│  └─ index.html app.html admin.html start.html styles.css assets/
├─ sunbaby/              # 👶 SunBaby 2.0 — index.html(시뮬레이션 콘솔) data.js(표준모델 데이터) app.js(엔진·화면)
├─ briefos/              # 📄 BriefOS — index.html(소개) demo/index.html(압축·분석 콘솔 데모)
├─ reself/               # 🪞 Re:SELF — index.html(사업 소개) demo/index.html(MIRROR·교사·보호자·교육청 시연)
├─ mzz/                  # 🥚 영서전 MZZ — index.html(모바일 앱 MVP) manifest.webmanifest sw.js icon.svg
└─ .github/workflows/pages.yml   # GitHub Pages 배포
```

## Re:SELF 데모 동기화 방식
- `reself/demo/` 는 저장 계층이 두 가지입니다. **claude.ai Artifact로 열면** 아티팩트 공유 DB(클라우드)에 연결되어 학생 휴대폰 · 교사 PC · 보호자 · 교육청 화면이 **기기 간 실시간 동기화**됩니다. **GitHub Pages로 열면** 서버가 없어 **같은 브라우저 탭끼리만** 동기화되는 로컬 모드로 동작합니다.
- 클라우드 문서: `codes/<코드>`(교사 발급 1회용 코드), `sessions/<코드>`(진행 상태 · 승인 문장 · 위기 알림 · 보호자 예약). 대화 원문은 학생 본인만 읽을 수 있는 개인 영역(`data/users/<id>/temp-<코드>`)에만 저장되고, 삭제 의식 때 지워집니다.

## 접근 제어 메모
- **공개 루트(`/`)** 에는 프로젝트 목록이 노출되지 않습니다. 방문자는 어떤 데모가 있는지 알 수 없습니다.
- **관리자 허브(`/admin.html`)** 의 프로젝트 목록은 페이지에 **AES‑GCM으로 암호화**되어 들어 있고, 올바른 **비밀번호**를 입력해야 복호화·표시됩니다. (비밀번호는 이 저장소에 저장하지 않습니다.)
- GitHub Pages는 정적 호스팅이라 서버 인증이 없습니다. 이 게이트는 목록의 우발적 노출을 막는 **소프트 보호**이며, 개별 데모 URL을 이미 아는 사람은 해당 데모에 접근할 수 있습니다.

## 메모
- 각 프로젝트는 자기 폴더 안에서 **상대경로**로 동작하므로 독립적으로 열립니다.
- 허브에 카드를 추가하려면 빌드 스크립트로 `admin.html` 의 암호화 내용을 다시 생성합니다(평문 목록은 저장소에 두지 않음).
