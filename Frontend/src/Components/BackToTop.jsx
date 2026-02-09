import React, { useEffect, useState } from 'react';
import { FaAngleUp } from './Icons.js'

const BackToTop = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-opacity duration-300 ${showButton ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
    >
      <button
        onClick={scrollToTop}
        type="button"
        className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-full shadow-lg hover:bg-blue-500 animate-bounce"
        aria-label="Back to Top"
      >
        <FaAngleUp />
      </button>
    </div>
  );
};

export default BackToTop;
