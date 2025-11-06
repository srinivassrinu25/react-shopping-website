import React, { useContext } from 'react';
import './Productdisplays.css';
import star_icon from '../Asserts/star_icon.png'
import  star_dull_icon  from '../Asserts/stardull_icon.png'
import { Shopcontext } from '../../Contaxt/Shopcontext';

const Productdisplay=(props)=> {
    const {product}=props;
    const {addtocart}=useContext(Shopcontext);
    return(
        <div className='productdisplay'>
            <div className='productdisplay-left'>
                <div className='productdisplay-img-list'>
                    <img src={product.image}  alt=''/>
                     <img src={product.image}  alt=''/>
                      <img src={product.image}  alt=''/>
                       <img src={product.image}  alt=''/>
                      
                </div>
                <div className='productdisplay-img'>
                    <img  className='productdisplay-main-img' src={product.image} alt=""/>
                </div>
            </div>


             <div className='productdisplay-right'>
                <h1>{product.name}</h1>
                <div className='productdisplay-right-stars'>
                    <img src={star_icon} alt=''/>
                      <img src={star_icon} alt=''/>
                        <img src={star_icon} alt=''/>
                          <img src={star_icon} alt=''/>
                            <img src={ star_dull_icon} alt=''/>
                            <p>(122)</p>
                </div>
                <div className='productdisplay-right-prices'>
                    <div className='productdisplay-right-prices-old'> ${product.old_price}</div>
                    <div className='productdisplay-right-prices-new'> ${product.new_price}</div>
                </div>

                <div className='productdisplay-right-descriptipon'>
                     A Lorems ipsum dolor sit amet consectetur adipisicing elit. Reiciendis temporibus vel nobis libero his quod assumenda aut molestiae ducimus! Sint quidem odio maxime eius.

                </div>
               <div className='productdisplay-right-size'>
                <h1>Select size</h1>
                <div className='productdisplay-right-sizes'>
                    <div>S</div>
                     <div>M</div>
                      <div>L</div>
                       <div>XL</div>
                        <div>XXL</div>
                </div>
               </div>
               <button onClick={()=>{addtocart(product.id)}}> ADD TO CART</button>
               <p className='productdisplay-right-category'><span>Category:</span>Women, T-Shirt,Crop  Top</p>
               <p className='productdisplay-right-categorys'><span>Tags:</span>Moden, Latest</p>
               


            </div>

        </div>


    )
}

export default Productdisplay;