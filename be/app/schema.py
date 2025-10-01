import strawberry
from strawberry.fastapi import GraphQLRouter
from typing import List, Optional

@strawberry.type
class Book: 
    id: int
    title : str
    author : str

books_db = [
    Book(id=1,title="The Hobbit", author="J.R.R. Tolkien"),
    Book(id=2,title="Lord of the Rings", author="J.R.R. Tolkien"),
    Book(id=3,title="The Witcher", author="Andrzej Sapkowski"),
]

@strawberry.type
class Query: 
    @strawberry.field
    def books(self)-> List[Book]:
        return books_db

    @strawberry.field
    def book(self, id: int) -> Optional[Book]:
        for book in books_db:
            if book.id == id:
                return book
        return None

@strawberry.type
class Mutation:
    @strawberry.mutation
    def add_book(self, title : str, author: str) -> Book:
        new_book = Book(id=len(books_db) + 1, title=title, author=author)
        books_db.append(new_book)
        return new_book
    
    @strawberry.mutation
    def delete_book(self, id: int) -> Book:
        index = 0
        for book in books_db:
            if(book.id == id):
                books_db.pop(index)
                break
            index = index + 1
        return book

    @strawberry.mutation
    def update_book(self, id : int, title: str, author: str) -> Book:
        index = 0
        for book in books_db:
            if(book.id == id):
                book.title = title
                book.author = author
                break
            index = index + 1
        return book

schema = strawberry.Schema(query=Query, mutation=Mutation)
graphql_app = GraphQLRouter(schema)
