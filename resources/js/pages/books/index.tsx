import { PageProps } from '@inertiajs/core'
import { Link } from '@inertiajs/react';
/* 'title', 'author', 'year', 'cover' */
interface Book {
    id: number
    title: string
    author: string
    year: number
    cover:string
}
export default function Index({ books }: { books: Book[] }){
    return(

        
        <>
        
        <div className="p-4">
            <h1 className="text-xl font-bold mb-4">Books List</h1>
            <Link
            href="/books/create"
            className="bg-green-600 text-white px-4 py-2 rounded"
        >
            Add Book
        </Link>

            {books.length === 0 ? (
                <p>No books found.</p>
            ) : (
                <ul className="space-y-2">
                    {books.map((book) => (
                        <li key={book.id} className="border p-3 rounded">
                            <p><strong>Title:</strong> {book.title}</p>
                            <p><strong>Author:</strong> {book.author}</p>
                            <p><strong>Year:</strong> {book.year}</p>
                            <p>
                            <img 
                                src='/asset/storage/covers/{book.cover}'   
                                alt="My Photo" 
                                className="w-48 h-auto rounded-md"
                            /></p>

                        </li>
                    ))}
                </ul>
            )}
        </div>
        </>
    )
}