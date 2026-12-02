import Link from "next/link";

const features = [
  { title: "Быстро", text: "Подключение за секунды и стабильная скорость." },
  { title: "Приватно", text: "Ключи создаются на вашем устройстве." },
  { title: "Минимум данных", text: "Храним только то, что нужно для работы сервиса." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,#0f3d33_0%,#000_55%)] text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-lg font-semibold tracking-tight">alif VPN</span>
        <nav className="flex gap-6 text-sm text-neutral-400">
          <a href="#features" className="hover:text-white">Возможности</a>
          <Link href="/servers" className="hover:text-white">Серверы</Link>
          <Link href="/demo" className="hover:text-white">Демо</Link>
          <Link href="/downloads" className="hover:text-white">Скачать</Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-12 md:grid-cols-2">
        <div className="fade-up text-center md:text-left">
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
            Приватность без компромиссов.
          </h1>
          <p className="mt-6 max-w-md text-lg text-neutral-400 md:max-w-none">
            Быстрый и защищённый VPN для Android.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
            <Link
              href="/downloads"
              className="rounded-full bg-[#2bffcf] px-8 py-3 text-sm font-semibold text-black shadow-[0_0_30px_rgba(43,255,207,0.35)] hover:brightness-110"
            >
              Скачать для Android
            </Link>
            <Link
              href="/demo"
              className="rounded-full border border-neutral-700 px-8 py-3 text-sm font-medium hover:border-neutral-500"
            >
              Смотреть демо
            </Link>
          </div>
        </div>

        <div className="fade-up-late flex justify-center">
          <div className="float relative h-[520px] w-[260px] rounded-[40px] border border-neutral-700 bg-[radial-gradient(ellipse_at_top,#0f3d33_0%,#050808_60%)] p-5 shadow-[0_0_80px_rgba(43,255,207,0.15)]">
            <div className="mx-auto h-5 w-20 rounded-full bg-black" />
            <p className="mt-8 text-center text-xs text-neutral-400">
              Статус: <span className="text-[#2bffcf]">Подключено</span>
            </p>
            <div className="mt-8 flex justify-center">
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-2 border-[#2bffcf] text-[#2bffcf] shadow-[0_0_50px_rgba(43,255,207,0.35)]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-10 w-10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M12 3v9" />
                  <path d="M6.3 6.3a8 8 0 1 0 11.4 0" />
                </svg>
                <span className="mt-1 text-xs text-white">00:13:53</span>
              </div>
            </div>
            <div className="mt-10 rounded-2xl border border-neutral-800 bg-[#11181b] p-3">
              <p className="text-sm font-medium">Dubai</p>
              <p className="text-xs text-neutral-500">UAE</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="fade-up-late mx-auto grid max-w-6xl gap-4 px-6 pb-32 sm:grid-cols-3"
      >
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-3xl border border-neutral-800 bg-neutral-950 p-8 transition hover:-translate-y-1 hover:border-[#2bffcf]/50"
            >
            <h2 className="text-xl font-semibold">{f.title}</h2>
            <p className="mt-3 text-neutral-400">{f.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
