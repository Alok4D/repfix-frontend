import baseApi from "@/lib/api/baseApi";
import { TAdminSingleUserResponse, TAdminUsersResponse } from "@/lib/types/adminUser";

export const adminUserApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminUsers: builder.query<TAdminUsersResponse, { page?: number; limit?: number; searchTerm?: string }>({
      query: ({ page = 1, limit = 10, searchTerm = "" }) => ({
        url: `/users?page=${page}&limit=${limit}&searchTerm=${searchTerm}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),
    getAdminSingleUser: builder.query<TAdminSingleUserResponse, string>({
      query: (userId) => ({
        url: `/users/${userId}`,
        method: "GET",
      }),
      providesTags: (result, error, userId) => [{ type: "User", id: userId }],
    }),
    deleteUser: builder.mutation<any, string>({
      query: (userId) => ({
        url: `/employees/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
  overrideExisting: true,
});

export const { useGetAdminUsersQuery, useGetAdminSingleUserQuery, useDeleteUserMutation } = adminUserApi;
