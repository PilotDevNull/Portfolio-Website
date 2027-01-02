export const site = {
  name: 'Jawad Kachbal',
  title: 'Software Engineer',
  url: 'https://jawadkachbal.com',
  email: 'jawadkachbal@outlook.com',
  github: 'https://github.com/PilotDevNull',
  githubHandle: 'PilotDevNull',
  linkedin: 'https://www.linkedin.com/in/jawadkachbal',
  location: 'Durban, South Africa',
  cv: '/files/Jawad_Kachbal_CV.pdf',
  description:
    'Jawad Kachbal is a software engineer and UKZN Computer Science graduate who builds full-stack systems, native apps and AI agents, end to end.',
};

export const about = [
  'I finished my BSc in Computer Science & Information Technology at the University of KwaZulu-Natal in 2026, with a double major in Computer Science and Mathematics. I like owning a system end to end: the architecture, the data, the server and the last detail of the interface.',
  'Right now that means CropMark, a cloud-based shop management system I designed and built alone for a working print shop and now offer to others at cropmark.co.za, and Moodonic, a native C++ music player that analyses your library and maps it by mood. At university I led Confident Agent, an AI agent that checks its own code against real API specifications before handing it over.',
  'Before and during my degree I spent over five years at RM Graphic Solutions in Durban, first in IT support and hardware, then in sales and account management. I know what breaks in the real world, and I know how to explain it to the person it broke for.',
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Backend & web',
    items: ['FastAPI', 'SQLAlchemy & Alembic', 'PostgreSQL', 'REST & Server-Sent Events', 'Next.js & React', 'Docker Compose'],
  },
  {
    group: 'Native & systems',
    items: ['C++20', 'Qt 6', 'Multi-threading', 'Audio DSP', 'CMake & vcpkg', 'Unity 6 & HLSL'],
  },
  {
    group: 'AI & data',
    items: ['Agentic AI architecture', 'LLM tool use', 'Benchmark & evaluator design', 'BERT fine-tuning', 'PyTorch', 'scikit-learn'],
  },
  {
    group: 'Languages & tools',
    items: ['Python', 'TypeScript', 'Java', 'C#', 'SQL', 'Git & GitHub', 'pytest', 'Hardware & troubleshooting'],
  },
];

export const experience = [
  {
    role: 'IT Support & Hardware Technician',
    org: 'RM Graphic Solutions, Durban',
    time: 'Jan 2021 – Present',
    points: [
      'End-to-end support across desktops and laptops: diagnosing hardware and software faults, installs, upgrades, backups and data recovery.',
      'Build and configure custom PCs to client and business requirements.',
    ],
  },
  {
    role: 'Sales Representative, Junior to Senior',
    org: 'RM Graphic Solutions, Durban',
    time: 'Jan 2023 – Jan 2026',
    points: [
      'Ran day-to-day print shop operations between the sales and production teams.',
      'Managed key client accounts from enquiry and quote to invoice and delivery.',
    ],
  },
];

export const education = [
  {
    degree: 'BSc Computer Science & Information Technology',
    org: 'University of KwaZulu-Natal',
    time: '2023 – 2026',
    note: 'Double major in Computer Science and Mathematics.',
  },
  {
    degree: 'National Senior Certificate, Technical Stream',
    org: 'George Campbell School of Technology',
    time: '2017 – 2020',
    note: 'Electrical Technology (Digital Systems).',
  },
];

export const languages = ['English (home language)', 'Afrikaans (first additional)', 'isiZulu (beginner)'];
