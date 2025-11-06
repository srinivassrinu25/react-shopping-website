import React, { useContext, useState } from 'react';
import './Navbar.css'
import logo from '../Asserts/shopping3.jpg'
import cart_icon from '../Asserts/shopping5.png'
import { Link } from 'react-router-dom';
import { Shopcontext } from '../../Contaxt/Shopcontext';




const Navbar = ()=> {
    const[menu, setmenu] = useState('Shop');
    const {getTotalcartiems}= useContext(Shopcontext)
   
    return (
        <div className='navbar'>
            <div className='nav-log'>
                <img src={logo} alt=""/>
                <p>SHOPPER</p>
            </div>
            <ul className='nav-menu'>
                <li onClick={()=>{setmenu('Shop')}}><Link  style={{ textDecoration:'none'}} to="/">Shop</Link>{menu==="Shop"?<hr/>:<></>}</li>
                <li onClick={()=>{setmenu('mens')}}> <Link style={{ textDecoration:'none'}} to='/mens'>mens</Link>{menu==="mens"?<hr/>:<></>}</li>
                <li onClick={()=>{setmenu('womens')}}><Link style={{ textDecoration:'none'}} to='/womens'>womens</Link>{menu==="womens"?<hr/>:<></>}</li>
                <li onClick={()=>{setmenu('kids')}}><Link style={{ textDecoration:'none'}}  to='/kids'>kids</Link>{menu==="kids"?<hr/>:<></>}</li>
            </ul>

            <div className='nav-login-cart'>
                
          
                <Link to="/login"> <button> login</button></Link>
              <Link to="/cart"><img src={cart_icon} alt=""/></Link>
              <div className='nav-cart-count'>{getTotalcartiems()}</div>


            </div>

            
           

            
        </div>
    );
}

export default Navbar;