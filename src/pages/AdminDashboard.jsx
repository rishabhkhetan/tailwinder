// import React, { useEffect, useState } from "react";
// import SearchBar from "../components/SearchBar";
// import AdminOrderTable from "../components/AdminOrderTable.jsx";
// import { fetchOrders } from "../services/orders";
// import { useToast } from "../hooks/useToast";

// export default function AdminDashboard() {
//   const toast = useToast();

//   const [orders, setOrders] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     let mounted = true;

//     const loadOrders = async () => {
//       try {
//         const data = await fetchOrders();
//         if (!mounted) return;

//         setOrders(data);
//         setFiltered(data);
//       } catch (err) {
//         if (!mounted) return;
//         setError("Failed to load orders");
//         toast.error("Failed to load orders");
//       } finally {
//         if (!mounted) return;
//         setLoading(false);
//       }
//     };

//     loadOrders();

//     return () => {
//       mounted = false;
//     };
//   }, [toast]);

//   function onSearch(query) {
//     if (!query) return setFiltered(orders);

//     const q = query.toLowerCase();
//     setFiltered(
//       orders.filter(
//         (o) =>
//           o.id.toLowerCase().includes(q) ||
//           (o.buyerName && o.buyerName.toLowerCase().includes(q)) ||
//           (o.status && o.status.toLowerCase().includes(q))
//       )
//     );
//   }

//   function updateOrderLocally(updatedOrder) {
//     setOrders((prev) =>
//       prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
//     );
//     setFiltered((prev) =>
//       prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
//     );
//   }

//   return (
//     <div className="min-h-screen p-6" style={{ background: "#F8F4EC" }}>
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <header className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-semibold" style={{ color: "#FF8FB7" }}>
//             Admin Dashboard — Orders
//           </h2>
//         </header>

//         {/* Search Bar */}
//         <SearchBar onSearch={onSearch} />

//         {/* Content */}
//         {loading ? (
//           <div className="mt-6">Loading orders...</div>
//         ) : error ? (
//           <div className="mt-6 text-red-600">{error}</div>
//         ) : (
//           <AdminOrderTable orders={filtered} onUpdate={updateOrderLocally} />
//         )}
//       </div>
//     </div>
//   );
// }



// import React, { useEffect, useState } from "react";
// import SearchBar from "../components/SearchBar.jsx";
// import AdminOrderTable from "../components/AdminOrderTable.jsx";
// import { fetchOrders } from "../services/orders.js";
// import { useToast } from "../hooks/useToast.jsx";

// export default function AdminDashboard() {
//   const toast = useToast();
//   const [orders, setOrders] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     let mounted = true;

//     const loadOrders = async () => {
//       try {
//         const data = await fetchOrders();
//         if (!mounted) return;
//         setOrders(data);
//         setFiltered(data);
//       } catch (err) {
//         if (!mounted) return;
//         setError("Failed to load orders");
//         toast.error("Failed to load orders");
//       } finally {
//         if (!mounted) return;
//         setLoading(false);
//       }
//     };

//     loadOrders();
//     return () => (mounted = false);
//   }, [toast]);

//   function onSearch(query) {
//     if (!query) return setFiltered(orders);
//     const q = query.toLowerCase();
//     setFiltered(
//       orders.filter(
//         (o) =>
//           o.id.toLowerCase().includes(q) ||
//           (o.buyerName && o.buyerName.toLowerCase().includes(q)) ||
//           (o.status && o.status.toLowerCase().includes(q))
//       )
//     );
//   }

//   function updateOrderLocally(updatedOrder) {
//     setOrders((prev) =>
//       prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
//     );
//     setFiltered((prev) =>
//       prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
//     );
//   }

//   return (
//     <div className="min-h-screen p-6" style={{ background: "#F8F4EC" }}>
//       <div className="max-w-6xl mx-auto">
//         <header className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-semibold" style={{ color: "#FF8FB7" }}>
//             Admin Dashboard — Orders
//           </h2>
//         </header>

//         <SearchBar onSearch={onSearch} />

//         {loading ? (
//           <div className="mt-6">Loading orders...</div>
//         ) : error ? (
//           <div className="mt-6 text-red-600">{error}</div>
//         ) : (
//           <AdminOrderTable orders={filtered} onUpdate={updateOrderLocally} />
//         )}
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar.jsx";
import AdminOrderTable from "../components/AdminOrderTable.jsx";
import { fetchOrders } from "../services/orders.js";
import { useToast } from "../hooks/useToast.jsx";

export default function AdminDashboard() {
  const toast = useToast();
  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const loadOrders = async () => {
      try {
        const data = await fetchOrders();
        if (!mounted) return;
        setOrders(data);
        setFiltered(data);
      } catch (err) {
        if (!mounted) return;
        setError("Failed to load orders");
        toast.error("Failed to load orders");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    loadOrders();
    return () => (mounted = false);
  }, [toast]);

  function onSearch(query) {
    if (!query) return setFiltered(orders);
    const q = query.toLowerCase();
    setFiltered(
      orders.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          (o.buyerName && o.buyerName.toLowerCase().includes(q)) ||
          (o.status && o.status.toLowerCase().includes(q))
      )
    );
  }

  function updateOrderLocally(updatedOrder) {
    setOrders((prev) =>
      prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
    );
    setFiltered((prev) =>
      prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
    );
  }

  return (
    <div className="min-h-screen p-6" style={{ background: "#F8F4EC" }}>
      <div className="max-w-6xl mx-auto bg-white rounded shadow p-6">
        <header className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold" style={{ color: "#FF8FB7" }}>
            Admin Dashboard — Orders
          </h2>
        </header>

        <SearchBar onSearch={onSearch} />

        {loading ? (
          <div className="mt-6 text-center text-gray-600">Loading orders...</div>
        ) : error ? (
          <div className="mt-6 text-center text-red-600">{error}</div>
        ) : (
          <div className="overflow-x-auto mt-4">
            <AdminOrderTable orders={filtered} onUpdate={updateOrderLocally} />
          </div>
        )}
      </div>
    </div>
  );
}
