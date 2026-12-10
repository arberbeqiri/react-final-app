import React from 'react'

function Product() {
    const products = [
        {
            id: 1,
            title: 'iphone 18',
            description: 'Latest iPhone model',
            price: 1500,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTllAoaWuDBC_xp_lRB19giMAnBv7FYewosulQUya5EVA&s=10'
        },

        {
            id: 2,
            title: 'AirPods',
            description: 'For quality audio',
            price: 200,
            image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-5-select-202609_FMT_WHH?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1787675712940'
        },
        {
            id: 3,
            title: 'MacBook',
            description: 'Latest MacBook model, For professionals',
            price: 300,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHGPAfs9rkX7g574JohLgIluM7h1OpwT_sHYPfqlMqcA&s=10'
        }
    ]
    return (


        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map(product => (
                <div key={product.id} className="overflow-hidden rounded-lg bg-white shadow">
                    <img src={product.image} alt={product.title} className="h-48 w-full object-contain bg-white p-4" />
                    <div className="p-4">
                        <h2 className="text-lg font-semibold text-slate-800">{product.title}</h2>
                        <p className="text-sm text-slate-500">{product.description}</p>
                        <p className="mt-2 font-bold text-blue-600">${product.price}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Product