import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been submitted.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className='min-h-screen bg-slate-100 py-12 px-6 flex flex-col items-center'>
      <h1 className='text-4xl font-bold mb-8 text-slate-900 text-center'>
        Contact Us
      </h1>
      <form
        onSubmit={handleSubmit}
        className='bg-white shadow-md rounded-lg p-8 w-full max-w-lg'
      >
        <div className='mb-4'>
          <label className='block mb-1 font-medium text-slate-700'>Name</label>
          <input
            type='text'
            name='name'
            value={formData.name}
            onChange={handleChange}
            placeholder='Your Name'
            className='w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-medium text-slate-700'>Email</label>
          <input
            type='email'
            name='email'
            value={formData.email}
            onChange={handleChange}
            placeholder='Your Email'
            className='w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
            required
          />
        </div>

        <div className='mb-4'>
          <label className='block mb-1 font-medium text-slate-700'>
            Message
          </label>
          <textarea
            name='message'
            value={formData.message}
            onChange={handleChange}
            placeholder='Your Message'
            className='w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
            rows='5'
            required
          ></textarea>
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors'
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;
