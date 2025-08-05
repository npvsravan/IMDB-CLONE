import React from 'react'

function Banner() {
  return (
    <div className='h-[20vh] md:h-[75vh] bg-cover bg-center flex items-end' style={{backgroundImage: `url(https://www.hollywoodreporterindia.com/_next/image?url=https%3A%2F%2Fcdn.hollywoodreporterindia.com%2Farticle%2F2025-03-27T06%253A56%253A14.584Z-Peddi%2520Lead.jpg&w=3840&q=75)`}}>
        <div className='text-white text-2xl  font-bebas w-full text-center bg-gray-900/60 p-4'>Peddi</div>
    </div>
  )
}

export default Banner