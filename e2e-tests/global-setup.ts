import { spawn, type ChildProcess } from "node:child_process";

const serverContext: { process?: ChildProcess } = {};

const STARTUP_TIMEOUT_MS = 10_000;

function startTestServer() {
  return new Promise<ChildProcess>((resolve, reject) => {
    let isSettled = false;
    const serverProcess = spawn("node", ["src/server.ts"], {
      env: {
        ...process.env,
        API_CLIENT_BEHAVIOR_IN_MEMORY_MODE: "false",
        NODE_ENV: "test",
      },
    });

    const timeoutId = setTimeout(() => {
      if (isSettled) {
        return;
      }
      isSettled = true;
      serverProcess.kill();
      reject(
        new Error(`Test server did not start within ${STARTUP_TIMEOUT_MS}ms`),
      );
    }, STARTUP_TIMEOUT_MS);

    function finish(callback: () => void) {
      if (isSettled) {
        return;
      }
      isSettled = true;
      clearTimeout(timeoutId);
      callback();
    }

    serverProcess.stdout?.on("data", (data: Buffer) => {
      if (data.toString().includes("API server listening")) {
        finish(() => resolve(serverProcess));
      }
    });

    serverProcess.stderr?.on("data", (data: Buffer) => {
      console.error(`[Server Error]: ${data.toString()}`);
    });

    serverProcess.on("exit", (code) => {
      finish(() =>
        reject(new Error(`Test server exited early with code ${String(code)}`)),
      );
    });

    serverProcess.on("error", (error) => {
      finish(() => reject(error));
    });
  });
}

export async function globalSetup() {
  serverContext.process = await startTestServer();

  process.env.BASE_URL = "http://localhost:4000";
  process.env.APPLICATION_USER_ID =
    process.env.APPLICATION_USER_IDS?.split(",", 1)[0] ?? "";
}

export async function globalTeardown() {
  if (serverContext.process) {
    serverContext.process.kill();
  }
}
