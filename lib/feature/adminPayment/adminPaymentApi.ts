import baseApi from "@/lib/api/baseApi";
import { TAdminPaymentResponse } from "@/lib/types/adminPayment";

export const adminPaymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllPayments: builder.query<TAdminPaymentResponse, { page?: number; limit?: number; searchTerm?: string; name?: string }>({
      query: (params) => ({
        url: "/payments",
        method: "GET",
        params: params,
      }),
      providesTags: ["Payment"],
    }),
  }),
  overrideExisting: true,
});

export const { useGetAllPaymentsQuery } = adminPaymentApi;
