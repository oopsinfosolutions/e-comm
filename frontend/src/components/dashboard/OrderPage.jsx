




// import React, { useEffect, useRef, useState } from 'react';
// import jsPDF from 'jspdf';
// import domtoimage from 'dom-to-image';

// const OrderPage = () => {
//   const [order, setOrder] = useState(null);
//   const billRef = useRef();

//   useEffect(() => {
//     const savedOrder = JSON.parse(localStorage.getItem('orderDetails'));
//     setOrder(savedOrder);
//   }, []);

//   const handleDownload = () => {
//     const element = billRef.current;

//     domtoimage.toPng(element)
//       .then((dataUrl) => {
//         const pdf = new jsPDF('p', 'mm', 'a4');
//         const imgProps = pdf.getImageProperties(dataUrl);
//         const pdfWidth = pdf.internal.pageSize.getWidth();
//         const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

//         pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
//         pdf.save('order-bill.pdf');
//       })
//       .catch((error) => {
//         console.error('Error generating PDF:', error);
//         alert('Sorry, failed to generate the PDF.');
//       });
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
//             {/* {items?.map((item, index) => (
//               <li key={index}>
//                 {item.name} {item.price ? ` - $${item.price.toFixed(2)}` : ''}
//               </li>
//             ))} */}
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



import React, { useEffect, useRef, useState } from 'react';
import jsPDF from 'jspdf';
import domtoimage from 'dom-to-image';

const OrderPage = () => {
  const [order, setOrder] = useState(null);
  const [user, setUser] = useState(null);
  const billRef = useRef();

  useEffect(() => {
    const savedOrder = JSON.parse(localStorage.getItem('orderDetails'));
    const savedUser = JSON.parse(localStorage.getItem('user')); // User

    setOrder(savedOrder);
    setUser(savedUser);
  }, []);

  const handleDownload = () => {
    const element = billRef.current;

    domtoimage.toPng(element)
      .then((dataUrl) => {
        const pdf = new jsPDF('p', 'mm', 'a3');
        const imgProps = pdf.getImageProperties(dataUrl);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('order-bill.pdf');
      })
      .catch((error) => {
        console.error('Error generating PDF:', error);
        alert('Sorry, failed to generate the PDF.');
      });
  };

  if (!order) {
    return (
      <div className="text-center mt-20 text-red-600">
        <h2>No order found. Please place an order first.</h2>
      </div>
    );
  }

  const { selectedItems, paymentMethod, totalPrice, tax, taxRate, grandTotal } = order;
  const items = Array.isArray(selectedItems)
    ? selectedItems.filter(item => item && typeof item === 'object') // filter
    : [selectedItems];

  return (
    <div className="max-w-xl mx-auto mt-10 p-6   bg-white rounded shadow text-gray-800 ">
      <div ref={billRef}>
        <h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Order Confirmed!</h1>
        <p className="mb-6">Thank you for your purchase. Your order has been placed successfully.</p>

        {/*  User Info */}
        {user && (
          <div className="mb-4">
            <p><strong>👤 Customer Name:</strong> {user.username}</p>
            <p><strong>📧 Email:</strong> {user.email}</p>
          </div>
        )}

        <div className="space-y-3">
          <p className="font-semibold">🛍️ Products:</p>
          <ul className="list-disc list-inside mb-4">
            {items.map((item, index) => (
              <li key={index}>
                {item.name} {item.price ? ` - $${item.price.toFixed(2)}` : ''}
              </li>
            )
            )}
          </ul>
          <p><strong>Payment Method:</strong> {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}</p>
          <p><strong>Total Price:</strong> ${totalPrice?.toFixed(2)}</p>
          <p><strong>Tax ({(taxRate * 100).toFixed(0)}%):</strong> ${tax?.toFixed(2)}</p>
          <p className="text-lg font-semibold">Grand Total: ${grandTotal?.toFixed(2)}</p>
          <p><strong>Estimated Delivery:</strong> {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="mt-6 text-center space-x-4">
        <button
          onClick={() => window.location.href = '/'}
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
        >
          🏠 Back to Home
        </button>
        <button
          onClick={handleDownload}
          className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
        >
          📄 Download Bill
        </button>
      </div>
    </div>
  );
};

export default OrderPage;
