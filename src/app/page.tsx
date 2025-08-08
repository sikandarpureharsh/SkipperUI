
 import AiTools from '@/components/card/AiTools'
import CardCarousalparent from '@/components/card/CardCarousalparent'
import Specialcard from '@/components/card/Specialcard'
import Templates from '@/components/card/Templates'
import ThemeChange from '@/components/card/ThemeChange'
import HeroContent from '@/components/landingPage/HeroContent'
import Navbar from '@/components/navbar/Navbar'
import { CardCarousel } from '@/components/ui/card-carousel'
import React from 'react'
const page = () => {
  return (
    <div>
      <Navbar/>
      <HeroContent/>
    <CardCarousalparent/>
    <Templates/>
    <Specialcard/>
    <AiTools/>
    <ThemeChange/>
    </div>
  )
}

export default page