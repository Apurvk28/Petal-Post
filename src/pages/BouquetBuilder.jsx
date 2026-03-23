import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FLOWERS } from '../data/flowers';
import { createShareLink } from '../utils/bouquet';

export default function BouquetBuilder() {
    const [searchParams] = useSearchParams();
    const mode = searchParams.get('mode') || 'color';

    const [step, setStep] = useState(1); // 1: Pick Flowers, 2: Message & Share
    const [selectedFlowers, setSelectedFlowers] = useState([]);

    const [sender, setSender] = useState('');
    const [recipient, setRecipient] = useState('');
    const [message, setMessage] = useState('');
    const [shareLink, setShareLink] = useState('');

    const MIN_FLOWERS = 10;
    const MAX_FLOWERS = 10;
    const MAX_PER_FLOWER = 3;

    const handleAddFlower = (flower) => {
        if (selectedFlowers.length >= MAX_FLOWERS) return;
        const count = selectedFlowers.filter(f => f.id === flower.id).length;
        if (count >= MAX_PER_FLOWER) return;
        setSelectedFlowers(prev => [...prev, { ...flower, uniqueId: `${flower.id}-${Date.now()}-${Math.random()}` }]);
    };

    const handleRemoveFlower = (flowerId) => {
        setSelectedFlowers(prev => {
            // Remove the last instance of this flower
            const reversedIndex = [...prev].reverse().findIndex(f => f.id === flowerId);
            if (reversedIndex !== -1) {
                const realIndex = prev.length - 1 - reversedIndex;
                const next = [...prev];
                next.splice(realIndex, 1);
                return next;
            }
            return prev;
        });
    };

    const totalSelected = selectedFlowers.length;
    const isValidSelection = totalSelected >= MIN_FLOWERS && totalSelected <= MAX_FLOWERS;

    const bouquetSpreads = [
        [0],
        [-10, 10],
        [-15, 0, 15],
        [-20, -7, 7, 20],
        [-25, -12, 0, 12, 25],
        [-30, -18, -6, 6, 18, 30],       // 6
        [-35, -23, -11, 0, 11, 23, 35],   // 7
        [-40, -28, -17, -6, 6, 17, 28, 40], // 8
        [-45, -34, -22, -11, 0, 11, 22, 34, 45], // 9
        [-50, -39, -28, -17, -5, 5, 17, 28, 39, 50] // 10
    ];
    const rotations = totalSelected > 0 ? bouquetSpreads[totalSelected - 1] : [];

    const handleShare = () => {
        const bouquetData = {
            flowers: selectedFlowers.map(f => f.id),
            sender: sender.trim() || 'Someone',
            recipient: recipient.trim() || 'You',
            message: message.trim() || 'Every petal tells a story'
        };
        const link = createShareLink(bouquetData);
        setShareLink(link);
    };

    // Group unique flowers for the tags at the bottom
    const uniqueSelectedIds = [...new Set(selectedFlowers.map(f => f.id))];

    return (
        <div className={`min-h-screen flex flex-col font-mono bg-[#f5f5f0] text-black ${mode === 'mono' ? 'grayscale' : ''}`}>

            {/* Header */}
            <header className="w-full flex justify-center items-center p-6 bg-[#f5f5f0] z-50">
                <Link to="/" className="text-2xl font-bold uppercase tracking-widest hover:opacity-70 transition-opacity">
                    PETAL POST
                </Link>
            </header>

            <main className="flex-1 flex flex-col items-center px-4 pb-32 max-w-5xl mx-auto w-full">

                {step === 1 && (
                    <div className="w-full flex flex-col items-center">
                        <h2 className="text-sm md:text-base font-medium mb-12 uppercase tracking-wide text-center">
                            {totalSelected === 0
                                ? `PLEASE CHOOSE MINIMUM 10 FLOWERS`
                                : "CLICK ON A FLOWER'S NAME TO DESELECT IT"}
                        </h2>

                        {/* Flower Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-12 w-full justify-items-center">
                            {FLOWERS.map(flower => {
                                const count = selectedFlowers.filter(f => f.id === flower.id).length;
                                const isSelected = count > 0;
                                const canAdd = totalSelected < MAX_FLOWERS && count < MAX_PER_FLOWER;

                                return (
                                    <div
                                        key={flower.id}
                                        className={`relative flex flex-col items-center cursor-pointer transition-transform hover:scale-105 ${!canAdd ? 'opacity-50 cursor-not-allowed hover:scale-100' : ''}`}
                                        onClick={() => canAdd ? handleAddFlower(flower) : null}
                                    >
                                        <div className="relative w-24 h-24 mb-4">
                                            <img
                                                src={flower.src}
                                                alt={flower.name}
                                                className="w-full h-full object-contain mix-blend-multiply"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="60">🌸</text></svg>`;
                                                }}
                                            />
                                            {isSelected && (
                                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-black text-[#f5f5f0] rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                                                    {count}
                                                </div>
                                            )}
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider text-center">{flower.name}</span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Selection Tags (Bottom) */}
                        <div className="mt-16 min-h-[40px] flex flex-wrap justify-center gap-3 w-full max-w-3xl">
                            <AnimatePresence>
                                {uniqueSelectedIds.map(id => {
                                    const f = FLOWERS.find(fl => fl.id === id);
                                    const count = selectedFlowers.filter(fl => fl.id === id).length;
                                    return (
                                        <motion.button
                                            key={id}
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0, opacity: 0 }}
                                            onClick={() => handleRemoveFlower(id)}
                                            className="px-4 py-1.5 border border-black rounded-full text-xs font-bold uppercase hover:bg-black hover:text-[#f5f5f0] transition-colors flex items-center gap-2"
                                        >
                                            {f.name} <span className="opacity-70">x{count}</span>
                                        </motion.button>
                                    );
                                })}
                            </AnimatePresence>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="w-full flex flex-col md:flex-row gap-12 items-center justify-center mt-8">
                        {/* Render Canvas */}
                        <div className="relative w-full md:w-1/2 aspect-square flex justify-center items-end pb-24">
                            {/* Bouquet Bundle (Stems) */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="absolute bottom-16 z-0"
                            >
                                <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
                                    <path d="M50 160L55 80M70 160L65 80M40 160L50 80M80 160L70 80" stroke="black" strokeWidth="2" strokeLinecap="round" />
                                    <rect x="45" y="90" width="30" height="15" rx="4" fill="black" fillOpacity="0.2" stroke="black" strokeWidth="1" />
                                    <path d="M45 105C40 115 35 110 30 100M75 105C80 115 85 110 90 100" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            </motion.div>

                            <AnimatePresence>
                                {selectedFlowers.map((flower, index) => {
                                    const rot = rotations[index] || 0;
                                    const yOffset = Math.abs(rot) * 0.5; // Slight upward arch
                                    return (
                                        <motion.div
                                            key={flower.uniqueId || flower.id + "-" + index}
                                            className="absolute origin-bottom"
                                            initial={{ scale: 0, opacity: 0, y: 50, rotate: 0 }}
                                            animate={{ scale: 1, opacity: 1, y: -yOffset, rotate: rot }}
                                            transition={{ type: "spring", stiffness: 200, damping: 20, delay: index * 0.05 }}
                                            style={{ zIndex: index + 1, bottom: '80px' }}
                                        >
                                            <img
                                                src={flower.src}
                                                alt={flower.name}
                                                className="w-32 h-32 md:w-56 md:h-56 object-contain mix-blend-multiply"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="60">🌸</text></svg>`;
                                                }}
                                            />
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        {/* Message Form */}
                        <div className="w-full md:w-1/2 flex flex-col max-w-md">
                            <h2 className="text-xl font-bold uppercase mb-8">Write a Note</h2>

                            {!shareLink ? (
                                <div className="flex flex-col gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold uppercase">To:</label>
                                        <input
                                            type="text"
                                            value={recipient}
                                            onChange={e => setRecipient(e.target.value)}
                                            className="border-b border-black bg-transparent px-2 py-2 outline-none focus:border-b-2 transition-all"
                                            placeholder="Their Name"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold uppercase">Message:</label>
                                        <textarea
                                            value={message}
                                            onChange={e => setMessage(e.target.value)}
                                            className="border border-black bg-transparent p-3 outline-none focus:border-opacity-100 transition-all min-h-[100px] resize-none"
                                            placeholder="Just thinking of you..."
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold uppercase">From:</label>
                                        <input
                                            type="text"
                                            value={sender}
                                            onChange={e => setSender(e.target.value)}
                                            className="border-b border-black bg-transparent px-2 py-2 outline-none focus:border-b-2 transition-all"
                                            placeholder="Your Name"
                                        />
                                    </div>
                                    <button
                                        onClick={handleShare}
                                        className="mt-4 px-8 py-4 bg-black text-[#f5f5f0] font-bold uppercase hover:bg-black/80 transition-colors"
                                    >
                                        GENERATE SHARE LINK
                                    </button>
                                    <button
                                        onClick={() => setStep(1)}
                                        className="mt-2 text-xs underline uppercase text-center hover:opacity-70"
                                    >
                                        Back to Flowers
                                    </button>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-6 items-center border border-black p-8 bg-white shadow-xl animate-in fade-in zoom-in duration-300">
                                    <h3 className="font-bold uppercase text-center text-lg">Bouquet Ready!</h3>
                                    <p className="text-sm text-center">Copy the link below and send it to {recipient || 'them'}!</p>
                                    <input
                                        type="text"
                                        readOnly
                                        value={shareLink}
                                        className="w-full border border-black p-3 text-xs text-center bg-gray-50 selection:bg-black selection:text-white"
                                    />
                                    <div className="flex gap-4 w-full">
                                        <button
                                            onClick={() => navigator.clipboard.writeText(shareLink)}
                                            className="flex-1 py-3 bg-black text-[#f5f5f0] font-bold text-xs uppercase hover:bg-black/80"
                                        >
                                            COPY
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => { setShareLink(''); setStep(1); setSelectedFlowers([]); setRecipient(''); setSender(''); setMessage(''); }}
                                        className="mt-2 text-xs underline uppercase hover:opacity-70"
                                    >
                                        Make Another
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

            </main>

            {/* Floating NEXT button for Step 1 */}
            {step === 1 && (
                <div className="fixed bottom-0 left-0 w-full p-6 flex justify-center items-center bg-gradient-to-t from-[#f5f5f0] to-transparent pointer-events-none">
                    <button
                        onClick={() => isValidSelection ? setStep(2) : null}
                        className={`pointer-events-auto px-12 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300
              ${isValidSelection
                                ? 'bg-black text-[#f5f5f0] shadow-xl hover:scale-105'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            } rounded-full`
                        }
                    >
                        NEXT
                    </button>
                </div>
            )}

        </div>
    );
}
