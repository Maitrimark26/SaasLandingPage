// import React, { useState } from 'react'
// import { Link } from 'react-router-dom'

// const Header = () => {
//   const [close,setClose]=useState(false);
//   return (

//     <div className='flex justify-between items-center p-4  text-white '>
//       <div className="name-logo pb-6 h-20">
//         <a ><img className='h-40' src="../../public/ChatGPT Image Aug 21, 2025, 11_08_40 AM.png" alt="name logo" /></a>
//       </div>
//       <nav>
// <button className='text-3xl md:hidden' onClick={()=>setClose(!close)}>X</button>
//        {close && <ul className='flex flex-col gap-5 text-xl p-5 bg-gray-800 mt-3 rounded-lg'>
//         <li><Link to='./features'>Features</Link></li>
//         <li><Link to='./pricing'>Pricing</Link></li>
//         <li><Link to='./faqs'>FAQS</Link></li>
//         <li><Link to ='./download'>Download</Link></li>        

//         </ul>} 
//       </nav>
//     </div>
//   )
// }

// export default Header
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // for icons

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white shadow-md w-full ">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img
              className="h-12 md:h-14 object-contain"
              src="/ChatGPT Image Aug 21, 2025, 11_08_40 AM.png"
              alt="Logo"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-lg font-medium">
          <Link to="/features" className="hover:text-teal-400 transition">
            Features
          </Link>
          <Link to="/pricing" className="hover:text-teal-400 transition">
            Pricing
          </Link>
          <Link to="/faqs" className="hover:text-teal-400 transition">
            FAQs
          </Link>
          <Link to="/download" className="hover:text-teal-400 transition">
            Download
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <nav className="md:hidden bg-gray-800 px-6 py-4 flex flex-col gap-4 text-lg font-medium shadow-lg">
          <Link to="/features" onClick={() => setIsOpen(false)} className="hover:text-teal-400 transition">Features</Link>
          <Link to="/pricing" onClick={() => setIsOpen(false)} className="hover:text-teal-400 transition">Pricing</Link>
          <Link to="/faqs" onClick={() => setIsOpen(false)} className="hover:text-teal-400 transition">FAQs</Link>
          <Link to="/download" onClick={() => setIsOpen(false)} className="hover:text-teal-400 transition">Download</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;

