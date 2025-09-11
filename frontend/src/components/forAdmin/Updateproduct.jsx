import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    useFetchProductByIdQuery,
    useUpdateProductMutation,
} from '../../redux/features/products/productsApi';

const UpdateProduct = () => {
    const { id } = useParams(); // get product ID from URL
    const navigate = useNavigate();

    const { data, isLoading, error } = useFetchProductByIdQuery(id);
    const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        // Add other fields if needed
    });

    // Load existing product data into form
    useEffect(() => {
        if (data?.product) {
            setFormData({
                name: data.product.name || '',
                category: data.product.category || '',
                description: data.product.description || '',
                price: data.product.price || '',
                oldPrice: data.product.oldPrice || '',
                image: data.product.image || '',
                color: data.product.color || '',
                rating: data.product.rating || '',


            });
        }
    }, [data]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateProduct({ id, ...formData }).unwrap();
            alert('Product updated successfully!');
            navigate('/all-product');
        } catch (err) {
            console.error(err);
            alert('Failed to update product');
        }
    };

    if (isLoading) return <p className="text-center py-10">Loading...</p>;
    if (error) return <p className="text-center text-red-500">Error loading product.</p>;

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
           


            <h2 className="text-2xl font-bold mb-4 text-center">Update Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>



                <div>
                    <label className="block mb-1">category</label>
                    <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1">Description</label>
                    <input
                        type="text"
                        name="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1">Price</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="oldPrice" className="block mb-1">Old Price</label>
                    <input
                        type="number"
                        id="oldPrice"
                        name="oldPrice"
                        value={formData.oldPrice}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="image" className="block mb-1">Image src</label>
                    <input
                        type="text"
                        id="image"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-1">color</label>
                    <input
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>


                <div>
                    <label htmlFor="rating" className="block mb-1 font-medium">Rating</label>
                    <input
                        type="number"
                        id="rating"
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                        min="0"
                        max="5"
                        step="0.1"
                    />
                </div>



                {/* Add more fields here if needed */}

                <button
                    type="submit"
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    disabled={isUpdating}
                >
                    {isUpdating ? 'Updating...' : 'Update Product'}
                </button>
            </form>
        </div>
    );
};

export default UpdateProduct;
