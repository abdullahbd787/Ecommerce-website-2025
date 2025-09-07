import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
      <div >
        <img src={assets.logo_img} className='mb-5 w-32' alt="" />
        <p className='w-full md:w-2/3 text-gray-600'>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates officiis molestiae sed totam dignissimos. Non obcaecati eum ipsa neque voluptatum iste corporis perferendis ex nam?
        </p>
      </div>

      <div>
        <p className='text-xl font-medium mb-5'>COMPANY</p>
        <ul className='flex flex-col gap-1 text-gray-600'>
          <li>Home</li>
          <li>About us</li>
          <li>Delivery</li>
          <li>Privacy policy</li>
        </ul>
      </div>
      <div>
        <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
        <ul className='flex flex-col gap-1 text-gray-600'>
          <li>+8801627191328</li>
          <li>abdullah.it1328@gmail.com</li>
        </ul>
      </div>
      </div>
      <div className=''>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2025@ khalifa.com - All 
          Right Reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer