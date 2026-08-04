import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Booking {
  id: string;
  propertyId: string;
  guestName: string;
  checkIn: string; // ISO date string (YYYY-MM-DD)
  checkOut: string; // ISO date string (YYYY-MM-DD)
  status: "Confirmed" | "Pending" | "Cancelled";
  totalPrice: number;
}

interface BookingsState {
  bookings: Booking[];
  setBookings: (bookings: Booking[]) => void;
  addBooking: (booking: Booking) => void;
  updateBooking: (id: string, booking: Partial<Booking>) => void;
  deleteBooking: (id: string) => void;
}

export const useBookingsStore = create<BookingsState>()(
  persist(
    (set) => ({
      bookings: [],
      setBookings: (bookings) => set({ bookings }),
      addBooking: (booking) => set((state) => ({ bookings: [...state.bookings, booking] })),
      updateBooking: (id, updatedBooking) => 
        set((state) => ({
          bookings: state.bookings.map((b) => (b.id === id ? { ...b, ...updatedBooking } : b)),
        })),
      deleteBooking: (id) => 
        set((state) => ({
          bookings: state.bookings.filter((b) => b.id !== id),
        })),
    }),
    {
      name: "bellvie-bookings-storage",
    }
  )
);
