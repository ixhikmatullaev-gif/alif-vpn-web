import { Suspense } from "react";
import Link from "next/link";

type Server = {
  id: string;
  name: string;
  city: string;
  country: string;
  is_premium_only: boolean;
  current_load_percent: number;
};

async function getServers(): Promise<Server[] | null> {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/v1/servers/", {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data : data.results ?? [];
  } catch {
    return null;
  }
}

function loadColor(load: number) {
  if (load < 50) return "bg-emerald-500";
  if (load < 80) return "bg-amber-500";
  return "bg-red-500";
}

async function ServerList() {
  const servers = await getServers();

  if (servers === null) {
    return (
      <p className="rounded-2xl border border-neutral-800 p-6 text-neutral-400">
        Не удалось получить список серверов. Проверьте, что бэкенд запущен.
      </p>
    );
  }

  if (servers.length === 0) {
    return (
      <p className="rounded-2xl border border-neutral-800 p-6 text-neutral-400">
        Пока нет доступных серверов.
      </p>
    );
  }

  return (
    <div className="grid gap-4">
      {servers.map((s) => (
        <div
          key={s.id}
          className="rounded-3xl border border-neutral-800 bg-neutral-950 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">{s.city}</h2>
              <p className="text-sm text-neutral-500">{s.country}</p>
            </div>
            {s.is_premium_only && (
              <span className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-300">
                Premium
              </span>
            )}
          </div>
          <div className="mt-5 h-1.5 w-full rounded-full bg-neutral-800">
            <div
              className={"h-1.5 rounded-full " + loadColor(s.current_load_percent)}
              style={{ width: s.current_load_percent + "%" }}
            />
          </div>
          <p className="mt-2 text-xs text-neutral-500">
            Нагрузка {Math.round(s.current_load_percent)}%
          </p>
        </div>
      ))}
    </div>
  );
}

export default function Servers() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <Link href="/" className="text-sm text-neutral-400 hover:text-white">
          ← На главную
        </Link>
        <h1 className="mt-8 text-4xl font-semibold tracking-tight">Серверы</h1>

        <div className="mt-10">
          <Suspense fallback={<p className="text-neutral-500">Загрузка…</p>}>
            <ServerList />
          </Suspense>
        </div>
      </div>
    </main>
  );
}