'use client'
import ButtonIcon from "@/components/elements/Button/ButtonIcon";
import Select from "@/components/elements/select/Select";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import {
  setIsLandscapeLayout,
  setEnableCropImage,
  setNumRows,
  setNumCols,
  setPaperSize,
  setBackgroundColor,
} from "@/lib/features/crop/cropSlice";

interface GridToolsProps {
  paperSizeOptions: React.ReactNode;
  rowOptions: React.ReactNode;
  colOptions: React.ReactNode;
  downloadCanvas: () => void;
  handleImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const GridTools = ({
  paperSizeOptions,
  rowOptions,
  colOptions,
  downloadCanvas,
  handleImageChange,
}: GridToolsProps) => {
  const dispatch = useDispatch();
  const isLandscapeLayout = useSelector((state: RootState) => state.isLandscapeLayout);
  const numRows = useSelector((state: RootState) => state.numRows);
  const numCols = useSelector((state: RootState) => state.numCols);
  const paperSize = useSelector((state: RootState) => state.paperSize);
  const backgroundColor = useSelector((state: RootState) => state.backgroundColor);

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-wrap gap-4 items-center justify-between">
      <div className="flex flex-wrap gap-2 items-center">
        <Select
          title="Paper Size"
          value={paperSize}
          onChange={(e: any) => dispatch(setPaperSize(e.target.value))}>
          {paperSizeOptions}
        </Select>
        
        <Select
          title="Rows"
          value={numRows}
          onChange={(e: any) => dispatch(setNumRows(parseInt(e.target.value)))}>
          {rowOptions}
        </Select>

        <Select
          title="Columns"
          value={numCols}
          onChange={(e: any) => dispatch(setNumCols(parseInt(e.target.value)))}>
          {colOptions}
        </Select>

        <div className="flex items-center gap-2 px-2 border-l border-gray-100 ml-2">
          <input
            type="color"
            value={backgroundColor}
            onChange={(e) => dispatch(setBackgroundColor(e.target.value))}
            className="h-8 w-8 rounded-full border-2 border-gray-100 cursor-pointer overflow-hidden p-0"
            title="Background Color"
          />
        </div>

        <div className="px-2 border-l border-gray-100">
          <input
            type="checkbox"
            id="landscape-toggle"
            checked={isLandscapeLayout}
            className="hidden peer"
            onChange={(e) => dispatch(setIsLandscapeLayout(e.target.checked))}
          />
          <label
            htmlFor="landscape-toggle"
            title={isLandscapeLayout ? "Switch to Portrait" : "Switch to Landscape"}
            className="w-10 h-10 flex justify-center items-center bg-white border border-gray-200 rounded-md cursor-pointer peer-checked:bg-primary-600 peer-checked:text-white transition-all shadow-sm">
            {isLandscapeLayout ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                className="h-6 w-6"
                viewBox="0 0 16 16">
                <path d="M8 9.05a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                <path d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H2Zm10.798 11c-.453-1.27-1.76-3-4.798-3-3.037 0-4.345 1.73-4.798 3H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1.202Z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                className="h-6 w-6"
                viewBox="0 0 384 512">
                <path d="M384 64c0-35.3-28.7-64-64-64H64C28.7 0 0 28.7 0 64V448c0 35.3 28.7 64 64 64H320c35.3 0 64-28.7 64-64l0-384zM128 192a64 64 0 1 1 128 0 64 64 0 1 1 -128 0zM80 356.6c0-37.9 30.7-68.6 68.6-68.6h86.9c37.9 0 68.6 30.7 68.6 68.6c0 15.1-12.3 27.4-27.4 27.4H107.4C92.3 384 80 371.7 80 356.6z" />
              </svg>
            )}
          </label>
        </div>
      </div>

      <div className="flex gap-2">
        <label
          htmlFor="grid-re-upload"
          className="w-10 h-10 flex justify-center items-center bg-white border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50 transition-all shadow-sm"
          title="Upload New Photo">
          <input
            id="grid-re-upload"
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

        <ButtonIcon
          title="Re-Crop"
          onClick={() => dispatch(setEnableCropImage(true))}>
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0m-9.75 0h9.75" />
          </svg>
        </ButtonIcon>

        <button
          onClick={downloadCanvas}
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-md font-medium hover:bg-primary-700 transition-all shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          Download
        </button>
      </div>
    </div>
  );
};

export default GridTools;
