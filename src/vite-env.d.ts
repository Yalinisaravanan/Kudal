/// <reference types="vite/client" />

interface DetectedFaceBox {
  boundingBox: DOMRectReadOnly;
}

interface FaceDetectorInstance {
  detect(image: ImageBitmapSource): Promise<DetectedFaceBox[]>;
}

interface Window {
  FaceDetector?: new (options?: {
    fastMode?: boolean;
    maxDetectedFaces?: number;
  }) => FaceDetectorInstance;
}
