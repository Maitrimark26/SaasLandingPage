// import React from 'react'

// const Faqs = () => {
//   return (
//     <div className='h-200 flex flex-col items-center justify-center  p-10'>
//     <div>
//               <h1 className='text-3xl text-amber-100 p-5'>Curiosity didn't kill the cat, <br />it got answers</h1>
//       <p className='text-amber-100 p-5'>You've got questions, we've got answers.</p>
//     </div>

      
//             <div className="text-xl p-5 text-amber-100 ">

//             <div className='bg-blue-800 m-5  p-5 rounded-lg '>
//                 <h2>01. How easy is it to setup Raxo?</h2>
// <p>Raxo is designed with simplicity in mind. You can download, install, and start editing videos within minutes, without needing any advanced setup.</p>
//             </div>

// <div className='m-5 bg-blue-600  p-5 rounded-lg'>
//     <h2>02. Can I integrate Raxo with other platforms?</h2>
// <p>Yes! Raxo supports exporting in multiple formats and integrates smoothly with platforms like YouTube, Instagram, TikTok, and other social media or editing tools.</p>
// </div>


// <div className='m-5 bg-blue-800 p-5 rounded-lg'>
//     <h2>03. How often do you add new content?</h2>
// <p>We regularly update Raxo with new templates, transitions, and effects every month, so you always have fresh creative tools to use in your projects.</p>
// </div>

// <div className='m-5 bg-blue-600  p-5 rounded-lg'>
//     <h2>04. What is your refund policy?</h2>
// <p>If you’re not satisfied, Raxo offers a 14-day money-back guarantee—no questions asked.</p>
// </div>



//             </div>
          
//         </div>
   
//   )
// }

// export default Faqs
import React from "react";

const Faqs = () => {
  return (
    <section className="bg-gray-900 py-16 px-6 md:px-12 lg:px-20">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-amber-300 mb-4">
          Curiosity didn't kill the cat, <br className="hidden md:block" />
          it got answers 🐾
        </h1>
        <p className="text-gray-300 text-lg">
          You've got questions, we've got answers.
        </p>
      </div>

      {/* FAQ Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-amber-100">
        {/* FAQ 1 */}
        <div className="bg-blue-800 hover:bg-blue-700 transition rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">
            01. How easy is it to setup Raxo?
          </h2>
          <p className="text-gray-200">
            Raxo is designed with simplicity in mind. You can download, install,
            and start editing videos within minutes, without needing any advanced setup.
          </p>
        </div>

        {/* FAQ 2 */}
        <div className="bg-blue-600 hover:bg-blue-500 transition rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">
            02. Can I integrate Raxo with other platforms?
          </h2>
          <p className="text-gray-200">
            Yes! Raxo supports exporting in multiple formats and integrates smoothly
            with platforms like YouTube, Instagram, TikTok, and other tools.
          </p>
        </div>

        {/* FAQ 3 */}
        <div className="bg-blue-800 hover:bg-blue-700 transition rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">
            03. How often do you add new content?
          </h2>
          <p className="text-gray-200">
            We regularly update Raxo with new templates, transitions, and effects
            every month, so you always have fresh creative tools.
          </p>
        </div>

        {/* FAQ 4 */}
        <div className="bg-blue-600 hover:bg-blue-500 transition rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">
            04. What is your refund policy?
          </h2>
          <p className="text-gray-200">
            If you’re not satisfied, Raxo offers a 14-day money-back guarantee—
            no questions asked.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
