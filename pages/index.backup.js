import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar at the top */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-pink-500 to-red-600 text-white h-screen flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl font-extrabold mb-4">
            Welcome to <span className="text-yellow-300">Second Chance</span>
          </h1>
          <p className="text-lg mb-6 max-w-2xl">
            Where love finds a way — connect, spark chemistry, and build meaningful relationships.
          </p>
          <div className="flex space-x-4">
            <a
              href="#about"
              className="bg-white text-pink-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-200 transition"
            >
              Learn More
            </a>
            <a
              href="#contact"
              className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-yellow-300 transition"
            >
              Get Involved
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gray-100 text-center px-6">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">About Us</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Second Chance is a dating community where real people find real love. 
            We believe everyone deserves a new beginning, a spark of romance, 
            and a partner to share life’s journey.
          </p>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-white text-center px-6">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Looking for love or curious about joining? Reach out to us today — 
            your Second Chance at romance awaits.
          </p>
          <a
            href="mailto:info@secondchance.org"
            className="bg-pink-600 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-pink-700 transition"
          >
            Email Us
          </a>
        </section>
      </main>

      {/* Footer at the bottom */}
      <Footer />
    </div>
  );
}
