import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className='bg-slate-900 text-white py-6 mt-12'>
      <div className='max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6'>
        <p className='text-sm'>
          &copy; {new Date().getFullYear()} . All rights reserved.
        </p>
        <div className='flex gap-4 mt-4 md:mt-0'>
          <Link
            to='/about'
            className='hover:text-slate-400 transition-colors text-sm'
          >
            About
          </Link>
          <Link
            to='/contact'
            className='hover:text-slate-400 transition-colors text-sm'
          >
            Contact
          </Link>
          <Link
            to='/privacy'
            className='hover:text-slate-400 transition-colors text-sm'
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
