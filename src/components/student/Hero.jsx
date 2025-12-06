import React from 'react'
import { assets } from '../../assets/assets'
import SearchBar from './SearchBar'

const Hero = () => {
  return (
    <div className='flex flex-col items-center justify-center w-full pt-20 text-center md:pt-36 px-7 md:px-0 space-y-7 bg-gradient-to-b from-cyan-100/70'>
      <h1 className='relative mx-auto font-bold text-gray-800 md:text-home-heading-large text-hime-heading-small max-w-3x1'>Empower your future with the courses designed to <span className='text-blue-600'>
        fit your choice</span><img src={assets.sketch} alt="shetch" className='absolute right-0 hidden md:block -bottom-7' /> </h1>

        <p className='hidden mx-auto text-gray-500 md:block max-w-2x1' >we bring together world-class insteractive content, and a 
          supportive community to help you achieve your personal and professional goals</p>

          <p className='max-w-sm mx-auto text-gray-500 md:hidden'>we bring together world-class instructors to help you achieve your professional goals</p>
          <SearchBar />
    </div>
  )
}

export default Hero
