import React from 'react';
import './Newcollection.css'
import New_collection from '../Asserts/New_collection';
import Itemss from '../items/Itemss';


const Newcollection =(props) =>{
    return (
        <div className='newcollection'>
            <h1>NEW COLLECTION </h1>
            <hr/>
            <div className='collections'>
                {New_collection.map((item,i)=>{
                    return <Itemss   key={i} id={item.id} name={item.name} image={item.image}  new_price={item.new_price} old_price={item.old_price}/>
                })}

            </div>
            
        </div>
    );
}

export default Newcollection;