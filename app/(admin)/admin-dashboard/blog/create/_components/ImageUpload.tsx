"use client";

import React, { useState } from "react";
import { Trash2, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

interface ImageUploadProps {
    onImageChange: (file: File | null) => void;
    defaultImage?: string;
}

export const ImageUpload = ({ onImageChange, defaultImage }: ImageUploadProps) => {
    const [preview, setPreview] = useState<string | null>(defaultImage || null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
                onImageChange(file);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setPreview(null);
        onImageChange(null);
    };

    return (
        <div className="bg-[#1e293b]/20 border border-white/10 rounded-2xl p-8 flex flex-col items-center shadow-lg">
            <div className="relative w-full flex justify-center">
                {preview ? (
                    <div style={{ position: "relative", display: "inline-block" }}>
                        {/* Delete Button - top-left corner of image */}
                        <button
                            type="button"
                            onClick={removeImage}
                            style={{
                                position: "absolute",
                                top: "10px",
                                right: "10px",
                                zIndex: 10,
                                background: "white",
                                border: "none",
                                borderRadius: "8px",
                                width: "36px",
                                height: "36px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                            }}
                        >
                            <Trash2 style={{ width: "18px", height: "18px", color: "#ef4444" }} />
                        </button>

                        {/* Image Preview */}
                        <Image
                            width={200}
                            height={200}
                            src={preview}
                            alt="Preview"
                            style={{
                                maxHeight: "400px",
                                maxWidth: "100%",
                                borderRadius: "10px",
                                border: "1px solid rgba(255,255,255,0.1)",
                                boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
                                display: "block",
                            }}
                        />
                    </div>
                ) : (
                    <label className="w-full max-w-md h-48 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-all group">
                        <div className="bg-[#1e293b]/40 p-4 rounded-full mb-3 group-hover:scale-110 transition-transform">
                            <ImageIcon className="h-8 w-8 text-gray-400" />
                        </div>
                        <span className="text-sm text-gray-500 font-medium">Click to upload featured image</span>
                        <input
                            type="file"
                            className="hidden"
                            onChange={handleFileChange}
                            accept="image/*"
                        />
                    </label>
                )}
            </div>
        </div>
    );
};