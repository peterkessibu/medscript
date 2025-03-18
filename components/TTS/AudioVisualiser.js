"use client";
import { useEffect, useRef } from "react";

export default function AudioVisualizer({ isRecognizing }) {
  const canvasRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    let audioContext;
    let analyser;
    let microphone;

    const startVisualization = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });

        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        microphone = audioContext.createMediaStreamSource(stream);

        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;
        microphone.connect(analyser);

        audioContextRef.current = audioContext;
        analyserRef.current = analyser;
        sourceRef.current = microphone;

        visualize();
      } catch (err) {
        console.error("Error accessing microphone:", err);
      }
    };

    const visualize = () => {
      if (!canvasRef.current || !analyserRef.current) return;

      const canvas = canvasRef.current;
      const canvasCtx = canvas.getContext("2d");
      const WIDTH = canvas.width;
      const HEIGHT = canvas.height;
      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      canvasCtx.clearRect(0, 0, WIDTH, HEIGHT);

      const draw = () => {
        animationRef.current = requestAnimationFrame(draw);

        analyserRef.current.getByteFrequencyData(dataArray);
        canvasCtx.clearRect(0, 0, WIDTH, HEIGHT);

        canvasCtx.fillStyle = "rgba(0, 0, 0, 0)";
        canvasCtx.fillRect(0, 0, WIDTH, HEIGHT);

        const barWidth = (WIDTH / bufferLength) * 2.5;

        for (let i = 0; i < bufferLength; i++) {
          const percent = dataArray[i] / 255;
          const barHeight = (percent * HEIGHT) / 3;

          // Calculate position for circular arrangement
          const angle = (i * 2 * Math.PI) / bufferLength;
          const radius = WIDTH / 2 - 10;
          const centerX = WIDTH / 2;
          const centerY = HEIGHT / 2;

          const startX = centerX + radius * Math.cos(angle);
          const startY = centerY + radius * Math.sin(angle);

          const endX = centerX + (radius + barHeight) * Math.cos(angle);
          const endY = centerY + (radius + barHeight) * Math.sin(angle);

          canvasCtx.strokeStyle = isRecognizing
            ? `rgb(239, 68, 68, ${0.5 + percent * 0.5})`
            : `rgb(59, 130, 246, ${0.5 + percent * 0.5})`;
          canvasCtx.lineWidth = barWidth;
          canvasCtx.beginPath();
          canvasCtx.moveTo(startX, startY);
          canvasCtx.lineTo(endX, endY);
          canvasCtx.stroke();
        }
      };

      draw();
    };

    startVisualization();

    return () => {
      cancelAnimationFrame(animationRef.current);
      if (sourceRef.current) {
        sourceRef.current.disconnect();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [isRecognizing]);

  return (
    <canvas
      ref={canvasRef}
      width={200}
      height={200}
      className="pointer-events-none absolute top-0 left-0 h-full w-full rounded-full"
    />
  );
}
