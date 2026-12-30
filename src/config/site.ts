export const education = {
  university: 'Korea University',
  department: 'Department of Cyber Defense',
  shortDepartment: 'Cyber Defense',
  status: 'Undergraduate Student',
  korean: '고려대학교 사이버국방학과 재학',
  // 학기 종료 후 아래 5개 값만 갱신합니다. 두 자리 소수 표기를 유지합니다.
  cumulativeGPA: '4.22',
  majorGPA: '4.26',
  scale: '4.50',
  credits: 78,
  asOf: '2026-12',
};

export const asOf = new Date(education.asOf + '-01T00:00:00Z');
export const asOfEN = asOf.toLocaleString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short' });
export const asOfKO = asOf.toLocaleString('ko-KR', { timeZone: 'UTC', year: 'numeric', month: 'long' });

const githubUser = 'Honggg1020';
export const profile = {
  name: 'Seokjin Hong',
  koreanName: '홍석진',
  title: 'Vulnerability Research & AI for Security',
  githubUser,
  github: 'https://github.com/' + githubUser,
  // 승인된 PDF를 public/assets에 넣고 '/assets/파일명.pdf'로 변경합니다.
  cvPDF: '' as string,
  description:
    'Seokjin Hong, a Cyber Defense undergraduate at Korea University, studies software vulnerabilities, system hacking, web security, reverse engineering, and AI for Security.',
  bioEN: [
    'I am an undergraduate student in the Department of Cyber Defense at Korea University, with interests in vulnerability research, system hacking, web security, and reverse engineering.',
    'My current focus is on understanding software vulnerabilities at a fundamental level, analyzing their root causes, and validating security findings through reproducible experiments.',
    'I am also exploring AI for Security, particularly the use of AI agents to assist vulnerability discovery, analysis, and validation.',
  ],
  bioKO: [
    '고려대학교 사이버국방학과에 재학 중인 학부생으로, 시스템 해킹, 웹 해킹, 리버스 엔지니어링 및 소프트웨어 취약점 연구에 관심을 가지고 있습니다.',
    '취약점의 발생 원리를 이해하고 실제 실행 환경에서 분석 결과를 재현 및 검증하는 역량을 기르는 데 집중하고 있습니다.',
    '또한 이러한 보안 기술을 기반으로 AI Agent를 활용한 취약점 발굴, 분석 및 검증 자동화 등 AI for Security 분야를 탐구하고 있습니다.',
  ],
  shortBio:
    'I study how software vulnerabilities arise and how to validate findings through reproducible experiments. I’m also exploring how AI agents can support this research.',
};

const system = 'System Hacking';
const web = 'Web Hacking';
const reverse = 'Reverse Engineering';
const ai = 'AI for Security';
const research = 'Vulnerability Research';
const binary = 'Binary Exploitation';
export const tags = [system, web, reverse, ai];
export const terminalFocus = [research, binary, reverse, ai];
export const interests = [
  research,
  system,
  web,
  reverse,
  binary,
  ai,
  'AI-assisted Vulnerability Analysis & Validation',
];
export const skills = [
  { label: 'Security Analysis', items: ['GDB', 'pwndbg', 'IDA', 'pwntools', 'Source Code Analysis'] },
  { label: 'Programming', items: ['C', 'Python'] },
  { label: 'Development Environment', items: ['Linux', 'Git', 'GitHub', 'Docker'] },
  {
    label: 'AI-assisted Research',
    items: [
      'Agent Harness',
      'Context & State Management',
      'Tool Integration',
      'Agent Skills',
      'AI-assisted Validation',
    ],
  },
];
export const sections = [
  ['Home', '/'],
  ['About', '/about/'],
  ['Projects', '/projects/'],
  ['Research', '/research/'],
  ['Write-ups', '/writeups/'],
  ['Awards & CTF', '/achievements/'],
  ['CV', '/cv/'],
] as const;
export const writeupCategories = [system, web, reverse, 'Cryptography', 'Miscellaneous'] as const;
export const researchAreas = [
  {
    title: 'Software Vulnerability Research',
    copy: '공개된 1-Day 사례를 바탕으로 소프트웨어 취약점의 원인을 살펴보고, 오픈소스 프로젝트에서 분석 결과와 검증 근거를 정리합니다.',
  },
  {
    title: 'AI-assisted Vulnerability Research',
    copy: 'AI Agent를 활용한 연구에서 관찰한 사실과 추론을 구분하고, 다른 사람이 같은 결과를 확인할 수 있도록 기록하는 방법을 탐구합니다.',
  },
];
