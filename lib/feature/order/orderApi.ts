import baseApi from "@/lib/api/baseApi";

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation<any, { workflowId: string }>({
      query: (payload) => ({
        url: "/orders",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Order"],
    }),
    getOrderById: builder.query<any, string>({
      query: (id) => ({
        url: `/orders/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Order", id }],
    }),
    getMyOrders: builder.query<any, any>({
      query: (params) => ({
        url: "/orders/my-orders",
        method: "GET",
        params,
      }),
      providesTags: ["Order"],
    }),
  }),
  overrideExisting: true,
});

export const { useCreateOrderMutation, useGetOrderByIdQuery, useGetMyOrdersQuery } = orderApi;
