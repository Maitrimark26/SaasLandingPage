// import React from 'react'

// const Pricecard = ({plan}) => {
//   return (
//     <div className='bg-blue-500 flex flex-col items-center justify-center w-80 h-100 '>
//     <img src={plan.img} alt=""  className='h-10 w-10'/>
//     <h3 className='p-2 text-2xl font-bold'>{plan.title}</h3>
//     <h1 className='p-2'>{plan.price}</h1>
//     <h2 className='p-2 text-xl'>{plan.Description}</h2>
//     {plan.features.map((feature, index) => (
//       <p className='p-2'key={index}>{feature}</p>  
//     ))}
//       <button className='bg-amber-400 rounded-2xl m-5 p-3'>Get started</button>
//     </div>
//   )
// }

// export default Pricecard
// import React from 'react'

// const Pricecard = ({ plan }) => {
//   return (
//     <div className="bg-gradient-to-br from-blue-500 to-indigo-600 
//       flex flex-col items-center justify-between 
//       w-80 sm:w-72 md:w-80 lg:w-96 
//       rounded-2xl shadow-xl p-6 text-white 
//       hover:scale-105 transform transition duration-300 ease-in-out">

//       {/* Icon */}
//       <div className="bg-white p-3 rounded-full shadow-md">
//         <img src={plan.img} alt={plan.title} className="h-10 w-10" />
//       </div>

//       {/* Title & Price */}
//       <h3 className="mt-4 text-2xl font-bold">{plan.title}</h3>
//       <h1 className="text-3xl font-extrabold mt-2">{plan.price}</h1>
//       <h2 className="text-lg text-gray-200 mt-1 text-center px-3">{plan.Description}</h2>

//       {/* Features */}
//       <div className="mt-4 space-y-2 text-sm text-gray-100">
//         {plan.features.map((feature, index) => (
//           <p 
//             key={index} 
//             className="flex items-center gap-2"
//           >
//             ✅ {feature}
//           </p>
//         ))}
//       </div>

//       {/* Button */}
//       <button 
//         className="bg-amber-400 text-black font-semibold 
//         rounded-xl mt-6 px-6 py-2 shadow-md 
//         hover:bg-amber-300 transition duration-300"
//       >
//         Get Started
//       </button>
//     </div>
//   )
// }

// export default Pricecard
import React from 'react'

const Pricecard = ({ plan }) => {
  return (
    <div 
      className="bg-gradient-to-br from-blue-500 to-indigo-600 
      flex flex-col items-center justify-between 
      w-full max-w-sm md:max-w-md lg:max-w-lg
      rounded-2xl shadow-lg p-8 text-white 
      hover:scale-105 hover:shadow-2xl 
      transform transition duration-300 ease-in-out"
    >

      {/* Icon */}
      <div className="bg-white p-4 rounded-full shadow-md">
        <img src={plan.img} alt={plan.title} className="h-12 w-12" />
      </div>

      {/* Title & Price */}
      <h3 className="mt-6 text-2xl font-bold">{plan.title}</h3>
      <h1 className="text-4xl font-extrabold mt-2">{plan.price}</h1>
      <p className="text-base text-gray-200 mt-2 text-center px-4">{plan.Description}</p>

      {/* Features */}
      <div className="mt-6 space-y-3 text-sm sm:text-base text-gray-100 w-full px-4">
        {plan.features.map((feature, index) => (
          <div 
            key={index} 
            className="flex items-center gap-2"
          >
            <span className="text-green-300">✔</span>
            <span>{feature}</span>
          </div>
        ))}
      </div>

      {/* Button */}
      <button 
        className="bg-amber-400 text-black font-semibold 
        rounded-xl mt-8 px-8 py-3 shadow-md w-full sm:w-auto
        hover:bg-amber-300 transition duration-300"
      >
        Get Started
      </button>
    </div>
  )
}

export default Pricecard
