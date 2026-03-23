import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="flex flex-col justify-center items-center p-4 min-h-screen font-mono uppercase text-center bg-white">
            <div className="p-16 mx-auto max-w-3xl flex flex-col items-center">
                {/* Placeholder for the top flower image */}
                <div className="w-[100px] h-[100px] mb-6 object-cover mx-auto flex items-center justify-center text-5xl">
                    🌸
                </div>

                {/* Text-based Logo mimicking the digibouquet.png */}
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 uppercase">
                    PETAL POST
                </h1>

                <p className="my-6 text-sm md:mb-6 md:-mt-2 lowercase text-gray-800 font-medium">
                    every petal tells a story
                </p>

                <div className="flex flex-col justify-center items-center w-full mt-4">
                    <Link
                        to="/bouquet?mode=color"
                        className="text-sm px-8 py-4 bg-[#000000] text-[#F5F5DC] hover:bg-[#0A0000]/90 m-2 w-full max-w-sm"
                    >
                        BUILD A BOUQUET
                    </Link>

                    <Link
                        to="/bouquet?mode=mono"
                        className="text-sm px-8 py-4 border border-black text-[#000000] hover:bg-[#F5F5AC]/90 m-2 w-full max-w-sm"
                    >
                        BUILD IT IN BLACK AND WHITE
                    </Link>

                    <a
                        href="https://vercel.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 text-xs px-4 py-1.5 border border-black/20 rounded-full text-black/60 hover:text-black hover:border-black/40 transition-colors lowercase"
                    >
                        powered by ▲ vercel
                    </a>
                </div>

                <p className="mt-10 text-sm text-gray-500 lowercase">
                    made by{' '}
                    <a className="mt-2 text-sm text-gray-500 underline" href="https://x.com/KhairnarApurv" target="_blank" rel="noopener noreferrer">
                        @KhairnarApurv
                    </a>
                </p>
            </div>
        </div>
    );
}
