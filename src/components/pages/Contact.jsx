function Contact() {
  return (
    <div className="bg-black text-white px-6 py-16 min-h-screen">
      <div className="mx-auto max-w-6xl space-y-16">
        <section className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-400">Contact</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Let’s build something together</h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Reach out for collaborations, freelance work, or any project inquiries. I’m available to help bring your ideas to life.
          </p>
        </section>

        <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Get in touch</h2>
            <p className="mt-4 text-gray-300">
              I’m happy to discuss your next web project and how I can help.
            </p>
            <div className="mt-8 space-y-6 text-gray-300">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-indigo-400">Email</p>
                <p className="mt-2">turabhafiz@email.com</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-indigo-400">Phone</p>
                <p className="mt-2">+92 318 8095904</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-indigo-400">Location</p>
                <p className="mt-2">Lahore, Pakistan</p>
              </div>
            </div>
          </div>

          <form className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8">
            <div>
              <label className="block text-sm font-medium text-gray-200">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200">Email</label>
              <input
                type="email"
                placeholder="Your email"
                className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-200">Message</label>
              <textarea
                rows="5"
                placeholder="Your message"
                className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-indigo-400"
              />
            </div>
            
            <button
            
        
              className="w-full rounded-2xl bg-indigo-600 px-5 py-3 text-white transition hover:bg-indigo-500"
            >
              Send Message
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}

export default Contact;
