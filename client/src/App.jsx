import Home from './Components/pages/Home'
import Header from './Components/navbar/Header'
import Footer from './Components/pages/Footer'
import Feature from './Components/pages/Feature'
import About from './Components/pages/About'
import Pricing from './Components/pages/Pricing'
import Contact from './Components/pages/Contact'
import SignIn from './Components/pages/login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <main className="app-main">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Home />
                  <Feature />
                  <About />
                  <Pricing />
                  <Contact />
                </>
              }
            />
            <Route path="/login" element={<SignIn />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
