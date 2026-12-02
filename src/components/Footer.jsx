import { useEffect, useState } from 'react';

export default function Footer() {
    const [sysInfo, setSysInfo] = useState('');

    useEffect(() => {
        const data = {
            platform: navigator.platform,
            userAgent: navigator.userAgent
        };
        localStorage.setItem('reactSysInfo', JSON.stringify(data));
        
        const saved = JSON.parse(localStorage.getItem('reactSysInfo'));
        if (saved) {
            setSysInfo(`ОС: ${saved.platform} | Браузер: ${saved.userAgent}`);
        }
    }, []);

    return (
        <footer className="bg-slate-800 text-white text-center p-6 mt-8">
            <p>2026 Регеда Каміла</p>
            <p className="text-sm text-gray-400 mt-2">{sysInfo}</p>
        </footer>
    );
}