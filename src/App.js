import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SummerCollection from './components/SummerCollection';
import ProductDetails from './pages/ProductDetails';
import IngredientPage from './pages/IngredientPage';
import IngredientDetails from './pages/IngredientDetails';
import Shop from './pages/Shop';
import Forum from './pages/Forum';
import AboutUs from './pages/AboutUs';
import FindDoctors from './pages/FindDoctors';
import DetailsPage from './pages/DetailsPage';


function App() {
  return (
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/forum" element={<Forum />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/details" element={<DetailsPage />} />
      <Route path="/find-doctor" element={<FindDoctors />} />
      <Route path="/" element={<SummerCollection />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/ingredient/:name" element={<IngredientPage />} />
      <Route path="/ingredient-details-page" element={<IngredientDetails />} />

    </Routes>
  );
}

export default App;
