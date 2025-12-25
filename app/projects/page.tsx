"use client"

export default function Projects() {
  function researchClick() {
    alert('To be published...');
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen">
      <div className='font-bold pb-3'>
        <h1 className="text-5xl font-bold">Projects</h1>
      </div>
      <div className='text-xl font-bold pb-3'>
        <div className="flex flex-wrap justify-center align-items gap-2 mt-6">
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">
            <a href='https://northerncoursetracker.web.app/'>
              Northern Course Tracker
            </a>
          </span>
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">
            <a href='https://github.com/twitocode/rythmhacks2025'>
              StudyFlow
            </a>
          </span>
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">
            <a href='https://github.com/Razpberry/getlitty'>
              GetLitty
            </a>
          </span>
          <span className="px-3 py-1 bg-gray-200 rounded-full text-sm cursor-pointer">
            <a onClick={researchClick}>
              AI model interpretability research
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
