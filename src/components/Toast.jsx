// /* eslint-disable react-refresh/only-export-components */

// import React, { createContext, useContext, useState, useCallback } from "react";

// const ToastContext = createContext(null);

// export function useToast() {
//   const ctx = useContext(ToastContext);
//   if (!ctx) throw new Error("useToast must be used inside <ToastProvider />");
//   return ctx;
// }

// export function ToastProvider({ children }) {
//   const [toasts, setToasts] = useState([]);

//   const add = useCallback((type, message) => {
//     const id = Date.now().toString();
//     setToasts((t) => [...t, { id, type, message }]);

//     setTimeout(
//       () => setToasts((t) => t.filter((x) => x.id !== id)),
//       4000
//     );
//   }, []);

//   const api = {
//     success: (msg) => add("success", msg),
//     error: (msg) => add("error", msg),
//   };

//   return (
//     <ToastContext.Provider value={api}>
//       {children}

//       {/* Toast UI */}
//       <div className="fixed bottom-6 right-6 space-y-2 z-50">
//         {toasts.map((t) => (
//           <div
//             key={t.id}
//             className={`px-4 py-2 rounded shadow-md ${
//               t.type === "success"
//                 ? "bg-green-500 text-white"
//                 : "bg-red-500 text-white"
//             }`}
//           >
//             {t.message}
//           </div>
//         ))}
//       </div>
//     </ToastContext.Provider>
//   );
// }

// src/components/Toast.jsx
// import React, { createContext, useState, useCallback } from "react";

// export const ToastContext = createContext(null);

// export function ToastProvider({ children }) {
//   const [toasts, setToasts] = useState([]);

//   const add = useCallback((type, message) => {
//     const id = Date.now().toString();
//     setToasts((t) => [...t, { id, type, message }]);
//     setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
//   }, []);

//   const api = {
//     success: (msg) => add("success", msg),
//     error: (msg) => add("error", msg),
//   };

//   return (
//     <ToastContext.Provider value={api}>
//       {children}
//       <div className="fixed bottom-6 right-6 space-y-2 z-50">
//         {toasts.map((t) => (
//           <div
//             key={t.id}
//             className={`px-4 py-2 rounded shadow-md ${
//               t.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
//             }`}
//           >
//             {t.message}
//           </div>
//         ))}
//       </div>
//     </ToastContext.Provider>
//   );
// }



import React, { createContext, useState, useCallback } from "react";

export const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((type, message) => {
    const id = Date.now().toString();
    setToasts((t) => [...t, { id, type, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);

  const api = {
    success: (msg) => add("success", msg),
    error: (msg) => add("error", msg),
  };

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed bottom-6 right-6 space-y-2 z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-2 rounded shadow-md ${
              t.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
