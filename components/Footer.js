export default function Footer() {
  return (
    <footer className="bg-teal-700 text-white py-8 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left: Logo / Brand */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h2 className="text-2xl font-bold">Second Chance</h2>
          <p className="text-sm text-gray-200">
            Helping people rebuild their lives with hope & opportunity.
          </p>
        </div>

        {/* Center: Social Media Links */}
        <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300">
            {/* Facebook Icon */}
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M22 12c0-5.522-4.478-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H7.898v-2.89h2.54V9.845c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.873h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
            </svg>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300">
            {/* Twitter Icon */}
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.4 1c-.88.52-1.85.9-2.88 1.1a4.48 4.48 0 00-7.64 4.1A12.94 12.94 0 013 2.67 4.48 4.48 0 004.5 9.86a4.47 4.47 0 01-2-.55v.06a4.48 4.48 0 003.6 4.39 4.52 4.52 0 01-2 .07 4.48 4.48 0 004.18 3.1A9 9 0 012 19.54a12.73 12.73 0 006.92 2.03c8.3 0 12.84-6.87 12.84-12.83 0-.2 0-.42-.02-.63A9.18 9.18 0 0023 3z"/>
            </svg>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300">
            {/* LinkedIn Icon */}
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.77 0-5 2.23-5 5v14c0 2.77 2.23 5 5 5h14c2.78 0 5-2.23 5-5V5c0-2.77-2.22-5-5-5zm-11.5 20h-3v-11h3v11zM5.5 7.27c-.96 0-1.73-.79-1.73-1.77 0-.97.77-1.77 1.73-1.77s1.73.8 1.73 1.77c0 .98-.77 1.77-1.73 1.77zm14.5 12.73h-3v-5.5c0-1.31-.03-3-1.82-3-1.82 0-2.1 1.42-2.1 2.9v5.6h-3v-11h2.9v1.5h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.6v6.5z"/>
            </svg>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300">
            {/* Instagram Icon */}
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 2 .3 2.5.5.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.5.4 1.3.5 2.5.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 2-.5 2.5-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.5.2-1.3.4-2.5.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-2-.3-2.5-.5-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.5-.4-1.3-.5-2.5C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-2 .5-2.5.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.5-.2 1.3-.4 2.5-.5C8.4 2.2 8.8 2.2 12 2.2zm0 2.1c-3.1 0-3.5 0-4.8.1-1.1.1-1.7.2-2.1.4-.5.2-.8.4-1.1.8-.3.3-.6.7-.8 1.1-.2.4-.3 1-.4 2.1-.1 1.3-.1 1.7-.1 4.8s0 3.5.1 4.8c.1 1.1.2 1.7.4 2.1.2.5.4.8.8 1.1.3.3.7.6 1.1.8.4.2 1 .3 2.1.4 1.3.1 1.7.1 4.8.1s3.5 0 4.8-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.8-.4 1.1-.8.3-.3.6-.7.8-1.1.2-.4.3-1 .4-2.1.1-1.3.1-1.7.1-4.8s0-3.5-.1-4.8c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.8-.8-1.1-.3-.3-.7-.6-1.1-.8-.4-.2-1-.3-2.1-.4-1.3-.1-1.7-.1-4.8-.1zm0 3.5a6.3 6.3 0 110 12.6 6.3 6.3 0 010-12.6zm0 2.1a4.2 4.2 0 100 8.4 4.2 4.2 0 000-8.4zm5.2-2.6a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"/>
            </svg>
          </a>
        </div>

        {/* Right: Copyright */}
        <div className="text-center md:text-right text-sm text-gray-200">
          © {new Date().getFullYear()} Second Chance. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
