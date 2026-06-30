import Chat from "@/src/components/Chat";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 flex items-center justify-center p-5">
      <div className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl border overflow-hidden">

        {/* Header */}
        <div className="bg-blue-600 text-white px-6 py-5">
          <h1 className="text-center text-3xl font-bold">
            🤖 AI Career Assistant
          </h1>
        </div>

        {/* Chat Component */}
        <Chat />

      </div>
    </main>
  );
}