import React, { createContext, useState } from "react"; 
import All_products from "../Components/Asserts/All_products";
import All_productss from "../Components/Asserts/All_productss";

export const Shopcontext = createContext(null);

const getfaultcart=()=>{
        let cart ={};
        for(let index=0;index<All_products.length+1;index++){
             cart[index]=0;

        }
        return cart;

    }


const ShopcontextProvider =  (props)=>{

     const [cartItems,setCartItems] =useState(getfaultcart());

  
   

    const addtocart =(ItemId) =>{
        setCartItems((prev)=>({...prev,[ItemId]:prev[ItemId]+1}))
        console.log(cartItems)
    };

    const removecard =(ItemId) =>{
        setCartItems((prev)=>({...prev,[ItemId]:prev[ItemId]-1}))
    };

    const getTotalcartamount = ()=>{
        let totalamount=0;
        for(const item in cartItems){
            if(cartItems[item]>0){
                let itemInfo=All_productss.find((product)=>product.id===Number(item));
                if(itemInfo){
                    totalamount+=itemInfo.new_price*cartItems[item];

                }
                
            }
            
         

        }
        return totalamount;
    }

    const getTotalcartiems =()=>{
        let totalItem =0;
        for(const item in cartItems){

            if(cartItems[item]>0){
                totalItem+=cartItems[item];
            }
        }
        return totalItem

    }

    
   

   

    



     const contextValue = {getTotalcartiems,getTotalcartamount, All_products,cartItems,addtocart,removecard};
    return(
        <Shopcontext.Provider value={contextValue}>
            {props.children}

        </Shopcontext.Provider>
    )

}

export default ShopcontextProvider;