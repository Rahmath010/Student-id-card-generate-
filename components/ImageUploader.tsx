
import React, { useRef, useState } from 'react';

interface ImageUploaderProps {
  label: string;
  onImageUpload: (dataUrl: string) => void;
  shape?: 'circle' | 'square';
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ label, onImageUpload, shape = 'square' }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        onImageUpload(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };
  
  const shapeClasses = shape === 'circle' ? 'rounded-full' : 'rounded-md';

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
      <div className="flex items-center space-x-4">
        <div 
          className={`w-16 h-16 bg-gray-700 border-2 border-dashed border-gray-500 flex items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-600 hover:border-orange-500 transition ${shapeClasses}`}
          onClick={handleClick}
        >
          {preview ? (
            <img src={preview} alt="Preview" className={`w-full h-full object-cover ${shapeClasses}`} />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          )}
        </div>
        <button
          type="button"
          onClick={handleClick}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition"
        >
          Upload
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg, image/gif, image/svg+xml"
        />
      </div>
    </div>
  );
};

export default ImageUploader;
