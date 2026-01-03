import React from 'react'
import products from "../data/products"

const ProductTable = () => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-[0_0_20px_rgba(96,165,250,0.7)]">
              <h2 className="text-white text-lg font-semibold mb-4">
        Product Inventory
      </h2>
           
      <table className="w-full text-center ">
        <thead>
          <tr className="border-b border-slate-600">
       <th className="text-slate-300 py-2">Product Name </th>
            <th className="text-slate-300 py-2">Stock Level</th>
          </tr>
        </thead>


        <tbody>
            {
              products.map((element)=>(

<tr  key={element.id}
     className='border-b border-slate-700 hover:bg-slate-800'
>
 <td className='py-3 text-white'>{element.name}</td>
<td className='py-3 text-slate-400'>{element.stock}</td>
</tr>

              ))
            }
        </tbody>
      </table>

    </div>
  )
}

export default ProductTable