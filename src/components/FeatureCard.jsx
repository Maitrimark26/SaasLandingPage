import React from 'react'


const FeatureCard = ({feature}) => {
  return (
<div className='bg-light-blue h-120  m-5 rounded-lg p-5 w-100 border-4 bg-blue-800'>
<img src={feature.featureLogo} alt={feature.title} className='h-24 w-24 mb-4' />
<h3>{feature.featureName}</h3>
<h1 className='text-4xl mt-5 mb-3 font-bold'>{feature.featureQuote}</h1>
<p className='text-l'>{feature.featureDescription}</p>
<button className='bg-amber-400 rounded-2xl p-3 mt-6 text-black'>{feature.btnText}</button>

</div>
  )
}

export default FeatureCard
