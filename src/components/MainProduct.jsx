// import React from 'react'

// const MainProduct = () => {
//   return (
//     <div className='flex-col'>
//       <div className="main-product-info">
//       <h4 className=' p-8 pb-0 text-amber-100'>Video Editing</h4>
//       <h1 className='text-white     text-5xl uppercase p-8 font-bold'>Amazingly Easy</h1>
//     <p className='text-white text-xl p-5 pt-0'>We designed AI Video 
//     Editor to be an easy to use , <br></br>quick to learn and surprisingly powerful.</p>
//     <button className='p-5 bg-amber-400 rounded-2xl m-5 text-xl font-medium hover:bg-amber-100 transition duration-300'>Try it now</button>
//       </div>
//       <div className="main-product-img">
//         <img src="../../public/ChatGPT Image Aug 21, 2025, 11_30_16 AM.png" alt="Main Product img" className='w-100'/>
//       </div>
//     </div>
//   )
// }
// // mr-5 mt-65 w-45 h-45
// export default MainProduct
import React from "react";

const MainProduct = () => {
  return (
    <section className="bg-gray-900 py-12 px-6 md:px-16 lg:px-24">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h4 className="text-amber-300 text-lg md:text-xl font-medium mb-2">
            Video Editing
          </h4>
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl uppercase font-bold leading-tight">
            Amazingly Easy
          </h1>
          <p className="text-white text-lg md:text-xl mt-4">
            We designed AI Video Editor to be easy to use, <br className="hidden md:block" />
            quick to learn, and surprisingly powerful.
          </p>
          <button className="mt-6 px-6 py-3 bg-amber-400 rounded-2xl text-lg md:text-xl font-medium hover:bg-amber-300 transition duration-300">
            Try it now
          </button>
        </div>

        {/* Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/ChatGPT Image Aug 21, 2025, 11_30_16 AM.png"
            alt="Main Product"
            className="w-full max-w-md md:max-w-lg lg:max-w-xl rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default MainProduct;
