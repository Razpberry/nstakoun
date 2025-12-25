import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen">
      <div className='font-bold pb-6'>
        <h1 className="text-5xl font-bold pb-2">Hi, I'm Nicholas Stakoun</h1>
        <div className="bg-gray-900 text-white font-mono px-4 py-2 rounded-lg">
          <span className="text-white-500 font-mono">~</span> Building software that matters<span className="animate-pulse">|</span>
        </div>
      </div>
      <div className=''>
        <nav>
          <a href="/about">About Me</a>
        </nav>
      </div>
      <div>
      <nav>
          <a href="/projects">Projects</a>
        </nav>
      </div>
    </div>
  );
}
