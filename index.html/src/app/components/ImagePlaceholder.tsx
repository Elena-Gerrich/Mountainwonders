interface ImagePlaceholderProps {
  number: number;
  className?: string;
  alt?: string;
}

export function ImagePlaceholder({ number, className = "", alt }: ImagePlaceholderProps) {
  return (
    <div 
      className={`bg-gray-200 flex items-center justify-center ${className}`}
      role="img"
      aria-label={alt || `Image placeholder ${number}`}
    >
      <div className="text-center">
        <div className="text-6xl font-bold text-gray-400 mb-2">{number}</div>
        <div className="text-sm text-gray-500 uppercase tracking-wide">Image Placeholder</div>
      </div>
    </div>
  );
}
