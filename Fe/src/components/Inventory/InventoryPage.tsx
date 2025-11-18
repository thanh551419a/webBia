import React, { useEffect, useState } from "react";
import { Inventory, Product } from "../../types";
//import { fetchInventory } from '../../services/api';
import InventorySingletone from "../../InventorySingletone/InventorySingletone";
import InventoryTable from "./InventoryTable";
let BASE_URL = "http://localhost:3000/api";
async function fetchInventory() {
  const response = await fetch(`${BASE_URL}/inventory`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch inventory data");
  }
  const data = await response.json();
  return data as (Inventory & Partial<Product>)[];
}
const handleCommit = async () => {
  const { edit, deletes } =
    InventorySingletone.getInstance().getPendingChanges();

  await fetch(`${BASE_URL}/updateData`, {
    // FIX URL
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ edit, deletes }), // FIX edit
  });

  InventorySingletone.getInstance().clearPendingChanges();
};
export default function InventoryPage() {
  const [rows, setRows] = useState<(Inventory & Partial<Product>)[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchInventory()
      .then((data) => {
        setRows(data);
        InventorySingletone.getInstance().setData(data); // FIX!
      })
      .catch((e: any) => setError(e.message || String(e)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="inventory-page">
      <div className="page-header">
        <h2>Kho hàng</h2>
        <div className="actions">
          <button className="btn primary">Thêm sản phẩm</button>
        </div>
      </div>

      {loading && <div>Đang tải...</div>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && <InventoryTable rows={rows} />}
    </div>
  );
}
