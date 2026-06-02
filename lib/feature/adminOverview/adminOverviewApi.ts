import baseApi from "@/lib/api/baseApi";
import {
  TAdminOverviewResponse,
  TServicePerformanceResponse,
} from "@/lib/types/adminOverview";

const adminOverviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminOverview: builder.query<TAdminOverviewResponse, void>({
      query: () => ({
        url: "/admin-overview/overview",
        method: "GET",
      }),
      providesTags: ["Admin"],
    }),
    getServicePerformance: builder.query<
      TServicePerformanceResponse,
      { page?: number; limit?: number } | void
    >({
      query: (params) => ({
        url: "/admin-overview/service-performance",
        method: "GET",
        params: params
          ? Object.fromEntries(
              Object.entries(params).filter(([_, v]) => v != null),
            )
          : undefined,
      }),
      providesTags: ["Admin"],
    }),
  }),
});

export const { useGetAdminOverviewQuery, useGetServicePerformanceQuery } =
  adminOverviewApi;
