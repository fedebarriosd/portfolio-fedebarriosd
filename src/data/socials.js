import { Mail, MessageCircle } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

export const EMAIL = 'fedebarriosd@proton.me';

// Social links shown as icon buttons on the About and Contact pages.
export const socials = [
  { href: `mailto:${EMAIL}`, Icon: Mail, label: 'Email' },
  {
    href: 'https://wa.me/595981598367?text=Hola%20Fede%2C%20vi%20tu%20portfolio%20y%20quiero%20contactarte',
    Icon: MessageCircle,
    label: 'WhatsApp',
  },
  { href: 'https://github.com/Fedebarriosd', Icon: FaGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/federico-barrios-3ab481416', Icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/fedebarriosd', Icon: FaInstagram, label: 'Instagram' },
];
