import Link from 'next/link';
import BagIcon from '../icons/BagIcon';

const NAVIGATION_LINKS = [
  {
    label: 'Furniture',
    href: '/',
  },
  {
    label: 'Shop',
    href: '/',
  },
  {
    label: 'About Us',
    href: '/',
  },
  {
    label: 'Contact',
    href: '/',
  },
];

const Header = () => {
  return (
    <div className="flex items-center justify-between w-full bg-transparent px-20 py-10 max-w-[1440px] mx-auto">
      <p className="text-[28px] font-bold text-white">Panto</p>
      <nav className="text-white font-medium">
        <ul className="flex items-center gap-16 text-lg">
          {NAVIGATION_LINKS.map((link) => (
            <li key={link.label}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="relative size-8 cursor-pointer group">
        <BagIcon className="text-white size-8 group-active:scale-95 transition-all duration-200" />
        <div className="text-white size-4 absolute top-0 right-0 z-100 rounded-full bg-orange flex items-center justify-center transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1">
          1
        </div>
      </div>
    </div>
  );
};

export default Header;
