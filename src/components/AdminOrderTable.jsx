// import React, { useState } from 'react'
// import { patchOrderStatus } from '../services/orders'
// import { useToast } from './Toast'


// export default function AdminOrderTable({ orders, onUpdate }) {
// const toast = useToast()
// const [processingId, setProcessingId] = useState(null)


// async function handleAction(orderId, action) {
// // optimistic UI: set processing state
// setProcessingId(orderId)
// try {
// const updated = await patchOrderStatus(orderId, action === 'accept' ? 'ACCEPTED' : 'REJECTED')
// onUpdate(updated)
// toast.success(`Order ${action === 'accept' ? 'accepted' : 'rejected'}`)
// } catch (err) {
// console.error(err)
// toast.error(err?.message || 'Failed to update order')
// } finally {
// setProcessingId(null)
// }
// }

// return (
// <div className="overflow-x-auto bg-white rounded-lg shadow mt-4">
// <table className="min-w-full table-auto">
// <thead>
// <tr className="text-left bg-gray-100">
// <th className="p-4">Order ID</th>
// <th className="p-4">Buyer</th>
// <th className="p-4">Total</th>
// <th className="p-4">Status</th>
// <th className="p-4">Created At</th>
// <th className="p-4">Actions</th>
// </tr>
// </thead>
// <tbody>
// {orders.length === 0 && (
// <tr>
// <td colSpan={6} className="p-6 text-center text-gray-500">
// No orders found
// </td>
// </tr>
// )}

// {orders.map((o) => (
// <tr key={o.id} className="border-t">
// <td className="p-4 font-mono text-sm">{o.id}</td>
// <td className="p-4">{o.buyerName}</td>
// <td className="p-4">₹{o.totalAmount.toFixed(2)}</td>
// <td className="p-4">
// <span className={`px-3 py-1 rounded-full text-sm font-medium ${
// o.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : o.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
// }`}>
// {o.status}
// </span>
// </td>
// <td className="p-4">{new Date(o.createdAt).toLocaleString()}</td>
// <td className="p-4">
// <div className="flex gap-2">
// <button
// disabled={o.status !== 'PENDING' || processingId === o.id}
// onClick={() => handleAction(o.id, 'accept')}
// className="px-3 py-2 rounded-md text-white font-medium"
// style={{ background: 'green', opacity: o.status !== 'PENDING' ? 0.6 : 1 }}
// >
// {processingId === o.id ? 'Processing...' : 'Accept'}
// </button>
// <button
// disabled={o.status !== 'PENDING' || processingId === o.id}
// onClick={() => handleAction(o.id, 'reject')}
// className="px-3 py-2 rounded-md text-white font-medium"
// style={{ background: 'red', opacity: o.status !== 'PENDING' ? 0.6 : 1 }}
// >
// {processingId === o.id ? 'Processing...' : 'Reject'}
// </button>
// </div>
// </td>
// </tr>
// ))}
// </tbody>
// </table>
// </div>
// )
// }


// import React from "react";

// export default function AdminOrderTable({ orders, onUpdate }) {
//   function handleAccept(order) {
//     onUpdate({ ...order, status: "ACCEPTED" });
//   }

//   function handleReject(order) {
//     onUpdate({ ...order, status: "REJECTED" });
//   }

//   return (
//     <table className="min-w-full bg-white rounded shadow overflow-hidden">
//       <thead className="bg-pink-200">
//         <tr>
//           <th className="px-4 py-2">Order ID</th>
//           <th className="px-4 py-2">Buyer Name</th>
//           <th className="px-4 py-2">Status</th>
//           <th className="px-4 py-2">Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {orders.map((o) => (
//           <tr key={o.id} className="border-b">
//             <td className="px-4 py-2">{o.id}</td>
//             <td className="px-4 py-2">{o.buyerName}</td>
//             <td className="px-4 py-2">{o.status}</td>
//             <td className="px-4 py-2 space-x-2">
//               <button
//                 onClick={() => handleAccept(o)}
//                 className="px-3 py-1 rounded bg-green-500 text-white"
//               >
//                 Accept
//               </button>
//               <button
//                 onClick={() => handleReject(o)}
//                 className="px-3 py-1 rounded bg-red-500 text-white"
//               >
//                 Reject
//               </button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

// import React from "react";

// export default function AdminOrderTable({ orders, onUpdate }) {
//   function handleAccept(order) {
//     onUpdate({ ...order, status: "ACCEPTED" });
//   }

//   function handleReject(order) {
//     onUpdate({ ...order, status: "REJECTED" });
//   }

//   return (
//     <table className="min-w-full border border-gray-200 rounded">
//       <thead className="bg-pink-100">
//         <tr>
//           <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Order ID</th>
//           <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Buyer Name</th>
//           <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
//           <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {orders.map((o) => (
//           <tr key={o.id} className="border-t hover:bg-gray-50">
//             <td className="px-6 py-3">{o.id}</td>
//             <td className="px-6 py-3">{o.buyerName}</td>
//             <td className="px-6 py-3">{o.status}</td>
//             <td className="px-6 py-3 flex space-x-2">
//               <button
//                 onClick={() => handleAccept(o)}
//                 className="px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600"
//               >
//                 Accept
//               </button>
//               <button
//                 onClick={() => handleReject(o)}
//                 className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
//               >
//                 Reject
//               </button>
//             </td>
//           </tr>
//         ))}
//         {orders.length === 0 && (
//           <tr>
//             <td colSpan="4" className="text-center py-4 text-gray-500">
//               No orders found.
//             </td>
//           </tr>
//         )}
//       </tbody>
//     </table>
//   );
// }

import React from "react";

export default function AdminOrderTable({ orders, onUpdate }) {

  function handleAccept(order) {
    onUpdate({ ...order, status: "ACCEPTED" });
  }

  function handleReject(order) {
    onUpdate({ ...order, status: "REJECTED" });
  }

  return (
    <table className="min-w-full border border-gray-200 rounded">
      <thead className="bg-pink-100">
        <tr>
          <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Order ID</th>
          <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Buyer Name</th>
          <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
          <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
        </tr>
      </thead>

      <tbody>
        {orders.map((o) => (
          <tr key={o.id} className="border-t hover:bg-gray-50">
            <td className="px-6 py-3">{o.id}</td>
            <td className="px-6 py-3">{o.buyerName}</td>

            <td className="px-6 py-3">{o.status}</td>

            <td className="px-6 py-3 flex space-x-2">
              {o.status === "CONFIRMED" ? (
                <span className="px-3 py-1 rounded bg-gray-200 text-gray-600">
                  CONFIRMED
                </span>
              ) : (
                <>
                  <button
                    onClick={() => handleAccept(o)}
                    className="px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleReject(o)}
                    className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
                  >
                    Reject
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}

        {orders.length === 0 && (
          <tr>
            <td colSpan="4" className="text-center py-4 text-gray-500">
              No orders found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
