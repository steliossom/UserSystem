import { useRef } from "react";
import type { ChangeEvent } from "react";

interface PhotoUploadProps {
    photo: File | null;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

const PhotoUpload = ({ photo, onChange }: PhotoUploadProps) => {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div style={{ display: "flex", justifyContent: "center" }}>
            <input
                type="file"
                accept="image/*"
                ref={inputRef}
                style={{ display: "none" }}
                onChange={onChange}
            />
            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                style={{
                    width: "150px",
                    height: "150px",
                    border: "2px dashed #ccc",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    borderRadius: "50%", // 👈 πιο avatar style
                    cursor: "pointer",
                    background: "transparent",
                    borderStyle: "dashed",
                    transition: "0.2s",
                }}
            >
                {photo ? (
                    <img
                        src={URL.createObjectURL(photo)}
                        alt="selected"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                ) : (
                    <>
                        <span style={{ fontSize: "32px" }}>📷</span>
                        <span style={{ color: "#999", fontSize: "12px" }}>
                            Upload photo
                        </span>
                    </>
                )}
            </button>
        </div>
  );
};

export default PhotoUpload