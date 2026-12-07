import type { Profile } from './types'

/**
 * @file 프로필 / 히어로 콘텐츠.
 * 실제 정보 기반. 슬로건은 제안값이므로 자유롭게 교체 가능.
 */
export const profile: Profile = {
  name: {
    ko: '정상준',
    en: 'Sangjun Jung',
  },
  title: {
    ko: 'Back-end Engineer · LE (Lead Engineer), TI 팀장',
    en: 'Back-end Engineer · Lead Engineer, Technology Innovation Team Lead',
  },
  slogan: {
    ko: '공공 교통 분야 시스템의 백엔드를 설계부터 운영까지 맡아 온 엔지니어입니다. Open API 운영, DB 마이그레이션, 서버 이중화 전환을 직접 수행했습니다.',
    en: 'A back-end engineer who has owned public-sector traffic systems from design through operations, including Open API operation, database migrations and the move to redundant server infrastructure.',
  },
  email: 'jungsj11@gmail.com',
  github: 'https://github.com/ChadJung',
  blog: '',
}
