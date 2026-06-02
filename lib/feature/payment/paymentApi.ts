import baseApi from "@/lib/api/baseApi";
import { TSinglePaymentResponse } from "@/lib/types/adminPayment";

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createCheckoutSession: builder.mutation<any, { orderId: string }>({
      query: (payload) => ({
        url: "/payments/create-checkout-session",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Payment", "Order"],
    }),
    getMyPayments: builder.query<any, void>({
      query: () => ({
        url: "/payments/my-payments",
        method: "GET",
      }),
      providesTags: ["Payment"],
    }),
    getPaymentById: builder.query<TSinglePaymentResponse, string>({
      query: (id) => ({
        url: `/payments/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Payment", id }],
    }),
    refundPayment: builder.mutation<any, { paymentId: string; amount?: number }>({
      query: ({ paymentId, amount }) => ({
        url: `/payments/${paymentId}/refund`,
        method: "POST",
        body: amount ? { amount } : {},
      }),
      invalidatesTags: (result, error, { paymentId }) => [
        { type: "Payment", id: paymentId },
        "Payment",
      ],
    }),
  }),
  overrideExisting: true,
});

export const { 
  useCreateCheckoutSessionMutation, 
  useGetMyPaymentsQuery,
  useGetPaymentByIdQuery,
  useLazyGetPaymentByIdQuery,
  useRefundPaymentMutation
} = paymentApi;
