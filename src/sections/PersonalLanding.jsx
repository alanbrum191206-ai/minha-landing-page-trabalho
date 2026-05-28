import { instagram } from "../assets/icons";
import { companyLogo, customer1, customer2 } from "../assets/images";

const linkedinIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
    <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5Z" fill="currentColor" />
    <path d="M0 8.75H5V24H0V8.75Z" fill="currentColor" />
    <path d="M7.5 8.75H12.1V10.8H12.2C12.9 9.72 14.45 8.5 16.75 8.5C21.25 8.5 22 11.38 22 15.58V24H16.98V16.48C16.98 14.98 16.95 12.96 14.7 12.96C12.4 12.96 12.1 14.7 12.1 16.36V24H7.5V8.75Z" fill="currentColor" />
  </svg>
);

const socialCards = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/the_alan.oficial/",
    handle: "@the_alan.oficial",
    description: "Fotos e conteúdo pessoal com estilo profissional.",
    iconURL: instagram,
    theme: "from-brand-blue to-brand-cool",
    image: customer1,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/alan-brum-951792285/",
    handle: "Alan Brum",
    description: "Perfil profissional com experiência em projetos de alto impacto.",
    iconURL: null,
    theme: "from-[#0B1738] to-[#1D4ED8]",
    image: customer2,
  },
];

const PersonalLanding = () => {
  return (
    <section className="max-container mx-auto px-6 py-20 text-slate-950" id="home">
      <div className="mb-16 rounded-[40px] border border-slate-200 bg-white p-8 shadow-3xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-950 p-4 shadow-lg shadow-slate-200/20">
              <img src={companyLogo} alt="Logo New Gen Code & AI" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-blue">NEW GEN CODE & AI</p>
              <h2 className="text-2xl font-semibold text-slate-950">Empreendedorismo digital e inovação</h2>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.instagram.com/the_alan.oficial/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/alan-brum-951792285/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0a3a67]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div id="sobre" className="grid gap-16 lg:grid-cols-[1.3fr_0.9fr] items-start">
        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-slate-700">
            Perfil corporativo
          </span>
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-palanquin font-bold tracking-tight text-slate-950">
              Alan Brum
              <span className="block mt-4 text-4xl font-semibold text-brand-blue">Especialista em experiências digitais</span>
            </h1>
            <p className="max-w-2xl text-xl leading-9 text-slate-600">
              Desenvolvo landing pages empresariais e apresentações digitais com foco em clareza, estratégia e confiança para seus clientes.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.linkedin.com/in/alan-brum-951792285/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand-blue px-8 py-4 text-base font-semibold text-white transition hover:bg-[#0b3b6b]"
            >
              Perfil LinkedIn
            </a>
            <a
              href="https://www.instagram.com/the_alan.oficial/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Perfil Instagram
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[28px] bg-slate-50 p-6 shadow-sm shadow-slate-200/50">
              <p className="text-3xl font-palanquin font-bold text-brand-blue">12+</p>
              <p className="mt-3 text-sm text-slate-600">Projetos entregues</p>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6 shadow-sm shadow-slate-200/50">
              <p className="text-3xl font-palanquin font-bold text-brand-blue">8</p>
              <p className="mt-3 text-sm text-slate-600">Clientes satisfeitos</p>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6 shadow-sm shadow-slate-200/50">
              <p className="text-3xl font-palanquin font-bold text-brand-blue">100%</p>
              <p className="mt-3 text-sm text-slate-600">Compromisso profissional</p>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white p-8 shadow-3xl">
          <div className="absolute -right-24 top-0 h-[240px] w-[240px] rounded-full bg-brand-blue opacity-10 blur-3xl" />
          <div className="relative z-10 grid gap-6">
            <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-slate-100">
              <img src={customer1} alt="Foto de Alan Brum" className="h-96 w-full object-cover" />
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Alan Brum</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">Empreendedor & CEO</h2>
              </div>
              <p className="text-slate-600 leading-7">
                Lidero a New Gen com visão estratégica e foco em entregar soluções digitais profissionais e de alto valor para empresas.
              </p>
              <div className="space-y-3 rounded-[28px] bg-slate-950 p-6 text-white">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Contato</span>
                  <span className="text-sm font-semibold text-white">the_alan.oficial</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm uppercase tracking-[0.2em] text-slate-400">LinkedIn</span>
                  <span className="text-sm font-semibold text-white">Alan Brum</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="galeria" className="mt-20 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-blue">Imagens</p>
            <h2 className="mt-4 text-4xl font-semibold text-slate-950">Galeria dos meus perfis</h2>
          </div>
          <p className="max-w-xl text-base text-slate-600">
            Veja a apresentação visual dos meus perfis e o estilo corporativo com foco em confiança e clareza.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {socialCards.map((card) => (
            <a
              key={card.name}
              href={card.href}
              target="_blank"
              rel="noreferrer"
              className="group overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1"
            >
              <div className="relative overflow-hidden">
                <img src={card.image} alt={`${card.name} preview`} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute left-6 bottom-6 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950">
                  {card.name}
                </div>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-blue text-white shadow-md shadow-brand-blue/20">
                      {card.iconURL ? (
                        <img src={card.iconURL} alt={`${card.name} icon`} className="h-6 w-6" />
                      ) : (
                        linkedinIcon
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{card.handle}</p>
                      <p className="text-xs text-slate-500">Rede social</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                    Ver perfil
                  </span>
                </div>
                <p className="text-slate-600">{card.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div id="contato" className="mt-20 rounded-[40px] bg-brand-dark p-10 text-white shadow-3xl">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-light">Contato</p>
            <h2 className="mt-4 text-4xl font-semibold">Vamos conversar?</h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
              Estou disponível para projetos de identidade digital, landing pages e desenvolvimento front-end. Entre em contato via Instagram ou LinkedIn.
            </p>
          </div>
          <div className="grid gap-4 rounded-[28px] bg-slate-950/90 p-6 text-slate-100">
            <div className="rounded-[24px] bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Instagram</p>
              <p className="mt-2 text-lg font-semibold">the_alan.oficial</p>
            </div>
            <div className="rounded-[24px] bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">LinkedIn</p>
              <p className="mt-2 text-lg font-semibold">Alan Brum</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalLanding;
