import { motion } from 'motion/react';
import { Instagram, MessageCircle, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Instagram,
      label: 'Instagram',
      href: '#',
      color: '#E4405F',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: '#',
      color: '#25D366',
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:custava@example.com',
      color: '#6B7280',
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-100 to-white border-t border-gray-200 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="mb-4">CUSTAVA</h3>
            <p className="text-gray-600">
              Jasa styling avatar Roblox profesional. Transform your avatar, elevate
              your presence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Features', 'Portfolio', 'Pricing', 'Order'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => {
                      const href = `#${link.toLowerCase().replace(' ', '-')}`;
                      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-600 hover:text-black transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg shadow-black/5 border border-gray-200 hover:border-gray-300 transition-all"
                    title={social.label}
                  >
                    <Icon className="w-5 h-5" style={{ color: social.color }} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-600">
            © {currentYear} CUSTAVA. All rights reserved. Made with 💜 for Roblox
            community
          </p>
        </div>
      </div>
    </footer>
  );
}
