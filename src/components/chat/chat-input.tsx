'use client';

import { useState, useRef } from 'react';
import { CornerDownLeft, Mic, Square, X, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { Badge } from '../ui/badge';
import { useToast } from '@/hooks/use-toast';

interface ChatInputProps {
  onSendMessage: (message: string, documents: string[]) => void;
  onSendAudio: (audioDataUri: string) => void;
  onFileUpload: (fileName: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSendMessage, onSendAudio, onFileUpload, isLoading }: ChatInputProps) {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, dataUri: string}[]>([]);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleToggleRecording = () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
    } else {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          mediaRecorderRef.current = new MediaRecorder(stream);
          mediaRecorderRef.current.ondataavailable = (event) => {
            audioChunksRef.current.push(event.data);
          };
          mediaRecorderRef.current.onstop = () => {
            const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            reader.onloadend = () => {
              onSendAudio(reader.result as string);
              audioChunksRef.current = [];
            };
            stream.getTracks().forEach(track => track.stop());
          };
          mediaRecorderRef.current.start();
          setIsRecording(true);
        })
        .catch(err => {
          toast({
            variant: "destructive",
            title: "Microphone access denied",
            description: "Please allow microphone access in your browser settings to use voice input.",
          })
          console.error("Microphone access error:", err)
        });
    }
    setIsRecording(!isRecording);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/') || file.type === 'application/pdf') {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
          setUploadedFiles([{ name: file.name, dataUri: reader.result as string }]);
          onFileUpload(file.name);
        };
      } else {
        toast({
          variant: "destructive",
          title: "Invalid File Type",
          description: "Please upload an image or a PDF document.",
        });
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((input.trim() || uploadedFiles.length > 0) && !isLoading) {
      const docUris = uploadedFiles.map(f => f.dataUri);
      const messageToSend = input.trim() || `What is in this ${uploadedFiles[0].name.endsWith('.pdf') ? 'document' : 'image'}?`;
      onSendMessage(messageToSend, docUris);
      setInput('');
      setUploadedFiles([]);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFiles([]);
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
        {uploadedFiles.length > 0 && (
            <div className="absolute top-[-2.75rem] left-0">
                {uploadedFiles.map((file, index) => (
                    <Badge key={index} variant="secondary" className="mr-2">
                        {file.name}
                        <Button variant="ghost" size="icon" className="h-4 w-4 ml-1" onClick={handleRemoveFile}>
                            <X className="h-3 w-3" />
                        </Button>
                    </Badge>
                ))}
            </div>
        )}
        <form onSubmit={handleSubmit} className="relative rounded-lg bg-background border">
            <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                }
                }}
                placeholder="Type your question or upload a file..."
                className="h-12 pr-24 text-base bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                disabled={isLoading}
            />
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2 flex gap-1">
                 <TooltipProvider>
                 <Tooltip>
                    <TooltipTrigger asChild>
                         <Button type="button" size="icon" variant="ghost" onClick={() => fileInputRef.current?.click()}>
                            <Paperclip className="h-5 w-5" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent><p>Upload PDF or Image</p></TooltipContent>
                </Tooltip>
                 <Tooltip>
                    <TooltipTrigger asChild>
                        <Button type="button" size="icon" variant={isRecording ? 'destructive' : 'ghost'} onClick={handleToggleRecording}>
                            {isRecording ? <Square className="h-5 w-5"/> : <Mic className="h-5 w-5" />}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent><p>{isRecording ? 'Stop recording' : 'Start recording'}</p></TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button type="submit" size="icon" variant="ghost" disabled={isLoading || (!input.trim() && uploadedFiles.length === 0)}>
                            <CornerDownLeft className="h-5 w-5" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent><p>Send message</p></TooltipContent>
                </Tooltip>
                 </TooltipProvider>
            </div>
             <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="application/pdf,image/*" className="hidden" />
        </form>
    </div>
  );
}
