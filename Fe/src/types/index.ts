export interface Coupon {
  coupon_id: string;
  coupon_name: string;
  discount_value: number;
  start_date: string;
  end_date: string;
}

export interface Product {
  product_id: string;
  name: string;
  type: string;
  price: number;
  image_url?: string | null;
  coupon_id?: string | null;
  coupon_name?: string | null;
}

export interface Inventory {
  inventory_id: number;
  product_id: string;
  quantity: number;
  last_update: string;
}
