"use client";

import { useState } from "react";
import Link from "next/link";
import PhoneFrame from "../../../components/PhoneFrame";

type PlanId = "free" | "premium";

const plans = [
  {
    id: "free" as PlanId,
    title: "Free",
    note: "Бесплатно",
    perks: [
      "Только бесплатные серверы",
      "Подключение после просмотра рекламы",
      "Ограничение скорости",
    ],
  },
  {
    id: "premium" as PlanId,
    title: "Premium",
    note: "Цена в магазине",
    perks: [
      "Все серверы и протоколы",
      "Без рекламы",
      "До 5 устройств одновременно",
    ],
  },
];

export default function Plans() {
  const [selected, setSelected] = useState<PlanId>("premium");
  const [message, setMessage] = useState("");

  function onContinue() {
    if (selected === "free") {
      setMessage("Тариф Free: подключайтесь без оплаты.");
    } else {
      setMessage("Оплата проходит в магазине приложений. В макете она не подключена.");
    }
  }

  return (
    <PhoneFrame>
      <div className="flex h-full flex-col px-5 py-8">
        <div className="flex items-center justify-between">
          <Link href="/demo/connect" className="text-sm text-neutral-400">
            ←
          </Link>
          <span className="font-semibold text-[#2bffcf]">Тарифы</span>
          <span className="w-4" />
        </div>

        <div className="mt-6 grid gap-3">
          {plans.map((p) => {
            const active = p.id === selected;
            return (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                className={
                  "rounded-2xl border p-4 text-left " +
                  (active
                    ? "border-[#2bffcf] bg-[#0d2a25] shadow-[0_0_30px_rgba(43,255,207,0.15)]"
                    : "border-neutral-800 bg-[#11181b]")
                }
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{p.title}</p>
                  <span
                    className={
                      "flex h-5 w-5 items-center justify-center rounded-full border " +
                      (active ? "border-[#2bffcf]" : "border-neutral-600")
                    }
                  >
                    {active && (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#2bffcf]" />
                    )}
                  </span>
                </div>
                <p className="mt-1 text-xs text-yellow-300">{p.note}</p>
                <ul className="mt-3 space-y-1 text-xs text-neutral-400">
                  {p.perks.map((perk) => (
                    <li key={perk}>• {perk}</li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {message && (
          <p className="mt-4 rounded-xl border border-neutral-800 p-3 text-xs text-neutral-300">
            {message}
          </p>
        )}

        <button
          onClick={onContinue}
          className="mt-auto rounded-full bg-[#2bffcf] py-4 text-sm font-semibold text-black shadow-[0_0_30px_rgba(43,255,207,0.35)]"
        >
          Продолжить
        </button>
      </div>
    </PhoneFrame>
  );
}