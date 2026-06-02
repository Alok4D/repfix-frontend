import baseApi from "@/lib/api/baseApi";

export type TMessage = {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: string;
  sender: {
    id: string;
    name: string;
    profilePicture?: string;
  };
};

export type TConversation = {
  id: string;
  participantIds: string[];
  orderId?: string;
  order?: {
    id: string;
    orderId: string;
    serviceName: string;
    status: string;
  };
  otherParticipant?: {
    id: string;
    name: string;
    profilePicture?: string;
    email?: string;
  };
  lastMessage?: string;
  updatedAt: string;
};

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getConversations: builder.query<{ success: boolean; data: TConversation[] }, void>({
      query: () => ({
        url: "/chats/conversations",
        method: "GET",
      }),
      providesTags: ["Chat"],
    }),
    getConversationByOrderId: builder.query<{ success: boolean; data: TConversation | null }, string>({
      query: (orderId) => ({
        url: `/chats/conversations/${orderId}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Chat", id }],
    }),
    getChatMessages: builder.query<{ success: boolean; data: TMessage[] }, string>({
      query: (conversationId) => ({
        url: `/chats/conversations/${conversationId}/messages`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Chat", id }],
    }),
  }),
});

export const { 
  useGetConversationsQuery, 
  useGetChatMessagesQuery,
  useGetConversationByOrderIdQuery
} = chatApi;
