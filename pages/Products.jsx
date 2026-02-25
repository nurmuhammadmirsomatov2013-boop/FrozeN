import React from 'react'
import { useQuery} from '@tanstack/react-query'
import { getProducts } from '../api'
import { Link } from 'react-router-dom'


const Products = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['products'],
        queryFn: getProducts
    })
    
    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Error</p>
    
    return (
        <div className='pt-16 mx-10'>
            <div className="grid md:grid-cols-3 gap-10">
          {data?.map((car) => (
            <Link key={car.id} to={`/products/${car.id}`}>
              <div
                key={car.id}
                className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl transform hover:-translate-y-3 hover:shadow-red-500/30 transition duration-500"
              >
                <img
                  src={car.image}
                  alt={car.title}
                  className="w-full h-60 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">{car.title}</h3>
                  <p className="text-red-500 text-xl font-bold mb-4">
                    {car.price}
                  </p>
                  <button
                    onClick={() => navigate(`/products/${car.id}`)}
                    className="w-full py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition"
                  >
                    Подробнее
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
        </div>
    )
}

export default Products