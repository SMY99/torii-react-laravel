import { useMemo, useState } from 'react';
import stages from './data/stages';
import Header from './components/Header';
import Footer from './components/Footer';
import StageCard from './components/StageCard';

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = stages[activeIndex];

  const navLinks = useMemo(
    () => [
      { label: 'Главная', href: '#hero' },
      { label: 'Этапы', href: '#stages' },
      { label: 'О клубе', href: '#about' },
      { label: 'Контакты', href: '#footer' }
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[#fafaf3] text-[#1a1c19]">
      <Header links={navLinks} />

      <main className="relative overflow-hidden">
        <section id="hero" className="relative px-6 py-20 lg:px-12 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(171,85,54,0.16),_transparent_45%)] pointer-events-none" />
          <div className="relative mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div className="space-y-6">
                <p className="inline-flex rounded-full border border-[#8f1b11] px-4 py-1 text-xs uppercase tracking-[0.24em] text-[#8f1b11]">
                  Путь Torii
                </p>
                <h1 className="text-4xl font-semibold leading-tight text-[#1a1c19] sm:text-5xl lg:text-6xl">
                  Профессиональный клуб айкидо с ясным путём развития
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[#51443f] sm:text-lg">
                  Новое приложение сохраняет шапку и футер, упрощает структуру и переводит путь клиента в понятный визуальный интерфейс.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <a href="#stages" className="inline-flex items-center justify-center rounded-full bg-[#8f1b11] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a83426]">
                    Изучить этапы
                  </a>
                  <a href="#about" className="inline-flex items-center justify-center rounded-full border border-[#8f1b11] bg-white px-6 py-3 text-sm font-semibold text-[#8f1b11] transition hover:border-[#a83426] hover:text-[#a83426]">
                    О клубе
                  </a>
                </div>
              </div>

              <div className="rounded-[28px] border border-[#e3e3dd] bg-white/90 p-8 shadow-[0_25px_80px_rgba(139,142,144,0.12)] backdrop-blur-md">
                <div className="mb-6 flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ffdad4] text-[#8f1b11]">01</span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#59413d]">Этап практики</p>
                    <h2 className="text-2xl font-semibold text-[#1a1c19]">Первый шаг</h2>
                  </div>
                </div>
                <p className="mb-6 text-sm leading-7 text-[#51443f]">
                  Знакомство с залом, простыми движениями и основами контроля. Никакой суеты — только уважительная, спокойная атмосфера.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-[#f4f4ee] p-4 text-sm text-[#494845]">
                    <strong className="block text-xs uppercase tracking-[0.2em] text-[#6c5d58]">Длительность</strong>
                    90 минут
                  </div>
                  <div className="rounded-3xl bg-[#f4f4ee] p-4 text-sm text-[#494845]">
                    <strong className="block text-xs uppercase tracking-[0.2em] text-[#6c5d58]">Формат</strong>
                    Индивидуальное вступление + общая разминка
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="stages" className="relative px-6 pb-20 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col gap-3 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-[#8f1b11]">Пять шагов к клубу</p>
              <h2 className="text-3xl font-semibold leading-tight text-[#1a1c19] sm:text-4xl">
                Этапы тренировочного пути
              </h2>
              <p className="mx-auto max-w-2xl text-base leading-7 text-[#51443f]">
                Каждый шаг оформлен как карточка с ключевой идеей, компонентами и результатом.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[0.65fr_0.35fr]">
              <div className="space-y-6">
                {stages.map((stage, index) => (
                  <button key={stage.id} type="button" className={`w-full rounded-[28px] border p-6 text-left transition hover:border-[#8f1b11] ${activeIndex === index ? 'border-[#8f1b11] bg-[#fff5f1]' : 'border-[#e3e3dd] bg-white'}`} onClick={() => setActiveIndex(index)}>
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.28em] text-[#8f1b11]">Этап {stage.step}</p>
                        <h3 className="text-xl font-semibold text-[#1a1c19]">{stage.title}</h3>
                      </div>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#ffe3de] text-[#8f1b11] text-base font-semibold">
                        {stage.code}
                      </span>
                    </div>
                    <p className="text-sm leading-7 text-[#51443f]">{stage.description}</p>
                  </button>
                ))}
              </div>

              <StageCard stage={activeStage} />
            </div>
          </div>
        </section>

        <section id="about" className="px-6 pb-20 lg:px-12">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-[#e3e3dd] bg-white p-10 shadow-[0_24px_80px_rgba(139,142,144,0.08)]">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_0.3fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#8f1b11]">О клубе</p>
                <h2 className="mt-4 text-3xl font-semibold text-[#1a1c19] sm:text-4xl">Система Torii — минимализм, но глубокая практика</h2>
                <p className="mt-6 text-base leading-8 text-[#51443f]">
                  Мы сохранили атмосферу прототипа и сделали её удобной: четкая навигация, адаптивная верстка, понятные этапы и интерфейс.
                </p>
                <ul className="mt-8 space-y-4 text-sm leading-7 text-[#51443f]">
                  <li>• спокойная школа с упором на осознанность и технику.</li>
                  <li>• ясная дорожная карта развития от знакомства до постоянной практики.</li>
                  <li>• цифровой интерфейс с шапкой и футером для простоты навигации.</li>
                </ul>
              </div>
              <div className="space-y-4 rounded-[28px] bg-[#fafaf3] p-7">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#59413d]">Контроль качества</p>
                  <p className="mt-3 text-sm leading-7 text-[#51443f]">Регулярные аттестации и обратная связь помогают расти без лишнего давления.</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#59413d]">Комьюнити</p>
                  <p className="mt-3 text-sm leading-7 text-[#51443f]">Семинары, выезды и совместные тренировки делают путь осмысленным.</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#59413d]">Удобство</p>
                  <p className="mt-3 text-sm leading-7 text-[#51443f]">Четкая структура сайта и адаптация для мобильных устройств.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
