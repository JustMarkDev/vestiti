/**
 * E2E smoke runner per la UI Next.js.
 *
 * Avvia `bun run dev` (o usa un server già pronto con E2E_EXTERNAL_SERVER=1),
 * poi guida il browser Ardia dalla sua CLI:
 *   ardia browse open http://127.0.0.1:3100
 *   ardia browse script e2e/ardia/<pagina>.js
 *
 * Richiede l'app Ardia e il comando `ardia` nel PATH; i test girano sul Mac che ha Ardia aperto.
 */
import { spawn, spawnSync, type ChildProcess, type SpawnSyncReturns } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const SCRIPT_DIR = path.join(ROOT, "e2e", "ardia");
const SESSION = (process.env.E2E_SESSION ?? "vestiti-e2e").trim() || "vestiti-e2e";
const BASE_URL = (process.env.E2E_BASE_URL ?? "http://127.0.0.1:3100").replace(/\/+$/, "");
const BASE_PLACEHOLDER = "__BASE_URL__";
const EXTERNAL_SERVER = process.env.E2E_EXTERNAL_SERVER === "1";
const SCRIPTS = ["armadio.js", "catalogo.js", "wishlist.js", "consigliati.js"];
const isWindows = process.platform === "win32";

function print(result: SpawnSyncReturns<string>): void {
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
}

function ardia(args: string[]): SpawnSyncReturns<string> {
  return spawnSync("ardia", args, {
    cwd: ROOT,
    encoding: "utf8",
    env: process.env,
    // I comandi installati su Windows sono .cmd e hanno bisogno della shell.
    shell: isWindows,
  });
}

function ardiaOrThrow(args: string[]): void {
  const result = ardia(args);
  print(result);
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`ardia ${args.join(" ")} è uscito con codice ${result.status ?? "null"}`);
}

function ardiaAvailable(): boolean {
  const result = spawnSync("ardia", ["--version"], { encoding: "utf8", env: process.env, shell: isWindows });
  if (result.error) {
    if ((result.error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw result.error;
  }
  if (result.stdout) process.stdout.write(result.stdout);
  return result.status === 0;
}

async function serverIsUp(): Promise<boolean> {
  try {
    const response = await fetch(BASE_URL, { signal: AbortSignal.timeout(3_000) });
    return response.ok;
  } catch {
    return false;
  }
}

async function waitForServer(timeoutMs = 180_000): Promise<boolean> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await serverIsUp()) return true;
    await new Promise((resolve) => setTimeout(resolve, 1_000));
  }
  return false;
}

function startServer(dbPath: string): ChildProcess {
  const port = new URL(BASE_URL).port || "3100";
  console.log(`Avvio Next.js su ${BASE_URL}`);
  return spawn("bun", ["run", "dev", "--", "-p", port], {
    cwd: ROOT,
    env: {
      ...process.env,
      ARMADIO_DB: dbPath,
      NEXT_TELEMETRY_DISABLED: "1",
    },
    stdio: ["ignore", "inherit", "inherit"],
    detached: !isWindows,
  });
}

function stopServer(server: ChildProcess | null): void {
  if (!server || server.exitCode !== null) return;
  if (isWindows) {
    spawnSync("taskkill", ["/pid", String(server.pid), "/t", "/f"], { stdio: "ignore" });
  } else {
    try {
      process.kill(-server.pid!, "SIGTERM");
    } catch {
      server.kill("SIGTERM");
    }
  }
}

async function main(): Promise<void> {
  const runtimeDir = mkdtempSync(path.join(tmpdir(), "vestiti-ardia-"));
  const dbPath = path.join(runtimeDir, "armadio.db");
  let server: ChildProcess | null = null;

  try {
    if (!ardiaAvailable()) {
      throw new Error("ardia non è nel PATH: installa l'app Ardia e il suo plugin Command Line, poi riprova.");
    }

    if (!(await serverIsUp())) {
      if (EXTERNAL_SERVER) {
        throw new Error(`${BASE_URL} non risponde e E2E_EXTERNAL_SERVER=1: avvia il server a mano.`);
      }
      server = startServer(dbPath);
      if (!(await waitForServer())) {
        throw new Error(`${BASE_URL} non risponde dopo l'avvio di Next.js.`);
      }
    }

    ardiaOrThrow(["browse", "--session", SESSION, "open", `${BASE_URL}/`]);

    for (const name of SCRIPTS) {
      const source = readFileSync(path.join(SCRIPT_DIR, name), "utf8");
      if (!source.includes(BASE_PLACEHOLDER)) throw new Error(`${name} non contiene ${BASE_PLACEHOLDER}`);

      const runtimeScript = path.join(runtimeDir, name);
      writeFileSync(runtimeScript, source.replaceAll(BASE_PLACEHOLDER, BASE_URL));

      console.log(`\n> ${name}`);
      ardiaOrThrow(["browse", "--session", SESSION, "script", runtimeScript, "--timeout", "180s"]);
    }

    console.log("\nE2E Ardia: tutti gli smoke test sono passati.");
  } finally {
    try {
      ardiaOrThrow(["browse", "--session", SESSION, "close"]);
    } catch (error) {
      console.warn(`Pulizia sessione Ardia non riuscita: ${String(error)}`);
    }
    stopServer(server);
    rmSync(runtimeDir, { recursive: true, force: true });
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
