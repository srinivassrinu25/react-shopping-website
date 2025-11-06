import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import Breats from '../Components/Breatscrams/Breats';
import { Shopcontext } from '../Contaxt/Shopcontext';
import Productdisplay from '../Components/Productdisplay/Productdisplay';
import Discriptionbox from '../Components/Discriptionbox/Discriptionbox';
import Deleteproducts from '../Components/Deleteproduct/Deleteproducts';




const Products = ()=> {
    const {All_products} = useContext(Shopcontext)
    const {productId} = useParams();
    const product = All_products.find((e)=> e.id=== Number(productId));
    

    return (
        <div>
            <Breats product={product}/>
            <Productdisplay product={product}/>
            <Discriptionbox/>
            <Deleteproducts/>
           
           
           
           
          
            
        </div>
    );
}

export default  Products;