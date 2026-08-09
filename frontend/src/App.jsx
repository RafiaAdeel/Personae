
import { Routes, Route } from 'react-router-dom'
import MainLayout from './Layout/MainLayout'
import ProfilePage from './assets/Pages/ProfilePage'
import CTA from './assets/Pages/CTA'
import Howitworks from './assets/Pages/Howitworks'
import FeaturesHighlight from './assets/Pages/FeaturesHighlight'
import Discoverstyle from './assets/Pages/discoverstyle'
import AuthPage from './assets/Pages/AuthPage'
import AnalyzePage from './assets/Pages/AnalyzePage'
import Undertone from './assets/Pages/undertone'
import SkinTonePage from './assets/Pages/Skintone'
import Bodytype from './assets/Pages/Bodytype'
import AIchat from './assets/Pages/AIchat'
import FaceShapePage from './assets/Pages/FaceShapePage'
import Blogs from './assets/Pages/Blogs'
import ResultsPage from "./assets/Pages/ResultsPage";
import StyleDnaPage from './assets/Pages/StyleDnaPage'  // ← ADD THIS
import JewelryRecommendations from './assets/Pages/JewelryRecommendations' 
import MakeupRecommendations from './assets/Pages/MakeupRecommendations' // ← ADD THIS

function App() {
  return (
    <Routes>
      {/* PAGES WITH NAVBAR + FOOTER */}
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <>
              <CTA />
              <Howitworks />
              <FeaturesHighlight />
              <Discoverstyle />
            </>
          }
        />
        <Route path="/AnalyzePage" element={<AnalyzePage />} />
        <Route path="/under-tone" element={<Undertone />} />
        <Route path="/skin-tone" element={<SkinTonePage />} />
        <Route path="/jewelry-recommendations" element={<JewelryRecommendations />} />
        <Route path="/makeup-recommendations" element={<MakeupRecommendations />} />
        <Route path="/body-type" element={<Bodytype />} />
        <Route path="/face-shape" element={<FaceShapePage />} />
        <Route path="/AIchat" element={<AIchat />} />
        <Route path="/Blogs" element={<Blogs />} />
        <Route path="/style-dna" element={<StyleDnaPage />} />
        <Route path="/results" element={<ResultsPage />} />   {/* ← ADD THIS */}
      </Route>

      {/* PAGES WITHOUT NAVBAR + FOOTER */}
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/profile" element={<ProfilePage />} />

      {/* 404 PAGE */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-lg mb-6">Page not found</p>
            <a href="/" className="btn btn-primary">Go Home</a>
          </div>
        }
      />
    </Routes>
  )
}

export default App