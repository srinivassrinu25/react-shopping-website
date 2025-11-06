import React from 'react';
import './Deleteproduct.css'
import All_products from '../Asserts/All_products';
import Itemss from '../items/Itemss';
const Deleteproducts=(props) =>{
    return (
        <div className='relatedproducts'>
            <h1> Related  Products</h1>
            <hr/>
            <div className='relatedproducts-item'>
                {All_products.map((item,i)=>
                {
                    return<Itemss key={i} id={item.id} name={item.name} image={item.image}  new_price={item.new_price} old_price={item.old_price}/>
          
                })}


            </div>
            
        </div>
    );
}

export default Deleteproducts;