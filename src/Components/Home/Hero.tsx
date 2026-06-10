import React from 'react'
import { Search } from 'lucide-react'
import Image from 'next/image'
import HeroImage from "@/assets/hero/hero-1.jpeg"

const Hero = () => {
  return (
    <section className='flex items-center justify-center py-40 px-20 relative'>
      <Image src={HeroImage} alt='Ticketing Background' fill placeholder='blur' className='w-full h-full object-cover'/>
      <div className='bg-blue-900 absolute w-full h-full opacity-60'></div>
      <div className='container mx-auto relative'>
        <div className='text-center mb-10'>
          <h1 className='capitalize mb-5 text-6xl'>Discover Amazing Events</h1>
          <p className='text-sm md:text-base lg:text-xl'>Find and book tickets to the best events in your Uganda</p>
        </div>

        <div className='flex items-center w-200 mx-auto bg-white p-4 rounded-2xl'>
          <div className='mr-3'>
            <Search className='text-gray-500' />
          </div>
          <input type="text" placeholder='Search events, artists, venues...' className='w-100 focus:border-none focus:outline-none text-gray-700'/>
          <div className='ml-auto'>
            <button className='text-center bg-pink-600 text-white px-4 py-2 rounded-xl cursor-pointer'>
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero