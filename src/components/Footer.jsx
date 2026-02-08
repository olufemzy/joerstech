import React from 'react'
import { Link } from 'react-router-dom';
import footerLogo from '../assets/logo.png'

const Footer = () => {
  let year = new Date().getFullYear()

  console.log(year);

  return (
    <div className='bg-[#F39B0B] py-12'>
      <div className='md:mx-[7%] flex flex-col md:flex-row justify-between max-md:items-center max-md:text-center max-md:space-y-5 mb-6'>

        <Link to='/'>
          <img src={footerLogo} alt="footer-logo" className='h-fit md:w-[100px] w-48 '  />
        </Link>

        <ul className='text-white'>
          <li className='hover:underline'>
            Favour Plaza, Beside Oyebam Petrol Station, Off Arulogun Road - Ojoo
            
          </li>
          <li>
            <Link to='tel:+2347067325033' className='hover:underline' >+234 706 732 5033</Link>
          </li>
          <li>
            <Link to='mailto:adukwudegreat@gmail.com' className='hover:underline' >info@joerstech.com.ng</Link>
          </li>
        </ul>

        <ul className='text-white'>
          <li>
            <Link to='/about' className='hover:underline' >About Us</Link>
          </li>          
          <li>
            <Link to='/' className='hover:underline' >Our Services</Link>
          </li>          
          <li>
            <Link to='/' className='hover:underline' >Case Studies</Link>
          </li>          
          <li>
            <Link to='/' className='hover:underline' >Contact Us</Link>
          </li>          
        </ul>

        <ul className='text-white'>
          <li>
            <Link to='/' className='hover:underline' >Facebook</Link>
          </li>          
          <li>
            <Link to='/' className='hover:underline' >Instagram</Link>
          </li>          
          <li>
            <Link to='/' className='hover:underline' >Linkedin</Link>
          </li>          
          <li>
            <Link to='/' className='hover:underline' >X</Link>
          </li>          
        </ul>        
      </div>
      <div className='text-center text-white text-xs'>
        © {year} JoersTech Communications & Innovation. All rights reserved.
      </div>
    </div>
  )
}

export default Footer