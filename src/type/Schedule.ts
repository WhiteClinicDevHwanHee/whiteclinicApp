export type Schedule = {
  orderId: number;
  engineerId: number;
  customerId: number;
  orderDate: string;
  engineerName: string;
  customerName: string;
  customerAddr: string;
  customerPhone: string;
  orderItems: OrderItem[];
};

export type OrderItem = {
  category: string;
  product: string;
  count: number;
  model: string;
};
