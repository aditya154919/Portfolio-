import React from 'react'
import {data} from '../Data'
import ReactParallaxTilt from 'react-parallax-tilt'

const Skill = () => {

  

  return (
    <section
    id='skills'
    className=' font-sans   bg-cover  bg-[linear-gradient(206deg,rgba(122,109,109,1),_0%,,rgba(2,0,36,1)_21%,rgba(9,9,121,1)_60%,rgba(0,212,255,1)_88%,rgba(33,153,184,1)_100%)] '
    > 
      <div className='flex flex-col items-center'>
        <h1 className='text-center text-3xl sm:text-3xl text-white font-bold '>Skills</h1>
        <div className='bg-[#8245ec] w-24 h-1 mx-auto mt-2'></div>
        <p className='mt-3 items-center text-gray-200 font-mono p-7'>A collections of my texhnical skills and experties hand on experiences through various projects.</p>
      </div>
      
         <div className='flex flex-wrap justify-center  mt-10 gap-8'>
         {
           data.map((info) =>(
            <ReactParallaxTilt
            className=''
            key={info.id}>
            <div
            key={info.id}
            style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "20px",
            
            textAlign: "center",
            }}
            className='hover:scale-[1.07] hover:shadow-[0_0_20px_rgba(130,69,236,0.7)] transition-all duration-300 ease-in-out
            '
            >
            <div className='flex flex-row gap-8 '>
              <span>
            <img src={info.Image} className='w-[80px] h-[80px] object-contain rounded-md   '></img></span>
             <h1 className='text-white font-semibold text-2xl flex justify-center items-center'>{info.title}</h1>
            </div>
            {/* <p className='font-serif mt-2 mb-1 text-[16px] text-gray-300 flex justify-center items-center'>{info.discription}</p> */}
            </div>
             </ReactParallaxTilt>
           ))
         }
      </div>
     
      
    </section>
  )
}

export default Skill
