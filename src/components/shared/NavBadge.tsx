import {
  HiAcademicCap, HiBriefcase, HiCodeBracket, HiEnvelope, HiHeart,
  HiIdentification, HiSparkles, HiSquares2X2, HiWrenchScrewdriver,
} from "react-icons/hi2";

const iconMap: Record<string, React.ReactNode> = {
  About: <HiIdentification />,
  Education: <HiAcademicCap />,
  Experience: <HiBriefcase />,
  Services: <HiWrenchScrewdriver />,
  Skills: <HiCodeBracket />,
  Projects: <HiSquares2X2 />,
  Certificates: <HiSparkles />,
  Hobbies: <HiHeart />,
  Contact: <HiEnvelope />,
};

export function NavBadge({ label, iconOnly }: { label: string; iconOnly?: boolean }) {
  const icon = iconMap[label] ?? <HiSparkles />;
  if (iconOnly) return <>{icon}</>;
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#b86b77]/10 text-base text-[#b86b77] dark:text-[#d99ba5]">
      {icon}
    </span>
  );
}
