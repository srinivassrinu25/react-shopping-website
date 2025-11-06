import React from 'react';
import './footer.css'
import footer_logo from '../Asserts/shopping2 (2).png'
import instagram_logo from '../Asserts/insta-removebg-preview.png'
import whatsapp_logo from '../Asserts/whatsapp.png'
import facebook_logo from '../Asserts/face1.png'

const Footer=(props) =>{
    return (
        <div className='footer'>
            <div className='footer-logo'>
                <img src={footer_logo} alt=""/>
                <p>SHOPPER</p>

            </div>
            <ul className='footer-links'>
                <li> Company</li>
                 <li> Products</li>
                  <li> Offices</li>
                   <li> About</li>
                    <li>Contact</li>
            </ul>
            <div className='footer-social-icons'>
                <div className='footer-icons-container'>
                    <img src={ instagram_logo} alt=''/>

                </div>

                <div className='footer-icons-container'>
                    <img src={ whatsapp_logo} alt=''/>

                </div>

                <div className='footer-icons-container'>
                    <img src={ facebook_logo} alt=''/>

                </div>

            </div>

            <div className='footer-copyright'>
                <hr/>
                <p>Copyright @ 2025 - All Right Reserved</p>

            </div>
            
        </div>
    );
}

export default Footer;