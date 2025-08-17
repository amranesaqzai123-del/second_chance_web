import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="p-6 flex justify-between items-center bg-teal-600 text-white">
        <h1 className="text-2xl font-bold">Second Chance</h1>
        <nav>
          <Link href="/privacy-policy" className="mr-4">Privacy</Link>
          <Link href="/terms" className="mr-4">Terms</Link>
          <Link href="/community-guidelines">Guidelines</Link>
        </nav>
      </header>

      <section className="text-center py-20 bg-teal-100">
        <h2 className="text-4xl font-bold text-teal-700">Find Your Second Chance 💕</h2>
        <p className="mt-4 text-lg text-gray-700">
          A modern dating app with verified profiles, swiping, and video calls.
        </p>
        <button className="mt-6 px-6 py-3 bg-teal-600 text-white rounded-lg shadow hover:bg-teal-700">
          Get Early Access
        </button>
      </section>

      <section className="py-16 px-6 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div>
          <h3 className="font-bold text-xl text-teal-600">✔ Verified Profiles</h3>
          <p className="mt-2">Every user goes through in-app photo/video verification.</p>
        </div>
        <div>
          <h3 className="font-bold text-xl text-teal-600">💬 Smart Messaging</h3>
          <p className="mt-2">Pay-per-message or unlock with premium membership.</p>
        </div>
        <div>
          <h3 className="font-bold text-xl text-teal-600">📹 Video Calls</h3>
          <p className="mt-2">Connect instantly with built-in secure video chat.</p>
        </div>
      </section>

      <section className="bg-teal-50 py-16 text-center">
        <h3 className="text-2xl font-bold">Membership Plans</h3>
        <div className="mt-8 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="border p-6 rounded-lg shadow">
            <h4 className="text-xl font-bold text-teal-700">$10/month</h4>
            <p>Basic features + location filter</p>
          </div>
          <div className="border p-6 rounded-lg shadow bg-teal-100">
            <h4 className="text-xl font-bold text-teal-700">$20/month</h4>
            <p>Unlimited likes + verified badge</p>
          </div>
          <div className="border p-6 rounded-lg shadow">
            <h4 className="text-xl font-bold text-teal-700">$30/month</h4>
            <p>All features + video calls + post sharing</p>
          </div>
        </div>
      </section>

      <footer className="p-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Second Chance. All rights reserved.
      </footer>
    </div>
  );
}
