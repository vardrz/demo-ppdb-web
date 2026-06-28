import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { RegistrationProvider } from '@/context/RegistrationContext'
import Register from '@/pages/Register'
import SuccessPage from '@/pages/SuccessPage'

function App() {
  return (
    <BrowserRouter>
      <RegistrationProvider>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/success" element={<SuccessPage />} />
        </Routes>
      </RegistrationProvider>
    </BrowserRouter>
  )
}

export default App
