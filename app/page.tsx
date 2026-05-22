export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold text-center mb-10">
        AI Mock Interview
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">Frontend Interview</h2>
          <p className="text-zinc-400 mb-4">
            React, Next.js, Tailwind, JavaScript questions
          </p>
          <button className="bg-white text-black px-4 py-2 rounded-xl font-semibold">
            Start Interview
          </button>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">Backend Interview</h2>
          <p className="text-zinc-400 mb-4">
            Node.js, APIs, Databases, Authentication
          </p>
          <button className="bg-white text-black px-4 py-2 rounded-xl font-semibold">
            Start Interview
          </button>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-2xl font-semibold mb-2">DSA Interview</h2>
          <p className="text-zinc-400 mb-4">
            Arrays, Strings, Trees, Graphs, Problem Solving
          </p>
          <button className="bg-white text-black px-4 py-2 rounded-xl font-semibold">
            Start Interview
          </button>
        </div>
      </div>

      <div className="bg-zinc-900 mt-10 p-8 rounded-2xl">
        <h2 className="text-3xl font-bold mb-6">Interview History</h2>

        <div className="space-y-4">
          <div className="flex justify-between border-b border-zinc-700 pb-3">
            <span>Frontend Mock Interview</span>
            <span className="text-green-400">85%</span>
          </div>

          <div className="flex justify-between border-b border-zinc-700 pb-3">
            <span>Backend Mock Interview</span>
            <span className="text-yellow-400">72%</span>
          </div>

          <div className="flex justify-between border-b border-zinc-700 pb-3">
            <span>DSA Mock Interview</span>
            <span className="text-red-400">61%</span>
          </div>
        </div>
      </div>
    </main>
  );
}