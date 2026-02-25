import axios from 'axios'

const API_URL = 'https://699320f68f29113acd4012d7.mockapi.io/products'

export const getProducts = async () => {
    const res = await axios.get(API_URL)
    return res.data
}

export const createProducts = async (newProduct) => {
    const res = await axios.post(API_URL, newProduct)
    return res.data
}

export const deleteProduct = async (id) => {
    const res = await axios.delete(`${API_URL}/${id}`)
    return res.data
}

export const updateProduct = async (product) => {
    const res = await axios.put(`${API_URL}/${product.id}`, product)
    return res.data
}

export const getSingleProduct = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`)
  return res.data
}
