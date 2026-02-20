'use client';

import { MenuIcon, XIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    const links = [
        { name: 'Home', href: '/' },
        { name: 'Features', href: '#' },
        { name: 'Pricing', href: '#' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [pathname]);

    return (
        <>
            <motion.nav className={`sticky top-0 z-50 flex w-full items-center justify-between px-4 py-3.5 md:px-16 lg:px-24 transition-colors ${isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : ''}`}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
                <Link href='/' className="flex items-center gap-2">
                    <div className="size-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">G</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">Gennest</span>
                </Link>

                <div className='hidden items-center space-x-10 md:flex'>
                    {links.map((link) => (
                        <Link key={link.name} href={link.href} className='transition hover:text-gray-300 text-sm'>
                            {link.name}
                        </Link>
                    ))}
                    <Link href='/dashboard' className='btn text-black bg-white hover:bg-gray-200 transition px-6 py-2 rounded-full font-medium text-sm'>
                        Start Free
                    </Link>
                </div>

                <button onClick={() => setIsOpen(true)} className='transition active:scale-90 md:hidden'>
                    <MenuIcon className='size-6.5' />
                </button>
            </motion.nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black/90 backdrop-blur-2xl md:hidden"
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        <button onClick={() => setIsOpen(false)} className='absolute top-6 right-6 rounded-md p-2 text-white'>
                            <XIcon className="size-8" />
                        </button>

                        {links.map((link) => (
                            <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-2xl font-medium text-white hover:text-gray-300">
                                {link.name}
                            </Link>
                        ))}

                        <Link href='/dashboard' className='mt-8 btn bg-white text-black text-lg px-8 py-3 rounded-full font-medium shadow-[0_0_30px_rgba(255,255,255,0.3)]' onClick={() => setIsOpen(false)}>
                            Start Free
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
