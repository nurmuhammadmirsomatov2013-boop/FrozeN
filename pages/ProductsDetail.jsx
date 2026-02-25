import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getSingleProduct } from '../api'

const ProductDetails = () => {
  const { id } = useParams()

  const { data, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getSingleProduct(id)
  })

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error</p>

  return (
    <div className="p-10">
      <div className="flex gap-10">
        <img
          src={data.image}
          className="w-1/3 rounded-xl"
        />
        <div>
          <h1 className="text-3xl font-bold">
            {data.title}
          </h1>
          <p className="text-xl mt-4">
            ${data.price}
          </p>
          <p className="mt-4 text-gray-600">
            {data.description}
          </p>
        </div>
      </div>
      <div className="flex gap-4 mt-10">
        {data.images.map((img, index) => (
          <img
            key={index}
            src={img}
            className="w-52        rounded-lg bg-cover object-cover "
          />
        ))}
      </div>
    </div>
  )
}

export default ProductDetails
