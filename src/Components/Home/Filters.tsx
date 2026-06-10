import React from 'react'


const Tags = [{name: "All", active: true}, {name: "Music"}, {name: "Sport"}, {name: "Theater"}, {name: "Comedy"}, {name: "Festival"}]

const Filters = () => {
  return (
    <section className='bg-white px-20 pt-8 pb-5 border-gray-200 border-b-2 text-black'>
        <div className='container mx-auto'>
        <div className='flex items-center'>
            <div className='flex gap-5'>
            {Tags.map((tag) => (
                <button key={tag.name} className={` px-5 py-2 text-sm cursor-pointer rounded-4xl ${tag.active ? "bg-pink-700 text-white" : "bg-gray-100 text-black"}`}>
                    {tag.name}
                </button>
            ))}
            </div>
        </div>

        <div className='mt-5'>
         <p className='text-sm text-gray-700'>Showing 8 results</p> 
        </div>
        </div>
    </section>
  )
}

export default Filters