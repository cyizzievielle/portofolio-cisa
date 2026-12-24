import {
  SiHtml5, SiCss as SiCss3, SiJavascript, SiReact, SiTailwindcss,
  SiPhp, SiLaravel, SiCodeigniter, SiNodedotjs,
  SiMysql, SiMariadb, SiSqlite, SiMongodb,
  SiGithub, SiDiscord,
  SiTypescript, SiNextdotjs, SiAngular, SiVite,
  SiGit, SiFigma, SiPostman, SiDocker, SiNpm,
  SiVercel, SiCpanel, SiDiagramsdotnet
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { HiServerStack } from "react-icons/hi2";
import type { FeatureIconKey } from "../components/ui/CustomIcons";

export type Skill = {
  name: string;
  icon: React.ReactNode;
  color: string;
};

export type SkillGroup = {
  title: string;
  iconName: FeatureIconKey;
  subtitle: string;
  items: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    iconName: "palette",
    subtitle: "Interfaces & Motion",
    items: [
      { name: "HTML5", icon: <SiHtml5 />, color: "#E34F26" },
      { name: "CSS3", icon: <SiCss3 />, color: "#1572B6" },
      { name: "JavaScript (ES6+)", icon: <SiJavascript />, color: "#D4A017" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
      { name: "React.js", icon: <SiReact />, color: "#38BDF8" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "currentColor" },
      { name: "Angular", icon: <SiAngular />, color: "#DD0031" },
      { name: "Vite", icon: <SiVite />, color: "#646CFF" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend",
    iconName: "server",
    subtitle: "APIs & Architecture",
    items: [
      { name: "PHP", icon: <SiPhp />, color: "#777BB4" },
      { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20" },
      { name: "CodeIgniter 4", icon: <SiCodeigniter />, color: "#EF4223" },
      { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
    ],
  },
  {
    title: "Database",
    iconName: "database",
    subtitle: "Storage & Modeling",
    items: [
      { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
      { name: "MariaDB", icon: <SiMariadb />, color: "#3C7A89" },
      { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
      { name: "SQLite", icon: <SiSqlite />, color: "#4A82A8" },
    ],
  },
  {
    title: "Tools & Cloud",
    iconName: "wrench",
    subtitle: "Workflow & Deployment",
    items: [
      { name: "VS Code", icon: <VscVscode />, color: "#007ACC" },
      { name: "Git", icon: <SiGit />, color: "#F05032" },
      { name: "GitHub", icon: <SiGithub />, color: "currentColor" },
      { name: "Figma", icon: <SiFigma />, color: "#F24E1E" },
      { name: "Postman", icon: <SiPostman />, color: "#FF6C37" },
      { name: "Docker", icon: <SiDocker />, color: "#2496ED" },
      { name: "npm", icon: <SiNpm />, color: "#CB3837" },
      { name: "Vercel", icon: <SiVercel />, color: "currentColor" },
      { name: "cPanel", icon: <SiCpanel />, color: "#FF6C2C" },
      { name: "draw.io", icon: <SiDiagramsdotnet />, color: "#F08705" },
      { name: "Pterodactyl", icon: <HiServerStack />, color: "#4f8fff" },
      { name: "Discord Bot", icon: <SiDiscord />, color: "#5865F2" },
    ],
  },
];
