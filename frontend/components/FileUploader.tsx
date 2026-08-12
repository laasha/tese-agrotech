import React, { useState, useCallback } from 'react';
import UploadCloudIcon from './icons/UploadCloudIcon';

interface FileUploaderProps {
    onFileSelect: (file: File) => void;
    imagePreview: string | null;
    onRemoveImage: () => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, imagePreview, onRemoveImage }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const compressAndSelectFile = useCallback((file: File) => {
        if (!file.type.startsWith('image/')) {
            onFileSelect(file);
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const maxDim = 1200;
                let width = img.width;
                let height = img.height;

                if (width > maxDim || height > maxDim) {
                    if (width > height) {
                        height = Math.round((height * maxDim) / width);
                        width = maxDim;
                    } else {
                        width = Math.round((width * maxDim) / height);
                        height = maxDim;
                    }
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.drawImage(img, 0, 0, width, height);
                    canvas.toBlob((blob) => {
                        if (blob) {
                            const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, "") + ".jpg", {
                                type: 'image/jpeg',
                                lastModified: Date.now()
                            });
                            onFileSelect(compressedFile);
                        } else {
                            onFileSelect(file);
                        }
                    }, 'image/jpeg', 0.82);
                } else {
                    onFileSelect(file);
                }
            };
            img.onerror = () => onFileSelect(file);
            img.src = e.target?.result as string;
        };
        reader.onerror = () => onFileSelect(file);
        reader.readAsDataURL(file);
    }, [onFileSelect]);

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            compressAndSelectFile(e.dataTransfer.files[0]);
            e.dataTransfer.clearData();
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            compressAndSelectFile(e.target.files[0]);
        }
    };

    const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onRemoveImage();
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }

    if (imagePreview) {
        return (
            <div className="w-full h-28 flex items-center gap-4 p-3 border-2 border-dashed border-green-500 dark:border-green-600 bg-green-50 dark:bg-green-900/40 rounded-lg">
                <img src={imagePreview} alt="Preview" className="h-full w-20 rounded-md object-cover" />
                <div className="text-sm">
                    <p className="font-semibold text-gray-700 dark:text-gray-200">ფოტო არჩეულია</p>
                    <button type="button" onClick={handleRemove} className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium">
                        სურათის წაშლა
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`w-full h-28 flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300
                ${isDragging
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 scale-[1.02] shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                    : 'border-white/20 text-gray-400 hover:border-emerald-400/50 hover:bg-emerald-500/5 hover:text-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                }`
            }
        >
            <UploadCloudIcon className="w-8 h-8" />
            <p className="text-xs font-semibold text-center">
                გადმოათრიეთ ფოტო ან <span className="text-green-600 dark:text-green-400">აირჩიეთ</span>
            </p>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
        </div>
    );
};

export default FileUploader;
