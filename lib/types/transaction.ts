export interface TransactionData {
  id: string;
  status: "Completed" | "Pending" | "Failed";
  type: string;
  user: {
    name: string;
    email: string;
  };
  originalAmount: number;
  refundedAmount: number;
  refundableBalance: number;
  orderId: string;
  createdAt: string;
  paymentMethod: string;
  gatewayRef: string;
  description: string;
}
