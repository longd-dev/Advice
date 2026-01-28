import React from "react";
import Home from "./pages/Home";
import AdviceList from "./pages/AdviceList";
import AskQuestions from "./pages/AskQuestions";

import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/advice' element={<AdviceList />} />
        <Route path='/ask' element={<AskQuestions />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/About' element={<About />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
