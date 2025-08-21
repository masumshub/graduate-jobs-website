import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Play, Trash2, Camera } from 'lucide-react';

interface VideoUploadProps {
  onVideoUpload: (file: File | null) => void;
  currentVideo?: File | null;
}

const VideoUpload: React.FC<VideoUploadProps> = ({ onVideoUpload, currentVideo }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      onVideoUpload(file);
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleRemove = () => {
    onVideoUpload(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="border-2 border-dashed border-gray-200 hover:border-blue-300 transition-colors">
      <CardContent className="p-6">
        {preview ? (
          <div className="space-y-4">
            <video
              ref={videoRef}
              src={preview}
              controls
              className="w-full max-w-md mx-auto rounded-lg"
              style={{ maxHeight: '300px' }}
            />
            <div className="flex justify-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4 mr-2" />
                Replace
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRemove}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Camera className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Upload Video Introduction
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Share a 30-60 second video to introduce yourself to employers
            </p>
            <Button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Upload className="w-4 h-4 mr-2" />
              Choose Video File
            </Button>
            <p className="text-xs text-gray-400 mt-2">
              MP4, MOV, or WebM • Max 50MB
            </p>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </CardContent>
    </Card>
  );
};

export default VideoUpload;