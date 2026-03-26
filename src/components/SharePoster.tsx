import html2canvas from 'html2canvas';

interface SharePosterProps {
  onProcessed: (blob: Blob) => void;
  onCancel: () => void;
}

export function SharePoster({ onProcessed }: SharePosterProps) {
  // This is now handled inline in App.tsx for simpler DOM access with html2canvas,
  // but keeping the helper here for future modularization if needed.
  
  const capturePoster = async (element: HTMLElement) => {
    const canvas = await html2canvas(element, {
      useCORS: true,
      scale: 2,
      backgroundColor: '#000',
    });

    canvas.toBlob((blob) => {
      if (blob) onProcessed(blob);
    }, 'image/png');
  };

  return { capturePoster };
}

// Helper to handle the download/share
export const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
