import { Mail, Github, Linkedin, Instagram, MessageCircle } from 'lucide-react';

export const EMAIL = 'fedebarriosd@proton.me';

// Social links shown as icon buttons on the About and Contact pages.
export const socials = [
  { href: `mailto:${EMAIL}`, Icon: Mail, label: 'Email' },
  {
    href: 'https://wa.me/595981598367?text=Hola%20Fede%2C%20vi%20tu%20portfolio%20y%20quiero%20contactarte',
    Icon: MessageCircle,
    label: 'WhatsApp',
  },
  { href: 'https://github.com/Fedebarriosd', Icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/federico-barrios-3ab481416', Icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/fedebarriosd', Icon: Instagram, label: 'Instagram' },
];
