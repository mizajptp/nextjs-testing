import React from "react";


export default function ProductsLayout({children}: {
  children: React.ReactNode;
}) {
  return (
    <div>
        <h3>This is product related page</h3>
        {children}
    </div>
  )
}
