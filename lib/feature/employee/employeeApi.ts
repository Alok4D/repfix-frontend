import { baseApi } from "@/lib/api/baseApi";

export type TEmployee = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  permissions: any;
  profilePicture: string;
  createdAt: string;
  updatedAt: string;
};

export const employeeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmployees: builder.query<{ data: TEmployee[]; meta: any }, void>({
      query: () => ({
        url: "/employees",
        method: "GET",
      }),
      providesTags: ["Employee"],
    }),
    getEmployeeById: builder.query<
      { data: TEmployee & { orders: any[]; activityLogs: any[] } },
      string
    >({
      query: (id) => ({
        url: `/employees/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Employee", id }],
    }),
    updateEmployee: builder.mutation<TEmployee, { id: string; payload: any }>({
      query: ({ id, payload }) => ({
        url: `/employees/${id}`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Employee", id },
        "Employee",
      ],
    }),
    deleteEmployee: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/employees/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Employee"],
    }),
    createEmployee: builder.mutation<
      TEmployee,
      Partial<TEmployee & { password?: string }>
    >({
      query: (body) => ({
        url: "/employees",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Employee"],
    }),
  }),
});

export const {
  useGetEmployeesQuery,
  useGetEmployeeByIdQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
} = employeeApi;
