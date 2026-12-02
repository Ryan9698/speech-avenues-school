import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from './MobileMenu';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Staff', href: '/staff' },
  { name: 'Contact', href: '/contact' },
  { name: 'Resources', href: '/resources' },
  { name: 'FAQs', href: '/faqs' },
  { name: 'Calendar', href: '/calendar' },
  { name: 'Gallery', href: '/gallery' },
  {
    name: 'Donate',
    href: '/donate',
    external: true,
    featured: true,
    url: 'https://www.zeffy.com/en-US/donation-form/help-cca-secure-a-lasting-home-2?source=org-page',
  },
];

export default function Navbar() {
  return (
    <header className="w-full bg-pink-100 text-gray-800 shadow-sm border-b border-pink-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link
            href="https://speechavenues.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/images/satcschool.webp"
              alt="Visit Speech Avenues main website"
              width={120}
              height={60}
              className="rounded-md"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10 text-base font-medium items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.external ? link.url : link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className={`transition-colors duration-200 ${
                link.featured
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-xl '
                  : 'hover:text-pink-500'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile */}
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
