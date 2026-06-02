import baseApi from "@/lib/api/baseApi";
import { TDashboardResponse } from "@/lib/types/dashboard";

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardAnalytics: builder.query<TDashboardResponse, void>({
      query: () => ({
        url: "/dashboard",
        method: "GET",
      }),
      providesTags: ["Order", "Payment"], // Dashboard data depends on orders and payments
    }),
  }),
  overrideExisting: true,
});

export const { useGetDashboardAnalyticsQuery } = dashboardApi;
