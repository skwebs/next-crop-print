'use client'
import ButtonIcon from "@/components/elements/Button/ButtonIcon";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";

interface CropToolsProps {
  handleCropImage: () => void;
  handleImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleRotate: (value: string) => void;
  handleFlip: (direction: 'h' | 'v') => void;
  handleResetRotate: () => void;
  handleResetAll: () => void;
  rotateValue: number;
}

const CropTools = ({
  handleCropImage,
  handleImageChange,
  handleRotate,
  handleFlip,
  handleResetRotate,
  handleResetAll,
  rotateValue,
}: CropToolsProps) => {
  const isImageLoaded = useSelector((state: RootState) => state.isImageLoaded);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-100 space-y-4">
      <div className="flex flex-wrap gap-2 items-center">
        <label
          htmlFor="crop-upload"
          className="w-10 h-10 flex justify-center items-center bg-white border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50 transition-all shadow-sm"
          title="Upload Photo">
          <input
            id="crop-upload"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleImageChange}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
          </svg>
        </label>

        <div className="h-6 w-px bg-gray-100 mx-1" />

        <ButtonIcon
          title="Flip Horizontal"
          onClick={() => handleFlip('h')}
          disabled={!isImageLoaded}>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
        </ButtonIcon>

        <ButtonIcon
          title="Flip Vertical"
          onClick={() => handleFlip('v')}
          disabled={!isImageLoaded}>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 8V20m0 0l-4-4m4 4l4-4m6-2V4m0 0l4 4m-4-4l-4 4" />
          </svg>
        </ButtonIcon>

        <ButtonIcon
          title="Reset All"
          onClick={handleResetAll}
          disabled={!isImageLoaded}>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </ButtonIcon>

        <div className="flex-1 min-w-[120px] flex items-center gap-3 px-3 bg-gray-50 rounded-md h-10 ml-2">
            <input
              type="range"
              min="-90"
              max="90"
              step="0.01"
              value={rotateValue}
              onChange={(e) => handleRotate(e.target.value)}
              disabled={!isImageLoaded}
              className="flex-1 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
            <span className="text-[10px] font-mono text-gray-500 w-6">{rotateValue}°</span>
            
            <ButtonIcon
              title="Reset Rotation"
              onClick={handleResetRotate}
              disabled={!isImageLoaded || rotateValue === 0}
              className="w-7 h-7 flex-shrink-0 bg-white border border-gray-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                fill="currentColor"
                className="w-3.5 h-3.5">
                <path d="M320 128C263.2 128 212.1 152.7 176.9 192L224 192C241.7 192 256 206.3 256 224C256 241.7 241.7 256 224 256L96 256C78.3 256 64 241.7 64 224L64 96C64 78.3 78.3 64 96 64C113.7 64 128 78.3 128 96L128 150.7C174.9 97.6 243.5 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C233 576 156.1 532.6 109.9 466.3C99.8 451.8 103.3 431.9 117.8 421.7C132.3 411.5 152.2 415.1 162.4 429.6C197.2 479.4 254.8 511.9 320 511.9C426 511.9 512 425.9 512 319.9C512 213.9 426 128 320 128z" />
              </svg>
            </ButtonIcon>
        </div>
      </div>

      <button
        onClick={handleCropImage}
        disabled={!isImageLoaded}
        className="w-full flex justify-center items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-md">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0m-9.75 0h9.75" />
        </svg>
        CROP & GENERATE GRID
      </button>
    </div>
  );
};

export default CropTools;
