"use strict";

(() => {
  // Full EN (original) <-> PT translation dictionary
  const I18N = {
    en: {
      __title: "HARPIA Universe — Orbital Command & Planetary Colonization",
      skip: "Skip to content",
      menu: "MENU",
      nav_systems: "Systems",
      nav_roadmap: "Roadmap & Build",
      nav_specs: "Specs",
      nav_account: "Pilot Account",
      btn_download_nav: "DOWNLOAD LAUNCHER",
      hero_title: "Command the Orbit.<br><span>Colonize Worlds.</span>",
      hero_lead: "Pilot the heavy freighter <strong>ATLAS</strong> and <strong>PHANTOM</strong> escorts, dock at Orbital Citadel <strong>HARPIA-01</strong>, mine asteroid belts with <strong>HARPON</strong> drones, and land on <strong>Aurelia Prime</strong> to deploy your holographic colony.",
      btn_download_hero: "DOWNLOAD LAUNCHER (WIN64)",
      btn_create_pilot: "CREATE PILOT ACCOUNT",
      btn_discord: "JOIN OFFICIAL DISCORD",
      btn_facebook: "FOLLOW ON FACEBOOK",
      pill_engine: "<strong>ENGINE</strong> UNITY 6 • URP FORWARD+",
      pill_gfx: "<strong>GRAPHICS</strong> ACES • BLOOM • SSAO • STP",
      pill_platform: "<strong>PLATFORM</strong> WINDOWS 10/11 64-BIT",
      stat1_k: "ORBITAL CITADEL",
      stat1_s: "Inertia-guided docking • Market & Repair",
      stat2_k: "FLEET & DRONES",
      stat2_s: "HARPON drones • Localized zone damage",
      stat3_k: "COLONIZATION",
      stat3_s: "Holographic build • Lv.1–Lv.5 bonuses",
      stat4_k: "SKILL TREE",
      stat4_s: "Timed training, credits & prerequisites",
      sys_tag: "GAME ARCHITECTURE",
      sys_headline: "From Deep Orbit to<br><span>Planetary Surface.</span>",
      sys_sub: "Explore the four operational pillars already live inside the native HARPIA Universe client.",
      tab_fleet: "01 // FLEET & PHYSICS",
      tab_citadel: "02 // CITADEL HARPIA-01",
      tab_colony: "03 // HOLO COLONIZATION",
      tab_skills: "04 // SKILLS & RENDERING",
      p1_badge: "COMBAT, MINING & INTEGRITY",
      p1_title: "Heavy ATLAS Physics & Zone Damage",
      p1_desc: "Command the heavy freighter <strong>ATLAS</strong> with realistic mass inertia and thruster response, <strong>PHANTOM</strong> escorts, and autonomous <strong>HARPON</strong> mining drones across solid asteroid belts.",
      p1_li1: "Solid swept collisions against asteroids, station hulls, and planetary terrain",
      p1_li2: "Localized zone damage (<strong>BOW, CORE, PORT, STBD, ENG</strong>) with impact-point sparks",
      p1_li3: "Real-time <em>wireframe</em> ship hologram on the right HUD showing per-zone integrity",
      p2_badge: "ORBITAL INFRASTRUCTURE",
      p2_title: "Orbital Citadel HARPIA-01",
      p2_desc: "A living industrial megastructure in orbit around <strong>Aurelia Prime</strong>, featuring a rotating centrifuge ring, volumetric spotlights, RCS thrusters, and autonomous non-blinking window life.",
      p2_li1: "Real landing pad with inertia-guided orbital docking",
      p2_li2: "Instant ore cargo sale for Credits (<strong>CR</strong>)",
      p2_li3: "Full hull and shield maintenance & repair services",
      p3_badge: "PLANETARY DOMINION",
      p3_title: "Aurelia Prime & Living Command Center",
      p3_desc: "Descend through <strong>Aurelia Prime</strong>'s atmosphere across dynamic lightning storms, touch down on the surface, and engage <strong>COLONY BUILD [B]</strong>.",
      p3_li1: "Holographic placement preview aligned to the planet's spherical curvature",
      p3_li2: "Bottom-to-top holographic materialization with construction laser band",
      p3_li3: "Living PBR Command Center with autonomous windows, rotating radar, and per-pilot persistence",
      p4_badge: "PROGRESSION & GRAPHICS ENGINE",
      p4_title: "Dual Skill Tree & Unity 6 URP Forward+",
      p4_desc: "Manage your pilot career via <strong>SKILLS [K]</strong> across two independent branches — <strong>Space Skills</strong> and <strong>Planetary Skills</strong> — with strict prerequisites and a live training queue.",
      p4_li1: "<strong>URP Forward+</strong> rendering without classic simultaneous light limits",
      p4_li2: "<strong>ACES Filmic Tonemapping</strong>, HDR Bloom, Solar Lens Flare, SSAO, and SMAA/STP upscaling",
      p4_li3: "HDR Deep Space Skybox with subtle Milky Way dust and sector color grading",
      road_tag: "DEVELOPMENT STATUS",
      road_headline: "Continuous Evolution.<br><span>Verified Releases.</span>",
      road_sub: "Every milestone is compiled, validated with automated self-tests, and cryptographically signed before reaching the official Launcher.",
      st_live: "LIVE v0.8.0",
      st_avail: "AVAILABLE",
      st_next: "NEXT PHASE",
      r1_title: "Unity 6 Space Client & Citadel HARPIA-01",
      r1_desc: "Flight, asteroid mining, HARPON drones, solid zone collisions, damage hologram, and orbital docking.",
      r2_title: "Holographic Colonization & Command Center",
      r2_desc: "Aurelia Prime landing, lightning storms, spherical holographic placement, and progressive Lv.1–Lv.5 bonuses.",
      r3_title: "Official Windows Launcher (Signed Auto-Update)",
      r3_desc: "Download the official executable and keep the game automatically updated via RSA-signed manifests.",
      r4_title: "Advanced Colony Infrastructure & Planetary Economy",
      r4_desc: "Surface power generators, population habitats, planetary mines, and fleet expansion.",
      lch_tag: "OFFICIAL DISTRIBUTION",
      lch_title: "Download the HARPIA Launcher",
      lch_desc: "<strong>HarpiaLauncher.exe</strong> verifies package integrity, downloads the latest build (<strong>v0.8.0</strong>), and connects directly to your pilot account.",
      lch_btn: "DOWNLOAD LAUNCHER (.EXE)",
      lch_releases: "View release history on GitHub ↗",
      auth_header: "HARPIA ID // PILOT PORTAL",
      auth_tab_login: "Sign in",
      auth_tab_register: "Create account",
      auth_user_lbl: "CALLSIGN OR EMAIL",
      auth_user_ph: "Your pilot identifier",
      auth_pass_lbl: "PASSWORD",
      auth_pass_ph: "Your password",
      auth_login_btn: "Sign in to account",
      auth_no_acc: "Don't have a pilot license yet?",
      auth_create_now: "Create account now",
      auth_suggest: "Suggest callsign",
      auth_callsign_ph: "3 to 24 letters, numbers, _ or -",
      auth_email_lbl: "EMAIL",
      auth_email_ph: "pilot@example.com",
      auth_regpass_lbl: "PASSWORD (6 TO 128 CHARACTERS)",
      auth_regpass_ph: "Choose a strong password",
      auth_confirm_lbl: "CONFIRM PASSWORD",
      auth_confirm_ph: "Repeat password",
      auth_turnstile_wait: "Loading security verification…",
      auth_reg_btn: "Create pilot account",
      auth_verify_note: "Your email address must be verified before account activation.",
      ver_tag: "EMAIL CONFIRMATION",
      ver_title: "Confirm your address",
      ver_sent: "We sent a 6-digit code to",
      ver_exp: "The code expires in 15 minutes.",
      ver_code_lbl: "SIX-DIGIT CODE",
      ver_btn: "Confirm & activate account",
      ver_resend: "Resend code",
      ver_back: "Back to form",
      lic_badge: "ACTIVE SESSION // AUTHORIZED",
      lic_acc: "ACCOUNT",
      lic_auth: "AUTHENTICATED",
      lic_cr: "CREDITS",
      lic_st: "STATION",
      lic_sec: "SECTOR",
      lic_dl: "Download official launcher",
      lic_note: "Session is kept in memory for this tab only.",
      lic_out: "Sign out",
      req_tag: "TECHNICAL SPECIFICATIONS",
      req_title: "Native Windows Client.",
      req_desc: "Engineered for native performance, continuous space-to-surface physics, and cinematic visual fidelity.",
      req_os_h: "OPERATING SYSTEM",
      req_os_v: "Windows 10 / 11 · 64-bit",
      req_eng_h: "GRAPHICS ENGINE",
      req_arch_h: "ARCHITECTURE",
      req_arch_v: "C# · .NET · Secure API",
      req_dist_h: "DISTRIBUTION",
      footer_copy: "Orbital command, asteroid mining, and planetary colonization.",
      footer_repo: "GitHub Repository ↗",
      badge_prefix: "CURRENT BUILD",
      badge_suffix: "WINDOWS EARLY ACCESS"
    },
    pt: {
      __title: "HARPIA Universe — Comando Orbital & Colonização Planetária",
      skip: "Saltar para o conteúdo",
      menu: "MENU",
      nav_systems: "Sistemas",
      nav_roadmap: "Roadmap & Build",
      nav_specs: "Especificações",
      nav_account: "Conta Piloto",
      btn_download_nav: "DESCARREGAR LAUNCHER",
      hero_title: "Domina a Órbita.<br><span>Coloniza Mundos.</span>",
      hero_lead: "Pilota a cargueira pesada <strong>ATLAS</strong> e caças <strong>PHANTOM</strong>, atraca na Cidadela Orbital <strong>HARPIA-01</strong>, minera cinturas de asteroides com drones <strong>HARPON</strong> e aterra em <strong>Aurelia Prime</strong> para erguer a tua colónia holográfica.",
      btn_download_hero: "DESCARREGAR LAUNCHER (WIN64)",
      btn_create_pilot: "CRIAR CONTA DE PILOTO",
      btn_discord: "ENTRAR NO DISCORD OFICIAL",
      btn_facebook: "SEGUIR NO FACEBOOK",
      pill_engine: "<strong>MOTOR</strong> UNITY 6 • URP FORWARD+",
      pill_gfx: "<strong>GRÁFICOS</strong> ACES • BLOOM • SSAO • STP",
      pill_platform: "<strong>PLATAFORMA</strong> WINDOWS 10/11 64-BIT",
      stat1_k: "CIDADELA ORBITAL",
      stat1_s: "Atraca com inércia real • Mercado & Reparação",
      stat2_k: "FROTA & DRONES",
      stat2_s: "Drones HARPON • Dano localizado por zona",
      stat3_k: "COLONIZAÇÃO",
      stat3_s: "Construção holográfica • Bónus Lv.1–Lv.5",
      stat4_k: "ÁRVORE DE SKILLS",
      stat4_s: "Treino por tempo, créditos & requisitos",
      sys_tag: "ARQUITETURA DE JOGO",
      sys_headline: "Da Órbita Profunda à<br><span>Superfície Planetária.</span>",
      sys_sub: "Explora os quatro pilares operacionais já ativos no cliente nativo de HARPIA Universe.",
      tab_fleet: "01 // FROTA & FÍSICA",
      tab_citadel: "02 // CIDADELA HARPIA-01",
      tab_colony: "03 // COLONIZAÇÃO HOLOGRÁFICA",
      tab_skills: "04 // SKILLS & RENDERING",
      p1_badge: "COMBATE, MINERAÇÃO & INTEGRIDADE",
      p1_title: "Física Pesada ATLAS & Dano por Zona",
      p1_desc: "Controla a cargueira pesada <strong>ATLAS</strong> com inércia realista de massa e propulsão, escolta <strong>PHANTOM</strong> e drones autónomos <strong>HARPON</strong> para extração em cinturas de asteroides sólidos.",
      p1_li1: "Colisões sólidas varridas contra asteroides, estação e terreno planetário",
      p1_li2: "Dano localizado por zona (<strong>BOW, CORE, PORT, STBD, ENG</strong>) com faíscas no ponto exato do impacto",
      p1_li3: "Holograma <em>wireframe</em> em tempo real no HUD direito com integridade por módulo",
      p2_badge: "INFRAESTRUTURA ORBITAL",
      p2_title: "Cidadela Orbital HARPIA-01",
      p2_desc: "Uma mega-estrutura industrial viva em órbita de <strong>Aurelia Prime</strong>, equipada com anel centrífugo rotativo, holofotes volumétricos, jatos RCS e janelas com vida autónoma não-sincronizada.",
      p2_li1: "Plataforma de pouso real com aproximação guiada por inércia",
      p2_li2: "Venda imediata de carga minerada em créditos (<strong>CR</strong>)",
      p2_li3: "Manutenção e reparação completa de casco e escudos",
      p3_badge: "DOMÍNIO PLANETÁRIO",
      p3_title: "Aurelia Prime & Command Center Vivo",
      p3_desc: "Desce pela atmosfera de <strong>Aurelia Prime</strong> através de tempestades elétricas dinâmicas com relâmpagos reais, aterra no solo e ativa o modo <strong>COLONY BUILD [B]</strong>.",
      p3_li1: "Pré-visualização holográfica adaptada à curvatura esférica do planeta",
      p3_li2: "Materialização progressiva de baixo para cima com feixe de construção",
      p3_li3: "Command Center PBR vivo com janelas autónomas, radar rotativo e persistência por piloto",
      p4_badge: "EVOLUÇÃO & MOTOR GRÁFICO",
      p4_title: "Árvore Dupla de Skills & Unity 6 URP Forward+",
      p4_desc: "Gere a tua carreira espacial através do painel <strong>SKILLS [K]</strong> com dois ramos independentes — <strong>Space Skills</strong> e <strong>Planetary Skills</strong> — com pré-requisitos reais e fila de treino.",
      p4_li1: "Renderização <strong>URP Forward+</strong> sem limite clássico de luzes simultâneas",
      p4_li2: "<strong>ACES Filmic Tonemapping</strong>, Bloom HDR, Lens Flare solar, SSAO e Anti-Aliasing SMAA/STP",
      p4_li3: "Skybox espacial HDR com Via Láctea e nebulosas subtis",
      road_tag: "ESTADO DO DESENVOLVIMENTO",
      road_headline: "Evolução Contínua.<br><span>Releases Verificadas.</span>",
      road_sub: "Cada marco é compilado, validado em teste automático e assinado criptograficamente antes de chegar ao Launcher oficial.",
      st_live: "ATIVO v0.8.0",
      st_avail: "DISPONÍVEL",
      st_next: "PRÓXIMA FASE",
      r1_title: "Cliente Espacial Unity 6 & Cidadela HARPIA-01",
      r1_desc: "Voo, mineração, drones HARPON, colisão sólida por zonas, holograma de danos e docagem orbital funcional.",
      r2_title: "Colonização Holográfica & Command Center",
      r2_desc: "Pouso em Aurelia Prime, tempestades com relâmpagos, colocação holográfica esférica e bónus progressivos Lv.1–Lv.5.",
      r3_title: "Launcher Oficial Windows (Auto-Update Assinado)",
      r3_desc: "Descarrega o executável oficial e mantém o jogo atualizado automaticamente com manifesto assinado RSA.",
      r4_title: "Infraestruturas Coloniais Avançadas & Economia Planetária",
      r4_desc: "Geradores de energia de superfície, habitats populacionais, minas planetárias e expansão de frotas.",
      lch_tag: "DISTRIBUIÇÃO OFICIAL",
      lch_title: "Descarrega o Launcher HARPIA",
      lch_desc: "O <strong>HarpiaLauncher.exe</strong> verifica a integridade dos ficheiros, transfere a versão mais recente (<strong>v0.8.0</strong>) e liga-te diretamente à tua conta de piloto.",
      lch_btn: "DESCARREGAR LAUNCHER (.EXE)",
      lch_releases: "Ver histórico de releases no GitHub ↗",
      auth_header: "HARPIA ID // PORTAL DE PILOTO",
      auth_tab_login: "Iniciar sessão",
      auth_tab_register: "Criar conta",
      auth_user_lbl: "CALLSIGN OU E-MAIL",
      auth_user_ph: "O teu identificador de piloto",
      auth_pass_lbl: "PALAVRA-PASSE",
      auth_pass_ph: "A tua palavra-passe",
      auth_login_btn: "Entrar na conta",
      auth_no_acc: "Ainda não tens licença de piloto?",
      auth_create_now: "Criar conta agora",
      auth_suggest: "Sugerir callsign",
      auth_callsign_ph: "3 a 24 letras, números, _ ou -",
      auth_email_lbl: "E-MAIL",
      auth_email_ph: "piloto@exemplo.com",
      auth_regpass_lbl: "PALAVRA-PASSE (6 A 128 CARACTERES)",
      auth_regpass_ph: "Escolhe uma palavra-passe segura",
      auth_confirm_lbl: "CONFIRMAR PALAVRA-PASSE",
      auth_confirm_ph: "Repete a palavra-passe",
      auth_turnstile_wait: "A carregar a verificação de segurança…",
      auth_reg_btn: "Criar conta de piloto",
      auth_verify_note: "O endereço de e-mail tem de ser confirmado antes da ativação da conta.",
      ver_tag: "CONFIRMAÇÃO DE E-MAIL",
      ver_title: "Confirma o teu endereço",
      ver_sent: "Enviámos um código de 6 dígitos para",
      ver_exp: "O código expira após 15 minutos.",
      ver_code_lbl: "CÓDIGO DE SEIS DÍGITOS",
      ver_btn: "Confirmar e ativar conta",
      ver_resend: "Reenviar código",
      ver_back: "Voltar ao formulário",
      lic_badge: "SESSÃO ATIVA // AUTORIZADO",
      lic_acc: "CONTA",
      lic_auth: "AUTENTICADA",
      lic_cr: "CRÉDITOS",
      lic_st: "ESTAÇÃO",
      lic_sec: "SETOR",
      lic_dl: "Descarregar launcher oficial",
      lic_note: "A sessão fica apenas em memória neste separador.",
      lic_out: "Terminar sessão",
      req_tag: "ESPECIFICAÇÕES TÉCNICAS",
      req_title: "Cliente Nativo para Windows.",
      req_desc: "Desenvolvido para desempenho nativo, física espacial contínua e qualidade visual cinematográfica.",
      req_os_h: "SISTEMA OPERATIVO",
      req_os_v: "Windows 10 / 11 · 64 bits",
      req_eng_h: "MOTOR GRÁFICO",
      req_arch_h: "ARQUITETURA",
      req_arch_v: "C# · .NET · API Segura",
      req_dist_h: "DISTRIBUIÇÃO",
      footer_copy: "Comando orbital, mineração em asteroides e colonização planetária.",
      footer_repo: "Repositório GitHub ↗",
      badge_prefix: "BUILD ATUAL",
      badge_suffix: "ACESSO ANTECIPADO WINDOWS"
    }
  };

  let latestTag = "v0.8.0";
  let currentLang = "en";
  try {
    const saved = localStorage.getItem("harpia_lang");
    if (saved === "pt" || saved === "en") currentLang = saved;
  } catch (_) {}

  function applyLanguage(lang) {
    currentLang = lang === "pt" ? "pt" : "en";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "pt" ? "pt-PT" : "en";
    document.title = dict.__title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (dict[k] !== undefined) el.setAttribute("placeholder", dict[k]);
    });

    const badge = document.getElementById("liveReleaseBadge");
    if (badge) {
      badge.textContent = `${dict.badge_prefix} ${latestTag} • ${dict.badge_suffix}`;
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try { localStorage.setItem("harpia_lang", currentLang); } catch (_) {}
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Apply initial language (EN original by default)
  applyLanguage(currentLang);

  // Interactive Showcase Tabs
  const tabs = document.querySelectorAll(".showcase-tab");
  const panels = document.querySelectorAll(".showcase-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        const active = p.dataset.panel === target;
        p.classList.toggle("is-active", active);
        p.hidden = !active;
      });
    });
  });

  // Live GitHub Latest Release Badge
  fetch("https://api.github.com/repos/harpiauniverse/Harpia-Universe/releases/latest")
    .then((r) => (r.ok ? r.json() : null))
    .then((rel) => {
      if (rel && rel.tag_name) {
        latestTag = rel.tag_name;
        applyLanguage(currentLang);
      }
    })
    .catch(() => {});

  // Deep Space Interactive Starfield Canvas
  const canvas = document.getElementById("spaceCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let mouseX = 0.5;
  let mouseY = 0.5;
  const stars = [];
  const STAR_COUNT = 160;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function initStars() {
    stars.length = 0;
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.25 + Math.random() * 0.9,
        r: 0.6 + Math.random() * 1.5,
        hue: Math.random() > 0.78 ? "#67e8f9" : "#dbeafe",
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  window.addEventListener("resize", () => {
    resize();
    initStars();
  });

  window.addEventListener("pointermove", (e) => {
    mouseX = e.clientX / Math.max(1, w);
    mouseY = e.clientY / Math.max(1, h);
  });

  resize();
  initStars();

  let t = 0;
  function frame() {
    t += 0.016;
    ctx.clearRect(0, 0, w, h);

    const nx = w * (0.68 + (mouseX - 0.5) * 0.06);
    const ny = h * (0.28 + (mouseY - 0.5) * 0.06);
    const grad = ctx.createRadialGradient(nx, ny, 20, nx, ny, Math.max(w, h) * 0.55);
    grad.addColorStop(0, "rgba(34, 211, 238, 0.11)");
    grad.addColorStop(0.5, "rgba(30, 64, 175, 0.06)");
    grad.addColorStop(1, "rgba(2, 5, 10, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const px = (mouseX - 0.5) * 24;
    const py = (mouseY - 0.5) * 24;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.y += s.z * 0.18;
      if (s.y > h + 4) {
        s.y = -4;
        s.x = Math.random() * w;
      }
      const alpha = 0.45 + 0.45 * Math.sin(t * 1.6 + s.phase);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.arc(s.x - px * s.z, s.y - py * s.z, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(frame);
  }
})();
