import React from 'react'
import { useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import { deleteProduct, getProducts } from '../api'
import { Trash } from 'lucide-react'


const AdminProducts = () => {
    const queryClient = useQueryClient()

    const { data, isLoading, error } = useQuery({
        queryKey: ['products'],
        queryFn: getProducts
    })

    const deleteMutation = useMutation({
        mutationFn: deleteProduct,
        onSuccess: (() => {
            queryClient.invalidateQueries(['products'])
        })
    })
    
    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Error</p>
    
    return (
        <div className='pt-16'>
            <ul className='flex justify-center flex-wrap items-center gap-10'>
                {data.map(product => (
                <li key={product.id} className='w-1/5 flex flex-col items-center my-4 gap-4 border-2 rounded-2xl relative'>
                    <img src={product.image} className='w-full rounded-t-2xl' />
                    <div className='flex justify-between items-center p-4'>
                        <h2 className='font-bold'>{product.title}</h2>
                        <p>${product.price}</p>
                    </div>
                    <button onClick={() => { if (confirm('Delete this product?')) {
                        deleteMutation.mutate(product.id)
                    }}} className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded">
                        <Trash />
                    </button>
                </li> 
                ))}
            </ul>
        </div>
    )
}

export default AdminProducts
