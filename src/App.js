import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Shopcategeri from "./Pages/Shopcategeri"
import Loginsignup from './Pages/Loginsignup';
import Card from './Pages/Card';
import Shopping from './Pages/Shopping';
import Footer from './Components/Footer/Footer';
import men_banner from './Components/Asserts/bannermens.jpg'
import women_banner from './Components/Asserts/bannerwomens.jpg'
import kids_banner from './Components/Asserts/bannerkids.webp'
import Products from './Pages/Products';


function App() {
  return (
    <div >
     
      
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Shopping/>}/>
        <Route path='/mens'element={<Shopcategeri  banner={men_banner} category='men'/>}/>
         <Route path="/womens" element={<Shopcategeri banner={women_banner} category='women'/>}/>
          <Route path="/kids" element={<Shopcategeri banner={kids_banner} category='kid'/>}/>
          <Route path="/product"  element={<Products/>}>
          <Route path=':productId' element={<Products/>}/>
          </Route>
          <Route path="/cart" element={<Card/>}/>
           <Route path="/login" element={<Loginsignup/>}/>

      </Routes>
      <Footer/>
      </BrowserRouter>

      
     
    </div>
  );
}

export default App;
