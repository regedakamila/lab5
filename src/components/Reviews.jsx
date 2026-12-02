import { useState, useEffect } from 'react';

export default function Reviews() {
    const [comments, setComments] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/19/comments')
            .then(res => res.json())
            .then(data => setComments(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <section className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md my-6">
            <h2 className="text-2xl font-bold mb-4 dark:text-white">Відгуки попередніх роботодавців</h2>
            <div className="space-y-4">
                {comments.length === 0 && <p className="dark:text-white">Завантаження...</p>}
                {comments.map(comment => (
                    <div key={comment.id} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                        <h3 className="font-bold text-blue-700 dark:text-blue-400">{comment.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{comment.email}</p>
                        <p className="mt-2 dark:text-gray-200">{comment.body}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}