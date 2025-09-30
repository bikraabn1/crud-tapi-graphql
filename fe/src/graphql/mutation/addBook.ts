import { gql } from "graphql-request";

export const ADD_BOOK = gql`
    mutation AddBook($title : String!, $author: String!) {
        addBook(title: $title, author: $author) {
            title
            author
        }
    }
`

export const UPDATE_BOOK = gql`
mutation UpdateBook($id : Int!, $title : String!, $author: String!) {
    updateBook(id: $id, title: $title, author: $author) {
        id
        title
        author
    }
}
`

export const DELETE_BOOK = gql`
    mutation DeleteBook($id : Int!){
        deleteBook(id: $id) {
            id
            title
            author
        }
    }
`