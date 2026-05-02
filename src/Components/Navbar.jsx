
import { useState } from 'react';
import { Link } from 'react-router';


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-teal-300 p-6 md:flex md:items-center md:justify-between relative">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-2xl">MazBandago</h1>
        
        {/* Hamburger Button (Visible only on mobile) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-black md:hidden focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </div>

      {/* Nav Links */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:flex md:space-x-8 mt-4 md:mt-0 transition-all duration-500`}>
        <Link to="/" className="inline-block p-2.5  py-1 text-white font-extrabold border-b-2 border-transparent hover:border-b-purple-950 transition-all duration-500">
          Home
        </Link>
        <Link to="/about" className="inline-block p-2.5 py-1 text-white font-extrabold border-b-2 border-transparent hover:border-b-purple-950 transition-all duration-500">
          About
        </Link>
        <Link to="/contact" className="inline-block p-2.5 py-1 text-white font-extrabold border-b-2 border-transparent hover:border-b-purple-950 transition-all duration-500">
          Contact
        </Link>
      </div>
    </nav>
  );
}