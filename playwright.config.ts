import { defineConfig, devices } from "@playwright/test";

/* Usa el sitio ya compilado (npm run build) y el Chrome instalado en la computadora. */
export default defineConfig({
  testDir: "tests/navegador",
  testMatch: "*.ts",
  timeout: 120_000,
  webServer: { command: "npm start -- -p 3100", url: "http://localhost:3100", reuseExistingServer: false },
  use: { baseURL: "http://localhost:3100", channel: "chrome" },
  projects: [
    { name: "computadora", use: { viewport: { width: 1280, height: 900 } } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
});
