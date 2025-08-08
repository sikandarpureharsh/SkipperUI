import React from 'react'
import WrapButton from '../ui/wrap-button'

const HeroContent = () => {
  return (
    <>
    <div className='flex flex-col  items-center py-10'>
         <img className="h-10 mb-10" src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=806890&theme=light&t=1737565356562" alt=""/>
           <h3 className='text-3xl font-bold '>Component Crafted For</h3>
            <h1 className='text-7xl font-bold mb-5'>Modern Website</h1>
           <WrapButton className=''>Get Started
             </WrapButton>
             <p className='text-black/80 mt-5'>To make your dream Website live by just</p><span className='font-bold text-xl'>Copy and Paste</span>
       
    </div>
    <img  className="absolute left-10 top-60 h-[700px]"src="https://skiper-ui.com/bg/bg_1.svg" alt="" />
     <img  className="absolute right-10 top-60 h-[700px]"src="https://skiper-ui.com/bg/bg_1.svg" alt="" />
    </>
  )
}

export default HeroContent