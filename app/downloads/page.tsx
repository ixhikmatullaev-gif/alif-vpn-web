
export default function Downloads() {
    return (
        <main className="min-h-screen bg-black text-white">
            <div className="mx-auto max-w-3xl px-6 py-64">
                <a href="/" className="text-sm text-neutral-400 hover:text-white">
                  На главную
                </a>
                <h1 className="mt-8 text-4xl font-semibold tracking-tight">Скачать</h1>
                <p className="mt-3 text-neutral-400">
                    Проверьте контрольную сумму перед установкой.
                </p>

                <div className="mt-10 rounded-3xl border border-neutral-800 bg-neutral-950 p-8">
                    <h2 className="text-xl font-semibold">Android</h2>
                    <p className="mt-1 text-sm text-neutral -500">Версия 0.1(заглушка)</p>
                    <p className="mt-6 text-sm text-neutral-400">SHA-256</p>
                    <code className="mt-1 block break-all rounded-xl bg-neutral-900 p-3 text-xs text-neutral-300">
                     будет добален после первой сборки
                    </code>
                </div>
            </div>
        </main>    
    );
}