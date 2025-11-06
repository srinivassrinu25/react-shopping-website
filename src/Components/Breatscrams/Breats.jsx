import React from 'react';
import './Breatscrams.css';
import arrow_icons from "../Asserts/arrow1.png"

const Breats =(props) =>{
    const{product} = props;
    return (
        <div className='breadcrum'>
            HOME <img src={arrow_icons} alt=''/> SHOP<img src={arrow_icons} alt=''/> {product.category} <img src={arrow_icons} alt=''/> {product.name}
           
            
        </div>
    );
}

export default Breats;