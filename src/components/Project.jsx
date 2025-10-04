import React, { useState } from 'react'
import {project} from '../Data'


const Project = () => {
  const [openSet, setOpenSet] = useState(null);
  const openHandle = (items) =>{
    setOpenSet(items);
  }
  return (
    <section
    id="projects"
    className='py-16 pb-24 px-[12vw] md:px-[5vw] lg:px-[20vw] font-sans relative bg-transparent'>
      <div className='text-center mb-16'>
        <h2 className='text-white text-4xl font-bold' >Projects</h2>
        <div className='w-32 h-[3px] mx-auto mt-4 bg-purple-500'></div>
        <p className='text-gray-200 text-lg mt-4 font-mono'>
          Here are some of my projects that showcase my skills and creativity.
          </p>
          <div className='grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-1'>
        {
          project.map((items) =>(
            <div
            key={items.id}
            style={{width:"250px", height:"100%"}}
            onClick={() => openHandle(items)}
            className='border border-white mt-2 p-5 md:p-1 lg:p-1 gap-3 bg-gray-900 backdrop:blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-[#8245ec] hover:-translate-y-2 transition-transform duration-300'>
           <div className='p-4'>
            <img src={items.Image} alt={items.title} className='w-full h-48 object-fit rounded-lg'></img>
           </div>
           <div className='p-4'>
            <h3 className='text-white text-2xl font-semibold items-center'>{items.title}</h3>
            <p className='text-white text-sm  mt-3'>{items.discription}</p>
           </div>
           <div>
            {items.tag.map((tag,index)  => (
              <span key = {index} className='text-white inline-block text-xs bg-purple-500 px-2 py-1 rounded-full mr-2 mb-4  '>
               {tag}
              </span>
            ))}
           </div>

            </div>
          ))
        }
        </div>
      </div>
      
      {/* openset */}
      {
        openSet && (
          <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80'> 
          <div className='bg-gray-900 p-8 rounded-xl shadow-2xl lg:w-[50%] w-[90%] max-w-full  overflow-hidden relative'>
             <div className='flex justify-end p-4'>
              <div className='flex flex-col '>
                <div className='w-full lg:h-[55%] flex justify-center bg-gray-900'>
                    <img src={openSet.Image} alt={openSet.title} className='lg:w-[50%] w-[70%] lg:h-[90%] object-fit rounded-xl shadow-2xl'></img>
                </div>
                <div>
                  <h2 className='text-white text-3xl font-bold mt-4'>{openSet.title}</h2>
                  <p className='text-gray-300 text-sm mt-2'>{openSet.discription}</p>
                </div>
                <div>
                  <div className='flex flex-wrap gap-2 mt-4'>
                    {openSet.tag.map((tag, index) => (
                      <span key={index} className='text-white text-xs bg-purple-500 px-2 py-1 rounded-full'>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className='flex justify-between mt-6'>
                  <a href={openSet.projectpreview} target='_blank' rel='noopener noreferrer' className='text-white bg-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors duration-300'>
                    Preview
                  </a>
                  <a href={openSet.sourcecode} target='_blank' rel='noopener noreferrer' className='text-white bg-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors duration-300'>
                    Source Code
                  </a>
                </div>
                <div className='mt-5 flex'>
                  <button onClick={() => setOpenSet(null)} className='text-white bg-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors duration-300'>
                  Close
                </button>
                </div>
                
              </div>
             </div>
          </div>
          </div>
        )
      }
    </section>
  )
}

export default Project
