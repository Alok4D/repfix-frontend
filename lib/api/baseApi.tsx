import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://206.162.244.134:8321/api/v1",
  prepareHeaders: (headers) => {
    const skipAuth = headers.get("x-skip-auth") === "true";
    if (skipAuth) {
      headers.delete("x-skip-auth");
      headers.delete("authorization");
      return headers;
    }

    const token = typeof window !== 'undefined' ? localStorage.getItem("accessToken") : null;
    if (token) {
      headers.set("authorization", `${token}`);
    }
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery,
  tagTypes: ["User", "Admin", "Blog", "ReputationWorkflow", "Order", "Payment", "ActivityLog", "Notification", "Employee", "Chat", "Review", "Contact"],
  endpoints: () => ({}),
});

export default baseApi;
