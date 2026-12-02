import Link from "next/link";
import PhoneFrame from "../../components/PhoneFrame";

export default function Welcome() {
  return (
    <PhoneFrame>
      <div className="flex h-full flex-col items-center justify-end px-8 pb-12 text-center">
        <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl border border-neutral-800 bg-panel text-4xl">
          🛡️
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          Добро пожаловать в alif VPN
        </h1>
        <p className="mt-3 text-sm text-neutral-400">
          Быстрое и безопасное подключение в пару нажатий.
        </p>
        <Link
          href="/demo/connect"
          className="mt-10 w-full rounded-full bg-[#2bffcf] py-4 text-sm font-semibold text-black shadow-[0_0_30px_rgba(43,255,207,0.35)]"
        >
          Продолжить как гость
        </Link>
        <button className="mt-3 w-full rounded-full border border-neutral-700 py-4 text-sm font-semibold">
          Войти
        </button>
        <p className="mt-6 text-xs text-neutral-500">
          Продолжая, вы соглашаетесь с условиями и политикой конфиденциальности.
        </p>
      </div>
    </PhoneFrame>
  );
}