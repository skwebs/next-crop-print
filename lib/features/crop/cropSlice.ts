import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CropState {
  isImageLoaded: boolean;
  croppedCanvas: any | null; // Keep as any to avoid complex RTK/Immer conflicts with DOM elements
  targetImageWidth: number;
  targetImageHeight: number;
  originalImageMimeType: string | null;
  backgroundColor: string;
  numRows: number;
  numCols: number;
  outputCanvasImageBlob: any | null;

  enableCropImage: boolean;
  enableCropTool: boolean;
  enableGridTool: boolean;
  paperSize: string;
  isLandscapeLayout: boolean;
  title: string | null;
}

const initialState: CropState = {
  isImageLoaded: false,
  croppedCanvas: null,
  targetImageWidth: 360,
  targetImageHeight: 450,
  originalImageMimeType: null,
  backgroundColor: "#008080",
  numRows: 1,
  numCols: 6,
  outputCanvasImageBlob: null,

  enableCropImage: false,
  enableCropTool: false,
  enableGridTool: false,
  paperSize: "A4",
  isLandscapeLayout: false,
  title: null,
};

export const cropSlice = createSlice({
  name: "crop",
  initialState,
  reducers: {
    setIsImageLoaded(state, action: PayloadAction<boolean>) {
      state.isImageLoaded = action.payload;
    },
    setCroppedCanvas(state, action: PayloadAction<any | null>) {
      state.croppedCanvas = action.payload;
    },
    setTargetImageWidth(state, action: PayloadAction<number>) {
      state.targetImageWidth = action.payload;
    },
    setTargetImageHeight(state, action: PayloadAction<number>) {
      state.targetImageHeight = action.payload;
    },
    setOriginalImageMimeType(state, action: PayloadAction<string | null>) {
      state.originalImageMimeType = action.payload;
    },
    setBackgroundColor(state, action: PayloadAction<string>) {
      state.backgroundColor = action.payload;
    },
    setNumRows(state, action: PayloadAction<number>) {
      state.numRows = action.payload;
    },
    setNumCols(state, action: PayloadAction<number>) {
      state.numCols = action.payload;
    },
    setOutputCanvasImageBlob(state, action: PayloadAction<any | null>) {
      state.outputCanvasImageBlob = action.payload;
    },
    setEnableCropImage(state, action: PayloadAction<boolean>) {
      state.enableCropImage = action.payload;
    },
    setEnableCropTool(state, action: PayloadAction<boolean>) {
      state.enableCropTool = action.payload;
    },
    setEnableGridTool(state, action: PayloadAction<boolean>) {
      state.enableGridTool = action.payload;
    },
    setPaperSize(state, action: PayloadAction<string>) {
      state.paperSize = action.payload;
    },
    setIsLandscapeLayout(state, action: PayloadAction<boolean>) {
      state.isLandscapeLayout = action.payload;
    },
    setTitle(state, action: PayloadAction<string | null>) {
      state.title = action.payload;
    },
  },
});

export const {
  setIsImageLoaded,
  setCroppedCanvas,
  setTargetImageWidth,
  setTargetImageHeight,
  setOriginalImageMimeType,
  setBackgroundColor,
  setNumRows,
  setNumCols,
  setOutputCanvasImageBlob,

  setEnableCropImage,
  setEnableCropTool,
  setEnableGridTool,
  setPaperSize,
  setIsLandscapeLayout,
  setTitle,
} = cropSlice.actions;

export default cropSlice.reducer;
