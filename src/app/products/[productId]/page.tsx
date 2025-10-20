import { ProductsService } from '@/app/services/products-service';
import { Metadata } from 'next';
import React from 'react'

interface Props {
  params: Promise<{ productId: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ productId: string }> }){
        
    const resolvedParams = await params; // 👈 must await here
  console.log("generateMetaData:", resolvedParams);

        const productId = parseInt(resolvedParams.productId, 10);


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

export default async function ProductDetail({ params }: Props) {
    
   const resolvedParams = await params; // 👈 must await here too
  const productId = parseInt(resolvedParams.productId, 10);
  console.log("Details:", productId);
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
