import type { Experience } from './types'

/**
 * @file 경력 콘텐츠.
 * 개별 SI 프로젝트는 projects.ts 로 분리하고, 여기서는 회사 단위 + 성과 불릿만 다룬다.
 * 성과 불릿은 "무엇을 → 어떻게 → 정량 결과" 형태. 수치가 비어 있는 항목은
 * 추후 실제 측정값으로 교체할 것.
 */
export const experiences: Experience[] = [
  {
    id: 'gnt-solution',
    company: { ko: '(주)지앤티솔루션', en: 'GNT Solution' },
    role: {
      ko: 'LE (Lead Engineer) · 모빌리티사업본부 TI 팀장 (Back-end)',
      en: 'Lead Engineer · Technology Innovation Team Lead, Mobility Division (Back-end)',
    },
    period: { ko: '2021.08 - 재직 중', en: 'Aug 2021 - Present' },
    location: { ko: '서울 가산', en: 'Gasan, Seoul' },
    achievements: {
      ko: [
        '교통정보 REST Open API 고도화 및 운영: 응답 구조를 표준화하면서 기존 이용처의 하위 호환 유지. 네이버, 카카오맵, 내비게이션 업체에 제공',
        'DB 마이그레이션 2회 수행: Oracle → PostgreSQL 70GB(59개 테이블), 공간 데이터 MySQL → PostgreSQL(PostGIS). 스키마 표준화, 정합성 검증, 쿼리 튜닝',
        '단일 서버 구조(Web/WAS 통합)를 3-Tier 이중화 구조(Web/WAS/DB, 총 6대)로 전환해 단일 장애점 제거',
        'GitLab–Jenkins 자동 빌드/배포 파이프라인을 구축해 개발 서버 수동 배포 절차를 제거 (운영 서버는 폐쇄망이라 수동 배포 유지)',
        '팀 단위 JIRA 도입을 제안·구축해 PM·개발자 간 이슈와 진행 현황 관리 절차를 정립',
      ],
      en: [
        'Enhanced and operated a traffic-information REST Open API: standardized the response structure while keeping backward compatibility for existing consumers such as Naver, Kakao Map and navigation providers',
        'Carried out two database migrations: Oracle → PostgreSQL (70GB, 59 tables) and spatial data from MySQL → PostgreSQL (PostGIS), with schema standardization, integrity validation and query tuning',
        'Migrated a single-server stack (combined Web/WAS) to a 3-tier redundant architecture (Web/WAS/DB, 6 servers), removing the single point of failure',
        'Built an automated GitLab–Jenkins build/deploy pipeline that removed manual deployment to the dev server (production stays manual because it sits on an isolated network)',
        'Proposed and set up team-wide JIRA adoption, establishing an issue- and progress-tracking process between PMs and developers',
      ],
    },
  },
]
