"use client";

import { useState, useCallback } from "react";

interface UploadedFile {
  url: string;
  name: string;
}

export function useMediaUpload() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = useCallback(async (fileList: FileList) => {
    setIsUploading(true);
    setError(null);

    try {
      // TODO: Implement presigned URL upload flow
      const uploaded: UploadedFile[] = [];
      for (const file of Array.from(fileList)) {
        // Validate file type
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
          throw new Error(`Tipo de ficheiro não suportado: ${file.name}`);
        }
        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
          throw new Error(`Ficheiro demasiado grande: ${file.name} (máx 5MB)`);
        }
        uploaded.push({ url: URL.createObjectURL(file), name: file.name });
      }

      setFiles((prev) => [...prev, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao fazer upload");
    } finally {
      setIsUploading(false);
    }
  }, []);

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  return { files, isUploading, error, upload, removeFile };
}
