import React from 'react';
import { Inventory, Product } from '../../types';

type Props = {
  row: Inventory & Partial<Product>;
};

export default function TableRow({ row }: Props) {
  return (
    <tr>
      <td className="cell-image">
        {row.image_url ? <img src={row.image_url} alt={row.name} /> : <div className="img-placeholder">No</div>}
      </td>
      <td>{row.product_id}</td>
      <td>{row.name}</td>
      <td>{row.type}</td>
      <td>{row.quantity}</td>
      <td>{row.price?.toLocaleString ? row.price.toLocaleString() : row.price}</td>
      <td>{row.coupon_name ?? '-'}</td>
      <td>
        <button className="btn">Sửa</button>
        <button className="btn danger">Xóa</button>
      </td>
    </tr>
  );
}
