import React from 'react'
import { CardCarousel } from '../ui/card-carousel'


const CardCarousalparent = () => {
    const Image=[
    {src:'/New folder/card1.webp',alt:"image1"},
   {src:'/New folder/card2.webp',alt:"image2"},
     {src:'/New folder/card3.webp',alt:"iamge3"},
    
    
]
  return (
 <CardCarousel images={Image}/>
  )
}

export default CardCarousalparent