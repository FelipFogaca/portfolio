import {
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";
import "./SocialLinks.css";

export default function SocialLinks({ social }) {
  const links = [
    {
      key: "linkedin",
      label: "LinkedIn",
      href: social.linkedin,
      icon: <FaLinkedinIn />,
    },
    {
      key: "github",
      label: "GitHub",
      href: social.github,
      icon: <FaGithub />,
    },
    {
      key: "email",
      label: "Gmail",
      href: `mailto:${social.email}`,
      icon: <FaEnvelope />,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: social.whatsapp,
      icon: <FaWhatsapp />,
    },
    {
      key: "instagram",
      label: "Instagram",
      href: social.instagram,
      icon: <FaInstagram />,
    },
  ];

  return (
    <div className="social-links">
      {links.map((link) => (
        <a
          key={link.key}
          href={link.href}
          className="social-links__item"
          aria-label={link.label}
          title={link.label}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.icon}
        </a>
      ))}
     
    </div>
    
  );
}
