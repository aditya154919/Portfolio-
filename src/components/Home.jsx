import React from 'react'
import mySelf from '../myself.jpg'
import ReactTypingEffect from 'react-typing-effect'
import ReactParallaxTilt from 'react-parallax-tilt'
const Home = () => {
  return (
<section id='about'  className='py-4 px-[7vw] lg:px-[20vw] font-sans  bg-[linear-gradient(90deg,rgba(2,0,36,1)_17%,rgba(9,9,121,1)_56%,rgba(33,153,184,1)_100%,rgba(0,212,255,1)_88%)] mb-2  mt-4 md:mt-24 lg:mt-31'>
  
  <div className=' flex flex-col md:flex-row justify-between items-center gap-5 '>
    {/* left side */}
    <div className='md:w-1/2 text-center md:text-left mt-8 md:mt-0'>
      <h2 className='text-white text-3xl sm:text-5xl md:text-5xl font-bold mb-4 leading-tight'>Hi,<span className='text-[#8245ec]'>I am</span> </h2>
      <h1 className='text-white text-3xl sm:text-5xl md:text-4xl mb-4 leading-tight'>Aditya kumar</h1>
     <h3 className=' text-xl sm:text-2xl md:text-3xl font-semibold mb-3 text-[#8245ec] leading-tight'>
      <span className='text-white'>I am a </span>
      <ReactTypingEffect
       text ={[
        'MERN Stack Developer',
        'Coder',
        'UI/UX Designer',
       ]}
       speed={100}
       eraseSpeed={50}
       eraseDelay={2000}
       typingDelay={500}
       cursorRenderer={(cursor) =>(
        <span className='text-[#4f0db8]'>{cursor}</span>
      )}
      >

      </ReactTypingEffect>
     </h3>
     <p className='text-white text-lg font-serif mt-3 mb-4'>
      I’m a FullStack Developer with 8 months of hands-on experience crafting responsive and user-friendly web interfaces.
      Passionate about turning ideas into interactive experiences.
     </p>

     <div className="social-logo max-h-screen">
      <a href="https://www.linkedin.com/in/aditya-kumar-36a421329?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target='_blank' className="logo"><i class="fa-brands fa-linkedin"></i></a>
      <a href="https://github.com/aditya154919" className="logo"><i class="fa-brands fa-github"></i></a>
      <a href="#" className="logo"><i class="fa-brands fa-x-twitter"></i></a>
      <a href="https://www.instagram.com/aditya_kushwaha1549?igsh=MXBoYW51bG5kMjU3Nw==" target='_blank' className="logo"><i class="fa-brands fa-instagram"></i></a>
    </div>
      <button className='btn'>Visit Here &uarr;</button>
    </div>
    {/* Right side  */}
  <div className='md:w-1/2 flex justify-center md:justify-end '>
    <ReactParallaxTilt className='md:w-[72%] flex justify-center sm:h-[40%]'
    scale={1.05}>
      <img src={mySelf} className=' w-[90%]  rounded-full drop-shadow-[0_18px_20px_rgba(130,69,236,0.5)] overflow-hidden'
    ></img>
     </ReactParallaxTilt>
  </div>
  </div>

  
</section>

    
  )
}

export default Home
