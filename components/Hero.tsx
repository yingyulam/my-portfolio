import { personalInfo } from '@/lib/data'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            {personalInfo.name}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            {personalInfo.title}
          </p>
          <p className="text-lg text-gray-500 mb-8">
            Currently on co-op • {personalInfo.availability}
          </p>
          
          <div className="flex gap-4 justify-center mb-8">
            <a 
              href="/resume.pdf" 
              download
              className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Download Resume
            </a>
            <a 
              href="#projects"
              className="border-2 border-black px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              View Projects
            </a>
          </div>
          
          <div className="flex gap-6 justify-center">
            <a href={personalInfo.github} className="hover:underline">
              GitHub
            </a>
            <a href={personalInfo.linkedin} className="hover:underline">
              LinkedIn
            </a>
            <a href={`mailto:${personalInfo.email}`} className="hover:underline">
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}