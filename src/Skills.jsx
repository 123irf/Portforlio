import { FiCircle } from 'react-icons/fi';
import {
  LuSmartphone,
  LuWebhook,
  LuPlug,
  LuListTodo,
} from 'react-icons/lu';
import {
  SiReact,
  SiJavascript,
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
  SiGithub,
  SiPostman,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const SKILL_ICONS = {
  'React.js': SiReact,
  JavaScript: SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  'Responsive Design': LuSmartphone,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  Python: SiPython,
  Django: SiDjango,
  FastAPI: SiFastapi,
  LangChain: SiLangchain,
  LangGraph: SiLanggraph,
  'REST APIs': LuWebhook,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  RabbitMQ: SiRabbitmq,
  BullMQ: LuListTodo,
  'Git & GitHub': SiGithub,
  'VS Code': VscVscode,
  Postman: SiPostman,
  'API Integration': LuPlug,
};

const SKILL_ROWS = [
  {
    direction: 'left',
    items: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Responsive Design',
      'Node.js',
      'Express.js',
      'Python',
      'Django',
      'FastAPI',
      'LangChain',
    ],
  },
  {
    direction: 'right',
    items: [
      'LangGraph',
      'REST APIs',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'RabbitMQ',
      'BullMQ',
      'Git & GitHub',
      'VS Code',
      'Postman',
      'API Integration',
    ],
  },
];

function SkillItem({ name }) {
  const SkillIcon = SKILL_ICONS[name] || FiCircle;
  return (
    <div className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-blue-500/20 bg-[#070b13]/80 px-5 py-3 text-sm sm:text-base font-medium text-gray-300 transition-all duration-300 hover:border-sky-400/60 hover:bg-blue-950/40 hover:text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.18)]">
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
    <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Technical Skills
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-400">
            Technologies &amp; tools I build with
          </p>
        </div>

        <div className="relative space-y-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {SKILL_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="marquee-row overflow-hidden py-1">
              <div
                className={`flex w-max ${
                  row.direction === 'left'
                    ? 'animate-marquee-left'
                    : 'animate-marquee-right'
                }`}
              >
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex shrink-0 items-center gap-4 pr-4"
                  >
                    {row.items.map((item) => (
                      <SkillItem key={`${dupIndex}-${item}`} name={item} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
