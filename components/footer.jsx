'use client';
import { DribbbleIcon, GithubIcon, LinkedinIcon, TwitterIcon } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
    const links = [
        { name: 'Terms of Service', href: '#' },
        { name: 'Privacy Policy', href: '#' },
        { name: 'Security & Trust', href: '#' },
        { name: 'Help & Support', href: '#' },
        { name: 'Contact', href: '#' },
    ];
    return (
        <motion.footer className="flex flex-col items-center px-4 md:px-16 lg:px-24 justify-center w-full pt-16 mt-40 glass border-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex items-center gap-2">
                <div className="size-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">G</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-white">Gennest</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 py-8">
                {links.map((link, index) => (
                    <Link key={index} href={link.href} className='text-gray-400 transition hover:text-white text-sm'>
                        {link.name}
                    </Link>
                ))}
            </div>
            <div className="flex items-center gap-6 pb-6">
                <a href="#" className="hover:-translate-y-0.5 text-gray-400 hover:text-white transition-all duration-300">
                    <DribbbleIcon className="size-5" />
                </a>
                <a href="#" className="hover:-translate-y-0.5 text-gray-400 hover:text-white transition-all duration-300">
                    <LinkedinIcon className="size-5" />
                </a>
                <a href="#" className="hover:-translate-y-0.5 text-gray-400 hover:text-white transition-all duration-300">
                    <TwitterIcon className="size-5" />
                </a>
                <a href="#" className="hover:-translate-y-0.5 text-gray-400 hover:text-white transition-all duration-300">
                    <GithubIcon className="size-5" />
                </a>
            </div>
            <hr className="w-full border-white/10 mt-6" />
            <div className="flex flex-col md:flex-row items-center w-full justify-between gap-4 py-6 text-sm text-gray-500">
                <p>Designed for creators, brands, and agencies everywhere.</p>
                <p>Copyright © {new Date().getFullYear()} Gennest. All rights reserved.</p>
            </div>
        </motion.footer>
    );
};