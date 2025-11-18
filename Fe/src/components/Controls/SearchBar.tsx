import React from 'react';

export default function SearchBar() {
  return (
    <div className="search-bar">
      <input placeholder="Tìm theo tên hoặc mã..." />
      <button className="btn">Tìm</button>
    </div>
  );
}
