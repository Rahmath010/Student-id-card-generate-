import React, { useEffect, useRef } from 'react';

// Assume QRCode is available globally from the script tag in index.html
declare var QRCode: any;

interface QrCodeGeneratorProps {
  url: string;
  color?: string;
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
  logo?: string | null;
  margin?: number;
}

const QrCodeGenerator: React.FC<QrCodeGeneratorProps> = ({ 
  url, 
  color = '#000000', 
  errorCorrectionLevel = 'M', 
  logo,
  margin = 2
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const attemptGeneration = () => {
      const canvas = canvasRef.current;
      
      // Check if the QRCode library has loaded and the canvas is ready.
      if (typeof QRCode === 'undefined' || !canvas) {
        // If not, wait a bit and try again. This handles the race condition.
        setTimeout(attemptGeneration, 100);
        return;
      }
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.error("Could not get canvas context.");
        return;
      }
      
      const size = 256;
      canvas.width = size;
      canvas.height = size;
      
      ctx.clearRect(0, 0, size, size);

      if (!url) {
        ctx.font = "bold 20px sans-serif";
        ctx.fillStyle = "#9CA3AF"; // Tailwind's gray-400
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Enter a URL", size / 2, size / 2 - 12);
        ctx.fillText("in the form", size / 2, size / 2 + 12);
        return;
      }

      const options = {
        width: size,
        margin: margin,
        color: {
          dark: color,
          light: '#FFFFFF',
        },
        errorCorrectionLevel: logo ? 'H' : errorCorrectionLevel,
      };

      QRCode.toCanvas(canvas, url, options, (error: Error | null) => {
        if (error) {
          console.error('QRCode generation failed:', error);
          ctx.clearRect(0, 0, size, size);
          ctx.font = "bold 20px sans-serif";
          ctx.fillStyle = "#EF4444"; // Tailwind's red-500
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("Invalid URL", size / 2, size / 2);
          return;
        }

        if (logo && ctx) {
          const logoImg = new Image();
          logoImg.crossOrigin = "Anonymous"; // Handle potential CORS issues with images
          logoImg.src = logo;
          logoImg.onload = () => {
            const logoSize = size * 0.3; // Logo will be 30% of the QR code size
            const logoX = (size - logoSize) / 2;
            const logoY = (size - logoSize) / 2;
            const padding = 5; // White padding around the logo

            // Draw a white background with padding for the logo
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(
              logoX - padding,
              logoY - padding,
              logoSize + padding * 2,
              logoSize + padding * 2
            );

            // Draw the logo itself
            ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
          };
          logoImg.onerror = () => {
            console.error("Failed to load QR code logo image.");
          };
        }
      });
    };

    attemptGeneration();

  }, [url, color, errorCorrectionLevel, logo, margin]);

  return <canvas ref={canvasRef} className="w-full h-full"></canvas>;
};

export default QrCodeGenerator;
