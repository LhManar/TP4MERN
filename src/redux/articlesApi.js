import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const articlesApi = createApi({
  reducerPath: 'articlesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
  }),
  tagTypes: ['Articles'], // 1. Etiquette de cache associee a la collection
  endpoints: (builder) => ({
    getArticles: builder.query({
      query: () => '/articles',
      providesTags: ['Articles'] // 2. Met en cache la reponse sous le tag 'Articles'
    }),
    getArticleById: builder.query({
      query: (id) => `/articles/${id}`,
      providesTags: ['Articles']
    }),
    addArticle: builder.mutation({
      query: (body) => ({ url: '/articles', method: 'POST', body }),
      invalidatesTags: ['Articles'] // 3. Relance automatiquement GET /articles apres POST
    }),
    deleteArticle: builder.mutation({
      query: (id) => ({ url: `/articles/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Articles']
    })
  })
});

export const {
  useGetArticlesQuery,
  useGetArticleByIdQuery,
  useAddArticleMutation,
  useDeleteArticleMutation
} = articlesApi;

