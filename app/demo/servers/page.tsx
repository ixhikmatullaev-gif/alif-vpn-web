import { Suspense } from "react";
import Link from "next/link";
import PhoneFrame from "../../../components/PhoneFrame";

type Server = {
  id: string;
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

function Signal({ load }: { load: number }) {
  const bars = load < 50 ? 4 : load < 80 ? 3 : 2;
  return (
    <div className="flex items-end gap-0.5">
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className={
            "w-1 rounded-sm " + (n <= bars ? "bg-[#2bffcf]" : "bg-neutral-700")
          }
          style={{ height: 4 + n * 3 + "px" }}
        />
      ))}
    </div>
  );
}

async function List() {
  const servers = await getServers();

  if (servers === null) {
    return (
      <p className="text-sm text-neutral-400">
        Не удалось получить список серверов.
      </p>
    );
  }
  if (servers.length === 0) {
    return <p className="text-sm text-neutral-400">Пока нет серверов.</p>;
  }

  return (
    <div className="grid gap-3">
      {servers.map((s) => (
        <div
          key={s.id}
          className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-[#11181b] px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-800 text-sm font-semibold">
              {s.city.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium">{s.city}</p>
              <p className="text-xs text-neutral-500">{s.country}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {s.is_premium_only && (
              <span className="rounded-full border border-neutral-700 px-2 py-0.5 text-[10px] text-neutral-300">
                Premium
              </span>
            )}
            <Signal load={s.current_load_percent} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DemoServers() {
  return (
    <PhoneFrame>
      <div className="flex h-full flex-col px-5 py-8">
        <div className="flex items-center justify-between">
          <Link href="/demo/connect" className="text-sm text-neutral-400">
            ←
          </Link>
          <span className="font-semibold text-[#2bffcf]">Серверы</span>
          <span className="w-4" />
        </div>

        <div className="mt-5 rounded-2xl border border-neutral-800 bg-[#11181b] px-4 py-3 text-sm text-neutral-500">
          Поиск серверов
        </div>

        <p className="mt-6 text-xs font-semibold text-neutral-400">
          Доступные серверы
        </p>

        <div className="mt-3 flex-1 overflow-y-auto">
          <Suspense
            fallback={<p className="text-sm text-neutral-500">Загрузка…</p>}
          >
            <List />
          </Suspense>
        </div>

        <Link
          href="/demo/connect"
          className="mt-4 rounded-full bg-[#2bffcf] py-4 text-center text-sm font-semibold text-black shadow-[0_0_30px_rgba(43,255,207,0.35)]"
        >
          Подключиться
        </Link>
      </div>
    </PhoneFrame>
  );
}