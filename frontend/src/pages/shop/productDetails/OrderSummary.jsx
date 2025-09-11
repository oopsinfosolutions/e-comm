
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const OrderSummary = () => {
  const { selectedItems, tax, taxRate, totalPrice, grandTotal } = useSelector(
    (store) => store.cart
  );

  const [paymentMethod, setPaymentMethod] = useState('cod'); // default: Cash on Delivery
  const navigate = useNavigate();

  const handleOrder = () => {
    // Save order details to localStorage for persistence
    localStorage.setItem('orderDetails', JSON.stringify({
      selectedItems,
      paymentMethod,
      totalPrice,
      tax,
      taxRate,
      grandTotal
    }));

    alert(`Order placed successfully with ${paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}!`);
    navigate('/OrderPage'); // ✅ Redirect to OrderPage
  };

  return (
    <div className="bg-pink-100 mt-10 rounded text-base shadow-md">
      <div className="px-6 py-4 space-y-5">
        <h2 className="text-2xl text-text-dark font-semibold">Order Summary</h2>

        <div className="space-y-2">
          <p className="text-gray-700">
            🛒 <span className="font-medium">Selected Item:</span> {selectedItems?.name || 'None'}
          </p>
          <p className="text-gray-700">
            💵 <span className="font-medium">Total Price:</span> ${totalPrice?.toFixed(2)}
          </p>
          <p className="text-gray-700">
            🧾 <span className="font-medium">Tax ({(taxRate * 100).toFixed(0)}%):</span> ${tax?.toFixed(2)}
          </p>
          <hr className="border-t border-gray-300" />
          <p className="text-lg font-semibold text-text-dark">
            🔢 Grand Total: ${grandTotal?.toFixed(2)}
          </p>
        </div>

        {/* Payment Method Section */}
        <div className="mt-6 space-y-3">
          <h3 className="text-lg font-medium text-text-dark">Choose Payment Method:</h3>

          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>Cash on Delivery</span>
            </label>

            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>Credit/Debit Card</span>
            </label>
          </div>

          <button
            onClick={handleOrder}
            className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
          >
            {paymentMethod === 'cod' ? 'Place Order' : 'Proceed to Payment'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;