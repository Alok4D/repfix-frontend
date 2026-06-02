import baseApi from "@/lib/api/baseApi";
import { TAdminOrdersResponse } from "@/lib/types/adminOrders";
import { TAdminSingleOrderResponse } from "@/lib/types/adminSingleOrder";

export const adminOrderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllOrders: builder.query<TAdminOrdersResponse, { 
      page?: number; 
      limit?: number; 
      searchTerm?: string; 
      status?: string;
      paymentStatus?: string;
    }>({
      query: (params) => ({
        url: "/orders",
        method: "GET",
        params: params,
      }),
      providesTags: ["Order"],
    }),
    getOrderById: builder.query<TAdminSingleOrderResponse, string>({
      query: (id) => ({
        url: `/orders/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Order", id }],
    }),
    updateOrder: builder.mutation<any, { id: string, body: any }>({
      query: ({ id, body }) => ({
        url: `/orders/${id}`,
        method: "PATCH",
        body: body,
      }),
      invalidatesTags: (result, error, { id }) => ["Order", { type: "Order", id }],
    }),
  }),
  overrideExisting: true,
});

export const { useGetAllOrdersQuery, useGetOrderByIdQuery, useUpdateOrderMutation } = adminOrderApi;
