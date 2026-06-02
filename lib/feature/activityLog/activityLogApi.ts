import baseApi from "@/lib/api/baseApi";
import {
  TAdminActivityLogResponse,
  TActivityLog,
} from "@/lib/types/adminActivityLog";

export type TActivityLogDetailResponse = {
  statusCode: number;
  success: boolean;
  message: string;
  data: TActivityLog;
};

type TGetAllActivityLogsParams = {
  page?: number;
  limit?: number;
  searchTerm?: string;
  module?: string;
  action?: string;
  sortBy?: string;
  sortOrder?: string;
  entityId?: string;
  entityType?: string;
};

export const activityLogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllActivityLogs: builder.query<
      TAdminActivityLogResponse,
      TGetAllActivityLogsParams
    >({
      query: (params) => {
        // Only include params that have values
        const filteredParams: Record<string, string | number | undefined> = {};
        if (params) {
          Object.entries(params).forEach(([key, value]) => {
            if (
              value !== undefined &&
              value !== null &&
              value !== "" &&
              value !== "all"
            ) {
              filteredParams[key] = value;
            }
          });
        }

        return {
          url: "/activity-logs",
          method: "GET",
          params: filteredParams,
        };
      },
      providesTags: ["ActivityLog"],
    }),
    getActivityLogById: builder.query<TActivityLogDetailResponse, string>({
      query: (id) => ({
        url: `/activity-logs/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "ActivityLog", id }],
    }),
  }),
  overrideExisting: true,
});

export const { useGetAllActivityLogsQuery, useGetActivityLogByIdQuery } =
  activityLogApi;
