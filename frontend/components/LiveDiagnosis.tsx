import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { ImageFile, LiveAnalysisResult } from '../types';
import { getLiveAnalysis } from '../services/geminiService';
import { useToast } from './ToastManager';
import ViewfinderIcon from './icons/ViewfinderIcon';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import WandSparklesIcon from './icons/WandSparklesIcon';
import CameraIcon from './icons/CameraIcon';
import XIcon from './icons/XIcon';

interface LiveDiagnosisProps {
    onStartConsultation: (imageFile: ImageFile, analysis: LiveAnalysisResult) => void;
}

type Status = 'idle' | 'streaming' | 'analyzing' | 'results' | 'error';

const LiveDiagnosis: React.FC<LiveDiagnosisProps> = ({ onStartConsultation }) => {
    const [status, setStatus] = useState<Status>('idle');
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [capturedImage, setCapturedImage] = useState<{ file: ImageFile, preview: string } | null>(null);
    const [analysisResult, setAnalysisResult] = useState<LiveAnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { addToast } = useToast();

    const stopStream = useCallback(() => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    }, [stream]);

    const startStream = useCallback(async () => {
        stopStream();
        setStatus('streaming');
        setError(null);
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } 
            });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            const errorMessage = "კამერაზე წვდომა ვერ მოხერხდა. დარწმუნდით, რომ მიეცით ნებართვა ბრაუზერში.";
            setError(errorMessage);
            setStatus('error');
            addToast(errorMessage, 'error');
        }
    }, [stopStream, addToast]);

    useEffect(() => {
        startStream();
        return () => {
            stopStream();
        };
    }, [startStream, stopStream]);

    const handleScan = async () => {
        if (!videoRef.current || !canvasRef.current) return;
        
        setStatus('analyzing');
        stopStream();

        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        if (!context) return;

        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        const base64 = dataUrl.split(',')[1];
        const imageFile: ImageFile = { base64, mimeType: 'image/jpeg' };

        setCapturedImage({ file: imageFile, preview: dataUrl });

        try {
            const result = await getLiveAnalysis(imageFile);
            setAnalysisResult(result);
            setStatus('results');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "ანალიზისას მოხდა შეცდომა.";
            setError(errorMessage);
            setStatus('error');
            addToast(errorMessage, 'error');
        }
    };
    
    const handleReset = () => {
        setCapturedImage(null);
        setAnalysisResult(null);
        setError(null);
        startStream();
    };

    const BoundingBox: React.FC<{ finding: LiveAnalysisResult['findings'][0] }> = ({ finding }) => {
        const [y_min, x_min, y_max, x_max] = finding.boundingBox;
        const style = {
            top: `${y_min * 100}%`,
            left: `${x_min * 100}%`,
            width: `${(x_max - x_min) * 100}%`,
            height: `${(y_max - y_min) * 100}%`,
        };
        return (
            <div className="absolute group" style={style}>
                <div className="absolute inset-0 border-2 border-yellow-400 rounded-md bg-yellow-400/20 transition-all group-hover:bg-yellow-400/40"></div>
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {finding.label}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-yellow-400"></div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                    <ViewfinderIcon className="w-7 h-7 text-gray-500 dark:text-gray-400" />
                    Live ანალიზი
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">მიუშვირეთ კამერა მცენარეს და დაასკანერეთ პრობლემის მყისიერი ანალიზისთვის.</p>
            </div>

            <div className="w-full aspect-video bg-gray-900 rounded-lg overflow-hidden relative border-4 border-gray-200 dark:border-gray-700 shadow-inner">
                <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover transition-opacity duration-300 ${status === 'streaming' ? 'opacity-100' : 'opacity-0'}`} />
                <canvas ref={canvasRef} className="hidden" />

                {capturedImage && (
                    <img src={capturedImage.preview} alt="Captured for analysis" className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-300 ${status !== 'streaming' ? 'opacity-100' : 'opacity-0'}`} />
                )}
                
                {status === 'analyzing' && (
                     <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white gap-3 animate-view-enter">
                         <div className="relative w-24 h-24">
                            <div className="absolute inset-0 border-4 border-[#65c372] rounded-full animate-ping opacity-50"></div>
                            <WandSparklesIcon className="w-12 h-12 text-[#65c372] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </div>
                        <p className="font-bold">AI აანალიზებს...</p>
                    </div>
                )}
                
                {status === 'results' && analysisResult && (
                    <div className="absolute inset-0">
                        {analysisResult.findings.map((finding, index) => <BoundingBox key={index} finding={finding} />)}
                    </div>
                )}
                
                 {status === 'error' && (
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white text-center p-4">
                        <AlertTriangleIcon className="w-12 h-12 text-red-400 mb-4" />
                        <p className="font-bold text-lg">შეცდომა</p>
                        <p className="text-sm text-gray-300 max-w-sm">{error}</p>
                    </div>
                )}

                 {status === 'streaming' && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 pointer-events-none">
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white/50 rounded-tl-lg"></div>
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white/50 rounded-tr-lg"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white/50 rounded-bl-lg"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white/50 rounded-br-lg"></div>
                    </div>
                 )}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
                 {status === 'streaming' ? (
                     <button onClick={handleScan} className="w-full bg-[#3BAE4A] text-white font-bold py-3 px-6 rounded-full text-lg flex items-center justify-center gap-3 hover:bg-[#2f8a3b] transition-all transform hover:scale-105 shadow-lg">
                        <CameraIcon className="w-6 h-6" />
                        სკანირება
                    </button>
                ) : (
                    <>
                         <button onClick={handleReset} className="w-full sm:w-auto text-center font-bold py-3 px-6 rounded-full bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-all">
                           თავიდან
                        </button>
                         <button onClick={() => onStartConsultation(capturedImage!.file, analysisResult!)} disabled={!capturedImage || !analysisResult} className="w-full sm:flex-1 bg-[#3BAE4A] text-white font-bold py-3 px-6 rounded-full hover:bg-[#2f8a3b] transition-colors disabled:bg-green-400">
                            სრული კონსულტაციის დაწყება
                        </button>
                    </>
                )}
            </div>
             {status === 'results' && analysisResult && analysisResult.findings.length === 0 && (
                <div className="text-center p-4 bg-[#f0f9f2] dark:bg-[#3BAE4A]/10 rounded-lg border border-green-200 dark:border-[#3BAE4A]/30">
                    <p className="font-semibold text-[#2f8a3b] dark:text-[#65c372]">შესანიშნავი ამბავი!</p>
                    <p className="text-sm text-[#3BAE4A] dark:text-[#86d192] mt-1">AI-მ თვალსაჩინო პრობლემები ვერ აღმოაჩინა.</p>
                </div>
            )}
        </div>
    );
};

export default LiveDiagnosis;