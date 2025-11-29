import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <main className="relative container mx-auto px-8 py-20">
        <div className="absolute right-8 top-8">
          <img
            src="/images/hernanu.jpg"
            alt="Hernan profile photo"
            className="w-24 h-24 md:w-28 md:h-28 rounded-full ring-2 ring-white/40 shadow-xl object-cover"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">About Me</h1>
        <p className="text-white/80 max-w-3xl leading-relaxed">
          I'm John Hernan Licami, a web developer passionate about building interactive, performant
          web applications. I enjoy working with modern frameworks, strong UI/UX, and clean code.
        </p>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
            <h2 className="text-xl font-semibold mb-2">Skills</h2>
            <ul className="list-disc list-inside text-white/80 space-y-1">
              <li>React, Next.js</li>
              <li>TypeScript, JavaScript</li>
              <li>Tailwind CSS</li>
              <li>Node.js</li>
            </ul>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur">
            <h2 className="text-xl font-semibold mb-2">Contact</h2>
            <div className="text-white/80 space-y-3">
              <div className="flex items-center gap-3">
                <span aria-hidden="true">📞</span>
                <a href="tel:09123456789" className="hover:text-purple-200">09123456789</a>
              </div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true">✉️</span>
                <a href="mailto:johnhernan@gmail.com" className="hover:text-purple-200">johnhernan@gmail.com</a>
              </div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true">📍</span>
                <span>Cordova Cebu</span>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-10">
          <Link href="/" className="text-purple-300 hover:text-purple-200 underline">
            ← Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
