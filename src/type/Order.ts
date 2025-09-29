import { OrderItem } from "./Schedule";

export type Order = {
  orderDate: string;
  orderCustomerName: string;
  orderCustomerPhone: string;
  orderCustomerAddr: string;
  orderCustomerRemark: string;
  depositPaid: boolean;
  orderDeposit: number;
  orderPayment: string;
  orderReceiptDocs: string;
  receiptDocsIssued: boolean;
  orderRemark: string;
  orderItems: OrderItem[];
  orderTotalAmount: number;
  orderIsDiscount: boolean;
  orderDiscountRatio: number;
  orderEngineerName: string;
};
