import { useState, useEffect } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page refresh
    setSubmitted(true); // show success message
    setFadeOut(false);  // reset fade state
  };

  useEffect(() => {
    if (submitted) {
      const fadeTimer = setTimeout(() => {
        setFadeOut(true); // start fading
      }, 3000); // start fading after 3s

      const resetTimer = setTimeout(() => {
        setSubmitted(false); // reset form after fade
        setFadeOut(false);
      }, 5000); // total 5s before form comes back

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(resetTimer);
      };
    }
  }, [submitted]);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-4xl font-bold text-tealBrand mb-6 text-center">
          Contact Us ❤️
        </h1>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-tealBrand"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-tealBrand"
              required
            />
            <textarea
              placeholder="Your Message"
              className="border border-gray-300 rounded-lg px-4 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-tealBrand"
              required
            ></textarea>
            <button
              type="submit"
              className="px-6 py-3 bg-tealBrand text-white font-semibold rounded-lg shadow-md hover:bg-teal-600"
            >
              Send Message
            </button>
          </form>
        ) : (
          <p
            className={`text-center text-green-600 font-semibold text-lg transition-opacity duration-2000 ${
              fadeOut ? "opacity-0" : "opacity-100"
            } animate-bounce`}
          >
            ✅ Thanks, we got your message!
          </p>
        )}
      </div>
    </main>
  );
}
