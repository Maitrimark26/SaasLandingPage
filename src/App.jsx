
// import './App.css'
// import DownloadPage from './components/DownloadPage'
// import FanPage from './components/FanPage'
// import Faqs from './components/Faqs'
// import FeatureSection from './components/FeatureSection'
// import Header from './components/Header'
// import MainProduct from './components/MainProduct'
// import Pricing from './components/Pricing'
// import Footer from './components/Footer'
// function App() {

//   return (
//     <>
//       <Routes>
//         <Route path="/features" element={<FeatureSection />} />
//         <Route path="/pricing" element={<Pricing />} />
//         <Route path="/faqs" element={<Faqs />} />
//         <Route path="/download" element={<DownloadPage />} />
//       </Routes>

// <Header />
// <MainProduct/>
// <FeatureSection/>
// <Pricing />
// <DownloadPage/>
// <Faqs/>
// <FanPage/>

// <Footer />

//     </>
//   )
// }

// export default App
// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import DownloadPage from './components/DownloadPage'
import FanPage from './components/FanPage'
import Faqs from './components/Faqs'
import FeatureSection from './components/FeatureSection'
import Header from './components/Header'
import MainProduct from './components/MainProduct'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<MainProduct />} />
        <Route path="/features" element={<FeatureSection />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="/fanpage" element={<FanPage />} />
      </Routes>

      <Footer />
    </Router>
  )
}

export default App;
