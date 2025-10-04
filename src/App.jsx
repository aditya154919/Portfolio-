import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Skill from './components/Skill'
import Blur from './Blur'
import Project from './components/Project'
import Contact from './components/Contact'

const App = () => {
  return (
    <div className='flex flex-col bg-[linear-gradient(90deg,rgba(2,0,36,1)_17%,rgba(9,9,121,1)_56%,rgba(33,153,184,1)_100%,rgba(0,212,255,1)_88%)] '>
      <Blur position={{top: '35%', left:'20%'}} size={{width:'30%', height:'40%'}}/>
      <Navbar  />
      <Home />
      <Skill/>
      <Project />
      <Contact/>
    </div>
  )
}

export default App

