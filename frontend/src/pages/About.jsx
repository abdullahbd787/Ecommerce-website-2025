import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsleterBox from './../components/NewsleterBox';

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={ 'ABOUT' } text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla veniam incidunt quis perspiciatis modi autem ipsa accusamus neque id animi?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste totam dolorem, deleniti illo esse cumque beatae voluptates. Atque, commodi quas.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission  at forever is to empower customers with choice, conveniece, Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero nulla architecto, nesciunt eaque et accusamus?</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
        </div>
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>with our  user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
        </div>
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our team of dedicated profesionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>
      <NewsleterBox/>
    </div>
  )
}

export default About