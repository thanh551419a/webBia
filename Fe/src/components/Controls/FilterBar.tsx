import React from 'react';

export default function FilterBar() {
  return (
    <div className="filter-bar">
      <select>
        <option value="">-- Loại sản phẩm --</option>
      </select>
      <select>
        <option value="">-- Khuyến mãi --</option>
      </select>
    </div>
  );
}
