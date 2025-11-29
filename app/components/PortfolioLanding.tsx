'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download } from 'lucide-react';

const PortfolioLanding: React.FC = () => {
  const [stars, setStars] = useState<Array<{ x: number; y: number; size: number; opacity: number; duration: number; delay: number }>>([]);
  const [codeLines, setCodeLines] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 100; i++) {
        newStars.push({
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.3,
          duration: Math.random() * 3 + 2,
          delay: Math.random() * 2
        });
      }
      setStars(newStars);
    };
    
    const generateCodeLines = () => {
      const lines = [];
      for (let i = 0; i < 6; i++) {
        lines.push(Math.random() * 40 + 60);
      }
      setCodeLines(lines);
    };
    
    generateStars();
    generateCodeLines();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white overflow-hidden relative">
      {/* Starfield Background */}
      <div className="absolute inset-0">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`
            }}
          />
        ))}
      </div>

      {/* Purple Gradient Blob */}
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-purple-600 rounded-full opacity-20 blur-3xl -translate-y-1/2" />

      {/* Navigation */}
      <nav className="relative z-20 px-4 sm:px-8 py-3 sticky top-0 backdrop-blur supports-[backdrop-filter]:bg-black/20">
        <div className="flex items-center justify-between">
          {/* Left cluster: Avatar + Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/images/hernanu.jpg"
              alt="Hernan profile photo"
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-full ring-2 ring-white/30 shadow-lg object-cover"
            />
            <div className="text-2xl sm:text-3xl font-bold">
              <span className="text-purple-400">Hernan.</span>
            </div>
          </div>

          {/* Right cluster: Links + Download CV */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex md:hidden items-center justify-center rounded-md p-2 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-purple-400"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="hidden md:flex items-center gap-6">
              <a href="#home" className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                Home
              </a>
              <Link href="/about" className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                About
              </Link>
              <Link href="/projects" className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
                Projects
              </Link>
              <Link href="/resume" className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                </svg>
                Resume
              </Link>
            </div>
            <a
              href="/hernani.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md bg-purple-600 hover:bg-purple-500 active:bg-purple-700 px-3 py-2 text-sm font-medium shadow focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </div>
        </div>

        {/* Mobile dropdown panel */}
        <div className={`${menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} md:hidden overflow-hidden transition-all duration-300`}>
          <div className="mt-3 grid gap-2 rounded-lg bg-black/40 p-3 backdrop-blur">
            <a href="#home" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded px-3 py-2 hover:bg-white/10">Home</a>
            <Link href="/about" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded px-3 py-2 hover:bg-white/10">About</Link>
            <Link href="/projects" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded px-3 py-2 hover:bg-white/10">Projects</Link>
            <Link href="/resume" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded px-3 py-2 hover:bg-white/10">Resume</Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main id="home" className="relative z-10 container mx-auto px-8 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-light">
              Hi There! 👋
            </h1>
            
            <h2 className="text-4xl md:text-5xl font-bold">
              I'm <span className="text-purple-400">John Hernan Licami</span>
            </h2>
            
            <h3 className="text-3xl md:text-4xl font-light text-purple-300">
              Front-End Developer<span className="animate-blink"></span>
            </h3>
          </div>  

          {/* Right Side - Illustration */}
          <div className="flex justify-center lg:justify-end animate-float">
            <div className="relative w-full max-w-md">
              {/* Desk Setup Illustration */}
              <div className="relative">
                {/* Monitor */}
                <div className="relative w-80 h-48 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-2xl p-4">
                  <div className="absolute top-2 left-2 flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  </div>
                  <div className="mt-6 space-y-2">
                    {codeLines.length > 0 ? (
                      codeLines.map((width, i) => (
                        <div key={i} className="h-2 bg-white/30 rounded" style={{ width: `${width}%` }}></div>
                      ))
                    ) : (
                      <>
                        <div className="h-2 bg-white/30 rounded w-3/4"></div>
                        <div className="h-2 bg-white/30 rounded w-5/6"></div>
                        <div className="h-2 bg-white/30 rounded w-2/3"></div>
                        <div className="h-2 bg-white/30 rounded w-4/5"></div>
                        <div className="h-2 bg-white/30 rounded w-3/5"></div>
                        <div className="h-2 bg-white/30 rounded w-5/6"></div>
                      </>
                    )}
                  </div>
                  <div className="absolute top-4 right-4 text-white/70 text-xs font-mono">&lt;/&gt;</div>
                </div>
                
                {/* Desk */}
                <div className="relative mt-4 w-96 h-32 mx-auto bg-gradient-to-b from-gray-700 to-gray-800 rounded-lg shadow-xl">
                  {/* Character */}
                  <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 z-10">
                    {/* Head */}
                    <div className="w-16 h-16 bg-purple-400 rounded-full mb-1"></div>
                    {/* Body */}
                    <div className="w-20 h-24 bg-purple-500 rounded-lg"></div>
                    {/* Arms */}
                    <div className="absolute top-16 -left-2 w-6 h-16 bg-purple-500 rounded-lg transform -rotate-45"></div>
                    <div className="absolute top-16 -right-2 w-6 h-16 bg-purple-500 rounded-lg transform rotate-45"></div>
                  </div>
                  
                  {/* Keyboard area */}
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-32 h-12 bg-gray-600 rounded"></div>
                  
                  {/* Coffee Cup */}
                  <div className="absolute top-8 right-12 w-8 h-10 bg-purple-300 rounded-b-lg">
                    <div className="w-10 h-2 bg-purple-300 rounded-t-lg -mt-1"></div>
                    <div className="absolute -right-2 top-2 w-3 h-4 border-2 border-purple-300 rounded-r-lg"></div>
                  </div>
                  
                  {/* Plant */}
                  <div className="absolute top-6 left-12">
                    <div className="w-4 h-8 bg-green-600 rounded-full"></div>
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
                      <div className="w-6 h-6 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="absolute top-4 w-4 h-6 bg-amber-700 rounded-lg"></div>
                  </div>
                </div>
                
                {/* Floor/Shadow */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-full h-8 bg-purple-900/20 rounded-full blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PortfolioLanding;