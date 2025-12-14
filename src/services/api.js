import axios from "axios";

const API_BASE = "https://api.escuelajs.co/api/v1"; 

const client = axios.create({ 
    baseURL: API_BASE, 
    timeout: 10000
});

//fetchcing all products
export const fetchProducts = async () => {
    const res = await client.get(`/products`);
    return res.data;
};

//fetching product by id
export const fetchProductById = async (id) => {
    const res = await client.get(`/products/${id}`);
    return res.data;
};

// fetch all category
export const fetchCategories = async () => {
    const res = await client.get(`/categories`);
    return res.data;
};

//fetching product by id for  nav
export const fetchProductsByCategory = async (categoryId) => {
    const res = await client.get(`/categories/${categoryId}/products`);
    return res.data;
};
