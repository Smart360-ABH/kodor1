import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { Camera, X, Maximize, Move, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ARFeature() {
    const { t } = useLang();
    const [isOpen, setIsOpen] = useState(false);
    const [hasCamera, setHasCamera] = useState(false);
    const [isCameraActive, setIsCameraActive] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [coolerPos, setCoolerPos] = useState({ x: 0, y: 0, scale: 1 });

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setIsCameraActive(true);
            }
        } catch (err) {
            console.error("Camera access denied:", err);
            setIsCameraActive(false);
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
            tracks.forEach(track => track.stop());
            setIsCameraActive(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            startCamera();
        } else {
            stopCamera();
        }
        return () => stopCamera();
    }, [isOpen]);

    return (
        <div className="relative">
            <Button
                onClick={() => setIsOpen(true)}
                className="bg-primary text-white hover:bg-secondary rounded-2xl h-14 px-8 font-bold flex items-center gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
            >
                <Camera size={20} />
                {t.marketing.ar.btn}
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-8"
                    >
                        {/* Header */}
                        <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center text-primary">
                                    <Camera size={20} />
                                </div>
                                <div>
                                    <h3 className="text-white font-display font-bold text-lg">{t.marketing.ar.fittingTitle}</h3>
                                    <p className="text-white/40 text-xs font-medium uppercase tracking-widest">Kodor Premium AR</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-all border border-white/10"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Viewport */}
                        <div className="relative w-full max-w-4xl aspect-[9/16] md:aspect-video bg-neutral-900 rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl">
                            {/* Background: Camera or Placeholder */}
                            {isCameraActive ? (
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-center p-12 bg-gradient-to-br from-neutral-800 to-neutral-900">
                                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-white/20 mb-6">
                                        <Camera size={40} strokeWidth={1} />
                                    </div>
                                    <h4 className="text-white font-bold text-xl mb-2">Разрешите доступ к камере</h4>
                                    <p className="text-white/40 max-w-xs mx-auto">Для активации AR-режима нам нужен доступ к камере вашего устройства.</p>
                                    <Button onClick={startCamera} className="mt-8 bg-white text-black hover:bg-primary hover:text-white rounded-xl">
                                        Активировать
                                    </Button>
                                </div>
                            )}

                            {/* Overlay: The Cooler */}
                            <motion.div
                                drag
                                dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
                                style={{ x: coolerPos.x, y: coolerPos.y }}
                                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                            >
                                <motion.div
                                    className="relative pointer-events-auto cursor-grab active:cursor-grabbing"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: coolerPos.scale, opacity: 1 }}
                                    whileTap={{ scale: coolerPos.scale * 1.05 }}
                                >
                                    {/* This would be a 3D model with model-viewer, but here we use a placeholder image */}
                                    <img
                                        src={`${import.meta.env.BASE_URL}images/bottle-19.png`}
                                        className="h-64 md:h-96 w-auto object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]"
                                        alt="Cooler Preview"
                                    />
                                    {/* Cooler Stand Simulation */}
                                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-64 bg-white rounded-t-xl rounded-b-3xl shadow-2xl z-[-1] border-x border-t border-black/5">
                                        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-32 h-20 bg-primary/5 rounded-lg flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-primary/20 animate-ping" />
                                        </div>
                                    </div>

                                    {/* Instructions Icon */}
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-primary/80 backdrop-blur-md text-white text-[10px] font-bold py-1 px-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        Двигайте для примерки
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Camera Grid/Guidelines */}
                            <div className="absolute inset-0 border-[0.5px] border-white/5 pointer-events-none grid grid-cols-3 grid-rows-3">
                                {[...Array(9)].map((_, i) => <div key={i} className="border-[0.5px] border-white/5" />)}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="mt-8 flex items-center gap-6">
                            <div className="flex flex-col items-center gap-2">
                                <button
                                    onClick={() => setCoolerPos(prev => ({ ...prev, scale: Math.max(0.5, prev.scale - 0.1) }))}
                                    className="w-14 h-14 rounded-2xl bg-white/5 text-white flex items-center justify-center hover:bg-white/10 transition-all border border-white/5"
                                >
                                    <RotateCcw className="rotate-180" size={20} />
                                </button>
                                <span className="text-[10px] text-white/40 uppercase font-bold">Меньше</span>
                            </div>

                            <div className="flex flex-col items-center gap-2">
                                <button
                                    onClick={() => setCoolerPos({ x: 0, y: 0, scale: 1 })}
                                    className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center hover:bg-secondary transition-all shadow-xl shadow-primary/20"
                                >
                                    <Maximize size={32} />
                                </button>
                                <span className="text-[10px] text-white/40 uppercase font-bold">Сброс</span>
                            </div>

                            <div className="flex flex-col items-center gap-2">
                                <button
                                    onClick={() => setCoolerPos(prev => ({ ...prev, scale: Math.min(2, prev.scale + 0.1) }))}
                                    className="w-14 h-14 rounded-2xl bg-white/5 text-white flex items-center justify-center hover:bg-white/10 transition-all border border-white/5"
                                >
                                    <Maximize size={20} className="rotate-45" />
                                </button>
                                <span className="text-[10px] text-white/40 uppercase font-bold">Больше</span>
                            </div>
                        </div>

                        {/* Footer Text */}
                        <p className="mt-8 text-white/30 text-sm font-medium text-center max-w-sm">
                            Наведите камеру на ровную поверхность и перемещайте кулер пальцем.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
