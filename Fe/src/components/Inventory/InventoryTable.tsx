import React from 'react';
import { Inventory, Product } from '../../types';
import TableRow from './TableRow';

type Props = {
  rows: (Inventory & Partial<Product>)[];
};

export default function InventoryTable({ rows }: Props) {
  return (
    <table className="inventory-table">
      <thead>
        <tr>
          <th>Ảnh</th>
          <th>Mã</th>
          <th>Tên</th>
          <th>Loại</th>
          <th>Số lượng</th>
          <th>Giá</th>
          <th>Khuyến mãi</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <TableRow key={r.inventory_id} row={r} />
        ))}
      </tbody>
    </table>
  );
}
