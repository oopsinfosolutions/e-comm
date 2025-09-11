



import React, { useState } from 'react';
import { useAddProductMutation } from '../../redux/features/products/productsApi';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const navigate = useNavigate();
  const [addProduct, { isLoading }] = useAddProductMutation();

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    oldPrice: '',
    image: '',
    color: '',
    rating: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        oldPrice: parseFloat(formData.oldPrice),
        rating: parseInt(formData.rating),
        author: '68b68e1c7a7da156254002fe'
      };
      await addProduct(productData).unwrap();
      alert('✅ Product added successfully!');
      navigate('/All-product');
    } catch (err) {
      console.error('❌ Failed to add product:', err);
      alert('Failed to add product. Please check your data.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 border rounded-md shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {['name', 'category', 'description', 'price', 'oldPrice', 'image', 'color', 'rating'].map((field) => (
          <div key={field}>
            <label className="block font-medium capitalize">{field}</label>
            <input
              type={field === 'description' ? 'textarea' : field === 'price' || field === 'oldPrice' || field === 'rating' ? 'number' : 'text'}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded"
              min={field === 'rating' ? 1 : undefined}
              max={field === 'rating' ? 5 : undefined}
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded"
        >
          {isLoading ? 'Adding...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;