import React from 'react'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <footer className='w-full mt-10 text-left text-white bg-gray-900 md:px-36'>
      <div className='flex flex-col items-start justify-center gap-10 px-8 py-10 border-b border-white/30 md:flex-row md:px-0 md:gap-32'>
        <div className='flex flex-col items-center w-full md:items-start'>
          <img src={assets.logo_dark} alt="logo" className="w-60" />
          <p className="mt-6 text-sm text-center md:text-left text-white/80">
            Lorem Ipsum is simply dummy text of the printing and 
            typesetting industry. Lorem Ipsum has been the industry's standard dummy text.
          </p>
        </div>
        <div className='flex flex-col items-center w-full md:items-start'>
          <h2 className='mb-5 font-semibold text-white'>Company</h2>
          <ul className='flex justify-between w-full text-sm text-white/80 md:flex-col md:space-y-2'>
            <li><a href="#">Home</a></li>
            <li><a href="#">About us</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">Privacy policy</a></li>
          </ul>
        </div>
        <div className='flex-col items-start hidden w-full md:flex'>
          <h2 className='mb-5 font-semibold text-white'>Subscribe to our newsletter</h2>
          <p className='text-sm text-white/80'>The latest news, articles, and resources, sent to your inbox weekly.</p>
          <div className='flex items-center gap-2 pt-4'>
            <input type='email' placeholder='Enter your email' className='w-64 px-2 text-sm text-gray-500 placeholder-gray-500 bg-gray-800 border rounded border-gray-500/30 outlin-none h-9'/>
            <button className='w-24 text-white bg-blue-600 rounded h-9'>Subscribe</button>
          </div>
        </div>
      </div>
      <p className="py-4 text-sm text-center text-gray-400">
       Copyright © 2025 Buildify. All Rights Reserved.
      </p>
    </footer>
  )
}

export default Footer
