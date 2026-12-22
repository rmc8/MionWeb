import type { Dictionary } from "./ja";

const ko: Dictionary = {
  meta: {
    title: "Mion — 셀프 호스팅 팟캐스트 서버",
    description:
      "Rust(Laravel for Rust), SvelteKit, Docker로 만든 셀프 호스팅 팟캐스트 서버입니다. 20개 언어, 오프라인 재생, 스마트 재생목록, Podcasting 2.0, 로컬 오디오 가져오기, 청취 통계, 전사 및 전문 검색, S3 호환 스토리지, OIDC/MFA, gPodder 동기화, 내장 MCP 서버를 지원합니다.",
  },
  nav: {
    features: "기능",
    architecture: "구성",
    quickstart: "시작하기",
    sponsor: "후원",
    github: "GitHub",
    themeToggle: "테마 전환",
    languageLabel: "언어 변경",
  },
  hero: {
    logoAlt: "Mion 로고",
    badge: "셀프 호스팅 팟캐스트 서버 · GPLv3",
    titleLine1: "내 서버에서,",
    titleLine2: "팟캐스트를 자유롭게 듣다.",
    description:
      "은 Rust, SvelteKit, Docker로 만든 셀프 호스팅 팟캐스트 서버입니다. 구독 관리, 편안한 재생, 오프라인 저장, 청취 통계까지 하나의 간단한 환경에서 완결됩니다.",
    startWithDocker: "Docker로 시작하기",
    viewOnGithub: "GitHub에서 보기",
    preview: {
      home: "홈",
      connected: "연결됨",
      latestEpisodes: "최신 에피소드",
      playToday: "오늘의 에피소드 한 번에 재생",
      episode1Title: "Rust로 만드는 셀프 호스팅 서버 설계 메모",
      episode1Meta: "Tech Log FM · 남은 시간 24분 · 챕터 있음",
      saved: "저장됨",
      episode2Title: "오프라인 재생과 진행률 동기화의 구조",
      episode2Meta: "Audio Craft · 38분 · 재생 전",
      playNext: "다음 재생",
      episode3Title: "1년 청취 기록 되돌아보기",
      episode3Meta: "Daily Notes · 19분 · 재생 완료",
      done: "완료",
      summaryTitle: "청취 요약(예시)",
      totalTime: "누적 청취 시간 · 배속으로 21.6시간 절약",
      heatmapCaption: "활동 히트맵(이미지)",
      voiceBoost: "음성 부스트",
      stopAfterEpisode: "이 에피소드에서 정지",
    },
  },
  features: {
    eyebrow: "기능",
    heading: "매일 듣는 데 필요한 기능만, 과하지 않게.",
    description:
      "프로그램 발견부터 오프라인 재생, 청취 회고까지 하나의 셀프 호스팅 서버에 통합되어 있습니다.",
    items: [
      {
        title: "탐색 및 구독",
        description:
          "RSS URL로 직접 구독하거나 국가·언어별 디렉터리 검색과 랭킹으로 프로그램을 발견하세요. 카테고리·태그·즐겨찾기·저장된 검색으로 정리하고 OPML 가져오기/내보내기를 지원하며, Podcasting 2.0 호스트를 프로그램 전반에서 팔로우할 수 있습니다.",
        tags: ["RSS", "랭킹", "OPML", "호스트 팔로우"],
      },
      {
        title: "편안한 재생 환경",
        description:
          "배속 재생, 인트로/아웃트로 및 광고 건너뛰기, 재개 시 자동 되감기, 챕터, 탐색 가능한 soundbite, 취침 타이머(이 에피소드에서 정지 포함), 음성 부스트, 긴 제목 자동 스크롤, 키보드 단축키를 탑재했습니다.",
        tags: ["배속", "건너뛰기", "챕터"],
      },
      {
        title: "대기열 및 재생목록",
        description:
          "듣고 싶은 에피소드를 쌓아 연속 재생하고, 재생목록에 한꺼번에 추가하세요. 대기열이나 재생목록을 드래그 앤 드롭으로 순서 변경하고, 조건 기반 스마트 재생목록으로 일치하는 에피소드를 대기열에 담을 수 있습니다. 프로그램별로 '새 에피소드 자동으로 대기열에 추가'를 켜면 새 에피소드가 바로 대기열로 들어갑니다.",
        tags: ["연속 재생", "스마트 재생목록", "드래그 앤 드롭"],
      },
      {
        title: "오프라인 및 자동 관리",
        description:
          "기기에 오프라인 저장하고 재생 진행률을 동기화하세요. 로컬 오디오 파일이나 폴더를 업로드하고 팟캐스트·에피소드 메타데이터와 챕터를 편집할 수 있으며, S3 호환 스토리지, 전사, 전문 검색, 정기 유지보수와 일일 SQLite 백업을 이용할 수 있습니다.",
        tags: ["Service Worker", "로컬 오디오", "S3", "전문 검색"],
      },
      {
        title: "청취 통계 및 연간 돌아보기",
        description:
          "누적 청취 시간, 활동 히트맵, 최장 연속 일수, 배속·건너뛰기로 절약한 시간, 요일·시간대별 경향, 그리고 연간 '1년 돌아보기' 화면으로 기록을 시각화합니다.",
        tags: ["히트맵", "연간 요약"],
      },
      {
        title: "멀티 디바이스 및 20개 언어",
        description:
          "OIDC(PKCE S256) SSO, TOTP MFA, 일회용 API 키, gPodder API v2 동기화, 내장 MCP 서버, OpenAPI 명세를 제공해 외부·AI·모바일 클라이언트를 연동합니다. 20개 UI 언어와 라이트/다크 테마를 전환할 수 있습니다.",
        tags: ["OIDC / MFA", "gPodder", "MCP"],
      },
    ],
    shortcutsTitle: "키보드 단축키",
    shortcutsDescription: "데스크톱에서도 키보드만으로 모든 조작이 가능합니다.",
    shortcuts: [
      "재생 / 일시정지",
      "15초 뒤로 / 30초 앞으로 탐색",
      "음소거 전환",
      "재생 속도 조절",
    ],
    languagesTitle: "20개 언어 지원",
    languagesDescription: "설정 화면에서 언제든 표시 언어를 변경할 수 있습니다.",
  },
  architecture: {
    eyebrow: "구성",
    heading: "단순한 구조로, 오래 쓰기 쉽게.",
    description: "백엔드·웹 프런트엔드·Docker 설정을 이해하기 쉽게 분리한 저장소 구성입니다.",
    details: [
      "경량·고속 Rust 백엔드. 인증(OIDC/MFA), RSS 가져오기, 전사/전문 검색, S3 스토리지, gPodder 동기화, MCP 서버, OpenAPI 명세를 제공합니다.",
      "adapter-static으로 빌드되는 고속 SPA. 오프라인 저장, 아트워크 연동 테마, 긴 제목 자동 스크롤을 지원합니다.",
      "GHCR에 공개된 linux/amd64·linux/arm64 멀티 아키텍처 Docker 이미지로 Apple Silicon Mac과 Raspberry Pi 5에서 가볍게 셀프 호스팅할 수 있습니다.",
    ],
  },
  quickstart: {
    eyebrow: "시작하기",
    heading: "Docker로 바로 실행.",
    descriptionBeforeFile: "",
    descriptionAfterFile:
      " 파일이 준비되어 있어 데이터베이스와 미디어 영구 저장까지 포함해 명령 하나로 띄울 수 있습니다.",
    setupNote:
      "처음 접속하면 관리자 계정을 만드는 설정 화면이 열리며, 바로 RSS 피드 구독을 시작할 수 있습니다.",
    openRepo: "저장소 열기",
    readReadme: "README 읽기",
    composeLabel: "Docker Compose(권장)",
    localDevLabel: "로컬 개발(Backend / Web)",
    copy: "복사",
    copied: "복사됨",
    copyFailed: "실패",
  },
  sponsor: {
    eyebrow: "후원",
    heading: "개발 지원하기",
    description:
      "Mion은 GPLv3 라이선스로 개발하는 오픈 소스 프로젝트입니다. 마음에 드셨다면 아래 플랫폼에서 개발을 응원할 수 있습니다.",
    descriptions: [
      "GitHub를 통해 일회성 또는 지속적으로 개발을 지원할 수 있습니다.",
      "커피 한 잔 값부터 부담 없이 개발을 응원할 수 있습니다.",
      "일본 국내에서 메시지와 함께 후원을 보낼 수 있습니다.",
      "소스 코드를 둘러보고 이슈를 보고하거나 Star로 응원해 주세요.",
    ],
  },
  footer: {
    license: "GPLv3 라이선스",
  },
};

export default ko;
