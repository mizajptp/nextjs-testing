import React, { Suspense } from 'react'
import ProductCard from '../components/product-card/ProductCard';
import { ProductsService } from '../services/products-service';
import GoToCartButton from '../components/GoToCartButton';
import Link from 'next/link';
import { cookies, headers } from 'next/headers';
import ProductList from '../components/ProductList';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Product List Page",
};

export default async function Products(props:any) {
    console.log("Products page executed", props);

    const cookieList = cookies();
    const tokenCookie = (await cookieList).get('authToken');
    console.log("token cookie:", tokenCookie, tokenCookie?.value);
  
    const headerList = headers();
    const referer = (await headerList).get('referer');
    console.log("referer:", referer);
    console.log((await headerList).get('User-Agent'));
    console.log((await headerList).get('Host'));


  return (
    <div>
      <GoToCartButton/>
      <h4>Product List</h4>
      <Link href="#recommended">Go to Recommended Section</Link>
      <Suspense fallback={<span style={{color:'green'}}>Loading</span>}>
        <ProductList/>
      </Suspense>
      <h3 id="recommended">Recommended Products</h3>
    </div>
  )
}
