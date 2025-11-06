import React, { useContext } from 'react';
import './Carditms.css'
import { Shopcontext } from '../../Contaxt/Shopcontext';
import removeicon from '../Asserts/removeicons.png'

const Carditems=()=> {
    const { getTotalcartamount,All_products,cartItems,removecard}=useContext(Shopcontext)
    return(
        <div className='Carditems'>
            <div className='carditems-form-main'>
                <p>Products</p>
                <p>Title</p>
                 <p>Price</p>
                 <p>Quantity</p>
                 <p>Total</p>
                 <p>Remove</p>
            </div>
            <hr/>
            {All_products.map((e)=>{
                if(cartItems[e.id]>0){
                    
                        return <div key={e.id}> 

                            <div className='cartitems-format carditems-form-main '>
                                
                                
                                <img src={e.image} alt='' className='carticon-product-icon'/>
                                <p>{e.name}</p>
                                 <p>${e.new_price}</p>
                                
                                <button className='cartitems-quality'>{cartItems[e.id]}</button>
                                <p>
                                   ${e.new_price*cartItems[e.id]}
                                </p>
                               
                                <img  className="cartitem-remove-icon" src={removeicon}  onClick={()=>{removecard(e.id)}}   alt=''/>
                             
                              </div>
                                <hr/>


                            </div>
                            
                    
                }
                return null
            })}
            <div className='cartitem-down'>
                <div  className='cartitem-total'>
                    <h1> cart Totals</h1>
                    <div>
                        <div className='cartitem-total-item'>
                            <p>Subtotal</p>
                            <p>${getTotalcartamount()}</p>
                        </div>
                        <hr/>
                        <div  className='cartitem-total-item'>
                            <p>Shipping fee</p>
                            <p>Free</p>
                        </div>
                        <hr/>
                        <div className='cartitem-total-item'>
                            <h3>Total</h3>
                             <h3>${getTotalcartamount() }</h3>
                        </div>
                    </div>
                    <button>PROCEED TO CHECKOUT</button>
                </div>
                <div className='cartitems-promocode'>
                    <p>If you have promocode enter it here</p>
                    <div className='cartitems-promobox'>
                        <input type='text' placeholder='promo code'/>
                        <button>Submit</button>

                    </div>

                </div>
           </div>
            </div>
            


         
    );
}

export default Carditems;