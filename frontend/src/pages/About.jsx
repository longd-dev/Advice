import React from "react";
import img2 from "../assets/img2.jpg";

const About = () => {
  return (
    <div className='min-h-screen bg-slate-100 py-12 px-6 flex flex-col items-center'>
      <h1 className='text-4xl font-bold text-center text-slate-900 mb-6'>
        About Parently
      </h1>
      <p className='text-lg text-center text-slate-700 max-w-2xl mb-8'>
        Parently is a community-driven platform where parents can ask questions,
        share experiences, and receive expert parenting advice. Our mission is
        to provide a supportive space for parents to grow, learn, and connect
        with others who understand the joys and challenges of parenting.
      </p>
      <img
        src={img2}
        alt='Parenting Advice'
        className='rounded-xl shadow-lg max-w-md h-auto'
      />
    </div>
  );
};

export default About;
