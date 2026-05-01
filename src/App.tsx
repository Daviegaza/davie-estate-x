import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SplashScreen } from '@/components/common/SplashScreen'
import { ScrollToTop } from '@/components/common/ScrollToTop'
import { MainLayout } from '@/layouts/MainLayout'
import { HomePage } from '@/pages/HomePage'
import { ListingsPage } from '@/pages/ListingsPage'
import { PropertyDetailPage } from '@/pages/PropertyDetailPage'
import { FavoritesPage } from '@/pages/FavoritesPage'

export default function App() {
  return (
    <BrowserRouter>
      <SplashScreen />
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
