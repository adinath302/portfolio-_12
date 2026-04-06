import React from 'react'
import ThemeToggle from './Theme';
import PortfolioStore from './useStore';

const Navbar = () => {
  const theme = PortfolioStore((state) => state.theme);


  return (
    <section className='fixed top-0 left-0 w-full z-50 flex py-0 px-6 items-center bg-transparent backdrop-filter backdrop-saturate-200 backdrop-brightness/50 backdrop-blur-md'>
      <div className='max-w-230 w-full mx-auto flex py-4 px-6 items-center justify-between'>
        <a className={`${theme ? 'text-black' : 'text-white'} hover:border-b-2 border-${theme ? 'black' : 'white'} transition-all duration-300`} href='https://x.com/Adinath302' target='_blank'>
          adinath.codes
        </a>

        <div className='flex items-center gap-4'>
          <ul className={`flex gap-6 items-center mr-2.75 ${theme ? 'text-black' : 'text-white'}`} >
            <li>Contact</li>
            <li>Project</li>
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </section>
  )
}

export default Navbar;

