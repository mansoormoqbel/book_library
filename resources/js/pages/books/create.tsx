import { useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<{
        title: string;
        author: string;
        year: string;
        cover: File | null;   // ← لاحظ File | null هنا
    }>({
        title: '',
        author: '',
        year: '',
        cover: null,
    });


    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/books', {
            forceFormData: true,     //  لرفع الصور
        });
    };

    return (
        <div className="p-4 max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-4">Add New Book</h1>

            <form onSubmit={submit} className="space-y-4">

                {/* Title */}
                <div>
                    <label className="block font-medium">Title</label>
                    <input
                        type="text"
                        className="border p-2 w-full"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                    />
                    {errors.title && <p className="text-red-500">{errors.title}</p>}
                </div>

                {/* Author */}
                <div>
                    <label className="block font-medium">Author</label>
                    <input
                        type="text"
                        className="border p-2 w-full"
                        value={data.author}
                        onChange={e => setData('author', e.target.value)}
                    />
                </div>

                {/* Year */}
                <div>
                    <label className="block font-medium">Year</label>
                    <input
                        type="number"
                        className="border p-2 w-full"
                        value={data.year}
                        onChange={e => setData('year', e.target.value)}
                    />
                </div>

                {/* Cover Image */}
                <div>
                    <label className="block font-medium">Cover Image</label>
                    <input
                        type="file"
                        className="border p-2 w-full"
                        accept="image/*"
                        onChange={e => setData('cover', e.target.files?.[0] ?? null)}
                    />
                    {errors.cover && <p className="text-red-500">{errors.cover}</p>}
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Save
                </button>
            </form>
        </div>
    );
}
