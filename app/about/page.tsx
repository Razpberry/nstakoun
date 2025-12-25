import Link from 'next/link'

export default function About() {
  return (
    <div className="flex flex-col text-center justify-center items-center min-h-screen px-6 max-w-2xl mx-auto">
      <div className='font-bold pb-3'>
        <h1 className="text-5xl font-bold">About Me</h1>
      </div>
      <hr className="w-16 border-gray-300 my-6" />
      <div className='text-xl font-bold pb-3'>
        <p>
          Grade 11 @ Northern Secondary School
        </p>
        <p>
          Toronto, ON
        </p>
      </div>

    </div>
  );
}
