import Link from 'next/link';

export default function Resume() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <main className="container mx-auto px-8 py-20">
        <header className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold">John Hernan Licami</h1>
            <p className="text-white/80 mt-2">Web Developer</p>
          </div>
          <div className="text-right text-white/80">
            <p>Cordova, Cebu</p>
            <p>johnhernan009@example.com</p>
            <p>+63 912 345 6789</p>
          </div>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <section className="md:col-span-2 bg-white/5 border border-white/10 rounded-xl p-6">
            <h2 className="text-xl font-semibold">Experience</h2>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Frontend Developer Company</h3>
                  <span className="text-xs text-white/60">2023 — Present</span>
                </div>
                <ul className="list-disc list-inside text-white/80 mt-2 space-y-1">
                  <li>Build responsive UIs with Next.js and Tailwind CSS</li>
                  <li>Collaborate with designers and backend engineers</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Web Developer  Company</h3>
                  <span className="text-xs text-white/60">2021 — 2023</span>
                </div>
                <ul className="list-disc list-inside text-white/80 mt-2 space-y-1">
                  <li>Implemented features and maintained code quality</li>
                  <li>Optimized performance and accessibility</li>
                </ul>
              </div>
            </div>
          </section>

          <aside className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h2 className="text-xl font-semibold">Skills</h2>
            <ul className="list-disc list-inside text-white/80 mt-2 space-y-1">
              <li>Next.js, React</li>
              <li>TypeScript, JavaScript</li>
              <li>Tailwind CSS</li>
              <li>Node.js</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6">Education</h2>
            <p className="text-white/80 mt-2">Bachelor of Science in Information Technology</p>

            <div className="mt-6">
              <a
                href="/hernani.pdf"
                download
                className="inline-block bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg"
              >
                Download PDF
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-10">
          <Link href="/" className="text-purple-300 hover:text-purple-200 underline">
            ← Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
