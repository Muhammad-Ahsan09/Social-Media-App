
import { useEffect, useRef, useState } from "react";

const VideoThumbnail = ({ src, alt = "Video", page = "Feed" }) => {
    const videoRef = useRef(null);
    const [thumbnail, setThumbnail] = useState(null);
    const [thumbnailFailed, setThumbnailFailed] = useState(false);

    useEffect(() => {
        const video = videoRef.current;

        if (!video || !src) return;

        let cancelled = false;
        let observer;
        let frameCallbackId = null;
        let fallbackTimer = null;

        let isVisible = false;
        let candidates = [];
        let candidateIndex = 0;
        let bestFrame = null;
        let capturePending = false;

        // Play only when visible.
        const updatePlayback = () => {
            if (cancelled) return;

            if (isVisible) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        };

        // Check whether a frame is sufficiently visible.
        const isUsableFrame = (imageData) => {
            let brightness = 0;
            let samples = 0;

            for (let i = 0; i < imageData.length; i += 400) {
                brightness += (
                    imageData[i] +
                    imageData[i + 1] +
                    imageData[i + 2]
                ) / 3;

                samples++;
            }

            return samples > 0 && brightness / samples > 12;
        };

        // Capture the current decoded frame.
        const captureFrame = () => {
            if (
                cancelled ||
                !video.videoWidth ||
                !video.videoHeight
            ) {
                return;
            }

            try {
                const canvas = document.createElement("canvas");

                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                const ctx = canvas.getContext("2d");

                ctx.drawImage(
                    video,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                const imageData = ctx.getImageData(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                const frame = canvas.toDataURL("image/jpeg", 0.85);

                // Keep the first available frame as a fallback.
                if (!bestFrame) {
                    bestFrame = frame;
                }

                if (isUsableFrame(imageData.data)) {
                    setThumbnail(frame);
                    capturePending = false;
                } else {
                    tryNextFrame();
                }

            } catch (error) {
                console.warn("Thumbnail extraction failed:", error);
                finishWithFallback();
            }
        };

        // Wait until the browser has decoded and presented a frame.
        const waitForFrame = () => {
            if (cancelled || capturePending) return;

            capturePending = true;

            if (video.requestVideoFrameCallback) {
                frameCallbackId = video.requestVideoFrameCallback(() => {
                    frameCallbackId = null;
                    capturePending = false;
                    captureFrame();
                });
            } else {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        capturePending = false;
                        captureFrame();
                    });
                });
            }
        };

        const finishWithFallback = () => {
            if (cancelled) return;

            capturePending = false;

            if (bestFrame) {
                setThumbnail(bestFrame);
            } else {
                setThumbnailFailed(true);
            }
        };

        // Try another timestamp if the current frame is black.
        const tryNextFrame = () => {
            if (cancelled) return;

            capturePending = false;

            if (candidateIndex >= candidates.length) {
                finishWithFallback();
                return;
            }

            const nextTime = candidates[candidateIndex++];

            if (Math.abs(video.currentTime - nextTime) < 0.01) {
                waitForFrame();
            } else {
                video.currentTime = nextTime;
            }
        };

        const handleMetadata = () => {
            if (
                !Number.isFinite(video.duration) ||
                video.duration <= 0
            ) {
                finishWithFallback();
                return;
            }

            candidates = [
                ...new Set(
                    [0.25, 0.5, 1, 2]
                        .filter(time => time < video.duration)
                )
            ];

            // Very short videos may have no candidate timestamps.
            if (!candidates.length) {
                candidates = [0];
            }

            candidateIndex = 0;
            tryNextFrame();
        };

        const handleSeeked = () => {
            waitForFrame();
        };

        const handleError = () => {
            finishWithFallback();
        };

        // Thumbnail extraction events.
        video.addEventListener("loadedmetadata", handleMetadata);
        video.addEventListener("seeked", handleSeeked);
        video.addEventListener("error", handleError);

        // Independent autoplay observer.
        observer = new IntersectionObserver(
            ([entry]) => {
                isVisible =
                    entry.isIntersecting &&
                    entry.intersectionRatio >= 0.5;

                updatePlayback();
            },
            {
                threshold: [0, 0.5]
            }
        );

        observer.observe(video);

        // Prevent thumbnail extraction from taking too long.
        fallbackTimer = setTimeout(() => {
            if (!thumbnail && !cancelled) {
                finishWithFallback();
            }
        }, 10000);

        video.load();

        return () => {
            cancelled = true;

            observer?.disconnect();

            video.removeEventListener("loadedmetadata", handleMetadata);
            video.removeEventListener("seeked", handleSeeked);
            video.removeEventListener("error", handleError);

            if (fallbackTimer) {
                clearTimeout(fallbackTimer);
            }

            if (
                frameCallbackId !== null &&
                video.cancelVideoFrameCallback
            ) {
                video.cancelVideoFrameCallback(frameCallbackId);
            }

            video.pause();
        };

    }, [src]);

    return (
        <div className="relative w-full overflow-hidden bg-[#17251F]">
            <video
                ref={videoRef}
                src={src}
                crossOrigin="anonymous"
                muted={page === "Discover"}
                loop
                controls
                playsInline
                preload="metadata"
                poster={thumbnail || undefined}
                aria-label={alt}
                className="block h-auto max-h-[65vh] w-full object-contain"
            />

            {thumbnail && (
                <img
                    src={thumbnail}
                    alt={alt}
                    className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                    onLoad={(event) => {
                        const video = videoRef.current;

                        if (video && !video.paused) {
                            event.currentTarget.style.opacity = "0";
                        }
                    }}
                />
            )}
        </div>
    );
};

export default VideoThumbnail;
