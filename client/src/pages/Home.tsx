/**
 * Obsidian Signal: composição editorial assimétrica com preto obsidiana,
 * Space Grotesk + DM Sans, labels mono e movimento progressivo no scroll.
 */
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  ChevronRight,
  CircleDot,
  Command,
  Cpu,
  Menu,
  MoveUpRight,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";

const logo = "/manus-storage/black-sheep-logo_d45bd22f.png";
const heroTexture = "/manus-storage/black-sheep-hero-orbit_82327e3d.png";
const processTexture = "/manus-storage/black-sheep-process-flow_e365f306.png";
const servicesTexture = "/manus-storage/black-sheep-services-grid_31f0bac6.png";

const services = [
  {
    index: "01",
    icon: Bot,
    title: "Agentes de IA",
    text: "Sistemas que conversam, decidem e executam tarefas dentro da operação da sua empresa.",
    tag: "Autonomia",
  },
  {
    index: "02",
    icon: Workflow,
    title: "Automação de processos",
    text: "Eliminamos trabalho repetitivo e ligamos as ferramentas que já fazem parte do seu negócio.",
    tag: "Eficiência",
  },
  {
    index: "03",
    icon: Cpu,
    title: "Software à medida",
    text: "Construímos produtos digitais específicos para o seu contexto, com clareza e escala.",
    tag: "Vantagem",
  },
];

const process = [
  ["01", "Mapear", "Encontramos onde o tempo, o dinheiro e a energia estão a desaparecer."],
  ["02", "Desenhar", "Transformamos a oportunidade num sistema simples de entender e usar."],
  ["03", "Activar", "Implementamos, medimos e deixamos a operação a trabalhar 24/7."],
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 30);
      setProgress(scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      }),
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="site-shell">
      <div className="noise" aria-hidden="true" />
      <div className="scroll-rail" aria-hidden="true">
        <span style={{ transform: `scaleY(${progress})` }} />
        <small>{String(Math.round(progress * 100)).padStart(2, "0")}</small>
      </div>

      <nav className={`site-nav ${scrolled ? "nav-scrolled" : ""}`}>
        <button className="brand-lockup" onClick={() => scrollTo("hero")} aria-label="Voltar ao início">
          <img src={logo} alt="Black Sheep" />
          <span>BLACK <b>SHEEP</b><em>/ AI STUDIO</em></span>
        </button>
        <div className="nav-links">
          <button onClick={() => scrollTo("services")}>Capacidades</button>
          <button onClick={() => scrollTo("process")}>Método</button>
          <button onClick={() => scrollTo("contact")}>Contacto</button>
        </div>
        <button className="nav-cta" onClick={() => scrollTo("contact")}>Falar connosco <ArrowUpRight size={15} /></button>
        <button className="menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={() => scrollTo("services")}>Capacidades</button>
          <button onClick={() => scrollTo("process")}>Método</button>
          <button onClick={() => scrollTo("contact")}>Contacto</button>
        </div>
      )}

      <section className="hero" id="hero">
        <div className="hero-image" style={{ backgroundImage: `url(${heroTexture})` }} />
        <div className="hero-glow" />
        <div className="hero-coordinates">[ 00. BLACK SHEEP / INTELLIGENT SYSTEMS ]</div>
        <div className="hero-copy">
          <div className="eyebrow reveal-up"><CircleDot size={11} /> Agência de IA para negócios em movimento</div>
          <h1 className="hero-title reveal-up delay-1">Transformamos<br /><span>processos</span><br />com <i>IA.</i></h1>
          <div className="hero-bottom reveal-up delay-2">
            <p>Agentes de IA e softwares personalizados para o seu negócio, gerando receita, automatizando processos e trabalhando 24/7, sem folgas.</p>
            <button className="primary-button" onClick={() => scrollTo("contact")}>Descobrir o próximo sistema <ArrowDownRight size={17} /></button>
          </div>
        </div>
        <div className="hero-mark"><div className="mark-stamp"><span>BS / 001</span><img src={logo} alt="" /><b>ACTIVE INTELLIGENCE</b></div></div>
        <div className="scroll-cue"><span>Scroll para explorar</span><ArrowDownRight size={16} /></div>
      </section>

      <section className="signal-strip">
        <div>BLACK SHEEP / INTELLIGENCE THAT MOVES</div><div>AGENTS — AUTOMATION — SOFTWARE</div><div>24/7 / ALWAYS ON</div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-aside" data-reveal><span>[ 01. CAPACIDADES ]</span><div className="aside-line" /></div>
        <div className="section-main">
          <div className="intro-row" data-reveal>
            <div><span className="eyebrow">A operação muda aqui</span><h2>Menos tarefas.<br /><em>Mais movimento.</em></h2></div>
            <p>Não vendemos ferramentas isoladas. Criamos sistemas que entendem o seu negócio e começam a produzir valor onde antes existia fricção.</p>
          </div>
          <div className="service-grid" style={{ backgroundImage: `url(${servicesTexture})` }}>
            {services.map(({ index, icon: Icon, title, text, tag }, i) => (
              <article className="service-card" data-reveal key={title} style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="card-top"><span>{index} / 03</span><ArrowUpRight size={18} /></div>
                <div className="icon-frame"><Icon size={24} strokeWidth={1.4} /></div>
                <h3>{title}</h3><p>{text}</p>
                <div className="card-tag"><Sparkles size={12} /> {tag}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section statement-section">
        <div className="statement-orbit" />
        <div className="statement-content" data-reveal>
          <span className="eyebrow"><BrainCircuit size={13} /> A pergunta certa</span>
          <p>Se uma pessoa repete a mesma tarefa todos os dias, <strong>existe um sistema melhor à espera.</strong></p>
          <span className="statement-note">[ Não automatizamos por automatizar. Automatizamos para libertar. ]</span>
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="section-aside" data-reveal><span>[ 02. MÉTODO ]</span><div className="aside-line" /></div>
        <div className="section-main">
          <div className="process-heading" data-reveal><span className="eyebrow">Do caos ao sistema</span><h2>Uma forma mais<br /><em>inteligente</em> de avançar.</h2></div>
          <div className="process-visual" style={{ backgroundImage: `url(${processTexture})` }}>
            {process.map(([number, title, text], i) => (
              <div className="process-step" data-reveal key={number} style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="step-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div><ChevronRight size={19} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="proof-section">
        <div className="proof-system-line"><span>[ SYSTEM READOUT / 03 ]</span><span>LIVE / OPERATIONAL</span><span>BLACK SHEEP AI</span></div>
        <div className="proof-kicker">A matemática do seu próximo nível</div>
        <div className="proof-grid" data-reveal>
          <div><strong>24/7</strong><span>tempo de operação sem pausa</span></div>
          <div><strong>∞</strong><span>processos que podem evoluir</span></div>
          <div><strong>01</strong><span>sistema desenhado para si</span></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit" />
        <div className="contact-copy" data-reveal><span className="eyebrow">[ 03. PRÓXIMO PASSO ]</span><h2>Onde o seu negócio<br /><em>pode ir mais longe?</em></h2><p>Conte-nos o que hoje está a travar o crescimento. Nós mostramos o que uma operação com IA pode desbloquear.</p><a className="primary-button" href="mailto:ola@blacksheep.ai">Abrir conversa <MoveUpRight size={17} /></a></div>
        <div className="contact-side"><Command size={17} /><span>BLACK SHEEP / 2026</span><span>MADE FOR THE UNUSUAL</span></div>
      </section>

      <footer><img src={logo} alt="Black Sheep" /><span>Inteligência que não tira folga.</span><span>© 2026 Black Sheep AI Studio</span></footer>
    </main>
  );
}
