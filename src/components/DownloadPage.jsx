// import React from 'react'

// const DownloadPage = () => {
//   return (
//     <div className='flex justify-between items-center p-5  text-white'>
//       <div className="donloadInfo">
// <h1 className='font-bold text-6xl p-5'>Roxa</h1>
// <p className='p-3 text-xl mb-15'>Try it now for free on iOS,Android  PC, Web-whatever you flavor, we've got you covered.</p>
// <div className="icons flex  h-10 w-10 gap-15  ">
//     <img src="../../public/apple-logo.png" alt="apple" />
//     <img src="../../public/android.png" alt="android" />
//     <img src="../../public/windows.png" alt="windows" />    
//     <img src="../../public/web.png" alt="web" />
// </div>
//       </div>
//       <div className="downloadImg">
//         <img src="../../public/ChatGPT Image Aug 21, 2025, 02_20_57 PM.png" alt="Demo and download img" />
//       </div>
//     </div>
//   )
// }

// export default DownloadPage
import React from "react";

const DownloadPage = () => {
  return (
    <section className="bg-gray-900 py-16 px-6 md:px-12 lg:px-20">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-amber-300 mb-6">
            Roxa
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Try it now for free on <span className="text-white font-semibold">iOS</span>,{" "}
            <span className="text-white font-semibold">Android</span>,{" "}
            <span className="text-white font-semibold">PC</span>, and{" "}
            <span className="text-white font-semibold">Web</span> — whatever your flavor, we've got you covered.
          </p>

          {/* Icons */}
          <div className="flex justify-center md:justify-start gap-6 flex-wrap">
            <button className="bg-gray-800 hover:bg-gray-700 p-4 rounded-xl shadow-md transition">
              <img src="/apple-logo.png" alt="Apple" className="h-8 w-8" />
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 p-4 rounded-xl shadow-md transition">
              <img src="/android.png" alt="Android" className="h-8 w-8" />
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 p-4 rounded-xl shadow-md transition">
              <img src="/windows.png" alt="Windows" className="h-8 w-8" />
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 p-4 rounded-xl shadow-md transition">
              <img src="/web.png" alt="Web" className="h-8 w-8" />
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/ChatGPT Image Aug 21, 2025, 02_20_57 PM.png"
            alt="Demo and download"
            className="w-full max-w-md md:max-w-lg lg:max-w-xl rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default DownloadPage;
