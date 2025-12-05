// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { ToastProvider } from "./components/Toast";

// import LoginPage from "./pages/LoginPage";
// import AdminDashboard from "./pages/AdminDashboard";

// function App() {
//   return (
//     <ToastProvider>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<LoginPage />} />
//           <Route path="/admin" element={<AdminDashboard />} />
//         </Routes>
//       </BrowserRouter>
//     </ToastProvider>
//   );
// }

// export default App;

import React, { useState } from "react";
import LoginPage from "./pages/LoginPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return loggedIn ? (
    <AdminDashboard />
  ) : (
    <LoginPage onLogin={() => setLoggedIn(true)} />
  );
}

