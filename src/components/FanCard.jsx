import React from 'react'

const FanCard = ({fan}) => {
  return (
    <div className='bg-gray-900 h-50 m-5 rounded-lg p-3 w-100 border-4  text-amber-100'>
<h1 className='text-xl'>{fan.fanDescription}</h1>
<img src={fan.fanImage} alt={fan.fanName} className='mb-4' />
<h3 className='text-xl'>{fan.fanName}</h3>
<h2>{fan.fanTitle}</h2>
    </div>
  )
}

export default FanCard
