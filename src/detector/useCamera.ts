import { useState, useRef, useCallback, useEffect } from 'react';

export type CameraFacingMode = 'user' | 'environment';

export interface CameraError {
  type: 'PERMISSION_DENIED' | 'NOT_FOUND' | 'INSECURE_CONTEXT' | 'UNSUPPORTED' | 'UNKNOWN';
  message: string;
  solution: string;
}

export function useCamera() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<CameraFacingMode>('user');
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<CameraError | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Stop camera tracks cleanly
  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => {
        track.stop();
      });
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
    setIsPaused(false);
  }, [stream]);

  // Request camera access
  const startCamera = useCallback(
    async (mode: CameraFacingMode = facingMode) => {
      setCameraError(null);

      // 1. Check secure context (HTTPS or localhost)
      const isLocalhost =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname === '[::1]';
      if (!window.isSecureContext && !isLocalhost) {
        const err: CameraError = {
          type: 'INSECURE_CONTEXT',
          message: 'Webcam access requires a secure HTTPS connection.',
          solution: 'Please access this site over HTTPS or localhost to use the live camera detector.',
        };
        setCameraError(err);
        return false;
      }

      // 2. Check mediaDevices API support
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        const err: CameraError = {
          type: 'UNSUPPORTED',
          message: 'Your browser does not support the camera MediaDevices API.',
          solution: 'Try opening this website in modern Google Chrome, Microsoft Edge, or Safari.',
        };
        setCameraError(err);
        return false;
      }

      // Stop any existing stream
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }

      try {
        const constraints: MediaStreamConstraints = {
          audio: false,
          video: {
            facingMode: mode,
            width: { ideal: 640 },
            height: { ideal: 480 },
          },
        };

        const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
        setStream(mediaStream);
        setFacingMode(mode);
        setIsCameraActive(true);
        setIsPaused(false);

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          await videoRef.current.play();
        }

        return true;
      } catch (err: unknown) {
        const error = err as Error;
        let cameraErr: CameraError;

        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
          cameraErr = {
            type: 'PERMISSION_DENIED',
            message: 'Camera permission was denied.',
            solution: 'Click the camera/lock icon in your browser URL bar, grant permission, and refresh.',
          };
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
          cameraErr = {
            type: 'NOT_FOUND',
            message: 'No physical webcam or video device was found.',
            solution: 'Connect a camera or use "Try with a sample image" mode below.',
          };
        } else {
          cameraErr = {
            type: 'UNKNOWN',
            message: error.message || 'Unable to access the camera.',
            solution: 'Ensure no other application is using your camera, and try again.',
          };
        }

        setCameraError(cameraErr);
        setIsCameraActive(false);
        return false;
      }
    },
    [facingMode, stream]
  );

  // Switch facing mode (front / back)
  const toggleFacingMode = useCallback(async () => {
    const nextMode = facingMode === 'user' ? 'environment' : 'user';
    await startCamera(nextMode);
  }, [facingMode, startCamera]);

  // Pause / Resume camera feed
  const togglePause = useCallback(() => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsPaused(!videoTrack.enabled);
      }
    }
  }, [stream]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return {
    videoRef,
    stream,
    isCameraActive,
    isPaused,
    facingMode,
    cameraError,
    startCamera,
    stopCamera,
    toggleFacingMode,
    togglePause,
    clearError: () => setCameraError(null),
  };
}
