import React from 'react';
import './Propular.css'
import Data from '../Asserts/Data';
import Itemss from '../items/Itemss';

//  new_price:
//         old_price:
const Propulars = () => {
    return (
        <div className='popular'>
            <h1> POPULAR IN WOMEN </h1>
            <hr/>
            <div className='popular-item'>
               {Data.map((item,i)=>{
                return <Itemss key={i} id={item.id} name={item.name} image={item.image}  new_price={item.new_price} old_price={item.old_price}/>
               })}
                   


            </div>
            
        </div>
    );
}

export default Propulars;