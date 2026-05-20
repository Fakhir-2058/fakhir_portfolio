export default function Portfolio() {
  const projects = [
    {
      title: "Play Nest – AI Indoor Arena Platform",
      desc: "AI-powered indoor arena management app with fraud booking detection, computer vision arena comparison, AI ratings, scheduling and smart booking.",
    },
    {
      title: "Streaming Platform Backend",
      desc: "Netflix-style backend simulation using stacks, heaps, linked lists, hash maps and file handling.",
    },
    {
      title: "Disaster Management Database System",
      desc: "Database project with ERD, normalization, SQL implementation and rescue management modules.",
    },
  ];

  const skills=["Python","C++","SQL","Machine Learning","Computer Vision","Data Analysis","MySQL","DSA"]

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">

        <section className="text-center py-20">
          <h1 className="text-5xl font-bold mb-4">Fakhir Ahmed Khan</h1>
          <p className="text-xl text-gray-300">
            BSCS Student | Aspiring AI/ML Engineer | Data Analyst
          </p>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Passionate Computer Science student focused on Artificial Intelligence,
            Machine Learning and building real-world projects.
          </p>

          <div className="mt-8 flex gap-4 justify-center flex-wrap">
            <a href="https://linkedin.com/in/fakhir-ahmed-khan-116863301" className="bg-white text-black px-5 py-3 rounded-3xl">
              LinkedIn
            </a>
            <a href="https://github.com/yourusername" className="border px-5 py-3 rounded-3xl">
              GitHub
            </a>
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold mb-8">About Me</h2>
          <div className="bg-slate-900 rounded-3xl p-8 shadow-xl">
            I am a BS Computer Science student interested in Artificial Intelligence,
            Machine Learning and Data Analytics. I enjoy solving real-world problems and creating intelligent systems.
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold mb-8">Skills</h2>

          <div className="grid md:grid-cols-4 gap-4">
            {skills.map((skill)=>(
              <div className="bg-slate-900 rounded-2xl p-4 text-center">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold mb-8">Projects</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p)=>(
              <div className="bg-slate-900 p-6 rounded-3xl shadow-xl">
                <h3 className="font-bold text-xl mb-4">{p.title}</h3>
                <p className="text-gray-300">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-3xl font-bold mb-8">Education</h2>
          <div className="bg-slate-900 rounded-3xl p-8">
            <h3 className="font-bold text-xl">Bachelor of Science in Computer Science</h3>
            <p className="text-gray-300">Add your University Name</p>
          </div>
        </section>

        <section className="py-10 text-center">
          <h2 className="text-3xl font-bold mb-6">Contact</h2>
          <p>Email: yourmail@gmail.com</p>
          <p>LinkedIn: linkedin.com/in/fakhir-ahmed-khan-116863301</p>
        </section>

      </div>
    </div>
  )
}
