import Link from 'next/link';
import Image from 'next/image';

export default function Projects() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <main className="container mx-auto px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Projects</h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Shopee Clone Project */}
          <div className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-colors">
            <div className="relative w-full aspect-[16/9]">
              <Image
                src="/images/shopeasy.jpg"
                alt="Shopee project preview"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Shopee Clone</h2>
                <span className="text-xs text-white/60 border border-white/10 rounded px-2 py-0.5">Next.js</span>
              </div>
              <p className="mt-2 text-white/80">
                E-commerce app inspired by Shopee using modern Next.js stack.
              </p>
              <div className="mt-4 flex gap-3 text-sm">
                <Link href="https://shopee-theta-ten.vercel.app/" target="_blank" className="text-purple-300 hover:text-purple-200 underline">
                  Live Demo
                </Link>
              </div>
            </div>
          </div>

          {/* FCFS Scheduler Project */}
          <div className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-colors">
            <div className="relative w-full aspect-[16/9]">
              <Image
                src="/images/cpu.png"
                alt="FCFS Scheduler project preview"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">FCFS Scheduler</h2>
                <span className="text-xs text-white/60 border border-white/10 rounded px-2 py-0.5">Next.js</span>
              </div>
              <p className="mt-2 text-white/80">
                Web-based visualization of First-Come, First-Served CPU scheduling with interactive inputs and Gantt chart output.
              </p>
              <div className="mt-4 flex gap-3 text-sm">
                <Link href="https://fcfs-ecru.vercel.app/" target="_blank" className="text-purple-300 hover:text-purple-200 underline">
                  Live Demo
                </Link>
              </div>
            </div>
          </div>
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
