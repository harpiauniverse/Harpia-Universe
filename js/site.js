"use strict";

(() => {
  // Public HTTPS API tunnel URL.
  let PRODUCTION_API_BASE = "https://gallused-autotypic-kellan.ngrok-free.dev";
  const LAUNCHER_DOWNLOAD_URL = "https://github.com/harpiauniverse/Harpia-Universe/releases/latest/download/HarpiaLauncher.exe";
  const LOCAL_API_BASE = "http://127.0.0.1:8000";
  const localHost = ["localhost", "127.0.0.1", "::1", "[::1]"].includes(location.hostname);
  const localFile = location.protocol === "file:";
  const localPage = localHost || localFile;
  const sameOriginApi = location.protocol === "http:" &&
    (location.port === "8000" || location.host === "127.0.0.1:8000");
  let apiBase = sameOriginApi ? "" : (localPage ? LOCAL_API_BASE : PRODUCTION_API_BASE);

  const state = {
    sessionToken: null,
    pendingEmail: "",
    turnstileToken: "",
    turnstileSiteKey: "",
    turnstileDisabled: false,
    turnstileWidgetId: null,
    turnstileScriptPromise: null,
    resendTimer: null
  };

  const byId = (id) => document.getElementById(id);
  const alertBox = byId("terminalAlert");
  const loginPanel = byId("loginPanel");
  const registerPanel = byId("registerPanel");
  const verificationPanel = byId("verificationPanel");
  const accountPanel = byId("pilotLicenseCard");
  const loginTab = byId("loginTab");
  const registerTab = byId("registerTab");
  const loginForm = byId("loginForm");
  const registerForm = byId("regForm");

  document.documentElement.classList.add("js-enabled");
  byId("copyrightYear").textContent = String(new Date().getFullYear());

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = byId("primary-nav");
  menuToggle.addEventListener("click", () => {
    const opening = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(opening));
    nav.classList.toggle("is-open", opening);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  document.querySelectorAll("[data-launcher-link]").forEach((link) => {
    if (LAUNCHER_DOWNLOAD_URL) {
      link.href = LAUNCHER_DOWNLOAD_URL;
      link.removeAttribute("aria-disabled");
    } else {
      link.setAttribute("aria-disabled", "true");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        byId("launcher").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  });

  function showMessage(text, kind) {
    alertBox.textContent = text;
    alertBox.className = "alert-terminal " + (kind || "info");
    alertBox.hidden = false;
  }

  function clearMessage() {
    alertBox.hidden = true;
    alertBox.textContent = "";
    alertBox.className = "alert-terminal";
  }

  function setGateway(isOnline, label) {
    const status = byId("gatewayState");
    status.dataset.state = isOnline ? "online" : "offline";
    status.textContent = "â— " + label;
  }

  async function request(path, options) {
    if (!apiBase && !localPage) {
      throw new Error("O serviÃ§o online de produÃ§Ã£o ainda nÃ£o estÃ¡ configurado. A conta ficarÃ¡ disponÃ­vel quando a API HTTPS for ativada.");
    }
    const opts = Object.assign({}, options || {});
    opts.headers = Object.assign({ "ngrok-skip-browser-warning": "true" }, opts.headers || {});
    const response = await fetch(apiBase + path, opts);
    let data = {};
    try { data = await response.json(); } catch (_) {}
    if (!response.ok) throw new Error(data.detail || data.message || ("Pedido recusado (HTTP " + response.status + ")."));
    return data;
  }

  function setSubmitState(form, busy, busyLabel) {
    const button = form.querySelector('button[type="submit"]');
    if (!button) return;
    if (busy) {
      button.dataset.originalLabel = button.textContent;
      button.textContent = busyLabel || "A processarâ€¦";
      button.disabled = true;
    } else if (button.dataset.originalLabel) {
      button.textContent = button.dataset.originalLabel;
      delete button.dataset.originalLabel;
      button.disabled = form === registerForm && !state.turnstileDisabled && !state.turnstileToken;
    }
  }

  async function checkGateway() {
    if (!sameOriginApi && !localPage) {
      try {
        const vr = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
        if (vr.ok) {
          const vj = await vr.json();
          if (typeof vj.authUrl === "string" && vj.authUrl.startsWith("https://")) {
            apiBase = vj.authUrl.replace(/\/+$/, "");
          }
        }
      } catch (_) {}
    }
    const loginSubmit = loginForm.querySelector('button[type="submit"]');
    if (!apiBase && !localPage) {
      setGateway(false, "API por configurar");
      loginSubmit.disabled = true;
      byId("registerSubmit").disabled = true;
      byId("turnstileStatus").textContent = "O registo serÃ¡ ativado quando a API HTTPS de produÃ§Ã£o estiver configurada.";
      return;
    }
    try {
      const result = await request("/auth/turnstile/sitekey");
      setGateway(true, "Gateway disponÃ­vel");
      loginSubmit.disabled = false;
      state.turnstileDisabled = result.disabled === true;
      state.turnstileSiteKey = typeof result.siteKey === "string" ? result.siteKey : "";
      if (state.turnstileDisabled) {
        byId("registerSubmit").disabled = false;
        byId("turnstileStatus").textContent = "Modo Playtest Online ativo â€” registo direto disponÃ­vel.";
      } else if (state.turnstileSiteKey) {
        byId("turnstileStatus").textContent = "VerificaÃ§Ã£o anti-bot protegida por Cloudflare Turnstile.";
        if (!registerPanel.hidden) await loadTurnstile(state.turnstileSiteKey);
      } else {
        byId("turnstileStatus").textContent = "A proteÃ§Ã£o de registo nÃ£o estÃ¡ configurada neste servidor.";
      }
    } catch (_) {
      setGateway(false, "Gateway indisponÃ­vel");
      loginSubmit.disabled = true;
      byId("registerSubmit").disabled = true;
      byId("turnstileStatus").textContent = "NÃ£o foi possÃ­vel contactar o serviÃ§o. Tenta novamente mais tarde.";
    }
  }

  function loadTurnstile(siteKey) {
    if (window.turnstile) {
      renderTurnstile(siteKey);
      return Promise.resolve();
    }
    if (!state.turnstileScriptPromise) {
      state.turnstileScriptPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.onload = resolve;
        script.onerror = () => reject(new Error("NÃ£o foi possÃ­vel carregar a verificaÃ§Ã£o de seguranÃ§a."));
        document.head.appendChild(script);
      });
    }
    return state.turnstileScriptPromise.then(() => renderTurnstile(siteKey));
  }

  function renderTurnstile(siteKey) {
    if (!window.turnstile || state.turnstileWidgetId !== null) return;
    state.turnstileWidgetId = window.turnstile.render("#turnstileWidget", {
      sitekey: siteKey,
      theme: "dark",
      callback: (token) => {
        state.turnstileToken = token;
        byId("registerSubmit").disabled = false;
        byId("turnstileStatus").textContent = "VerificaÃ§Ã£o concluÃ­da.";
      },
      "expired-callback": () => {
        state.turnstileToken = "";
        byId("registerSubmit").disabled = true;
        byId("turnstileStatus").textContent = "A verificaÃ§Ã£o expirou. Confirma novamente.";
      },
      "error-callback": () => {
        state.turnstileToken = "";
        byId("registerSubmit").disabled = true;
        byId("turnstileStatus").textContent = "A verificaÃ§Ã£o nÃ£o estÃ¡ disponÃ­vel. Tenta novamente.";
      }
    });
  }

  function selectAuthMode(mode) {
    const isRegister = mode === "register";
    clearMessage();
    loginPanel.hidden = isRegister;
    registerPanel.hidden = !isRegister;
    verificationPanel.hidden = true;
    accountPanel.hidden = true;
    loginTab.classList.toggle("active", !isRegister);
    registerTab.classList.toggle("active", isRegister);
    loginTab.setAttribute("aria-selected", String(!isRegister));
    registerTab.setAttribute("aria-selected", String(isRegister));
    if (isRegister && state.turnstileSiteKey && state.turnstileWidgetId === null) {
      loadTurnstile(state.turnstileSiteKey).catch(() => {
        byId("turnstileStatus").textContent = "Falha ao carregar o desafio de seguranÃ§a.";
      });
    }
  }

  loginTab.addEventListener("click", () => selectAuthMode("login"));
  registerTab.addEventListener("click", () => selectAuthMode("register"));
  document.querySelectorAll("[data-open-register]").forEach((button) => button.addEventListener("click", () => {
    selectAuthMode("register");
    registerTab.focus();
  }));

  window.generateRandomCallsign = () => {
    const first = ["Apex", "Nova", "Orion", "Viper", "Raven", "Titan", "Ghost"];
    const second = ["Prime", "Seven", "Strike", "One", "Hunter", "Command"];
    byId("inRegCallsign").value = first[Math.floor(Math.random() * first.length)] + "_" +
      second[Math.floor(Math.random() * second.length)] + String(Math.floor(Math.random() * 89) + 10);
  };

  window.executeLogin = async (event) => {
    event.preventDefault();
    clearMessage();
    setSubmitState(loginForm, true, "A autenticarâ€¦");
    showMessage("A validar as credenciais com o serviÃ§o HARPIA.", "info");
    try {
      const data = await request("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: byId("inLoginUser").value.trim(), password: byId("inLoginPass").value })
      });
      await acceptSession(data);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSubmitState(loginForm, false);
    }
  };

  window.executeRegister = async (event) => {
    event.preventDefault();
    clearMessage();
    const password = byId("inRegPass").value;
    if (password !== byId("inRegConfirm").value) {
      showMessage("As palavras-passe nÃ£o coincidem.", "error");
      byId("inRegConfirm").focus();
      return;
    }
    if (!state.turnstileDisabled && !state.turnstileToken) {
      showMessage("Conclui a verificaÃ§Ã£o de seguranÃ§a antes de criar a conta.", "error");
      return;
    }
    setSubmitState(registerForm, true, "A criar contaâ€¦");
    showMessage("A enviar o pedido de registo ao serviÃ§o HARPIA.", "info");
    try {
      const data = await request("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: byId("inRegCallsign").value.trim(),
          email: byId("inRegEmail").value.trim(),
          password,
          turnstileToken: state.turnstileToken
        })
      });
      state.turnstileToken = "";
      if (window.turnstile && state.turnstileWidgetId !== null) window.turnstile.reset(state.turnstileWidgetId);
      if (data.step === "completed" && data.token) {
        await acceptSession(data);
        return;
      }
      state.pendingEmail = data.email || byId("inRegEmail").value.trim();
      byId("verificationEmail").textContent = state.pendingEmail;
      registerPanel.hidden = true;
      loginPanel.hidden = true;
      verificationPanel.hidden = false;
      showMessage(data.message || "CÃ³digo enviado. Confirma o e-mail para ativar a conta.", "success");
      startResendCooldown(60);
      byId("verificationCode").focus();
    } catch (error) {
      state.turnstileToken = "";
      if (window.turnstile && state.turnstileWidgetId !== null) window.turnstile.reset(state.turnstileWidgetId);
      byId("registerSubmit").disabled = true;
      showMessage(error.message, "error");
    } finally {
      setSubmitState(registerForm, false);
    }
  };

  byId("verificationForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitState(form, true, "A confirmarâ€¦");
    showMessage("A validar o cÃ³digo de confirmaÃ§Ã£o.", "info");
    try {
      const data = await request("/auth/register/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: state.pendingEmail, code: byId("verificationCode").value.trim() })
      });
      await acceptSession(data);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSubmitState(form, false);
    }
  });

  function startResendCooldown(seconds) {
    const button = byId("resendCode");
    let remaining = seconds;
    button.disabled = true;
    button.textContent = "Podes pedir outro cÃ³digo em " + remaining + " s";
    window.clearInterval(state.resendTimer);
    state.resendTimer = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        window.clearInterval(state.resendTimer);
        state.resendTimer = null;
        button.disabled = false;
        button.textContent = "Reenviar cÃ³digo";
      } else button.textContent = "Podes pedir outro cÃ³digo em " + remaining + " s";
    }, 1000);
  }

  byId("resendCode").addEventListener("click", async () => {
    const button = byId("resendCode");
    button.disabled = true;
    try {
      const data = await request("/auth/register/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: state.pendingEmail })
      });
      showMessage(data.message || "Foi enviado um novo cÃ³digo.", "success");
      startResendCooldown(60);
    } catch (error) {
      showMessage(error.message, "error");
      const waitMatch = error.message.match(/wait\s+(\d+)\s+seconds/i);
      if (waitMatch) startResendCooldown(Number(waitMatch[1]));
      else button.disabled = false;
    }
  });

  byId("restartRegistration").addEventListener("click", () => {
    state.pendingEmail = "";
    byId("verificationCode").value = "";
    selectAuthMode("register");
  });

  async function acceptSession(data) {
    if (!data || typeof data.token !== "string" || !data.pilot) {
      throw new Error("O servidor nÃ£o devolveu uma sessÃ£o de piloto vÃ¡lida.");
    }
    state.sessionToken = data.token;
    let pilot = data.pilot;
    let station = data.station || null;
    try {
      const profile = await request("/auth/me", {
        headers: { Authorization: "Bearer " + state.sessionToken }
      });
      pilot = profile.pilot || pilot;
      station = profile.station || station;
    } catch (_) { /* A resposta de login/validaÃ§Ã£o jÃ¡ contÃ©m os dados bÃ¡sicos. */ }

    loginPanel.hidden = true;
    registerPanel.hidden = true;
    verificationPanel.hidden = true;
    document.getElementById("tabGroup").hidden = true;
    accountPanel.hidden = false;
    byId("lblCallsign").textContent = pilot.username || "Piloto";
    byId("lblLicenseId").textContent = pilot.id ? "ID DE PILOTO / " + String(pilot.id) : "CONTA AUTENTICADA";
    byId("lblHangarCredits").textContent = Number.isFinite(Number(pilot.credits)) ? Number(pilot.credits).toLocaleString("pt-PT") + " CR" : "â€”";
    byId("lblStation").textContent = station && station.name ? station.name : "Por provisionar";
    byId("lblSector").textContent = station && Number.isFinite(Number(station.sectorX))
      ? String(station.sectorX) + " / " + String(station.sectorY) : "â€”";
    showMessage("SessÃ£o iniciada. Os dados apresentados foram recebidos do serviÃ§o HARPIA.", "success");
    accountPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  byId("signOut").addEventListener("click", () => {
    state.sessionToken = null;
    state.pendingEmail = "";
    loginForm.reset();
    registerForm.reset();
    document.getElementById("tabGroup").hidden = false;
    selectAuthMode("login");
    showMessage("SessÃ£o terminada neste separador.", "info");
  });

  checkGateway();
})();



