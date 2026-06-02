import baseApi from "@/lib/api/baseApi";

export type TNotification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "REPUTATION" | "PAYMENT" | string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
};

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyNotifications: builder.query<TNotification[], void>({
      query: () => ({
        url: "/notifications/my-notifications",
        method: "GET",
      }),
      transformResponse: (response: { success: boolean; data: TNotification[] }) => response.data,
      providesTags: ["Notification"],
    }),
    markAsRead: builder.mutation<void, string>({
      query: (id) => ({
        url: `/notifications/mark-as-read/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
    markAllAsRead: builder.mutation<{ count: number }, void>({
      query: () => ({
        url: "/notifications/mark-all-read",
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const { 
  useGetMyNotificationsQuery, 
  useMarkAsReadMutation, 
  useMarkAllAsReadMutation 
} = notificationApi;
