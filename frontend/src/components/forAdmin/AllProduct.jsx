import React from 'react';
import { Link } from 'react-router-dom';
import {
  useFetchAllProductsQuery,
  useDeleteProductMutation,
} from '../../redux/features/products/productsApi';

const AllProduct = () => {
  const { data, isLoading, error } = useFetchAllProductsQuery({});
  const [deleteProduct] = useDeleteProductMutation();

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (confirmDelete) {
      try {
        await deleteProduct(id).unwrap();
        alert("Product deleted successfully!");
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete product.");
      }
    }
  };

  if (isLoading) return <p className="text-center py-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error fetching products.</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">All Products</h2>
      <div className='flex justify-end p-1.5'>
          <Link
                    to={`/shop`}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    shop
                  </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">#</th> {/* Serial number */}
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.products?.map((product, index) => (
              <tr key={product._id} className="hover:bg-gray-50">
                <td className="p-3 border">{index + 1}</td> {/* Show 1,2,3... */}
                <td className="p-3 border">{product.name}</td>
                <td className="p-3 border">${product.price}</td>
                <td className="p-3 border space-x-2">
                  {/* Update Button */}
                  <Link
                    to={`/update-product/${product._id}`}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Update
                  </Link>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {data?.products?.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllProduct;
