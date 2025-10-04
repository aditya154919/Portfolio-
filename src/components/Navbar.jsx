import React, { useEffect, useState } from 'react';

import { FiMenu,FiX } from "react-icons/fi";
import { FaLinkedin,FaGithub } from "react-icons/fa";

const Navbar = () => {
  const[active,setActive] = useState("");
  const[isOpen,setIsOpen] = useState(false);
  



  const menuItems = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  

  function handleMenuItemClick(sectionId){
    setActive(sectionId);
    setIsOpen(false);
   
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <nav className=' text-white p-5'> 
      <div className='flex flex-row justify-around items-center'>
        <div>
        <ul className='flex flex-row text-[22px]'>
          <li className='text-[#8245ec]'>&lt;</li>
          <li className='font-semibold'>Aditya</li>
          <li className='text-[#8245ec]'>/</li>
          <li>kumar</li>
          <li className='text-[#8245ec]'>&gt;</li>
        </ul>
      </div>

      <ul className=' hidden md:flex items-center space-x-6 px-[3.5rem] text-2xl '>
        {menuItems.map((item) => (
          <li key={item.id} className={`cursor-pointer hover:text-[#8245ec] ${
            active === item.id? "text-[#8245ec]":"text-white"
          }`} >
            <button onClick={() => handleMenuItemClick(item.id)}>{item.label}</button>
          </li>
        ))}
      </ul>
      <div className='md:hidden pr-3'>
         {
          isOpen ? (
            <FiX className="text-2xl text-[#8245ec] cursor-pointer"
            onClick={() => setIsOpen(false)}/>
          ):
          (
            <FiMenu className='text-3xl text-[#8245ec] cursor-pointer'
            onClick={() =>setIsOpen(true)}/>
          )
         }
      </div>

      <div className='hidden md:flex flex-row gap-4'>
          <a href='https://www.linkedin.com/in/aditya-kumar-36a421329?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
          target='_blank'
          >
          <FaLinkedin className="cursor-pointer text-2xl"/></a>
          <a
          href='https://github.com/aditya154919'
          target='_blank'>
            <FaGithub className="cursor-pointer text-2xl"/>
          </a>
      </div>
      </div>

        {/* mobile menu items */}
        {
          isOpen && (
            <div className='absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop:filter backdrop-blur-lgz-50 rounded-lg shadow-lg'>
              <ul className='flex flex-col items-center space-y-4 py-4 text-gray-300'>
                {
                  menuItems.map((item) =>(
                    <li key={item.id} className={`cursor-pointer hover:text-white
                    ${active === item.id ? "text-[#8245ec]":"text-white"}`}>
                      <button onClick={() => handleMenuItemClick(item.id)}>{item.label}</button>
                    </li>
                  ))
                }
              </ul>
            </div>
          )
        }

        
    </nav>
  );
};

export default Navbar;
