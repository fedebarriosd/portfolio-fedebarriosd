// Skills shown on the About page. Each group gets an accent color by position (see Skills.jsx).
// `stacks` are visually grouped bundles of skills (e.g. MERN). `Custom` replaces the icon with any JSX.
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiPostgresql,
  SiSqlite,
  SiGit,
  SiReact,
  SiVite,
  SiNodedotjs,
  SiBootstrap,
  SiReactrouter,
  SiTailwindcss,
  SiCmake,
  SiLinux,
  SiArchlinux,
  SiGnubash,
  SiVim,
  SiMongodb,
  SiExpress,
} from 'react-icons/si';
import { FaGithub, FaUserGraduate } from 'react-icons/fa';
import { PiFlowArrowBold } from 'react-icons/pi';
import ReactCountryFlag from 'react-country-flag';

export const skillGroups = [
  {
    category: 'Lenguajes',
    items: [
      { Icon: SiC, label: 'C' },
      { Icon: SiCplusplus, label: 'C++' },
      { Icon: SiJavascript, label: 'JavaScript' },
      { Icon: SiHtml5, label: 'HTML' },
      { Icon: SiCss, label: 'CSS' },
      { Icon: PiFlowArrowBold, label: 'PseInt' },
    ],
  },
  {
    category: 'Frameworks',
    items: [
      { Icon: SiCmake, label: 'CMake' },
      { Icon: SiVite, label: 'Vite' },
      { Icon: SiBootstrap, label: 'Bootstrap' },
      { Icon: SiReactrouter, label: 'React Router' },
      { Icon: SiTailwindcss, label: 'Tailwind' },
    ],
    stacks: [
      {
        label: 'MERN',
        accent: 'navy',
        items: [
          { Icon: SiMongodb, label: 'MongoDB' },
          { Icon: SiExpress, label: 'Express' },
          { Icon: SiReact, label: 'React' },
          { Icon: SiNodedotjs, label: 'Node.js' },
        ],
      },
    ],
  },
  {
    category: 'Bases de Datos',
    items: [
      { Icon: SiPostgresql, label: 'PostgreSQL' },
      { Icon: SiSqlite, label: 'SQLite' },
      { Icon: SiMongodb, label: 'MongoDB' },
    ],
  },
  {
    category: 'GNU / Linux',
    items: [
      { Icon: SiLinux, label: 'GNU/Linux' },
      { Icon: SiArchlinux, label: 'Arch' },
      { Icon: SiGnubash, label: 'Bash' },
    ],
  },
  {
    category: 'Herramientas',
    items: [
      { Icon: SiGit, label: 'Git' },
      { Icon: FaGithub, label: 'GitHub' },
      { Icon: SiVim, label: 'Vim' },
    ],
  },
  {
    category: 'Otros',
    items: [
      { Icon: FaUserGraduate, label: 'Téc. Informático' },
      {
        Custom: (
          <ReactCountryFlag
            countryCode="GB"
            svg
            style={{ width: '1.75rem', height: '1.75rem', borderRadius: '0' }}
            title="Bilingüe Inglés"
          />
        ),
        label: 'Bilingüe Inglés',
      },
    ],
  },
];

// Stacks by label (e.g. 'MERN'), so other pages can show the same box as the Skills page.
export const stacksByLabel = Object.fromEntries(
  skillGroups.flatMap((g) => g.stacks ?? []).map((s) => [s.label, s]),
);
