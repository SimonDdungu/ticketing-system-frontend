import { Calendar, MapPin } from 'lucide-react'
import Image, { StaticImageData } from 'next/image'
import BrunoMars from "@/assets/Event-Posters/Bruno-mars.jpg"
import DJ_Snake from "@/assets/Event-Posters/djsnake2.jpg"
import Worldcup from "@/assets/Event-Posters/world_cup.jpg"

interface EventProps {
    poster: StaticImageData,
    name: string,
    tag: string,
    location: string,
    month: string,
    day: string,
    time: string,
    price: number
}

export const EventCard = ({poster, name, tag, location, month, day, time, price}: EventProps) => {
    return (
    <div className='w-80 pb-5 shadow rounded-xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-200'>
        <div className='h-70 relative'>
            <Image src={poster} alt={name} className='w-full h-full object-cover'/>
            <p className='bg-white capitalize px-4 py-1 rounded-4xl text-sm text-black absolute top-2 left-2'>{tag}</p>
            <div className='absolute top-2 py-2 px-2 right-2 bg-pink-600 text-white rounded-lg text-center'>
                <p>{month}</p>
                <p className='text-xl'>{day}</p>
            </div>
        </div>
        <div className='p-5'>
            <div className='border-b-2 pb-3 mb-3'>
                <h5 className='font-semibold text-black mb-2'>{name}</h5>

                <div className='flex gap-2 items-center text-sm text-gray-600 mb-2'>
                    <MapPin />
                    <span>{location}</span>
                </div>

                <div className='flex gap-2 items-center text-sm text-gray-600 '>
                    <Calendar />
                    <div className='flex gap-1'>
                        <span>{day}</span>
                        <span> | </span>
                        <span>{time}</span>
                    </div>
                </div>
            </div>

            <div>
                <p className='text-gray-700'>From Ugx</p>
                <p className='text-pink-600 text-2xl'>{price.toLocaleString()}</p>
            </div>

        </div>
    </div>
    )
}

const Events = () => {
  return (
    <section className='py-10 px-20 bg-white'>
        <div className='container mx-auto flex flex-wrap gap-x-8 gap-y-10 items-center justify-center'>
            <EventCard poster={BrunoMars} name='Bruno Mars Concert' location='Lugogo-bypass' tag='music' month='Aug' day='15' time='8:00 pm' price={400000}/>
            <EventCard poster={DJ_Snake} name='DJ Snake Concert' location='Jinja' tag='music' month='Jan' day='10' time='09:30 pm' price={250000}/>
            <EventCard poster={Worldcup} name='World Cup' location='USA' tag='Football' month='Aug' day='15' time='8:00 pm' price={400000}/>
            <EventCard poster={BrunoMars} name='Bruno Mars Concert' location='Lugogo-bypass' tag='music' month='Aug' day='15' time='8:00 pm' price={400000}/>
            <EventCard poster={BrunoMars} name='Bruno Mars Concert' location='Lugogo-bypass' tag='music' month='Aug' day='15' time='8:00 pm' price={400000}/>
        </div>
    </section>
  )
}

export default Events