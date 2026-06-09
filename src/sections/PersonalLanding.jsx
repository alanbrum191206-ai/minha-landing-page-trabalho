import { companyLogo, customer1 } from '../assets/images';
import { instagram } from '../assets/icons';

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM0 8.75H5V24H0V8.75ZM7.5 8.75H12.1V10.8H12.2C12.9 9.72 14.45 8.5 16.75 8.5 21.25 8.5 22 11.38 22 15.58V24H16.98V16.48C16.98 14.98 16.95 12.96 14.7 12.96 12.4 12.96 12.1 14.7 12.1 16.36V24H7.5V8.75Z" />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PersonalLanding = () => {
  return (
    <>
      {/* ── HERO ────────────────────────────────────────────── */}
      <section
        id="home"
        className="min-h-screen bg-navy-dark flex items-center pt-24 pb-16 px-8 sm:px-16"
      >
        <div className="max-w-[1440px] mx-auto w-full grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* left */}
          <div className="space-y-8 order-2 lg:order-1">
            <span className="inline-block rounded-full border border-electric/40 bg-electric/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-electric-lt">
              Empresário & CEO
            </span>

            <h1 className="font-palanquin font-bold text-white leading-tight">
              <span className="block text-5xl sm:text-8xl">Alan</span>
              <span className="block text-5xl sm:text-8xl text-electric">Brum</span>
            </h1>

            <p className="max-w-lg text-lg leading-8 text-white/70 font-montserrat">
              Fundador da <span className="text-white font-semibold">New Gen Code & AI</span>.
              Transformo negócios com identidade digital de alto nível, landing pages
              estratégicas e soluções de inovação.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.instagram.com/the_alan.oficial/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-electric px-7 py-4 text-sm font-semibold text-white transition hover:bg-electric-lt shadow-blue"
              >
                <InstagramIcon />
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/alan-brum-951792285/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </div>

            {/* stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { value: '12+', label: 'Projetos entregues' },
                { value: '8', label: 'Clientes ativos' },
                { value: '100%', label: 'Compromisso' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                  <p className="font-palanquin text-3xl font-bold text-electric-lt">{s.value}</p>
                  <p className="mt-2 text-xs text-white/50 font-montserrat">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* right – profile card */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-4 rounded-[40px] bg-electric/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-navy-mid shadow-3xl">
                <img
                  src={customer1}
                  alt="Alan Brum"
                  className="h-[420px] w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jet/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-electric">
                      <img src={companyLogo} alt="New Gen" className="h-6 w-6 object-contain" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Alan Brum</p>
                      <p className="text-xs text-white/60">CEO · New Gen Code & AI</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOBRE ───────────────────────────────────────────── */}
      <section id="sobre" className="bg-off-white py-24 px-8 sm:px-16">
        <div className="max-w-[1440px] mx-auto grid gap-16 lg:grid-cols-2 items-center">
          {/* text */}
          <div className="space-y-6">
            <span className="inline-block rounded-full bg-electric/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-electric">
              Sobre mim
            </span>
            <h2 className="font-palanquin text-4xl sm:text-5xl font-bold text-jet leading-tight">
              Empreendedor com visão
              <span className="block text-electric"> estratégica</span>
            </h2>
            <p className="text-base leading-8 text-slate-600 max-w-lg font-montserrat">
              Sou Alan Brum, empresário e fundador da <strong>New Gen Code & AI</strong>.
              Minha missão é transformar a presença digital de empresas e profissionais com
              landing pages poderosas, identidade visual e soluções de alto impacto.
            </p>
            <p className="text-base leading-8 text-slate-600 max-w-lg font-montserrat">
              Acredito que toda empresa merece uma presença digital profissional. Por isso
              entrego projetos com foco em resultados concretos, clareza de comunicação e
              estética que transmite credibilidade.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Landing Pages', 'Identidade Digital', 'Inovação', 'Estratégia', 'Front-end'].map((tag) => (
                <span key={tag} className="rounded-full border border-electric/30 bg-electric/5 px-4 py-2 text-sm font-medium text-electric">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* card */}
          <div className="space-y-4">
            {[
              {
                icon: '🚀',
                title: 'Fundador & CEO',
                body: 'Lidero a New Gen Code & AI com foco em entregar soluções digitais que geram resultados reais para clientes.',
              },
              {
                icon: '💡',
                title: 'Especialista em Digital',
                body: 'Desenvolvimento de landing pages, identidade de marca e estratégias digitais para negócios em crescimento.',
              },
              {
                icon: '🤝',
                title: 'Parceiro de Negócios',
                body: 'Mais do que um prestador de serviços — sou um parceiro estratégico comprometido com o seu sucesso.',
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-0.5 transition-transform">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-jet mb-1 font-palanquin text-lg">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-6 font-montserrat">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEGÓCIOS ────────────────────────────────────────── */}
      <section id="negocios" className="bg-jet py-24 px-8 sm:px-16">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block rounded-full border border-electric/40 bg-electric/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-electric-lt">
                O que faço
              </span>
              <h2 className="mt-4 font-palanquin text-4xl font-bold text-white">
                Soluções que entrego
              </h2>
            </div>
            <p className="max-w-sm text-base text-white/60 font-montserrat">
              Projetos sob medida para empresas que querem crescer com presença digital profissional.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { num: '01', title: 'Landing Pages', body: 'Páginas de conversão com design premium, copy estratégico e identidade visual alinhada à sua marca.' },
              { num: '02', title: 'Identidade Digital', body: 'Criação de presença digital completa: logo, paleta, tipografia e guia de estilo para sua empresa.' },
              { num: '03', title: 'Sites Corporativos', body: 'Sites institucionais modernos, rápidos e responsivos que transmitem credibilidade e profissionalismo.' },
              { num: '04', title: 'Front-end Avançado', body: 'Desenvolvimento com React, Tailwind e tecnologias modernas para experiências digitais de alto nível.' },
              { num: '05', title: 'Consultoria Digital', body: 'Análise estratégica da sua presença online e plano de ação para melhorar resultados e conversões.' },
              { num: '06', title: 'IA & Inovação', body: 'Integração de ferramentas de inteligência artificial para automatizar e escalar seu negócio digital.' },
            ].map((item) => (
              <div key={item.num} className="group rounded-3xl border border-white/10 bg-white/5 p-8 hover:border-electric/50 hover:bg-electric/5 transition-all">
                <p className="font-palanquin text-4xl font-bold text-electric/30 group-hover:text-electric/60 transition-colors">{item.num}</p>
                <h3 className="mt-4 font-palanquin text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60 font-montserrat">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALERIA / SOCIAL ────────────────────────────────── */}
      <section id="galeria" className="bg-white py-24 px-8 sm:px-16">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="inline-block rounded-full bg-electric/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-electric">
              Redes sociais
            </span>
            <h2 className="font-palanquin text-4xl font-bold text-jet">
              Me acompanhe online
            </h2>
            <p className="max-w-xl mx-auto text-base text-slate-600 font-montserrat">
              Conteúdo sobre empreendedorismo, desenvolvimento digital e estilo de vida empresarial.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Instagram card */}
            <a
              href="https://www.instagram.com/the_alan.oficial/"
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden rounded-[32px] border border-slate-200 bg-off-white shadow-sm hover:-translate-y-1 transition-all hover:shadow-blue"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-navy-dark to-electric h-56 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mx-auto border-2 border-white/30">
                    <InstagramIcon />
                  </div>
                  <p className="text-white text-xl font-bold font-palanquin">@the_alan.oficial</p>
                  <p className="text-white/70 text-sm font-montserrat">Clique para ver o perfil</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-jet/30 via-transparent to-transparent" />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-electric text-white shadow-blue">
                      <InstagramIcon />
                    </div>
                    <div>
                      <p className="font-semibold text-jet">Instagram</p>
                      <p className="text-xs text-slate-500">@the_alan.oficial</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-electric text-sm font-semibold">
                    Ver perfil <ArrowIcon />
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-6 font-montserrat">
                  Fotos e conteúdo sobre empreendedorismo, projetos e estilo de vida com visão profissional.
                </p>
              </div>
            </a>

            {/* LinkedIn card */}
            <a
              href="https://www.linkedin.com/in/alan-brum-951792285/"
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden rounded-[32px] border border-slate-200 bg-off-white shadow-sm hover:-translate-y-1 transition-all hover:shadow-blue"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-[#0B2447] to-[#1D4ED8] h-56 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mx-auto border-2 border-white/30">
                    <LinkedInIcon />
                  </div>
                  <p className="text-white text-xl font-bold font-palanquin">Alan Brum</p>
                  <p className="text-white/70 text-sm font-montserrat">Clique para ver o perfil</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-jet/30 via-transparent to-transparent" />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-dark text-white shadow-3xl">
                      <LinkedInIcon />
                    </div>
                    <div>
                      <p className="font-semibold text-jet">LinkedIn</p>
                      <p className="text-xs text-slate-500">Alan Brum</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-electric text-sm font-semibold">
                    Ver perfil <ArrowIcon />
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-6 font-montserrat">
                  Perfil profissional com histórico de projetos, experiência como CEO e conexões estratégicas.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTATO ─────────────────────────────────────────── */}
      <section id="contato" className="bg-navy-dark py-24 px-8 sm:px-16">
        <div className="max-w-[1440px] mx-auto grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-6">
            <span className="inline-block rounded-full border border-electric/40 bg-electric/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-electric-lt">
              Contato
            </span>
            <h2 className="font-palanquin text-4xl sm:text-5xl font-bold text-white leading-tight">
              Vamos construir
              <span className="block text-electric"> algo grande?</span>
            </h2>
            <p className="max-w-lg text-base leading-8 text-white/70 font-montserrat">
              Estou disponível para projetos de identidade digital, landing pages e desenvolvimento
              front-end. Entre em contato e vamos conversar sobre como posso ajudar o seu negócio.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.instagram.com/the_alan.oficial/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-electric px-7 py-4 text-sm font-semibold text-white transition hover:bg-electric-lt shadow-blue"
              >
                <InstagramIcon />
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/alan-brum-951792285/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="rounded-[32px] bg-jet border border-white/10 p-8 space-y-4">
            {[
              { label: 'Instagram', value: '@the_alan.oficial', link: 'https://www.instagram.com/the_alan.oficial/' },
              { label: 'LinkedIn', value: 'Alan Brum', link: 'https://www.linkedin.com/in/alan-brum-951792285/' },
              { label: 'Empresa', value: 'New Gen Code & AI', link: null },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40 font-montserrat">{item.label}</p>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer" className="mt-2 block text-base font-semibold text-white hover:text-electric-lt transition-colors">
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 text-base font-semibold text-white">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="bg-jet border-t border-white/10 py-8 px-8 sm:px-16">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric">
              <span className="text-white font-bold text-xs font-montserrat">AB</span>
            </div>
            <span className="font-palanquin font-bold text-white">Alan Brum</span>
          </div>
          <p className="text-xs text-white/40 font-montserrat text-center">
            © {new Date().getFullYear()} Alan Brum · New Gen Code & AI · Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/the_alan.oficial/" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
              <InstagramIcon />
            </a>
            <a href="https://www.linkedin.com/in/alan-brum-951792285/" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default PersonalLanding;
