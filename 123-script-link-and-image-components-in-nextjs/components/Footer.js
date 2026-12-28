import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className='bg-slate-800 text-white py-4 text-xs'>
        <div className='text-center'>
            Copyright &copy; Facebook | All rights reserved.
        </div>
        <ul className='flex justify-center gap-6 mt-4'>
            <Link href='/' className='hover:text-xs'>Privacy Policy</Link>
            <Link href='/about' className='hover:text-xs'>Terms of Service</Link>
            <Link href='/contact' className='hover:text-xs'>Contact Us</Link>
        </ul>
    </footer>
  )
}

export default Footer
