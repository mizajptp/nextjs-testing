import React from 'react'

export default async function CategoryProducts(props:any) {
    console.log(props);
    const category = (await props.params).categoryName;
    const color = (await props.searchParams).color;
    const size = (await props.searchParams).size;
  return (
    <div>CategoryProducts:{category}, Color:{color}, Size: {size}</div>
  )
}
