import { useState, useRef, useCallback, useEffect } from 'react';

export type CameraFacingMode = 'user' | 'environment';

export interface CameraError {
  type: 'PERMISSION_DENIED' | 'NOT_FOUND' | 'INSECURE_CONTEXT' | 'UNSUPPORTED' | 'IN_USE' | 'UNKNOWN';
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
  const streamRef = useRef<MediaStream | null>(null);

  const stopTracks = (target: MediaStream | null) => {
    if (target) {
      target.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // ignore
        }
      });
    }
  };

  // Stop camera tracks cleanly without stale closure bugs
  const stopCamera = useCallback(() => {
    stopTracks(streamRef.current);
    streamRef.current = null;
    setStream(null);
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
    setIsPaused(false);
  }, []);

  // Wait for video metadata so dimensions (> 0) exist immediately on live stream start
  const attachAndPlayVideo = async (video: HTMLVideoElement, mediaStream: MediaStream) => {
    video.srcObject = mediaStream;
    await new Promise<void>((resolve) => {
      if (video.readyState >= 1 && video.videoWidth > 0) {
        resolve();
        return;
      }
      const timeout = window.setTimeout(() => {
        video.removeEventListener('loadedmetadata', onMeta);
        resolve();
      }, 2500);
      const onMeta = () => {
        window.clearTimeout(timeout);
        video.removeEventListener('loadedmetadata', onMeta);
        resolve();
      };
      video.addEventListener('loadedmetadata', onMeta);
    });
    try {
      await video.play();
    } catch {
      // Autoplay might settle cleanly on user-triggered event
    }
  };

  const startCamera = useCallback(
    async (mode: CameraFacingMode = facingMode) => {
      setCameraError(null);

      const isLocalhost =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname === '[::1]';
      if (!window.isSecureContext && !isLocalhost) {
        setCameraError({
          type: 'INSECURE_CONTEXT',
          message: 'Webcam access requires a secure HTTPS connection.',
          solution: 'Open this site over HTTPS or localhost to enable the live camera.',
        });
        return false;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError({
          type: 'UNSUPPORTED',
          message: 'Your browser does not support camera capture.',
          solution: 'Try Chrome, Edge, or Safari, or switch to Upload Image mode.',
        });
        return false;
      }

      // Cleanly terminate previous stream before opening new one
      stopTracks(streamRef.current);
      streamRef.current = null;

      try {
        let mediaStream: MediaStream;
        try {
          mediaStream = await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: {
              facingMode: { ideal: mode },
              width: { ideal: 640 },
              height: { ideal: 480 },
              frameRate: { ideal: 30, max: 30 },
            },
          });
        } catch (constraintErr: unknown) {
          const e = constraintErr as Error;
          if (e.name === 'OverconstrainedError') {
            mediaStream = await navigator.mediaDevices.getUserMedia({
              audio: false,
              video: true,
            });
          } else {
            throw constraintErr;
          }
        }

        streamRef.current = mediaStream;
        setStream(mediaStream);
        setFacingMode(mode);
        setIsCameraActive(true);
        setIsPaused(false);

        if (videoRef.current) {
          await attachAndPlayVideo(videoRef.current, mediaStream);
        }

        return true;
      } catch (err: unknown) {
        const error = err as Error;
        let cameraErr: CameraError;

        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
          cameraErr = {
            type: 'PERMISSION_DENIED',
            message: 'Camera permission was denied.',
            solution: 'Allow camera access in your browser address bar settings and click Retry.',
          };
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
          cameraErr = {
            type: 'NOT_FOUND',
            message: 'No camera device detected.',
            solution: 'Connect a webcam or use the Upload Image tab to test photos.',
          };
        } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
          cameraErr = {
            type: 'IN_USE',
            message: 'Camera is busy or locked by another app.',
            solution: 'Close Zoom, Teams, or other camera tabs and click Retry.',
          };
        } else {
          cameraErr = {
            type: 'UNKNOWN',
            message: error.message || 'Unable to start camera.',
            solution: 'Verify camera permissions or switch to Upload Image mode.',
          };
        }

        setCameraError(cameraErr);
        setIsCameraActive(false);
        return false;
      }
    },
    [facingMode]
  );

  const toggleFacingMode = useCallback(async () => {
    const nextMode: CameraFacingMode = facingMode === 'user' ? 'environment' : 'user';
    return startCamera(nextMode);
  }, [facingMode, startCamera]);

  const togglePause = useCallback(() => {
    const active = streamRef.current;
    if (active) {
      const videoTrack = active.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsPaused(!videoTrack.enabled);
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      stopTracks(streamRef.current);
      streamRef.current = null;
    };
  }, []);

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
