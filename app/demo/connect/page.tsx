"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PhoneFrame from "../../../components/PhoneFrame";

type Status = "disconnected" | "connecting" | "connected";

function formatTime(total: number) {
  const h = String(Math.floor(total / 3600)).padStart(2, "0");
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return h + ":" + m + ":" + s;
}

export default function Connect() {
  const [status, setStatus] = useState<Status>("disconnected");
  const [seconds, setSeconds] = useState(0);
  const [speed, setSpeed] = useState({ down: 0, up: 0});

  useEffect(() => {
    if (status !== "connected") return;
    const id = setInterval(() => {
      setSeconds((v) => v + 1);
      setSpeed({ down: 20 + Math.random() * 40, up:8 + Math.random() * 20});
    }, 1000);
    return () => clearInterval(id);
  }, [status]);

  function toggle() {
    if (status === "disconnected") {
      setStatus("connecting");
      setTimeout(() => {
        setSeconds(0);
        setStatus("connected");
      }, 1200);
    } else if (status === "connected") {
      setStatus("disconnected");
      setSpeed({ down: 0, up: 0});
    }
  }

  const connected = status === "connected";
  const labels = {
    disconnected: "Отключено",
    connecting: "Подключение…",
    connected: "Подключено",
  };

  return (
    <PhoneFrame>
      <div className="flex h-full flex-col px-6 py-8">
        <div className="flex items-center justify-between">
          <Link href="/demo" className="text-sm text-neutral-400">
            ←
          </Link>
          <span className="font-semibold">alif VPN</span>
          <Link href="/demo/servers" className="text-sm text-[#2bffcf]">
            Серверы
          </Link>
        </div>

        <div className="mt-6 rounded-2xl border border-neutral-800 bg-[#11181b] p-4">
          <p className="font-medium">Dubai</p>
          <p className="text-xs text-neutral-500">UAE</p>
        </div>

        <Link href="/demo/plans" className="mt-3 block text-center text-xs text-neutral-400 hover:text-white">
          Тарифы
        </Link>


        <p className="mt-10 text-center text-sm text-neutral-400">
          Статус:{" "}
          <span className={connected ? "text-[#2bffcf]" : "text-white"}>
            {labels[status]}
          </span>
        </p>

        <div className="mt-8 flex justify-center">
          <button
            onClick={toggle}
            className={
              "flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 " +
              (connected
                ? "border-[#2bffcf] text-[#2bffcf] shadow-[0_0_60px_rgba(43,255,207,0.35)]"
                : "border-neutral-700 text-neutral-400")
            }
          >
            <svg
              viewBox="0 0 24 24"
              className="h-12 w-12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 3v9" />
              <path d="M6.3 6.3a8 8 0 1 0 11.4 0" />
            </svg>
            <span className="mt-2 text-sm text-white">
              {formatTime(seconds)}
            </span>
          </button>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-4 border-t border-neutral-800 pt-6 text-sm">
          <div>
            <p className="text-neutral-500">Скачивание</p>
            <p className="mt-1 font-semibold">
              {connected ?  speed.down.toFixed(1) + " Мбит/с" : "- Мбит/с"}
            </p>
          </div>
          <div>
            <p className="text-neutral-500">Загрузка</p>
            <p className="mt-1 font-semibold">
              {connected ? speed.up.toFixed(1) + " Мбит/с" : "- Мбит/с"}
            </p>
          </div>
        </div>
        <p className="mt-3 text-center text-[10px] text-neutral-600">
          Значения скорости в демо не настоящие 
        </p>
      </div>
    </PhoneFrame>
  );
}