import React, { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/library";

export default function DniScanner({ onResult }) {
  const videoRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();
    let stop = false;

    async function startCamera() {
      try {
        setMessage("Requesting camera...");
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        if (videoRef.current) videoRef.current.srcObject = stream;
        await videoRef.current.play();

        setMessage("Scanning...");
        setScanning(true);

        // decode continuously from video device
        codeReader.decodeFromVideoDevice(
          null, // null = first available camera
          videoRef.current,
          (result, err) => {
            if (result) {
              setMessage("Found: " + result.getText());
              if (onResult) onResult(result.getText());
              // stop scanning
              stop = true;
              codeReader.reset();
              stream.getTracks().forEach((t) => t.stop());
              setScanning(false);
            } else if (err && err.name !== "NotFoundException") {
              console.debug(err);
            }
          }
        );
      } catch (e) {
        console.error(e);
        setMessage("Camera error: " + (e.message || e));
      }
    }

    startCamera();

    return () => {
      setScanning(false);
      try {
        const stream = videoRef.current?.srcObject;
        if (stream) {
          stream.getTracks().forEach((t) => t.stop());
        }
      } catch {}
    };
  }, [onResult]);

  return (
    <div style={{ maxWidth: 640 }}>
      <div style={{ position: "relative" }}>
        <video ref={videoRef} style={{ width: "100%", borderRadius: 8 }} playsInline muted />
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            background: "rgba(0,0,0,0.5)",
            color: "#fff",
            padding: "4px 8px",
            borderRadius: 6,
          }}
        >
          {scanning ? "Scanning…" : "Idle"}
        </div>
      </div>
      <p>{message}</p>
      <p style={{ fontSize: 12, color: "#666" }}>
        Tips: use a recent phone, good lighting, hold the card steady and fill most of the frame.
      </p>
    </div>
  );
}
