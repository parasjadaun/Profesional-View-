import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between px-18 py-8 h-[12vh]'>
     <h4 className=' flex items-center justify-center text-center text-sm bg-black uppercase text-white px-6 py-2 rounded-full tracking-wider'>Target Audience</h4>
     <button className='text-sm text-center uppercase bg-gray-200 px-6 py-2 rounded-full tracking-wider'>Digital banking Audience</button>
    </div>
  )
}

export default Navbar
