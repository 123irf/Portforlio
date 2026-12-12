import { FiCircle } from 'react-icons/fi';
import {
  LuSmartphone,
  LuWebhook,
  LuPlug,
  LuListTodo,
  LuBrainCircuit,
  LuSparkles,
  LuGitBranch,
  LuLayers,
} from 'react-icons/lu';
import {
  SiReact,
  SiVite,
  SiRedux,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiDjango,
  SiFastapi,
  SiLangchain,
  SiLanggraph,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRabbitmq,
  SiDocker,
  SiGithubactions,
  SiVercel,
  SiGithub,
  SiPostman,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const SKILL_ICONS = {
  React: SiReact,
  Vite: SiVite,
  'Redux Toolkit': SiRedux,
  'Redux Saga': LuLayers,
  'JavaScript (ES6+)': SiJavascript,
  'Tailwind CSS': SiTailwindcss,
  HTML5: SiHtml5,
  CSS3: SiCss,
  'Responsive Design': LuSmartphone,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  Python: SiPython,
  Django: SiDjango,
  FastAPI: SiFastapi,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  'REST APIs': LuWebhook,
  RabbitMQ: SiRabbitmq,
  BullMQ: LuListTodo,
  LangChain: SiLangchain,
  LangGraph: SiLanggraph,
  'LLM Integration': LuBrainCircuit,
  'Prompt Engineering': LuSparkles,
  Docker: SiDocker,
  'GitHub Actions / CI/CD': SiGithubactions,
  Vercel: SiVercel,
  'Git & GitHub': SiGithub,
  Git: LuGitBranch,
  Postman: SiPostman,
  'VS Code': VscVscode,
  'API Integration': LuPlug,
};

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    items: [
      'React',
      'Vite',
      'Redux Toolkit',
      'Redux Saga',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Responsive Design',
    ],
  },
  {
    title: 'Backend & Databases',
    items: [
      'Node.js',
      'Express.js',
      'Python',
      'FastAPI',
      'Django',
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'REST APIs',
      'RabbitMQ',
      'BullMQ',
    ],
  },
  {
    title: 'AI & Agentic Workflows',
    items: [
      'LangChain',
      'LangGraph',
      'LLM Integration',
      'Prompt Engineering',
      'API Integration',
    ],
  },
  {
    title: 'DevOps & Tools',
    items: [
      'Docker',
      'GitHub Actions / CI/CD',
      'Vercel',
      'Git & GitHub',
      'Postman',
      'VS Code',
    ],
  },
];

function SkillItem({ name }) {
  const SkillIcon = SKILL_ICONS[name] || FiCircle;
  return (
    <div className="group inline-flex items-center gap-3 rounded-full border border-blue-500/20 bg-[#070b13]/80 px-4 py-2.5 text-sm sm:text-base font-medium text-gray-300 transition-all duration-300 hover:border-sky-400/60 hover:bg-blue-950/40 hover:text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.18)]">
      <SkillIcon
        className="w-5 h-5 shrink-0 text-sky-400 group-hover:text-sky-300 group-hover:scale-110 transition-transform duration-300"
        aria-hidden="true"
      />
      <span className="whitespace-nowrap">{name}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Technical Skills
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-400">
            Technologies &amp; tools I build production applications and AI agents with
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-blue-500/20 bg-[#05090f]/80 p-6 sm:p-7"
            >
              <h3 className="text-lg sm:text-xl font-bold text-sky-300 mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map((item) => (
                  <SkillItem key={item} name={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
