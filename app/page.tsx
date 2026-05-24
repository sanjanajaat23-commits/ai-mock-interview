export default function Home() {
  const interviews = [
    ["Frontend Interview", "React, Next.js, JavaScript, Tailwind CSS", "85%", "Strong"],
    ["Backend Interview", "Node.js, APIs, Authentication, Databases", "72%", "Good"],
    ["DSA Interview", "Arrays, Strings, Hashmaps, Problem Solving", "61%", "Needs Practice"],
  ];

  const questions = [
    "Explain the difference between props and state in React.",
    "What is an API route in Next.js?",
    "How does authentication work in a full-stack app?",
    "Explain REST API with an example.",
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-black text-white">
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="rounded-[40px] bg-gradient-to-r from-purple-700 via-blue-700 to-indigo-700 p-14 shadow-2xl border border-white/10 mb-10">
          <p className="text-blue-100 font-semibold mb-3">
            Advanced AI Interview Preparation Platform
          </p>

          <h1 className="text-5xl md:text-6xl font-bold">
            AI Mock Interview PRO
          </h1>

          <p className="text-zinc-200 text-lg mt-4 max-w-3xl">
            Practice technical interviews, review AI-style feedback, track
            scores, and improve confidence for frontend, backend, and DSA roles.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-5 mb-10">
          {[
            ["Mock Interviews", "24"],
            ["Average Score", "78%"],
            ["Questions Practiced", "146"],
            ["Improvement Rate", "+32%"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl hover:scale-[1.02] transition duration-300"
            >
              <p className="text-zinc-400">{label}</p>
              <h2 className="text-3xl font-bold mt-2">{value}</h2>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {interviews.map(([title, desc, score, level]) => (
            <div
              key={title}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-7 rounded-3xl hover:scale-[1.02] transition duration-300"
            >
              <div className="flex justify-between items-start mb-5">
                <h2 className="text-2xl font-bold">{title}</h2>
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                  {score}
                </span>
              </div>

              <p className="text-zinc-400 mb-6">{desc}</p>

              <div className="w-full bg-white/10 h-3 rounded-full mb-5">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                  style={{ width: score }}
                ></div>
              </div>

              <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-3 rounded-2xl font-bold hover:scale-105 transition duration-300">
                Start Interview
              </button>

              <p className="text-zinc-500 text-sm mt-4">Level: {level}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl">
            <h2 className="text-3xl font-bold mb-6">
              AI Generated Questions
            </h2>

            <div className="space-y-4">
              {questions.map((question, index) => (
                <div
                  key={question}
                  className="bg-black/50 border border-white/10 p-5 rounded-2xl"
                >
                  <p className="text-blue-400 font-semibold mb-2">
                    Question {index + 1}
                  </p>
                  <p className="text-zinc-300">{question}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl">
            <h2 className="text-3xl font-bold mb-6">
              Interview Feedback
            </h2>

            <div className="space-y-5">
              <div className="bg-green-500/10 border border-green-500/20 p-5 rounded-2xl">
                <h3 className="text-green-400 font-bold mb-2">
                  Strengths
                </h3>
                <p className="text-zinc-300">
                  Strong understanding of React basics, UI structure, and
                  frontend project workflow.
                </p>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/20 p-5 rounded-2xl">
                <h3 className="text-yellow-400 font-bold mb-2">
                  Improve
                </h3>
                <p className="text-zinc-300">
                  Practice explaining backend APIs, authentication, and database
                  design with real examples.
                </p>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-2xl">
                <h3 className="text-blue-400 font-bold mb-2">
                  AI Suggestion
                </h3>
                <p className="text-zinc-300">
                  Use the STAR method and explain projects with problem,
                  solution, tech stack, and impact.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl">
          <h2 className="text-3xl font-bold mb-6">Interview History</h2>

          <div className="space-y-4">
            {[
              ["Frontend Mock Interview", "React + Next.js", "85%", "Completed"],
              ["Backend Mock Interview", "Node.js + APIs", "72%", "Completed"],
              ["DSA Mock Interview", "Arrays + Strings", "61%", "Practice More"],
            ].map(([name, topic, score, status]) => (
              <div
                key={name}
                className="grid md:grid-cols-4 gap-4 border-b border-white/10 pb-4"
              >
                <span className="font-semibold">{name}</span>
                <span className="text-zinc-400">{topic}</span>
                <span className="text-blue-400">{score}</span>
                <span
                  className={
                    status === "Completed"
                      ? "text-green-400"
                      : "text-yellow-400"
                  }
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-20 text-center text-zinc-500 text-sm">
          Built with Next.js, Tailwind CSS and AI interview preparation design.
        </footer>
      </section>
    </main>
  );
}