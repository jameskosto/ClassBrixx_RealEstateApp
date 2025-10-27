import React from 'react'
import { FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className='bg-slate-200 p-3 rounded-lg shadow-lg'>
        <div className='flex justify-between items-center max-w-7xl mx-auto p-2'>
          <Link to='/'><h1 className='font-bold flex flex-wrap text-sm sm:text-2xl cursor-pointer hover:scale-110 transform transition duration-300 ease-in-out'>
            <span >Classic</span>
            <span className='text-red-800'>Brixx</span>
          </h1></Link>
          <form className='bg-white rounded-lg flex items-center px-2'>
            <input
            type="text"
            placeholder='SEARCH...'
            className='p-2 focus:outline-none w-24 sm:w-64'
            />
            <FaSearch/>
          </form>
          <ul className='flex gap-4'>
            <Link to='/'><li className='hover:underline text-md cursor-pointer'>HOME</li></Link>
            <Link to='/about'><li className='hover:underline text-md cursor-pointer'>ABOUT</li></Link>
            <Link to='/sign-in'><li className='hover:underline text-md cursor-pointer'>SIGN IN</li></Link>
          </ul>
        </div>
    </header>
  )
}

export default Header