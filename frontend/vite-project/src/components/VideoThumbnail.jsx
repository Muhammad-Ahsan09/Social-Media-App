
import { useEffect, useState } from "react";

const VideoThumbnail = ({ src, alt }) => {
    const [thumbnail, setThumbnail] = useState(null);

    useEffect(() => {
        const video = document.createElement("video");

        video.src = src;
        video.muted = true;
        video.preload = "auto";
        video.crossOrigin = "anonymous";

        const captureFrame = () => {
            if (!video.videoWidth || !video.videoHeight) return;

            const canvas = document.createElement("canvas");

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            const ctx = canvas.getContext("2d");
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            setThumbnail(canvas.toDataURL("image/jpeg", 0.85));

            video.removeAttribute("src");
            video.load();
        };

        const seekToFrame = () => {
            video.currentTime = Math.min(0.1, video.duration / 2);
        };

        video.addEventListener("loadedmetadata", seekToFrame);
        video.addEventListener("seeked", captureFrame);

        video.load();

        return () => {
            video.removeEventListener("loadedmetadata", seekToFrame);
            video.removeEventListener("seeked", captureFrame);
            video.removeAttribute("src");
            video.load();
        };
    }, [src]);

    return (
        <div className="relative w-full bg-[#17251F]">
            {thumbnail && (
                <img
                    src={thumbnail}
                    alt={alt}
                    className="absolute inset-0 h-full w-full object-contain"
                />
            )}

            <video
                src={src}
                controls
                muted
                loop
                playsInline
                preload="none"
                className="relative block h-auto max-h-[65vh] w-full object-contain"
                poster={thumbnail || undefined}
            />
        </div>
    );
};

export default VideoThumbnail;
