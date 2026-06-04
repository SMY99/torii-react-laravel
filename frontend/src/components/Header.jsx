function Header({ links }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e3e3dd] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-12">
        <a href="#hero" className="text-xl font-semibold text-[#1a1c19]">Torii Dojo</a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#51443f] md:flex">
          {links.map(link => (
            <a key={link.href} href={link.href} className="transition hover:text-[#8f1b11]">
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#footer" className="inline-flex items-center rounded-full border border-[#8f1b11] bg-[#8f1b11] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#a83426]">
          Записаться
        </a>
      </div>
    </header>
  );
}

export default Header;
