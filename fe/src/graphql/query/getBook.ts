import { gql } from "graphql-request";

export const GET_BOOKS = gql`
    query Books {
        books {
            id
            title
            author
        }
    }
`