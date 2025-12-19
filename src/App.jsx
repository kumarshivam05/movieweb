import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './pages/Home'
import ReviewsPage from './pages/Reviewspage'
import TopRatedPage from './pages/TopRatedPage'
import AboutPage from './pages/AboutPage'
import Footer from './Component/footer'
import './App.css'

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
           <Route path='/' element={<Home/>} />
           <Route path='/reviews' element={<ReviewsPage/>}/>
           <Route path='/top-rated' element={<TopRatedPage/>}/>
           <Route path="/about" element={<AboutPage />} />

        </Routes> 
        <Footer/>
      </BrowserRouter>
      
    </>
  )
}

export default App
