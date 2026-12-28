
import { createAuthPlugin } from "@agent-native/core/server";
import { signInJourneyInlineScript } from "@agent-native/core/shared";

const loginHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#ffffff">
  <title>Masuk | Lost & Found UDINUS</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      background: #f5f8ff;
      color: #0f172a;
      font-family: Arial, Helvetica, sans-serif;
      display: flex;
      flex-direction: column;
    }

    .topbar {
      padding: 13px 20px;
      text-align: center;
      background: #eff6ff;
      border-bottom: 1px solid #dbeafe;
      color: #1e40af;
      font-size: 13px;
      font-weight: 600;
    }

    header {
      min-height: 76px;
      padding: 14px 5%;
      display: flex;
      align-items: center;
      gap: 13px;
      background: #ffffff;
      border-bottom: 1px solid #e2e8f0;
    }

    .logo {
      width: 43px;
      height: 43px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      background: #1d4ed8;
      color: white;
      font-weight: 800;
      font-size: 17px;
    }

    .brand-title {
      font-weight: 800;
      font-size: 16px;
    }

    .brand-subtitle {
      margin-top: 4px;
      color: #64748b;
      font-size: 11px;
    }

    main {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 45px 20px;
    }

    .card {
      width: 100%;
      max-width: 440px;
      padding: 38px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 20px;
      box-shadow: 0 15px 45px rgba(30, 64, 175, .08);
    }

    .badge {
      display: table;
      margin: 0 auto 17px;
      padding: 7px 13px;
      border-radius: 30px;
      background: #eff6ff;
      color: #1d4ed8;
      font-size: 12px;
      font-weight: 700;
    }

    h1 {
      margin: 0;
      text-align: center;
      font-size: 27px;
      letter-spacing: -.7px;
    }

    .description {
      margin: 10px 0 28px;
      color: #64748b;
      text-align: center;
      font-size: 14px;
      line-height: 1.6;
    }

    .field {
      margin-bottom: 19px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 700;
    }

    input[type="email"],
    input[type="password"] {
      width: 100%;
      height: 48px;
      padding: 0 14px;
      border: 1px solid #cbd5e1;
      border-radius: 9px;
      outline: none;
      background: #ffffff;
      color: #0f172a;
      font-size: 14px;
    }

    input:focus {
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, .12);
    }

    .remember {
      display: flex;
      align-items: center;
      gap: 9px;
      margin: 3px 0 21px;
      color: #475569;
      font-size: 13px;
    }

    .remember input {
      width: 16px;
      height: 16px;
      accent-color: #1d4ed8;
    }

    button {
      width: 100%;
      min-height: 48px;
      border: 0;
      border-radius: 9px;
      background: #1d4ed8;
      color: #ffffff;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      transition: background .2s;
    }

    button:hover {
      background: #1e40af;
    }

    button:disabled {
      opacity: .65;
      cursor: wait;
    }

    .links {
      margin-top: 23px;
      text-align: center;
      color: #64748b;
      font-size: 13px;
      line-height: 2.2;
    }

    a {
      color: #1d4ed8;
      font-weight: 600;
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    .message {
      margin-top: 15px;
      color: #dc2626;
      text-align: center;
      font-size: 13px;
      line-height: 1.5;
    }

    .hidden {
      display: none;
    }

    @media (max-width: 480px) {
      .card {
        padding: 27px 21px;
      }

      h1 {
        font-size: 23px;
      }
    }
  </style>
</head>

<body>
  <div class="topbar">
    Sistem Pelaporan Real-Time UDINUS · Lost & Found Kampus
  </div>

  <header>
    <div class="logo">LF</div>
    <div>
      <div class="brand-title">Lost & Found Kampus</div>
      <div class="brand-subtitle">Universitas Dian Nuswantoro</div>
    </div>
  </header>

  <main>
    <section class="card">
      <div class="badge" id="pageBadge">Layanan Civitas Akademika</div>

      <section id="loginSection">
        <h1 id="loginTitle">Selamat Datang</h1>
        <p class="description" id="loginDescription">
          Masuk untuk menggunakan layanan Lost & Found UDINUS.
        </p>

        <form id="loginForm">
          <div class="field">
            <label for="loginEmail">Email</label>
            <input
              id="loginEmail"
              type="email"
              placeholder="Masukkan email terdaftar"
              autocomplete="email"
              required
            >
          </div>

          <div class="field">
            <label for="loginPassword">Kata Sandi</label>
            <input
              id="loginPassword"
              type="password"
              placeholder="Masukkan kata sandi"
              autocomplete="current-password"
              required
            >
          </div>

          <label class="remember">
            <input id="remember" type="checkbox">
            Ingat saya
          </label>

          <button id="loginButton" type="submit">Masuk</button>
        </form>

        <div id="loginMessage" class="message" role="alert"></div>

        <div class="links" id="userLinks">
          <a href="#" id="forgotLink">Lupa kata sandi?</a>
          <p>
            Belum punya akun?
            <a href="#" id="showSignup">Daftar sekarang</a>
          </p>
        </div>
      </section>

      <section id="signupSection" class="hidden">
        <h1>Buat Akun Baru</h1>
        <p class="description">
          Daftarkan akun untuk menggunakan layanan Lost & Found UDINUS.
        </p>

        <form id="signupForm">
          <div class="field">
            <label for="signupEmail">Email</label>
            <input
              id="signupEmail"
              type="email"
              placeholder="Masukkan email aktif"
              autocomplete="email"
              required
            >
          </div>

          <div class="field">
            <label for="signupPassword">Kata Sandi</label>
            <input
              id="signupPassword"
              type="password"
              placeholder="Minimal 8 karakter"
              minlength="8"
              autocomplete="new-password"
              required
            >
          </div>

          <button id="signupButton" type="submit">Daftar Sekarang</button>
        </form>

        <div id="signupMessage" class="message" role="alert"></div>

        <div class="links">
          Sudah punya akun?
          <a href="#" id="showLogin">Masuk sekarang</a>
        </div>
      </section>
    </section>
  </main>

  <script>${signInJourneyInlineScript()}</script>

  <script>
    (function () {
      const journey = __anCreateSignInJourney("", "/");
      const resumeHref = journey.journeyForLocation(window.location).resumeHref;

      const isAdminDestination =
        new URL(resumeHref, window.location.origin).pathname.startsWith("/admin");

      const loginTitle = document.getElementById("loginTitle");
      const loginDescription = document.getElementById("loginDescription");
      const pageBadge = document.getElementById("pageBadge");
      const userLinks = document.getElementById("userLinks");

      if (isAdminDestination) {
        loginTitle.textContent = "Login Administrator";
        loginDescription.textContent =
          "Masuk menggunakan akun administrator Lost & Found UDINUS.";
        pageBadge.textContent = "Khusus Administrator";
        userLinks.classList.add("hidden");
      }

      function showMessage(element, message) {
        element.textContent = message || "Terjadi kesalahan. Silakan coba lagi.";
      }

      async function postAuth(url, email, password) {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "same-origin",
          body: JSON.stringify({
            email: email,
            password: password
          })
        });

        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || "Autentikasi gagal.");
        }

        return data;
      }

      document.getElementById("showSignup").addEventListener("click", function(event) {
        event.preventDefault();

        if (isAdminDestination) return;

        document.getElementById("loginSection").classList.add("hidden");
        document.getElementById("signupSection").classList.remove("hidden");
      });

      document.getElementById("showLogin").addEventListener("click", function(event) {
        event.preventDefault();

        document.getElementById("signupSection").classList.add("hidden");
        document.getElementById("loginSection").classList.remove("hidden");
      });

      document.getElementById("loginForm").addEventListener("submit", async function(event) {
        event.preventDefault();

        const button = document.getElementById("loginButton");
        const message = document.getElementById("loginMessage");
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        button.disabled = true;
        button.textContent = "Memproses...";
        message.textContent = "";

        try {
          await postAuth("/_agent-native/auth/login", email, password);
          window.location.replace(resumeHref);
        } catch (error) {
          showMessage(message, error.message);
        } finally {
          button.disabled = false;
          button.textContent = "Masuk";
        }
      });

      document.getElementById("signupForm").addEventListener("submit", async function(event) {
        event.preventDefault();

        const button = document.getElementById("signupButton");
        const message = document.getElementById("signupMessage");
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;

        button.disabled = true;
        button.textContent = "Membuat akun...";
        message.textContent = "";

        try {
          await postAuth("/_agent-native/auth/register", email, password);
          await postAuth("/_agent-native/auth/login", email, password);

          window.location.replace("/");
        } catch (error) {
          showMessage(message, error.message);
        } finally {
          button.disabled = false;
          button.textContent = "Daftar Sekarang";
        }
      });

      document.getElementById("forgotLink").addEventListener("click", function(event) {
        event.preventDefault();
        showMessage(
          document.getElementById("loginMessage"),
          "Untuk bantuan pemulihan kata sandi, silakan hubungi administrator."
        );
      });
    })();
  </script>
</body>
</html>`;

export default createAuthPlugin({
  rootAuth: false,
  workspaceAppProtectedPaths: ["/admin"],
  loginHtml,
});
