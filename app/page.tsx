"use client";
import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { Cropper, ReactCropperElement } from "react-cropper";
import "cropperjs/dist/cropper.css";
import GridTools from "@/components/CropAndGrid/SubComponents/GridTools";
import CropTools from "@/components/CropAndGrid/SubComponents/CropTools";
import { useAppSelector, useAppDispatch } from "@/lib/hooks";
import {
  setEnableCropImage,
  setIsImageLoaded,
  setOriginalImageMimeType,
  setTitle,
} from "@/lib/features/crop/cropSlice";

interface PaperSize {
  width: number;
  height: number;
}

export default function Home() {
  const enableCropImage = useAppSelector((state) => state.enableCropImage);
  const isImageLoaded = useAppSelector((state) => state.isImageLoaded);
  const targetImageWidth = useAppSelector((state) => state.targetImageWidth);
  const targetImageHeight = useAppSelector((state) => state.targetImageHeight);
  const originalImageMimeType = useAppSelector(
    (state) => state.originalImageMimeType,
  );
  const backgroundColor = useAppSelector((state) => state.backgroundColor);
  const numRows = useAppSelector((state) => state.numRows);
  const numCols = useAppSelector((state) => state.numCols);
  const dispatch = useAppDispatch();

  const cropperRef = useRef<ReactCropperElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [croppedCanvas, setCroppedCanvas] = useState<HTMLCanvasElement | null>(
    null,
  );
  const [rotateValue, setRotateValue] = useState(0);
  const [image, setImage] = useState<string | null>(null);

  // canvas output
  const [outputCanvasImageBlob, setOutputCanvasImageBlob] =
    useState<Blob | null>(null);

  // set page title
  useEffect(() => {
    dispatch(setTitle("Crop & Grid"));
  }, [dispatch]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (image) {
        URL.revokeObjectURL(image);
      }
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
      dispatch(setOriginalImageMimeType(file.type));
      dispatch(setIsImageLoaded(true));
      dispatch(setEnableCropImage(true));
      setCroppedCanvas(null);
      setRotateValue(0);
    }
  };

  const handleCropImage = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const croppedImageData = cropper.getCroppedCanvas({
        width: targetImageWidth,
        height: targetImageHeight,
      });
      setCroppedCanvas(croppedImageData);
    }
  };

  const handleRotate = (value: string) => {
    const val = parseFloat(value);
    setRotateValue(val);
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      cropper.rotateTo(val);
    }
  };

  const handleFlip = (direction: "h" | "v") => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const data = cropper.getData();
      if (direction === "h") {
        cropper.scaleX(data.scaleX === 1 ? -1 : 1);
      } else {
        cropper.scaleY(data.scaleY === 1 ? -1 : 1);
      }
    }
  };

  const handleResetRotate = () => {
    setRotateValue(0);
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      cropper.rotateTo(0);
    }
  };

  const handleResetAll = () => {
    setRotateValue(0);
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      cropper.reset();
    }
  };

  const paperSizes: Record<string, PaperSize> = useMemo(() => {
    return {
      A4: { width: 2480, height: 3505 },
      "4x6": { width: 1200, height: 1800 },
      "5x7": { width: 1500, height: 2100 },
    };
  }, []);

  const paperSizeOptions = Object.keys(paperSizes).map((label) => {
    return (
      <option key={label} value={label}>
        Paper {label}
      </option>
    );
  });

  const isLandscapeLayout = useAppSelector((state) => state.isLandscapeLayout);
  const paperSizeKey = useAppSelector((state) => state.paperSize);
  const paperSize = paperSizes[paperSizeKey] || paperSizes["A4"];

  const drawImageGrid = useCallback(() => {
    if (isImageLoaded && croppedCanvas && canvasRef.current) {
      dispatch(setEnableCropImage(false));

      const outputCanvas = canvasRef.current;
      const ctx = outputCanvas.getContext("2d");
      if (!ctx) return;

      const photoResolution = 300;
      const screenResolution = 96;
      const scaleFactor = photoResolution / screenResolution;

      const width = isLandscapeLayout ? paperSize.height : paperSize.width;
      const height = isLandscapeLayout ? paperSize.width : paperSize.height;

      outputCanvas.width = width;
      outputCanvas.height = height;
      outputCanvas.style.maxWidth = `${width / scaleFactor}px`;

      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);

      const gap = 40;
      const margin = gap / 2;

      for (let row = 0; row < numRows; row++) {
        for (let col = 0; col < numCols; col++) {
          const x = col * (targetImageWidth + gap) + margin;
          const y = row * (targetImageHeight + gap) + margin;

          if (x + targetImageWidth > width || y + targetImageHeight > height)
            continue;

          ctx.fillStyle = backgroundColor;
          ctx.fillRect(x, y, targetImageWidth, targetImageHeight);

          ctx.strokeStyle = "black";
          ctx.lineWidth = 5;

          ctx.drawImage(
            croppedCanvas,
            x,
            y,
            targetImageWidth,
            targetImageHeight,
          );
          ctx.strokeRect(x, y, targetImageWidth, targetImageHeight);
        }
      }

      outputCanvas.toBlob((blob) => {
        setOutputCanvasImageBlob(blob);
      }, originalImageMimeType || "image/png");
    }
  }, [
    isImageLoaded,
    croppedCanvas,
    originalImageMimeType,
    numRows,
    numCols,
    backgroundColor,
    targetImageHeight,
    targetImageWidth,
    dispatch,
    isLandscapeLayout,
    paperSize,
  ]);

  useEffect(() => {
    if (croppedCanvas !== null) {
      drawImageGrid();
    }
  }, [croppedCanvas, drawImageGrid]);

  const downloadCanvas = () => {
    if (outputCanvasImageBlob) {
      const timestamp = new Date().getTime();
      const ext = originalImageMimeType?.split("/")[1] || "png";
      const fileName = `IMG_${timestamp}.${ext}`;
      const link = document.createElement("a");
      link.download = fileName;
      link.href = URL.createObjectURL(outputCanvasImageBlob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 100);
    }
  };

  const gridRows = 10;
  const rowOptions = Array.from({ length: gridRows }).map((_, index) => {
    const rowNumber = index + 1;
    return (
      <option key={rowNumber} value={rowNumber}>
        Row {rowNumber}
      </option>
    );
  });

  const gridCols = 10;
  const colOptions = Array.from({ length: gridCols }).map((_, index) => {
    const colNumber = index + 1;
    return (
      <option key={colNumber} value={colNumber}>
        Column {colNumber}
      </option>
    );
  });

  useEffect(() => {
    if (enableCropImage) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCroppedCanvas(null);
    }
  }, [enableCropImage]);

  return (
    <div className="w-full">
      <div className="max-w-7xl p-8 mx-auto">
        <div className="max-w-screen-sm mx-auto">
          {croppedCanvas && (
            <div className="space-y-4">
              <GridTools
                handleImageChange={handleImageChange}
                colOptions={colOptions}
                downloadCanvas={downloadCanvas}
                paperSizeOptions={paperSizeOptions}
                rowOptions={rowOptions}
              />
              <div className="bg-white p-4 shadow-lg rounded-lg">
                <canvas className="w-full h-auto" ref={canvasRef} />
              </div>
            </div>
          )}

          <div className={`${croppedCanvas ? "hidden" : "block"} space-y-6`}>
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
              {image ? (
                <div className="aspect-4/5 w-full max-w-xs mx-auto overflow-hidden rounded border border-primary-200">
                  <Cropper
                    ref={cropperRef}
                    style={{ height: "100%", width: "100%" }}
                    src={image}
                    viewMode={3}
                    dragMode="move"
                    aspectRatio={4 / 5}
                    autoCropArea={1}
                    restore={false}
                    modal={false}
                    highlight={false}
                    cropBoxMovable={false}
                    cropBoxResizable={false}
                    toggleDragModeOnDblclick={false}
                    background={false}
                    responsive={true}
                    checkOrientation={false}
                    guides={false}
                  />
                </div>
              ) : (
                <div className="aspect-4/5 w-full max-w-xs mx-auto border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
                  <div className="p-4 rounded-full bg-primary-50 text-primary-600 mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-12 w-12"
                    >
                      <path
                        fillRule="evenodd"
                        d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    No Image Selected
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Upload a photo to start cropping and arranging your print
                    grid.
                  </p>
                  <label
                    htmlFor="main-upload"
                    className="cursor-pointer bg-primary-600 text-white px-6 py-2 rounded-md font-medium hover:bg-primary-700 transition-colors shadow-sm"
                  >
                    Select Photo
                    <input
                      id="main-upload"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </label>
                </div>
              )}
            </div>

            <div
              className={`${!isImageLoaded ? "opacity-50 pointer-events-none" : ""}`}
            >
              <CropTools
                handleCropImage={handleCropImage}
                handleImageChange={handleImageChange}
                handleRotate={handleRotate}
                handleFlip={handleFlip}
                handleResetRotate={handleResetRotate}
                handleResetAll={handleResetAll}
                rotateValue={rotateValue}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
