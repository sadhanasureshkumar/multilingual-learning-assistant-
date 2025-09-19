'use client';

import { useState, useRef } from 'react';
import { CornerDownLeft, FileUp, Mic, Square, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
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
    if (file && file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setUploadedFiles([{ name: file.name, dataUri: reader.result as string }]);
        onFileUpload(file.name);
      };
    } else {
       toast({
        variant: "destructive",
        title: "Invalid File",
        description: "Please upload a PDF document.",
      })
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      const docUris = uploadedFiles.map(f => f.dataUri);
      onSendMessage(input, docUris);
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
    <form onSubmit={handleSubmit} className="relative">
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
      <Textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
        placeholder="Type your message or question..."
        className="pr-28 min-h-[52px] resize-none"
        disabled={isLoading}
      />
      <div className="absolute top-1/2 right-3 transform -translate-y-1/2 flex gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button type="button" size="icon" variant="ghost" onClick={() => fileInputRef.current?.click()}>
              <FileUp className="h-5 w-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent><p>Upload Document (PDF)</p></TooltipContent>
        </Tooltip>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="application/pdf" className="hidden" />

        <Tooltip>
          <TooltipTrigger asChild>
            <Button type="button" size="icon" variant={isRecording ? 'destructive' : 'ghost'} onClick={handleToggleRecording}>
              {isRecording ? <Square className="h-5 w-5"/> : <Mic className="h-5 w-5"/>}
            </Button>
          </TooltipTrigger>
          <TooltipContent><p>{isRecording ? 'Stop recording' : 'Use voice input'}</p></TooltipContent>
        </Tooltip>

        <Tooltip>
            <TooltipTrigger asChild>
                <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                    <CornerDownLeft className="h-5 w-5" />
                </Button>
            </TooltipTrigger>
            <TooltipContent><p>Send message</p></TooltipContent>
        </Tooltip>
      </div>
    </form>
  );
}
