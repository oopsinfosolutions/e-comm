import React, { useEffect,  useState, } from 'react';



const OrderPage = () => {
  const [order, setOrder] = useState(null);
   
  useEffect(() => {
    const savedOrder = JSON.parse(localStorage.getItem('orderDetails'));
    setOrder(savedOrder);
   
  }, []);

  

  if (!order) {
    return (
      <div className="text-center mt-20 text-red-600">
        <h2>No order found. Please place an order first.</h2>
      </div>
    );
  }

  const { selectedItems, paymentMethod, totalPrice, tax, taxRate, grandTotal } = order;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow text-gray-800">
      <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Order Confirmed!</h1>
      <p className="mb-6">Thank you for your purchase. Your order has been placed successfully.</p>

      <div className="space-y-3">
        <p><strong>Product:</strong> {selectedItems?.name}</p>
        <p><strong>Payment Method:</strong> {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}</p>
        <p><strong>Total Price:</strong> ${totalPrice?.toFixed(2)}</p>
        <p><strong>Tax ({(taxRate * 100).toFixed(0)}%):</strong> ${tax?.toFixed(2)}</p>
        <p className="text-lg font-semibold">Grand Total: ${grandTotal?.toFixed(2)}</p>
        <p><strong>Estimated Delivery:</strong> {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={() => window.location.href = '/'}
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
        >
          🏠 Back to Home
        </button>
           <button
          //  onClick={handleDownload}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded" >
           Download Bill
        </button>
      </div>
    </div>
  );
};

export default OrderPage;







// import React, { useEffect, useRef, useState } from 'react';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// const OrderPage = () => {
//   const [order, setOrder] = useState(null);
//   const billRef = useRef(); // For PDF rendering

//   useEffect(() => {
//     const savedOrder = JSON.parse(localStorage.getItem('orderDetails'));
//     setOrder(savedOrder);
//   }, []);

//   const handleDownload = async () => {
//     const element = billRef.current;
//     const canvas = await html2canvas(element);
//     const imgData = canvas.toDataURL('image/png');

//     const pdf = new jsPDF('p', 'mm', 'a4');
//     const imgProps = pdf.getImageProperties(imgData);
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

//     pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
//     pdf.save('order-bill.pdf');
//   };

//   if (!order) {
//     return (
//       <div className="text-center mt-20 text-red-600">
//         <h2>No order found. Please place an order first.</h2>
//       </div>
//     );
//   }

//   const { selectedItems, paymentMethod, totalPrice, tax, taxRate, grandTotal } = order;
//   const items = Array.isArray(selectedItems) ? selectedItems : [selectedItems];

//   return (
//     <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow text-gray-800">
//       <div ref={billRef}>
//         <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Order Confirmed!</h1>
//         <p className="mb-6">Thank you for your purchase. Your order has been placed successfully.</p>

//         <div className="space-y-3">
//           <p className="font-semibold">🛍️ Products:</p>
//           <ul className="list-disc list-inside mb-4">
//             {items?.map((item, index) => (
//               <li key={index}>
//                 {item.name} {item.price ? ` - $${item.price.toFixed(2)}` : ''}
//               </li>
//             ))}
//           </ul>

//           <p><strong>Payment Method:</strong> {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}</p>
//           <p><strong>Total Price:</strong> ${totalPrice?.toFixed(2)}</p>
//           <p><strong>Tax ({(taxRate * 100).toFixed(0)}%):</strong> ${tax?.toFixed(2)}</p>
//           <p className="text-lg font-semibold">Grand Total: ${grandTotal?.toFixed(2)}</p>
//           <p><strong>Estimated Delivery:</strong> {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
//         </div>
//       </div>

//       <div className="mt-6 text-center space-x-4">
//         <button
//           onClick={() => window.location.href = '/'}
//           className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
//         >
//           🏠 Back to Home
//         </button>
//         <button
//           onClick={handleDownload}
//           className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
//         >
//           📄 Download Bill
//         </button>
//       </div>
//     </div>
//   );
// };

// export default OrderPage;
