import React from 'react'

const Footer = () => {
  return (
    <footer className="py-8 bg-[#030712] border-t border-white/5 text-center">
      <p className="text-gray-600 text-xs sm:text-sm">
        &copy; {new Date().getFullYear()} Mohamed Eltonbary. All rights reserved.
      </p>
    </footer>
  );
};
export default Footer