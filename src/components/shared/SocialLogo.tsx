import { FaDiscord, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export function SocialLogo({ name }: { name: string }) {
  const logos: Record<string, React.ReactNode> = {
    Email: <MdEmail />,
    Instagram: <FaInstagram />,
    GitHub: <FaGithub />,
    LinkedIn: <FaLinkedin />,
    Discord: <FaDiscord />,
  };

  return (
    <span className="grid h-9 w-9 place-items-center text-2xl text-[#b86b77] dark:text-[#d99ba5]">
      {logos[name] ?? <MdEmail />}
    </span>
  );
}
