/*
 * i18n.js — Language switcher for lucasmoreira.com
 * All translation strings are hardcoded (no user input), so innerHTML is safe here.
 * This is a static personal site with no external data sources.
 */

var translations = {
  en: {
    greeting: 'Hello, I\'m Lucas Moreira',
    education_title: 'Education',
    edu_1: '<strong>Applied AI Engineering</strong> — Postgraduate Program (in progress)',
    edu_2: '<strong>Tech Lead Program</strong> — IFTL (2024)',
    edu_3: '<strong>Web Analysis &amp; Development</strong> — UNIBH (2013)',
    beyond_title: 'Beyond code',
    beyond_1: '<strong>3D Printing</strong> — Designing, measuring, prototyping, testing, and iterating physical products keeps the same engineering mindset I bring to software development.',
    beyond_2: '<strong>Home Automation &amp; IoT</strong> — Building connected environments with Home Assistant, sensors, devices, automations, and software integrations that bridge the physical and digital worlds.',
    available: 'Available for Senior Software Engineer, Tech Lead, consulting, and long-term contract opportunities.',
    download_cv: 'Download CV',
    main_title: 'Senior Software Engineer<br>Building Scalable Products, <span class="accent">From Architecture to Production.</span>',
    current_role: 'Senior Software Engineer &middot; Tech Lead &middot; Product Builder &middot; AI-Driven Development &middot; Brazil / US',
    bio_1: 'I\'ve spent nearly <strong>20 years building software</strong>, from early-stage products to production systems used by thousands of people across <strong>Brazil, the United States, and Latin America</strong>. I work across the full product lifecycle — <strong>architecture, frontend, backend, mobile, cloud infrastructure, integrations, and technical leadership</strong> — with a strong focus on building systems that are reliable, scalable, and maintainable.',
    bio_2: 'Beyond client work, I\'ve also built and launched my own products. <strong>CertificaWP</strong> has issued more than <strong>100,000 certificates across four countries</strong>, while <strong>Quiz.me</strong> grew to <strong>75,000 users within its first months</strong>.',
    ai_block: 'AI has become a core part of how I build software. I work daily with <strong>AI-assisted and agentic development</strong>, using AI agents to accelerate implementation, research, debugging, testing, and code analysis while applying nearly two decades of engineering experience to validate <strong>architecture, security, performance, maintainability, and business rules</strong>. My goal isn\'t simply to generate code faster — it\'s to use AI to <strong>ship better software faster without lowering engineering standards</strong>.',
    projects_title: 'Selected Projects',
    proj_aptitude: 'US medical technology company developing diagnostic solutions. Leading frontend architecture and feature development across production systems used by the company\'s scientific and operational teams. Built full-stack applications and a Flutter mobile app integrating directly with medical devices through Bluetooth Low Energy (BLE). Working across frontend, backend, mobile, cloud infrastructure, system integrations, and technical decision-making.',
    proj_aligner: 'Helped build the product from the ground up as it evolved from a content platform into a large video education platform for dental professionals across Latin America. Worked across the entire stack, including web applications, backend services, infrastructure, payment integrations, and native mobile applications for iOS and Android.',
    proj_techtools: 'Worked on a healthcare platform supporting services for the Brazilian public sector, including medical appointments, telemedicine, COVID-19 monitoring, push notifications, regulatory reporting, and integrations with healthcare systems. Built and maintained mobile and cloud-based components supporting production healthcare workflows.',
    proj_idb: 'Worked on a large-scale data normalization system processing 500,000+ batch operations. Developed Python-based processing solutions to address performance bottlenecks in large datasets while working within an existing PHP/Laravel platform.',
    proj_certifica: 'Designed, built, and launched a certificate automation platform that has generated more than 100,000 certificates across Brazil, Argentina, Colombia, and Chile. Built the product architecture, backend, infrastructure, database layer, and a custom WordPress plugin for seamless integration with external websites.',
    footer_title: 'Let\'s build <span>software that</span><br><span>matters.</span>'
  },
  pt: {
    greeting: 'Ol\u00e1, eu sou o Lucas Moreira',
    education_title: 'Forma\u00e7\u00e3o',
    edu_1: '<strong>Engenharia de IA Aplicada</strong> — P\u00f3s-gradua\u00e7\u00e3o (em andamento)',
    edu_2: '<strong>Programa de Tech Lead</strong> — IFTL (2024)',
    edu_3: '<strong>An\u00e1lise e Desenvolvimento Web</strong> — UNIBH (2013)',
    beyond_title: 'Al\u00e9m do c\u00f3digo',
    beyond_1: '<strong>Impress\u00e3o 3D</strong> — Projetar, medir, prototipar, testar e iterar produtos f\u00edsicos mant\u00e9m o mesmo mindset de engenharia que trago para o desenvolvimento de software.',
    beyond_2: '<strong>Automa\u00e7\u00e3o Residencial &amp; IoT</strong> — Criando ambientes conectados com Home Assistant, sensores, dispositivos, automa\u00e7\u00f5es e integra\u00e7\u00f5es de software que conectam o mundo f\u00edsico ao digital.',
    available: 'Dispon\u00edvel para oportunidades como Senior Software Engineer, Tech Lead, consultoria e contratos de longo prazo.',
    download_cv: 'Baixar CV',
    main_title: 'Senior Software Engineer<br>Construindo Produtos Escal\u00e1veis, <span class="accent">Da Arquitetura \u00e0 Produ\u00e7\u00e3o.</span>',
    current_role: 'Senior Software Engineer &middot; Tech Lead &middot; Product Builder &middot; Desenvolvimento com IA &middot; Brasil / EUA',
    bio_1: 'Tenho quase <strong>20 anos construindo software</strong>, desde produtos em est\u00e1gio inicial at\u00e9 sistemas em produ\u00e7\u00e3o usados por milhares de pessoas no <strong>Brasil, Estados Unidos e Am\u00e9rica Latina</strong>. Atuo em todo o ciclo de vida do produto — <strong>arquitetura, frontend, backend, mobile, infraestrutura cloud, integra\u00e7\u00f5es e lideran\u00e7a t\u00e9cnica</strong> — com foco em construir sistemas confi\u00e1veis, escal\u00e1veis e f\u00e1ceis de manter.',
    bio_2: 'Al\u00e9m do trabalho para clientes, tamb\u00e9m criei e lancei meus pr\u00f3prios produtos. O <strong>CertificaWP</strong> j\u00e1 emitiu mais de <strong>100.000 certificados em quatro pa\u00edses</strong>, enquanto o <strong>Quiz.me</strong> alcan\u00e7ou <strong>75.000 usu\u00e1rios nos primeiros meses</strong>.',
    ai_block: 'A IA se tornou uma parte central de como eu construo software. Trabalho diariamente com <strong>desenvolvimento assistido por IA e agentes aut\u00f4nomos</strong>, usando agentes de IA para acelerar implementa\u00e7\u00e3o, pesquisa, debugging, testes e an\u00e1lise de c\u00f3digo, enquanto aplico quase duas d\u00e9cadas de experi\u00eancia em engenharia para validar <strong>arquitetura, seguran\u00e7a, performance, manutenibilidade e regras de neg\u00f3cio</strong>. Meu objetivo n\u00e3o \u00e9 simplesmente gerar c\u00f3digo mais r\u00e1pido — \u00e9 usar IA para <strong>entregar software melhor, mais r\u00e1pido, sem baixar os padr\u00f5es de engenharia</strong>.',
    projects_title: 'Projetos Selecionados',
    proj_aptitude: 'Empresa americana de tecnologia m\u00e9dica desenvolvendo solu\u00e7\u00f5es de diagn\u00f3stico. Liderando arquitetura frontend e desenvolvimento de funcionalidades em sistemas de produ\u00e7\u00e3o usados pelas equipes cient\u00edficas e operacionais. Desenvolvi aplica\u00e7\u00f5es full-stack e um app Flutter com integra\u00e7\u00e3o direta a dispositivos m\u00e9dicos via Bluetooth Low Energy (BLE). Atuando em frontend, backend, mobile, infraestrutura cloud, integra\u00e7\u00f5es e decis\u00f5es t\u00e9cnicas.',
    proj_aligner: 'Ajudei a construir o produto desde o in\u00edcio, quando evoluiu de uma plataforma de conte\u00fado para uma grande plataforma de educa\u00e7\u00e3o em v\u00eddeo para profissionais de odontologia na Am\u00e9rica Latina. Trabalhei em todo o stack, incluindo aplica\u00e7\u00f5es web, servi\u00e7os backend, infraestrutura, integra\u00e7\u00f5es de pagamento e aplicativos nativos para iOS e Android.',
    proj_techtools: 'Trabalhei em uma plataforma de sa\u00fade que suporta servi\u00e7os para o setor p\u00fablico brasileiro, incluindo agendamentos m\u00e9dicos, telemedicina, monitoramento de COVID-19, notifica\u00e7\u00f5es push, relat\u00f3rios regulat\u00f3rios e integra\u00e7\u00f5es com sistemas de sa\u00fade. Constru\u00ed e mantive componentes mobile e cloud que suportam fluxos de trabalho de sa\u00fade em produ\u00e7\u00e3o.',
    proj_idb: 'Trabalhei em um sistema de normaliza\u00e7\u00e3o de dados em larga escala processando mais de 500.000 opera\u00e7\u00f5es em lote. Desenvolvi solu\u00e7\u00f5es de processamento em Python para resolver gargalos de performance em grandes volumes de dados dentro de uma plataforma PHP/Laravel também criada por mim.',
    proj_certifica: 'Projetei, constru\u00ed e lancei uma plataforma de automa\u00e7\u00e3o de certificados que gerou mais de 100.000 certificados no Brasil, Argentina, Col\u00f4mbia e Chile. Constru\u00ed a arquitetura do produto, backend, infraestrutura, camada de banco de dados e um plugin WordPress customizado para integra\u00e7\u00e3o com sites externos.',
    footer_title: 'Vamos construir <span>software que</span><br><span>importa.</span>'
  }
};

function setLang(lang) {
  // All translation values are hardcoded strings owned by this file (no user input).
  // Using innerHTML is safe here as there is no external/untrusted data.
  document.documentElement.lang = lang;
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
