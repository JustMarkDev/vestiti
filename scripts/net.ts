import jpeg from "jpeg-js";

export const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

export function decode(buf: Uint8Array): { width: number; height: number; data: Uint8Array } | null {
  try {
    return jpeg.decode(buf, { useTArray: true, maxMemoryUsageInMB: 512 }) as {
      width: number;
      height: number;
      data: Uint8Array;
    };
  } catch {
    return null;
  }
}

export async function cachedImage(file: string, url: string): Promise<{ buf: Uint8Array | null; downloaded: boolean }> {
  if (await Bun.file(file).exists()) {
    return { buf: new Uint8Array(await Bun.file(file).arrayBuffer()), downloaded: false };
  }
  const res = await fetch(url, { headers: { "User-Agent": UA } }).catch(() => null);
  let buf: Uint8Array | null = null;
  if (res?.ok) {
    buf = new Uint8Array(await res.arrayBuffer());
    await Bun.write(file, buf);
  }
  await sleep(150);
  return { buf, downloaded: true };
}

export async function runPool<T>(jobs: T[], size: number, run: (job: T) => Promise<void>): Promise<void> {
  let next = 0;
  const worker = async () => {
    while (next < jobs.length) await run(jobs[next++]);
  };
  await Promise.all(Array.from({ length: size }, worker));
}
