import { TypeAnimation } from "react-type-animation";

function About() {
  return (
    <div className="bg-black text-white px-6 py-16 min-h-screen">
      <div className="mx-auto max-w-6xl space-y-16">
        <section className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-400">About Me</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Hi, I'm <span className="text-blue-500">Turab</span> 👋</h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-300">
            I am a passionate <span className="font-semibold text-blue-400">Full Stack Web Developer</span> and
            <span className="font-semibold text-blue-400"> BSCS Graduate</span> who builds responsive, modern web experiences.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-300">
            I enjoy turning ideas into polished digital products with a strong focus on usability and clean design.
          </p>
          <p className="mt-6 text-xl font-semibold text-indigo-300">
            <TypeAnimation
              sequence={[
                "Full Stack Web Developer",
                2000,
                "React Developer",
                2000,
                "PHP Developer",
                2000,
                "BSCS Graduate",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Experience</h2>
            <p className="mt-4 text-gray-300 leading-relaxed">
              Completed Full Stack Web Development training at Ideoversity, Arfa Tower, and
              participated in NAVTTC Program training.
            </p>
            <p className="mt-4 text-gray-400">2nd position in a Seminar Project Competition with PKR 10,000 prize.</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Skills</h2>
            <ul className="mt-4 space-y-3 text-gray-300">
              {[
                "HTML & CSS",
                "JavaScript & React",
                "Tailwind CSS & Bootstrap",
                "PHP & MySQL",
                "Responsive Design",
              ].map((skill) => (
                <li key={skill} className="rounded-2xl bg-slate-950/70 px-4 py-3">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Education</h2>
            <p className="mt-4 text-gray-300 leading-relaxed">
              BSCS Graduate with practical experience in building web applications and learning
              modern frontend frameworks.
            </p>
            <p className="mt-4 text-gray-300">Completed multiple web development certifications focused on full stack growth.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold">What I love to build</h2>
          <div className="mt-6 space-y-4 text-gray-300">
            <p className="rounded-2xl bg-slate-950/70 p-4">
              Modern websites with engaging interactions and polished UI.
            </p>
            <p className="rounded-2xl bg-slate-950/70 p-4">
              Scalable frontend experiences using React and Tailwind CSS.
            </p>
            <p className="rounded-2xl bg-slate-950/70 p-4">
              Clean layouts that work well on desktop, tablet, and mobile.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
