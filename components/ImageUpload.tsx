import React, { useRef, useCallback } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploadProps {
  label: string;
  imageSrc: string | null;
  onImageUpload: (base64: string) => void;
  className?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ label, imageSrc, onImageUpload, className = '' }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageUpload(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleContainerClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className={`w-full ${className}`}>
        <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
        <div
            onClick={handleContainerClick}
            className="w-full h-full bg-slate-800 rounded-lg border-2 border-dashed border-slate-600 hover:border-indigo-500 transition-colors duration-300 cursor-pointer flex items-center justify-center p-4 relative overflow-hidden group"
        >
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
            />
            {imageSrc ? (
            <>
                <img src={imageSrc} alt={label} className="object-contain w-full h-full rounded-md" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white font-semibold">Change Image</p>
                </div>
            </>
            ) : (
            <div className="text-center text-slate-500">
                <UploadIcon className="h-12 w-12 mx-auto mb-2" />
                <p className="font-semibold">Click to upload</p>
                <p className="text-xs">PNG, JPG, WEBP</p>
            </div>
            )}
        </div>
    </div>
  );
};
