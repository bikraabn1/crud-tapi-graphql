import { create } from "zustand"
import type { Book } from "../types/book"

interface BookState {
    books : Book[],
    addBook : (book : Book) => void,
    deleteBook : (title : string) => void,
    editBook : (title : string, book : Book) => void
}

export const useBookStore = create<BookState>((set) => ({
    books: [],
    addBook: (book) => set((state) => ({books : [...state.books, book]})),
    deleteBook : (title) => set((state) => ({books : state?.books?.filter((item) => item.title !== title)})),
    editBook : (title, book) => set((state) => ({
        books: state.books.map((item) => item.title === title ? book : item )
    }))
}))