import { BrowserRouter, Routes, Route } from 'react-router-dom'
import OrderListPage from './pages/OrderListPage'
import OrderFormPage from './pages/OrderFormPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OrderListPage />} />
        <Route path="/orders/new" element={<OrderFormPage />} />
        <Route path="/orders/:id/edit" element={<OrderFormPage />} />
      </Routes>
    </BrowserRouter>
  )
}
