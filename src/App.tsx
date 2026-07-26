import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import VirtualTryOn from './pages/VirtualTryOn';
import WigSchool from './pages/WigSchool';
import Community from './pages/Community';
import SellerHub from './pages/SellerHub';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Shop />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="try-on" element={<VirtualTryOn />} />
          <Route path="school" element={<WigSchool />} />
          <Route path="community" element={<Community />} />
          <Route path="seller" element={<SellerHub />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
