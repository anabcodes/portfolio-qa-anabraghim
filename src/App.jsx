import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ProjetoMilkMoo from './pages/ProjetoMilkMoo.jsx'
import ProjetoJMeter from './pages/ProjetoJMeter.jsx'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projetos/milky-moo" element={<ProjetoMilkMoo />} />
        <Route path="/projetos/jmeter" element={<ProjetoJMeter />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
