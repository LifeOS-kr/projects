# 작업 기준 (LifeOS-kr/projects)

- 이 저장소는 LifeOS-kr의 **프로젝트·데모 모음**입니다. 배포: GitHub Pages(`.github/workflows/pages.yml`, `main` 푸시 시) → https://lifeos-kr.github.io/projects/
- 공식 홈페이지 www.lifeos.ai.kr 와 LifeOS 제품 페이지(`lifeos/`, `lifecareos/`, `demo/`)는 `LifeOS-kr/lifeos-site` 에서 관리합니다. 그 내용은 이 저장소에 두지 않습니다.
- 새 프로젝트는 루트 아래 자기 폴더에 두고, 폴더 안에서는 상대경로만 씁니다. 추가하면 `README.md` 프로젝트 표와 폴더 구조에 한 줄씩 넣습니다.
- 절대 URL이 필요하면 `https://lifeos-kr.github.io/projects/<폴더>/` 를 씁니다. (예전 `mistall2-beep/claude-project` 주소는 쓰지 않습니다.)
- `admin.html` 의 프로젝트 목록은 AES-GCM으로 암호화되어 있습니다. 새 프로젝트를 추가하면 `tools/admin-hub.js` 로 복호화 → 카드 추가 → 다시 암호화합니다. 비밀번호는 사용자에게 받아 `HUBPW` 환경변수로만 쓰고, 저장소·커밋·평문 파일에 남기지 않습니다.
