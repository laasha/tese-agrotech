import React, { useRef, useEffect, useState, useCallback } from 'react';
import type { ImageFile } from '../types';
import CameraIcon from './icons/CameraIcon';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

interface CameraCaptureProps {
    onCapture: (image: ImageFile & { preview: string }) => void;
    onClose: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, onClose }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const stopStream = useCallback(() => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    }, [stream]);

    useEffect(() => {
        let currentStream: MediaStream | null = null;

        const getCamera = async () => {
            try {
                const mediaStream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' }
                });
                currentStream = mediaStream;
                setStream(mediaStream);
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                setError("კამერაზე წვდომა ვერ მოხერხდა. დარწმუნდით, რომ მიეცით ნებართვა ბრაუზერში.");
            }
        };
        getCamera();

        return () => {
            if (currentStream) {
                currentStream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if (context) {
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
                setCapturedImage(dataUrl);
                stopStream();
            }
        }
    };

    const handleRetake = () => {
        setCapturedImage(null);
        setError(null);
        const getCamera = async () => {
            try {
                const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                setStream(mediaStream);
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }
            } catch (err) {
                setError("კამერაზე წვდომა ვერ მოხერხდა.");
            }
        };
        getCamera();
    };

    const handleUsePhoto = () => {
        if (capturedImage) {
            const base64 = capturedImage.split(',')[1];
            onCapture({
                base64,
                mimeType: 'image/jpeg',
                preview: capturedImage,
            });
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-lg overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="p-6">
                    <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white">ფოტოს გადაღება</h3>
                </div>
                <div className="aspect-video w-full bg-gray-900 relative">
                    {error && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 text-white">
                            <AlertTriangleIcon className="w-12 h-12 text-red-400 mb-4" />
                            <p className="font-semibold">შეცდომა</p>
                            <p className="text-sm text-gray-300">{error}</p>
                        </div>
                    )}
                    <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover ${capturedImage || error ? 'hidden' : ''}`} />
                    {capturedImage && <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />}
                    <canvas ref={canvasRef} className="hidden" />
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
                    {capturedImage ? (
                        <div className="flex justify-center items-center gap-4">
                            <button onClick={handleRetake} className="flex-1 py-2 px-4 rounded-full font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-100 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 dark:hover:bg-gray-500 transition-colors">
                                თავიდან გადაღება
                            </button>
                            <button onClick={handleUsePhoto} className="flex-1 py-2 px-4 rounded-full font-bold text-white bg-green-600 hover:bg-green-700 transition-colors">
                                ფოტოს გამოყენება
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={handleCapture}
                            disabled={!stream || !!error}
                            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full font-bold text-white bg-green-600 hover:bg-green-700 disabled:bg-green-400 disabled:cursor-not-allowed transition-colors">
                            <CameraIcon className="w-6 h-6" />
                            <span>გადაღება</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CameraCapture;
