// import React, { useState } from 'react'


// export default function SearchBar({ onSearch }) {
// const [q, setQ] = useState('')


// function handleChange(e) {
// setQ(e.target.value)
// onSearch(e.target.value)
// }

// return (
// <div className="mb-4">
// <input
// value={q}
// onChange={handleChange}
// placeholder="Search orders by ID, buyer, status..."
// className="w-full p-3 rounded-lg shadow-sm border focus:outline-none"
// style={{ borderColor: '#FF8FB7', background: 'white' }}
// />
// </div>
// )
// }


import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleChange(e) {
    const val = e.target.value;
    setQuery(val);
    onSearch(val);
  }

  return (
    <input
      type="text"
      value={query}
      onChange={handleChange}
      placeholder="Search orders..."
      className="w-full mb-4 px-4 py-2 rounded border border-gray-300 focus:outline-none"
    />
  );
}
