import { ProductsService } from '@/app/services/products-service';
import { Metadata } from 'next';
import React from 'react'

export async function generateMetadata(props:any) : Promise<Metadata>{
        console.log("generateMetaData:",props);
        const productId = props.params.productId;
    var product;
    if(productId) {
        product = await ProductsService.getProductById(productId);
        return{
            title: product.title
        }
    }
    return{
        title: "Product Detail"
    }
}

export default async function ProductDetail(props:any) {
    console.log("Details:",props);
    const productId = props.params.productId;
    var product;
    if(productId) {
        product = await ProductsService.getProductById(productId);
    }
    return(
        <div>
            <h4>{product.title}</h4>
        </div>
    )
}
