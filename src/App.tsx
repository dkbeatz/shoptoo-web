
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import AppLayout from './components/Layout/AppLayout'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import CategoryPage from './pages/CategoryPage'
import SearchResultsPage from './pages/SearchResultsPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import CustomRequestPage from './pages/CustomRequestPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/custom-request" element={<CustomRequestPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
