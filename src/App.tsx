import { BrowserRouter, Routes, Route } from "react-router-dom"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div className="p-8 text-center">Landing Page</div>} />
        <Route path="/c/:id" element={<div className="p-8 text-center">Custom Calendar</div>} />
        <Route path="/how-to" element={<div className="p-8 text-center">How To</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
