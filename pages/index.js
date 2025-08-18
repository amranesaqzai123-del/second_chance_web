export default function Home() {
  return (
    <main>
      {/* Hero Section (teal) */}
      <section className="bg-teal-600 text-white min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl font-extrabold mb-4">
          Welcome to <span className="text-yellow-300">Second Chance</span>
        </h1>
        <p className="text-lg mb-6 max-w-2xl">
          Real connections, real second chances. Meet people ready to build something honest and lasting.
        </p>
        <div className="flex space-x-4">
          <a
            href="#about"
            className="bg-white text-teal-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
          >
            How It Works
          </a>
          <a
            href="#contact"
            className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-yellow-300 transition"
          >
            Join Us
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white text-center px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">About Second Chance</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Second Chance is a dating platform focused on creating relationships—not just matches.
          We help you connect with people who value growth, kindness, and commitment.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-100 text-center px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">Get in Touch</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
          Have questions or want early access? We’d love to hear from you.
        </p>
        <a
          href="mailto:info@secondchance.org"
          className="bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-teal-700 transition"
        >
          Email Us
        </a>
      </section>
    </main>
  );
}
