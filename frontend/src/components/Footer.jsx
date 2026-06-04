function Footer() {
  return (
    <footer id="footer" className="border-t border-[#e3e3dd] bg-[#f7f5f0] px-6 py-14 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#8f1b11]">Torii Club</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#51443f]">
            Клуб айкидо с ясной дорожной картой развития, честной атмосферой и вниманием к каждому ученику.
          </p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#8f1b11]">Контакты</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-[#51443f]">
            <li>Москва, ул. Примерная, 12</li>
            <li>hello@torii-club.ru</li>
            <li>+7 (495) 123-45-67</li>
          </ul>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#8f1b11]">Навигация</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-[#51443f]">
            <li><a href="#hero" className="transition hover:text-[#8f1b11]">Главная</a></li>
            <li><a href="#stages" className="transition hover:text-[#8f1b11]">Этапы</a></li>
            <li><a href="#about" className="transition hover:text-[#8f1b11]">О клубе</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 border-t border-[#e3e3dd] pt-6 text-center text-sm text-[#7a706b]">
        © 2026 Torii Dojo. Все права защищены.
      </div>
    </footer>
  );
}

export default Footer;
