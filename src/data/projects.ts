import type { Project } from './types'

/**
 * @file 프로젝트 콘텐츠 — 포트폴리오의 핵심 섹션.
 *
 * 출처: 경력기술서(이력서) 기반. 아래 항목은 이력서에 명시되지 않아 추정/플레이스홀더이므로
 * 실제 값으로 교체 권장:
 *   - teamSize (팀 규모)
 *   - contribution (담당 비중 %)
 *   - metrics 의 일부 수치
 *   - gallery (이미지 경로)
 *   - personal-msa 프로젝트 전반
 */
export const projects: Project[] = [
  /* ---------------------------------------------------------------- */
  {
    id: 'koroad-unified-auth',
    name: {
      ko: '한국도로교통공단 통합인증 접수/관리시스템 구축',
      en: 'KoROAD Unified Certification Intake/Management System',
    },
    summary: {
      ko: '시험·교정·검사 업무를 하나로 묶은 통합 관리 시스템 구축과 CI/CD 환경 설계.',
      en: 'Built an integrated management system unifying testing, calibration and inspection work, with a CI/CD environment.',
    },
    categories: ['backend'],
    status: 'done',
    stack: ['Java', 'Spring Boot', 'JSP', 'JavaScript', 'PostgreSQL', 'GitLab', 'Jenkins'],
    thumbnail: '🔐',
    client: { ko: '한국도로교통공단', en: 'Korea Road Traffic Authority (KoROAD)' },
    period: { ko: '2025.10 - 2026.01', en: 'Oct 2025 - Jan 2026' },
    role: { ko: 'PL · SE (Senior Engineer)', en: 'PL · Senior Engineer' },
    teamSize: { ko: '5인 (PL · PM · 개발자 3)', en: '5 (PL · PM · 3 devs)' },
    metrics: [
      { value: 'CI/CD', label: { ko: 'GitLab–Jenkins 개발 서버 자동 빌드/배포', en: 'GitLab–Jenkins auto build/deploy to dev server' } },
      { value: '3종', label: { ko: '시험·교정·검사 업무 통합', en: 'Domains unified' } },
    ],
    background: {
      ko: '시험·교정·검사 업무가 분리 운영되어 접수·이력 관리가 분산되어 있었고, 배포가 수동으로 이루어져 오류와 롤백이 잦았다. 업무를 통합 관리하는 시스템과 자동화된 배포 환경이 필요했다.',
      en: 'Testing, calibration and inspection work were operated separately, so intake and history management were fragmented, and manual deployments caused frequent errors and rollbacks. An integrated management system and an automated deployment environment were needed.',
    },
    diagrams: [
      {
        code: `flowchart TB
    Dev["Developer"] -->|git push| Git["GitLab · master"]
    Git -->|push webhook| Hook(["Webhook<br/>triggers build"])
    Hook --> C1

    subgraph Pipeline["Jenkins Pipeline · timeout 30m · no concurrent build"]
        direction TB
        C1["1 · Checkout<br/>GitLab master"]
        C2["2 · Build<br/>Maven · JDK 17"]
        C3["3 · Deploy<br/>SSH agent · scp"]
        C1 --> C2 --> C3
    end

    C3 -->|WAR| DevSrv["Dev Server<br/>Tomcat webapps"]
    Pipeline -.-> Mail["on failure<br/>Email alert → team"]
    DevSrv -.->|manual · isolated network| Prod["Prod Server<br/>On-Premise"]`,
        caption: {
          ko: '통합인증 CI/CD 파이프라인 — GitLab push 시 Jenkins가 Checkout·Build(Maven/JDK17)·Deploy(SSH)를 자동 수행. 운영 서버는 폐쇄망(On-Premise)이라 개발망에서 접근할 수 없어 수동 배포로 분리.',
          en: 'Unified-certification CI/CD pipeline — on GitLab push, Jenkins runs Checkout, Build (Maven/JDK17) and Deploy (SSH). The production server is on an isolated on-premise network unreachable from the dev network, so prod deploys are manual.',
        },
      },
    ],
    gallery: [],
    contribution: 80,
    leadAreas: ['BE', 'INFRA'],
    responsibilities: {
      ko: [
        'GitLab–Jenkins 기반 자동 빌드/배포 파이프라인 설계 및 구축',
        '시험·교정·검사 업무 통합 관리 시스템의 DB·서비스 구조 설계',
        '사용자 정의 템플릿 기반 기록서/성적서 동적 생성 기능 구현',
        '접수·관리·이력 관리 등 핵심 업무 CRUD 기능 개발',
      ],
      en: [
        'Designed and built an automated build/deploy pipeline on GitLab–Jenkins',
        'Designed the DB and service structure of the integrated management system',
        'Implemented dynamic generation of records/certificates from user-defined templates',
        'Developed core CRUD features for intake, management and history',
      ],
    },
    problems: [
      {
        title: { ko: '수동 배포로 인한 잦은 배포 오류', en: 'Frequent deploy errors from manual deployment' },
        situation: {
          ko: '사내 개발 서버 배포가 수동으로 진행되어 배포 시간이 길고 휴먼 에러로 인한 롤백이 반복됐다.',
          en: 'Deployments to the internal dev server were manual, taking long and causing repeated rollbacks from human error.',
        },
        cause: {
          ko: '빌드·배포 단계가 표준화되지 않아 담당자마다 절차가 달랐고, 검증 단계가 누락되기 쉬웠다.',
          en: 'Build/deploy steps were not standardized, so procedures varied by person and verification steps were easily skipped.',
        },
        solution: {
          ko: 'GitLab 형상관리와 Jenkins를 연동해 자동 빌드/배포 파이프라인을 구성하고, 수동 배포 절차를 제거했다.',
          en: 'Connected GitLab version control with Jenkins to build an automated build/deploy pipeline and removed the manual deployment process.',
        },
        result: {
          ko: '빌드·배포 절차가 파이프라인으로 고정되어 담당자마다 절차가 달라지는 문제가 없어졌다. 운영 서버는 폐쇄망이라 수동 배포를 유지한다.',
          en: 'Build and deploy steps are now fixed in the pipeline, so procedures no longer vary by person. Production stays on manual deployment because it sits on an isolated network.',
        },
      },
      {
        title: { ko: '업무별로 다른 기록서·성적서 양식', en: 'Different record/certificate formats per task' },
        situation: {
          ko: '시험·교정·검사 업무마다 기록서/성적서 양식이 달라 양식이 늘어날 때마다 코드 수정이 필요했다.',
          en: 'Each task type had different record/certificate formats, requiring code changes whenever a new format was added.',
        },
        cause: {
          ko: '출력 양식이 코드에 하드코딩되어 있어 업무 변화에 유연하게 대응할 수 없었다.',
          en: 'Output formats were hardcoded, leaving no flexibility for changing business needs.',
        },
        solution: {
          ko: '사용자 정의 템플릿을 기반으로 기록서/성적서를 동적으로 생성하는 구조를 설계·구현했다.',
          en: 'Designed and implemented a structure that dynamically generates records/certificates from user-defined templates.',
        },
        result: {
          ko: '신규 양식 추가 시 코드 수정 없이 템플릿 등록만으로 대응 가능해져 업무 유연성과 운영 효율이 향상됐다.',
          en: 'New formats could be handled by registering a template instead of changing code, improving flexibility and operational efficiency.',
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'koroad-enforcement-inspection',
    name: {
      ko: '한국도로교통공단 무인교통단속장비 검사업무관리시스템 고도화',
      en: 'KoROAD Traffic Enforcement Equipment Inspection System Enhancement',
    },
    summary: {
      ko: '검사 업무 관리 시스템 고도화와 3-Tier 인프라 전환, Oracle→PostgreSQL 마이그레이션.',
      en: 'Enhanced an inspection management system with a 3-tier infra migration and an Oracle→PostgreSQL migration.',
    },
    categories: ['backend'],
    status: 'done',
    stack: ['Java', 'Spring', 'JSP', 'JavaScript', 'Oracle', 'PostgreSQL', 'Apache', 'Tomcat', 'CROWNIX'],
    thumbnail: '🚦',
    client: { ko: '한국도로교통공단', en: 'Korea Road Traffic Authority (KoROAD)' },
    period: { ko: '2024.07 - 2025.12', en: 'Jul 2024 - Dec 2025' },
    role: { ko: 'PL · SE (Senior Engineer)', en: 'PL · Senior Engineer' },
    teamSize: { ko: '3인 (PL · PM · 개발자 1)', en: '3 (PL · PM · 1 dev)' },
    metrics: [
      {
        value: '70GB',
        label: {
          ko: 'Oracle→PostgreSQL 마이그레이션 (59 tables, 히스토리 포함)',
          en: 'Oracle→PostgreSQL migration (59 tables, history incl.)',
        },
      },
      {
        value: '3만건/년',
        label: {
          ko: '장비 검사 결과 처리 규모',
          en: 'Annual inspection records processed',
        },
      },
    ],
    background: {
      ko: '검사 업무 시스템이 단일 인프라에서 운영되어 장애 시 서비스 중단 위험이 컸고, Oracle 라이선스 비용 부담이 있었다. 고가용성 인프라와 비용 효율적인 DB로의 전환이 필요했다.',
      en: 'The inspection system ran on a single infrastructure with high outage risk, and Oracle licensing was costly. A high-availability infrastructure and a cost-effective database were needed.',
    },
    diagrams: [],
    gallery: [],
    contribution: 80,
    leadAreas: ['BE', 'INFRA', 'DATA'],
    responsibilities: {
      ko: [
        '3-Tier 이중화 인프라 아키텍처 설계 및 마이그레이션 수행',
        'Oracle → PostgreSQL 데이터 이관·스키마 표준화·정합성 검증·성능 튜닝',
        '장비 검사 결과 CRUD 및 RAW 데이터 업로드/처리 로직 개선',
        'CROWNIX Report 연동 성적서 PDF 출력 및 위변조 방지(2D 바코드) 기능 구현',
        '팀 단위 JIRA 도입 제안 및 이슈 관리 프로세스 정립',
      ],
      en: [
        'Designed and migrated to a 3-tier redundant infrastructure architecture',
        'Performed Oracle → PostgreSQL data transfer, schema standardization, integrity validation and performance tuning',
        'Improved equipment-inspection result CRUD and RAW data upload/processing logic',
        'Implemented certificate PDF output via CROWNIX Report integration with anti-forgery (2D barcode)',
        'Proposed team-wide JIRA adoption and established an issue-management process',
      ],
    },
    problems: [
      {
        title: { ko: '단일 인프라의 장애 취약성', en: 'Single-infrastructure outage vulnerability' },
        situation: {
          ko: '서비스가 단일 서버 구조로 운영되어 장애 발생 시 전체 서비스가 중단됐다.',
          en: 'The service ran on a single-server structure, so any failure brought the whole service down.',
        },
        cause: {
          ko: 'Web/WAS/DB가 분리되지 않아 한 계층의 장애가 전체로 전파됐다.',
          en: 'Web/WAS/DB layers were not separated, so a failure in one layer propagated to all.',
        },
        solution: {
          ko: 'Web/WAS/DB를 분리한 3-Tier 이중화 구조로 인프라를 재설계하고 마이그레이션했다.',
          en: 'Re-architected and migrated the infrastructure to a 3-tier redundant Web/WAS/DB structure.',
        },
        result: {
          ko: '한 계층의 장애가 전체 서비스 중단으로 번지지 않는 구조가 됐다.',
          en: 'A failure in one layer no longer brings the whole service down.',
        },
      },
      {
        title: { ko: 'Oracle 라이선스 비용과 처리 성능', en: 'Oracle licensing cost and processing performance' },
        situation: {
          ko: 'Oracle 기반 DB로 라이선스 비용 부담이 크고 일부 업무 처리 성능에 한계가 있었다.',
          en: 'The Oracle-based database carried a heavy licensing cost and had performance limits for some workloads.',
        },
        cause: {
          ko: '상용 DB 종속과 비표준화된 스키마가 비용·성능 개선의 걸림돌이었다.',
          en: 'Commercial-DB lock-in and a non-standardized schema blocked cost and performance improvements.',
        },
        solution: {
          ko: 'Oracle → PostgreSQL로 데이터를 이관하고 스키마를 표준화한 뒤 정합성 검증과 성능 튜닝을 수행했다.',
          en: 'Migrated data from Oracle to PostgreSQL, standardized the schema, then ran integrity validation and performance tuning.',
        },
        result: {
          ko: '59개 테이블, 70GB(히스토리 포함)를 정합성 검증까지 마쳐 이관하고 Oracle 라이선스 비용을 절감했다.',
          en: 'Migrated 59 tables and 70GB (history included) with integrity validation completed, and reduced Oracle licensing cost.',
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'wonju-drt',
    name: {
      ko: '원주 DRT(수요 응답형 대중교통) 구축사업 개발 지원',
      en: 'Wonju DRT (Demand-Responsive Transit) Development',
    },
    summary: {
      ko: 'GPS 위치 기반 DRT 서비스 — 차량 단말기·기사 앱·관리 웹을 아우르는 다중 클라이언트 시스템.',
      en: 'A GPS location-based DRT service spanning vehicle terminals, a driver app and a management web client.',
    },
    categories: ['backend', 'frontend', 'responsive'],
    status: 'done',
    stack: ['Java', 'Spring', 'JSP', 'HTML', 'CSS', 'JavaScript', 'PostgreSQL', 'Apache', 'Tomcat'],
    thumbnail: '🚐',
    client: { ko: '원주시 (DRT 구축사업)', en: 'Wonju City (DRT project)' },
    period: { ko: '2023.01 - 2023.04', en: 'Jan 2023 - Apr 2023' },
    role: { ko: '개발 · AE (Assistant Engineer)', en: 'Developer · Assistant Engineer' },
    teamSize: { ko: '5인 (PM · PL · 개발자 3)', en: '5 (PM · PL · 3 devs)' },
    metrics: [
      {
        value: '3종',
        label: {
          ko: '단말기·기사앱·웹 통합',
          en: 'Terminal/app/web clients',
        },
      },
      {
        value: '5종 노선',
        label: {
          ko: '고정 1 + 자유 4 노선 운영 (차량 2대)',
          en: '1 fixed + 4 free routes (2 vehicles)',
        },
      },
    ],
    background: {
      ko: '수요 응답형 대중교통은 차량 위치와 운행 상태를 실시간으로 공유해야 한다. 차량 단말기, 기사 앱, 관리 웹이 동일한 위치·운행 데이터를 일관되게 바라보는 통합 운영 구조가 필요했다.',
      en: 'Demand-responsive transit must share vehicle location and operation status in real time. An integrated structure was needed so the vehicle terminal, driver app and management web all saw consistent location/operation data.',
    },
    diagrams: [],
    gallery: [],
    contribution: 50,
    leadAreas: ['BE', 'FE'],
    responsibilities: {
      ko: [
        '차량용 안내 단말기 하이브리드 앱 개발 (GPS 기반 정류장 실시간 표출)',
        '기사 운행 관리 앱 개발 (승하차 관리, 운행 상태, 지도/네비 연동)',
        '사용자/관리자 웹 서비스 개발 (지도 기반 정류장·노선·운행 정보 CRUD)',
        'REST API 기반 다중 클라이언트 통신 구조 설계',
      ],
      en: [
        'Developed the vehicle guidance terminal hybrid app (real-time GPS-based stop display)',
        'Developed the driver operation app (boarding management, operation status, map/navigation integration)',
        'Developed the user/admin web service (map-based CRUD for stops, routes and operations)',
        'Designed a REST API-based multi-client communication structure',
      ],
    },
    problems: [
      {
        title: { ko: '다중 클라이언트 간 위치 데이터 불일치', en: 'Location data inconsistency across clients' },
        situation: {
          ko: '단말기·기사 앱·웹이 각각 위치/운행 데이터를 다루어 클라이언트 간 상태가 어긋날 수 있었다.',
          en: 'The terminal, driver app and web each handled location/operation data, so client states could drift apart.',
        },
        cause: {
          ko: '클라이언트별 통신 방식이 통일되지 않아 데이터 동기화 기준이 모호했다.',
          en: 'Communication methods differed per client, leaving the data-sync baseline ambiguous.',
        },
        solution: {
          ko: 'REST API 기반 클라이언트-서버 통신 구조로 통일하고, 단말기-서버 간 위치 정보 연동과 운행 상태 동기화 처리를 구현했다.',
          en: 'Unified communication into a REST API-based client-server structure and implemented terminal-server location linkage and operation-status sync.',
        },
        result: {
          ko: '단말기·기사 앱·웹이 동일한 운행 데이터를 일관되게 공유하는 통합 운영 환경을 구축했다.',
          en: 'Built an integrated operating environment where terminal, driver app and web consistently shared the same operation data.',
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'koroad-traffic-info',
    name: {
      ko: '한국도로교통공단 도시교통정보센터 교통정보제공시스템 고도화/유지보수',
      en: 'KoROAD Urban Traffic Information System Enhancement/Maintenance',
    },
    summary: {
      ko: '대외 기관 연계와 Open API를 다루는 교통정보 제공 웹 애플리케이션의 기능 고도화·운영.',
      en: 'Enhanced and operated a traffic-information web application handling external agency integration and Open APIs.',
    },
    categories: ['backend'],
    status: 'done',
    stack: ['Java', 'Spring Boot', 'JSP', 'JavaScript', 'Oracle', 'MySQL', 'PostGIS', 'WebToB', 'JEUS'],
    thumbnail: '🛰️',
    client: { ko: '한국도로교통공단 도시교통정보센터', en: 'KoROAD Urban Traffic Information Center' },
    period: { ko: '2022.07 - 2024.10', en: 'Jul 2022 - Oct 2024' },
    role: { ko: 'PL · 개발 · AE (Assistant Engineer)', en: 'PL · Developer · Assistant Engineer' },
    teamSize: { ko: '3인 (PL · PM · 개발자 1)', en: '3 (PL · PM · 1 dev)' },
    metrics: [
      {
        value: '360만+',
        label: {
          ko: '전국 노드링크 DB 반영·검수 (노드 30만 · 회전 10만 · 링크 120만 · 논리링크 200만)',
          en: 'Nationwide node-link records ingested/validated (3.6M+ rows)',
        },
      },
      {
        value: '6~7개',
        label: {
          ko: '외부 연계 기관 (국토부·서울시설공단·경찰청·경기도청 등)',
          en: 'External agencies integrated (MOLIT, SISUL, KNPA, Gyeonggi-do, etc.)',
        },
      },
      {
        value: '약 300개',
        label: {
          ko: '전국 취약구간 폴리곤 자동 생성 (건기연 원본 활용)',
          en: 'Vulnerable-section polygons auto-generated (from KICT source)',
        },
      },
    ],
    background: {
      ko: '교통정보 제공 시스템은 외부 기관의 사고·돌발 정보를 수집하고 Open API로 데이터를 개방한다. 대외 연계 처리의 오류와 응답 성능, 공간 데이터 구축의 수작업 부담이 과제였다.',
      en: 'The traffic-information system collects accident/incident data from external agencies and exposes data via Open APIs. Integration errors, response performance and the manual burden of building spatial data were the key challenges.',
    },
    diagrams: [],
    gallery: [],
    contribution: 60,
    leadAreas: ['BE', 'DATA'],
    responsibilities: {
      ko: [
        '공공기관 사고·돌발정보 연계 시스템 고도화 (데이터 수집·정합성 검증 로직 개선)',
        '교통정보 개방 데이터(REST Open API) 고도화 및 운영: 응답 구조 표준화, 하위 호환 유지',
        'Web/WAS/DB 서버 운영 및 장애 분석·조치',
        '전국 노드링크 데이터 DB 반영·검수 및 취약구간 Polygon 공간 데이터 자동 생성 구현',
      ],
      en: [
        'Enhanced the public-agency accident/incident integration system (improved data collection and integrity-validation logic)',
        'Enhanced and operated the REST Open API: standardized the response structure while keeping backward compatibility',
        'Operated Web/WAS/DB servers and handled incident analysis and response',
        'Ingested and validated nationwide node-link data and implemented automated generation of polygon spatial data for vulnerable sections',
      ],
    },
    problems: [
      {
        title: { ko: '기관마다 다른 연계 형식과 일관되지 않은 예외 처리', en: 'Per-agency formats and inconsistent exception handling' },
        situation: {
          ko: '외부 기관 데이터 연계 시 오류 응답이 잦아 교통정보의 신뢰성이 떨어졌다.',
          en: 'External agency data integration produced frequent error responses, lowering traffic-data reliability.',
        },
        cause: {
          ko: '데이터 정합성 검증과 API 응답 구조가 표준화되지 않아 예외 케이스 처리가 일관되지 않았다.',
          en: 'Data-integrity validation and API response structures were not standardized, so exception handling was inconsistent.',
        },
        solution: {
          ko: '대외 연계 API 처리 로직과 정합성 검증 로직을 개선하고, Open API 응답 구조를 표준화했다.',
          en: 'Improved external-integration API logic and integrity-validation logic, and standardized the Open API response structure.',
        },
        result: {
          ko: '기관별 예외 케이스가 같은 검증 절차를 거치게 됐고, Open API는 기존 이용처의 하위 호환을 유지한 채 응답 구조를 통일했다.',
          en: 'Exception cases from every agency now go through the same validation, and the Open API response structure was unified while keeping backward compatibility for existing consumers.',
        },
      },
      {
        title: { ko: '취약구간 공간 데이터의 수작업 구축', en: 'Manual construction of vulnerable-section spatial data' },
        situation: {
          ko: '터널·교량 등 취약구간의 Polygon 공간 데이터를 수작업으로 구축해 시간이 오래 걸렸다.',
          en: 'Polygon spatial data for vulnerable sections like tunnels and bridges was built manually, which was time-consuming.',
        },
        cause: {
          ko: '노드링크 데이터로부터 공간 데이터를 생성하는 자동화 절차가 없었다.',
          en: 'There was no automated procedure to generate spatial data from node-link data.',
        },
        solution: {
          ko: 'PostGIS 기반으로 취약구간 Polygon 공간 데이터를 자동 생성하는 파이프라인을 구현했다.',
          en: 'Implemented a PostGIS-based pipeline that automatically generates polygon spatial data for vulnerable sections.',
        },
        result: {
          ko: '공간 데이터 구축 작업이 자동화되어 수작업 부담이 줄고 데이터 일관성이 확보됐다.',
          en: 'Spatial-data construction was automated, reducing manual effort and ensuring data consistency.',
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'koroad-protection-zone',
    name: {
      ko: '한국도로교통공단 보호구역/안전속도 관리시스템 고도화',
      en: 'KoROAD Protection Zone / Safe Speed Management System Enhancement',
    },
    summary: {
      ko: '보호구역·안전속도 관리 시스템 기능 고도화와 단일 서버 → 3-Tier 이중화 인프라 전환 주도.',
      en: 'Enhanced the protection-zone/safe-speed system and led the migration from a single server to a 3-tier redundant infrastructure.',
    },
    categories: ['backend'],
    status: 'done',
    stack: ['Java', 'Spring Boot', 'JSP', 'JavaScript', 'PostgreSQL', 'Apache', 'Tomcat', 'Docker', 'Linux'],
    thumbnail: '🛡️',
    client: { ko: '한국도로교통공단', en: 'Korea Road Traffic Authority (KoROAD)' },
    period: { ko: '2021.09 - 2021.12', en: 'Sep 2021 - Dec 2021' },
    role: { ko: '개발 · AE (Assistant Engineer)', en: 'Developer · Assistant Engineer' },
    teamSize: { ko: '3인 (PL · PM · 기술지원, 개발 단독)', en: '3 (PL · PM · tech support, sole developer)' },
    metrics: [
      { value: '6대', label: { ko: '서버 구성 설계·구축', en: 'Servers designed & built' } },
      { value: '단일→3-Tier', label: { ko: '인프라 이중화 전환', en: 'Infra redundancy migration' } },
    ],
    background: {
      ko: '보호구역·안전속도 관리 시스템이 Web/WAS 통합 단일 서버 구조로 운영되어 장애 대응 체계가 취약했다. 가용성을 확보할 수 있는 인프라 아키텍처 전환이 필요했다.',
      en: 'The protection-zone/safe-speed system ran on a single server with combined Web/WAS, leaving a weak incident-response posture. A migration to an infrastructure architecture securing availability was needed.',
    },
    diagrams: [],
    gallery: [],
    contribution: 50,
    leadAreas: ['BE', 'INFRA'],
    responsibilities: {
      ko: [
        '단독 개발자로 투입되어 업무 기능 개발부터 인프라 전환·서버 구축까지 프로젝트 전 영역을 책임지고 수행',
        '보호구역·안전속도 관리 시스템 업무 기능 고도화 (CRUD, 데이터 관리 로직 확장)',
        '단일 서버 구조 → 3-Tier 이중화 구조(Web/WAS/DB)로의 인프라 전환 주도',
        '총 6대 서버 구성 설계 및 구축',
        'Linux 기반 서버 환경 세팅 및 서비스 배포 구조 정립, 트래픽 분산 구조 구현',
      ],
      en: [
        'Served as the sole developer, owning the entire project end-to-end from feature development through infrastructure migration and server build-out',
        'Enhanced business features of the protection-zone/safe-speed system (CRUD, extended data-management logic)',
        'Led the infrastructure migration from a single-server structure to a 3-tier redundant Web/WAS/DB structure',
        'Designed and built a 6-server configuration',
        'Set up the Linux-based server environment, established the deployment structure and implemented traffic distribution',
      ],
    },
    problems: [
      {
        title: { ko: '장애 대응 체계가 없는 단일 서버 구조', en: 'Single-server structure with no incident-response posture' },
        situation: {
          ko: 'Web/WAS가 통합된 단일 서버에서 서비스가 운영되어 장애 시 대응 수단이 부족했다.',
          en: 'The service ran on a single server with combined Web/WAS, leaving few options when failures occurred.',
        },
        cause: {
          ko: '계층 분리와 이중화가 되어 있지 않아 단일 장애점(SPOF)이 존재했다.',
          en: 'Without layer separation and redundancy, a single point of failure existed.',
        },
        solution: {
          ko: 'Web/WAS/DB 계층을 분리한 3-Tier 이중화 구조로 인프라를 재설계하고 6대 서버 구성을 직접 구축, 트래픽 분산 구조를 구현했다.',
          en: 'Re-architected the infrastructure into a 3-tier redundant Web/WAS/DB structure, built the 6-server configuration directly and implemented traffic distribution.',
        },
        result: {
          ko: '가용성과 장애 대응 체계를 확보하고 웹/WAS/DB 계층 분리 운영 기반을 마련했다.',
          en: 'Secured availability and an incident-response posture, and established a foundation for operating separated Web/WAS/DB layers.',
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'personal-msa',
    name: {
      ko: '구독형 멤버십 서비스 (개인 프로젝트)',
      en: 'Subscription Membership Service (personal project)',
    },
    summary: {
      ko: '모놀리식으로 만든 멤버십 서비스를 Kafka 이벤트 기반 마이크로서비스로 분리한 개인 프로젝트.',
      en: 'A personal project that splits a monolithic membership service into Kafka event-driven microservices.',
    },
    categories: ['personal', 'backend'],
    status: 'ongoing',
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Kafka', 'Redis', 'Prometheus', 'Grafana', 'Docker'],
    thumbnail: '🧪',
    client: { ko: '개인 프로젝트', en: 'Personal project' },
    period: { ko: '2026.06 - 진행 중', en: 'Jun 2026 - In progress' },
    role: { ko: '개인 개발', en: 'Solo developer' },
    teamSize: { ko: '1인', en: 'Solo' },
    // Demo-scale project: no production traffic, so no performance metrics are claimed.
    metrics: [],
    background: {
      ko: '실무는 MyBatis 기반 단일 애플리케이션 구조였다. JPA, 서비스 분리, 비동기 메시징을 직접 구현해 보려고 구독형 멤버십(가입, 해지, 정기결제, 등급별 혜택) 도메인으로 시작했다. 회원 1,000명 시드 데이터 기준의 데모 규모이며 운영 트래픽을 받은 적은 없다.',
      en: 'My work systems were single applications built on MyBatis. I started this project on a subscription-membership domain (sign-up, cancellation, recurring payment, tier benefits) to implement JPA, service separation and asynchronous messaging myself. It is demo scale, seeded with 1,000 members, and has never served production traffic.',
    },
    diagrams: [],
    gallery: [],
    contribution: 100,
    leadAreas: ['BE', 'INFRA'],
    responsibilities: {
      ko: [
        '모놀리식으로 먼저 구현한 뒤 API Gateway와 회원, 결제, 혜택 서비스로 분리. 서비스마다 DB 분리',
        '결제 완료 후 멤버십 갱신은 Kafka 이벤트로 처리, 결제 전 회원 상태 확인은 캐시 없는 동기 REST 호출로 구분',
        '혜택 조회용 회원 정보는 Redis에 60초 캐시하고 회원 상태 변경 이벤트를 받으면 캐시 삭제',
        'Prometheus, Grafana 모니터링과 k6 부하 테스트 구성, Docker Compose로 실행',
      ],
      en: [
        'Built it as a monolith first, then split it into an API gateway plus member, payment and benefit services, each with its own database',
        'Membership renewal after payment goes through Kafka events, while the member-status check before payment is a synchronous REST call with no cache',
        'Member data for benefit lookups is cached in Redis for 60 seconds and evicted when a member-status event arrives',
        'Set up Prometheus and Grafana monitoring and k6 load tests, run with Docker Compose',
      ],
    },
    problems: [
      {
        title: { ko: '비동기라고 생각한 Kafka 발행이 동기로 실행', en: 'Kafka publishing ran synchronously' },
        situation: {
          ko: '이벤트 발행을 @Async로 분리했는데 요청 스레드에서 그대로 실행되고 있었다.',
          en: 'Event publishing was marked @Async but still ran on the request thread.',
        },
        cause: {
          ko: '@EnableAsync 설정이 빠져 있어 @Async가 적용되지 않았다.',
          en: '@EnableAsync was missing, so @Async had no effect.',
        },
        solution: {
          ko: '@EnableAsync를 추가해 이벤트 발행을 요청 스레드에서 분리했다.',
          en: 'Added @EnableAsync so event publishing no longer runs on the request thread.',
        },
        result: {
          ko: 'Kafka가 내려가 있으면 가입, 결제 요청이 60초 동안 막혔다가 실패하던 문제가 없어졌다.',
          en: 'Sign-up and payment requests no longer block for 60 seconds and fail when Kafka is down.',
        },
      },
      {
        title: { ko: 'Redis 캐시 직렬화 왕복 오류', en: 'Redis cache serialization round-trip errors' },
        situation: {
          ko: '혜택 목록을 캐시에 넣은 뒤 캐시 히트가 날 때마다 500 오류가 발생했다.',
          en: 'After caching the benefit list, every cache hit returned a 500 error.',
        },
        cause: {
          ko: 'GenericJackson2JsonRedisSerializer는 final 리스트 타입에 타입 정보를 붙이지 않는다. Stream.toList()가 만든 리스트가 그 경우여서 역직렬화가 실패했다.',
          en: 'GenericJackson2JsonRedisSerializer omits the type id for final list types. Lists produced by Stream.toList() fall into that case, so deserialization failed.',
        },
        solution: {
          ko: '캐시 대상 메서드가 ArrayList를 반환하도록 바꾸고, @Cacheable이 내부 호출로 우회되지 않도록 조회 로직을 별도 클래스로 분리했다.',
          en: 'Changed the cached method to return an ArrayList and moved the lookup into a separate class so @Cacheable is not bypassed by self-invocation.',
        },
        result: {
          ko: '캐시에 저장한 값이 그대로 조회된다.',
          en: 'Cached values are read back correctly.',
        },
      },
    ],
    repoUrl: 'https://github.com/ChadJung/membership-service',
  },
]
