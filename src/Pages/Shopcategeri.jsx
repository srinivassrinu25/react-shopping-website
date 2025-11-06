import React, { useContext } from 'react';
import './Css/Shopcategeri.css'
import { Shopcontext } from '../Contaxt/Shopcontext';
import dropdown from "../Components/Asserts/dropdown.png"
import Itemss from '../Components/items/Itemss';


const Shopcategeri = (props) => {
    const  {All_products}  =useContext(Shopcontext);
    return (
        <div className='Shop-category'>

            <img className ='shopcategeri-banner' src={props.banner} alt=""/>
            <div className='shopcategory-indexsort'>
                <p>
                    <span>Showing 1-12</span> out of 36 products
                </p>
                <div className='shopcategory-sort'>
                    sort by <img src={dropdown} alt=""/>

                </div>
            </div>
            <div className='Shopcategory-products'>
                {
                    All_products.map((item,i)=>{
                        if(props.category===item.category){
                            return <Itemss key={i} id={item.id} name={item.name} image={item.image}  new_price={item.new_price} old_price={item.old_price}/>

                        }
                        else{
                            return null
                        }
                    })
                }

            </div>

            <div className='shopcategory-loadmore'>
                Explore more
            </div>
            
        </div>
    );
}

export default Shopcategeri;