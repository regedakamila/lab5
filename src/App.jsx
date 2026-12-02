import { useState, useEffect } from 'react';
import Header from './components/Header';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

export default function App() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 7 || hour >= 21) {
            setTheme('dark');
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const toggleTheme = () => {
        if (theme === 'light') {
            setTheme('dark');
            document.documentElement.classList.add('dark');
        } else {
            setTheme('light');
            document.documentElement.classList.remove('dark');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-slate-900 transition-colors duration-300">
            {/* Кнопка зміни теми */}
            <div className="flex justify-end p-4 max-w-4xl mx-auto">
                <button
                    onClick={toggleTheme}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
                >
                    Змінити тему
                </button>
            </div>

            <Header />
            <main className="max-w-4xl mx-auto p-4">
                <Experience />
                {/* Виводимо наші відгуки */}
                <Reviews />
            </main>
            <Footer />
            {/* Наше приховане модальне вікно */}
            <ContactForm />
        </div>
    );
}