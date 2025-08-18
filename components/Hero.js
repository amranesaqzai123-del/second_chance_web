export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 bg-gray-50">
      <h2 className="text-4xl font-extrabold text-tealBrand mb-4">
        Welcome to Second Chance 🎉
      </h2>
      <p className="text-lg text-gray-600 mb-6">
        If this text is centered and teal, Tailwind is working!
      </p>
      <button className="px-6 py-3 bg-tealBrand text-white font-semibold rounded-lg shadow-md hover:bg-teal-600">
        Get Started
      </button>
    </section>
  );
}
