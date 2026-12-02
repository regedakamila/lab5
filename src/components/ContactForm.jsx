import { useState, useEffect } from 'react';

export default function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 60000);
        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl w-11/12 max-w-md relative">
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 font-bold text-gray-500 hover:text-red-500"
                >✕</button>
                <h3 className="text-xl font-bold mb-4 dark:text-white">Зворотний зв'язок</h3>
                <form action="https://formspree.io/f/xdeggyeb" method="POST" className="flex flex-col gap-3">
                    <input type="text" name="name" placeholder="Ім'я" required className="border p-2 rounded dark:bg-slate-700 dark:text-white dark:border-gray-600" />
                    <input type="email" name="email" placeholder="Email" required className="border p-2 rounded dark:bg-slate-700 dark:text-white dark:border-gray-600" />
                    <input type="tel" name="phone" placeholder="Номер телефону" required className="border p-2 rounded dark:bg-slate-700 dark:text-white dark:border-gray-600" />
                    <textarea name="message" rows="4" placeholder="Ваше повідомлення..." required className="border p-2 rounded dark:bg-slate-700 dark:text-white dark:border-gray-600"></textarea>
                    <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Надіслати</button>
                </form>
            </div>
        </div>
    );
}