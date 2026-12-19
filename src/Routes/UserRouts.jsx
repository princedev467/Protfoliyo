import React, { useContext } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ThemeContext } from '../context/theme.context';
import Header from '../Header/Header';
import Home_3 from '../Component/Home/Home_3';
import About from '../Component/About/About';
import Skills from '../Component/Skills/Skills';
import Contact from '../Component/Contact/Contact';
import Footer from '../Footer/Footer';

export default function UserRouts() {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={`${theme} site-shell flex min-h-screen flex-col font-Poppins`}>
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home_3 />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
