import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className='bg-slate-900 text-white px-6 py-4 shadow-md'>
      <div className='max-w-6xl mx-auto flex items-center justify-between'>
        <Link to={"/"}>
          <h1 className='text-xl font-bold tracking-wide'>Parently</h1>
        </Link>

        <ul className='flex gap-6 text-sm font-medium'>
          <Link to={"/advice"}>
            <li className='cursor-pointer hover:text-slate-300 transition-colors'>
              Advice
            </li>
          </Link>
          <Link to={"/ask"}>
            <li className='cursor-pointer hover:text-slate-300 transition-colors'>
              Ask Questions
            </li>
          </Link>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
