/*
 * i18n.js — Language switcher for lucasmoreira.com
 * All translation strings are hardcoded (no user input), so innerHTML is safe here.
 * This is a static personal site with no external data sources.
 */

var translations = {
  en: {
    greeting: 'Hello, I\'m Lucas Moreira',
    education_title: 'Education',
    edu_1: '<strong>Applied AI Engineering</strong> — Postgraduate Program, UNIPDS (in progress)',
    edu_2: '<strong>Tech Lead Program</strong> — IFTL (2024)',
    edu_3: '<strong>Systems Analysis &amp; Development</strong> — Associate Degree, Universidade Estácio de Sá (2023)',
    beyond_title: 'Beyond code',
    beyond_1: '<strong>3D Printing</strong> — Designing, measuring, prototyping, testing, and iterating physical products keeps the same engineering mindset I bring to software development.',
    beyond_2: '<strong>Home Automation &amp; IoT</strong> — Building connected environments with Home Assistant, sensors, devices, automations, and software integrations that bridge the physical and digital worlds.',
    available: 'Available for remote Senior Frontend Engineer and Tech Lead roles, including long-term contracts.',
    download_cv: 'Download CV',
    main_title: 'Senior Frontend Engineer<br>Building Products That Last, <span class="accent">From Interface to Production.</span>',
    current_role: 'React &middot; Angular &middot; TypeScript &middot; Micro-frontends &middot; Tech Lead &middot; Remote from Brazil',
    bio_1: 'I have <strong>18+ years of experience in software</strong> and specialize in building and maintaining production web applications with <strong>React, Angular, and TypeScript</strong>, including <strong>micro-frontends</strong>, GraphQL, and REST API integrations. Since 2020 I have worked remotely with <strong>US companies</strong> in healthcare, e-commerce, and technology, also acting as tech lead on architecture, code reviews, and CI/CD.',
    bio_2: 'I also know what sits behind the interface: Node.js, mobile apps, databases, and cloud infrastructure. I founded and built my own products, including <strong>CertificaWP</strong>, which issued <strong>100,000+ certificates in four countries</strong>, and <strong>Quiz.me</strong>, which reached <strong>75,000 users within months</strong>.',
    ai_block: 'I work daily with <strong>AI-assisted development and coding agents</strong> for implementation, debugging, testing, and code review, and I stay responsible for <strong>architecture, security, performance, and business rules</strong>. The goal is to ship better software faster <strong>without lowering engineering standards</strong>.',
    projects_title: 'Selected Projects',
    proj_aptitude: 'US medical technology company developing diagnostic solutions. Built and maintained production React and Angular applications, including micro-frontends, used by the company\'s scientific and operational teams. Created a complete booking system for clinical studies and a Flutter app that connects to medical devices through Bluetooth Low Energy (BLE). As tech lead, handled technical decisions, code reviews, performance, and cloud infrastructure.',
    proj_aligner: 'Video education platform for dental professionals, now the largest in its field in Latin America. I built the original product alone, from scratch: the Angular frontend, the Node.js API, the database, the server, payments and subscriptions, and the iOS and Android apps.',
    proj_techtools: 'In a two-developer team, built two public health apps for Brazilian state governments during the COVID-19 pandemic, with appointment scheduling, telemedicine, symptom-based triage, and push notifications. Published on the App Store and Google Play, they reached 40,000+ users in the first week.',
    proj_idb: 'Built a data normalization system that processes 500,000+ records and feeds five other systems, used in the US, Mexico, and Brazil. Added Python processing to remove performance bottlenecks in large datasets.',
    proj_certifica: 'Certificate platform for courses and events, automated from sign-up to payment, issuing, and validation. Issued 100,000+ certificates in Brazil, Argentina, Colombia, and Chile. I built the product, the infrastructure, and a WordPress plugin for integration with other websites.',
    page_title: 'Lucas Moreira | Senior Frontend Engineer',
    page_description: 'Senior Frontend Engineer and Tech Lead specialized in React, Angular, TypeScript, and micro-frontends. 18+ years building software, working remotely with US companies since 2020.',
    skills_frontend: 'Frontend',
    skills_mobile: 'Mobile',
    skills_backend: 'Backend &amp; Data',
    skills_cloud: 'Cloud &amp; DevOps',
    skills_ai: 'AI',
    experience_title: 'Experience',
    exp_aptitude_date: 'Dec 2021 – Aug 2026 · California, US · Hybrid, on-site 3–4 times a year',
    exp_arctouch_date: 'Mar 2022 – Apr 2023 · US client · Remote',
    proj_arctouch: 'Senior frontend engineer for a large US client in the computer and printing industry, working with Angular, React, and GraphQL in a micro-frontend architecture.',
    exp_avenue_date: 'Nov 2020 – Mar 2022 · US client · Remote',
    proj_avenue: 'Helped migrate services from AngularJS to React with micro-frontends for a US company in the 3D capture and 360° camera industry, owning the entire frontend of one of those services. Also worked on accessibility and internationalization. In a previous period (2017), built the navigation component of the e-commerce site of one of the largest US retailers.',
    exp_techtools_date: 'Nov 2019 – Mar 2021 · Brazil',
    proj_aligner_date: 'Freelance · Built solo',
    proj_idb_date: 'Freelance',
    proj_certifica_date: '2016 – 2021 · Own product',
    footer_title: 'Let\'s build <span>software that</span><br><span>matters.</span>'
  },
  pt: {
    greeting: 'Ol\u00e1, eu sou o Lucas Moreira',
    education_title: 'Forma\u00e7\u00e3o',
    edu_1: '<strong>Engenharia de IA Aplicada</strong> — Pós-graduação, UNIPDS (em andamento)',
    edu_2: '<strong>Programa de Tech Lead</strong> — IFTL (2024)',
    edu_3: '<strong>Análise e Desenvolvimento de Sistemas</strong> — Tecnólogo, Universidade Estácio de Sá (2023)',
    beyond_title: 'Al\u00e9m do c\u00f3digo',
    beyond_1: '<strong>Impress\u00e3o 3D</strong> — Projetar, medir, prototipar, testar e iterar produtos f\u00edsicos mant\u00e9m o mesmo mindset de engenharia que trago para o desenvolvimento de software.',
    beyond_2: '<strong>Automa\u00e7\u00e3o Residencial &amp; IoT</strong> — Criando ambientes conectados com Home Assistant, sensores, dispositivos, automa\u00e7\u00f5es e integra\u00e7\u00f5es de software que conectam o mundo f\u00edsico ao digital.',
    available: 'Disponível para vagas remotas de Senior Frontend Engineer e Tech Lead, incluindo contratos de longo prazo.',
    download_cv: 'Baixar CV',
    main_title: 'Senior Frontend Engineer<br>Construindo produtos que duram, <span class="accent">da interface à produção.</span>',
    current_role: 'React &middot; Angular &middot; TypeScript &middot; Micro-frontends &middot; Tech Lead &middot; Remoto, do Brasil',
    bio_1: 'Tenho <strong>mais de 18 anos de experiência em software</strong> e sou especializado em construir e manter aplicações web em produção com <strong>React, Angular e TypeScript</strong>, incluindo <strong>micro-frontends</strong>, GraphQL e integrações com APIs REST. Desde 2020 trabalho remotamente com <strong>empresas dos EUA</strong> nas áreas de saúde, e-commerce e tecnologia, também como tech lead em arquitetura, code review e CI/CD.',
    bio_2: 'Também conheço o que está por trás da interface: Node.js, aplicativos móveis, bancos de dados e infraestrutura em nuvem. Fundei e construí meus próprios produtos, como o <strong>CertificaWP</strong>, que emitiu <strong>mais de 100.000 certificados em quatro países</strong>, e o <strong>Quiz.me</strong>, que chegou a <strong>75.000 usuários em poucos meses</strong>.',
    ai_block: 'Trabalho diariamente com <strong>desenvolvimento assistido por IA e agentes de código</strong> em implementação, debugging, testes e revisão, e continuo responsável por <strong>arquitetura, segurança, performance e regras de negócio</strong>. O objetivo é entregar software melhor e mais rápido <strong>sem baixar os padrões de engenharia</strong>.',
    projects_title: 'Projetos Selecionados',
    proj_aptitude: 'Empresa americana de tecnologia médica que desenvolve soluções de diagnóstico. Construí e mantive aplicações React e Angular em produção, incluindo micro-frontends, usadas pelas equipes científicas e operacionais. Criei um sistema completo de agendamento para estudos clínicos e um app Flutter que se conecta a dispositivos médicos via Bluetooth Low Energy (BLE). Como tech lead, cuidei de decisões técnicas, code review, performance e infraestrutura em nuvem.',
    proj_aligner: 'Plataforma de educação em vídeo para profissionais de odontologia, hoje a maior do seu segmento na América Latina. Construí o produto original sozinho, do zero: o frontend em Angular, a API em Node.js, o banco de dados, o servidor, pagamentos e assinaturas e os aplicativos para iOS e Android.',
    proj_techtools: 'Em uma equipe de dois desenvolvedores, construí dois aplicativos de saúde pública para governos estaduais brasileiros durante a pandemia de COVID-19, com agendamento de consultas, telemedicina, triagem por sintomas e notificações push. Publicados na App Store e no Google Play, chegaram a mais de 40.000 usuários na primeira semana.',
    proj_idb: 'Construí um sistema de normalização de dados que processa mais de 500.000 registros e alimenta outros cinco sistemas, usado nos EUA, no México e no Brasil. Acrescentei processamento em Python para resolver gargalos de performance em grandes volumes de dados.',
    proj_certifica: 'Plataforma de certificados para cursos e eventos, automatizada do cadastro ao pagamento, à emissão e à validação. Emitiu mais de 100.000 certificados no Brasil, na Argentina, na Colômbia e no Chile. Construí o produto, a infraestrutura e um plugin WordPress para integração com outros sites.',
    page_title: 'Lucas Moreira | Senior Frontend Engineer',
    page_description: 'Senior Frontend Engineer e Tech Lead especializado em React, Angular, TypeScript e micro-frontends. Mais de 18 anos construindo software, com trabalho remoto para empresas dos EUA desde 2020.',
    skills_frontend: 'Frontend',
    skills_mobile: 'Mobile',
    skills_backend: 'Backend e dados',
    skills_cloud: 'Nuvem e DevOps',
    skills_ai: 'IA',
    experience_title: 'Experiência',
    exp_aptitude_date: 'dez 2021 – ago 2026 · Califórnia, EUA · Híbrido, presencial 3 a 4 vezes ao ano',
    exp_arctouch_date: 'mar 2022 – abr 2023 · Cliente dos EUA · Remoto',
    proj_arctouch: 'Engenheiro frontend sênior para um grande cliente americano do setor de computadores e impressão, com Angular, React e GraphQL em arquitetura de micro-frontends.',
    exp_avenue_date: 'nov 2020 – mar 2022 · Cliente dos EUA · Remoto',
    proj_avenue: 'Ajudei a migrar serviços de AngularJS para React com micro-frontends em uma empresa americana de captura 3D e câmeras 360°, sendo responsável por todo o frontend de um desses serviços. Também trabalhei com acessibilidade e internacionalização. Em uma passagem anterior (2017), construí o componente de navegação do e-commerce de um dos maiores varejistas dos EUA.',
    exp_techtools_date: 'nov 2019 – mar 2021 · Brasil',
    proj_aligner_date: 'Freelance · Feito só por mim',
    proj_idb_date: 'Freelance',
    proj_certifica_date: '2016 – 2021 · Produto próprio',
    footer_title: 'Vamos construir <span>software que</span><br><span>importa.</span>'
  }
};

function setLang(lang) {
  // All translation values are hardcoded strings owned by this file (no user input).
  // Using innerHTML is safe here as there is no external/untrusted data.
  document.documentElement.lang = lang;
  document.title = translations[lang].page_title;
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', translations[lang].page_description);
  var els = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < els.length; i++) {
    var key = els[i].getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      els[i].innerHTML = translations[lang][key];
    }
  }
  var btns = document.querySelectorAll('.lang-toggle__btn');
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.toggle('active', btns[j].getAttribute('data-lang') === lang);
  }
  try { localStorage.setItem('lang', lang); } catch(e) {}
}

document.addEventListener('DOMContentLoaded', function() {
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch(e) {}
  var browserLang = (navigator.language || navigator.userLanguage || 'en').substring(0, 2);
  var lang = saved || (browserLang === 'pt' ? 'pt' : 'en');
  setLang(lang);

  document.getElementById('langToggle').addEventListener('click', function(e) {
    var btn = e.target.closest('.lang-toggle__btn');
    if (btn) setLang(btn.getAttribute('data-lang'));
  });
});
