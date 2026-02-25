import React from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProducts } from '../api'
import { useNavigate } from 'react-router-dom'

const Create = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      images: [{ url: "" }]
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "images"
  })

  const { mutate, isLoading } = useMutation({
    mutationFn: createProducts,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      reset()
      alert('Product created successfully! 🎉')
      navigate('../admin-products')
    }
  })

  const onSubmit = (data) => {
    mutate({
      title: data.title,
      price: Number(data.price),
      image: data.image,
      description: data.description,

      images: data.images.map(img => img.url)
    })
  }

  return (
    <div className="w-full p-10">
      <h1 className="text-2xl font-bold mb-6">Create Product</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md flex flex-col gap-4"
      >

        <input
          type="text"
          placeholder="Product title"
          className="border p-3 rounded"
          {...register('title', { required: 'Title is required' })}
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-3 rounded"
          {...register('price', { required: 'Price is required' })}
        />

        <input
          type="text"
          placeholder="Description"
          className="border p-3 rounded"
          {...register('description', { required: 'Description is required' })}
        />

        <input
          type="text"
          placeholder="Main Image URL"
          className="border p-3 rounded"
          {...register('image', { required: 'Main image is required' })}
        />

        <div>
          <p className="font-semibold mb-2">Additional Images</p>

          {fields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">

              <input
                type="text"
                placeholder="Image URL"
                className="border p-3 rounded w-full"
                {...register(`images.${index}.url`)}
              />

              <button
                type="button"
                onClick={() => remove(index)}
                className="bg-red-500 text-white px-3 rounded"
              >
                X
              </button>

            </div>
          ))}

          <button
            type="button"
            onClick={() => append({ url: "" })}
            className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          >
            Add Image
          </button>

        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-black text-white py-3 rounded hover:opacity-80"
        >
          {isLoading ? 'Creating...' : 'Create Product'}
        </button>

      </form>
    </div>
  )
}

export default Create
