import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Use environment variable in production, fallback to proxy in development
const getBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL
  }
  // In development, use proxy
  if (import.meta.env.DEV) {
    return '/api'
  }
  // Fallback for production if env var not set
  return 'https://goswami-backend.onrender.com/api'
}

const baseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  prepareHeaders: (headers, { getState }) => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }
    return headers
  },
})

export const apiSlice = createApi({
  baseQuery,
  tagTypes: ['Package', 'Booking'],
  endpoints: (builder) => ({
    // Packages
    getPackages: builder.query({
      query: () => '/packages',
      providesTags: ['Package'],
    }),
    getPackage: builder.query({
      query: (id) => `/packages/${id}`,
      providesTags: (result, error, id) => [{ type: 'Package', id }],
    }),
    
    // Bookings
    createBooking: builder.mutation({
      query: (bookingData) => ({
        url: '/bookings',
        method: 'POST',
        body: bookingData,
      }),
      invalidatesTags: ['Booking'],
    }),
    
    // Admin
    adminLogin: builder.mutation({
      query: (credentials) => ({
        url: '/admin/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    getBookings: builder.query({
      query: () => '/admin/bookings',
      providesTags: ['Booking'],
    }),
  }),
})

export const {
  useGetPackagesQuery,
  useGetPackageQuery,
  useCreateBookingMutation,
  useAdminLoginMutation,
  useGetBookingsQuery,
} = apiSlice

