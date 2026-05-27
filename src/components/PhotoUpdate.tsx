import { useRef } from "react";
import type { ChangeEvent } from "react";

interface PhotoUploadProps {
    photo: File | null;
    existingPhoto?: string | null; // 👈 NEW
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

const PhotoUpdate = ({ photo, existingPhoto, onChange }: PhotoUploadProps) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const imageSrc = photo
        ? URL.createObjectURL(photo)
        : existingPhoto || null;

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
                    background: "#f1f1f1",
                    transition: "0.2s",
                }}
            >
                {imageSrc ? (
                    <img
                        src={imageSrc}
                        alt="profile"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />
                ) : (
                    <span style={{ fontSize: "50px" }}>👤</span>
                )}
            </button>
        </div>
    );
};

export default PhotoUpdate