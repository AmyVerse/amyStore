export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  productColorId: number;
  productColorSizeId: number;
  quantity: number;
  price: number;
  colorNameSnapshot?: string;
  sizeSnapshot?: string;
}

export interface Order {
  id: number;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  shippingAddress: any;
  placedAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface OrderDetailsPageProps {
  params: {
    orderId: string;
  };
}
