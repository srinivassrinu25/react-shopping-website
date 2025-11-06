import React from 'react';
import './Hero.css'
import arrow_icon from '../Asserts/hand1.png'
import arrow_icons from "../Asserts/arrow1.png"
import arrow_iconss from '../Asserts/remove.png'

const Hero=()=> {
    return (
        <div className='hero'>

            <div className='hero-left'>
            <h2>NEW ARRIVALS ONLY</h2>
            
            <div>
                <div className='hand-hand-icon'>
                    <p>new </p>
                    <img src={arrow_icon} alt='' />
                    </div>
                <p>collections</p>
                <p>for everyone</p>
                </div>
            
            <div className='hero-latest-btn'>
                <div>Latest collection </div>
                <img src={arrow_icons} alt=''/>
            </div>   
            </div>

            <div className='hero-right'>
                <img src={arrow_iconss} alt=""/>


                
            </div>
            
        </div>
    );
}

export default Hero;

