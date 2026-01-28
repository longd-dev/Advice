import React from "react";
import img1 from "../assets/img1.jpg";

const Home = () => {
  return (
    <div className='min-h-screen bg-gradient-to-b from-slate-100 to-slate-300 flex flex-col items-center justify-center px-6'>
      <h1 className='text-5xl font-bold text-slate-900 mb-6 text-center'>
        Welcome to Parently
      </h1>
      <p className='text-lg text-slate-700 mb-8 text-center max-w-xl'>
        Get expert tips, ask questions, and find answers to all your life and
        career challenges. Explore advice from our community and improve your
        daily life!
      </p>
      <div className='flex gap-4'>
        <a
          href='/advice'
          className='px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors'
        >
          Browse Advice
        </a>
        <a
          href='/ask'
          className='px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition-colors'
        >
          Ask a Question
        </a>
      </div>
      <div className='mt-12'>
        <img
          src={img1}
          alt='Advice Illustration'
          className='rounded-xl shadow-lg max-w-md h-auto'
        />
      </div>
    </div>
  );
};

export default Home;
