import { useState, useRef } from 'react';
import { FolderLock, Plus, Trash2, FileText, Image, Film, File, Lock, Unlock, Eye, EyeOff } from 'lucide-react';
import { SafeFile } from '../types';

interface Props {
  files: SafeFile[];
  onAddFile: (file: SafeFile) => void;
  onRemoveFile: (id: string) => void;
}

export default function SafeFolder({ files, onAddFile, onRemoveFile }: Props) {
  const [isLocked, setIsLocked] = useState(true);
  const [pin, setPin] = useState('');
  const [storedPin, setStoredPin] = useState(() => {
    return localStorage.getItem('safefolder-pin') || '';
  });
  const [isSettingPin, setIsSettingPin] = useState(!storedPin);
  const [showPreview, setShowPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return Image;
      case 'video':
        return Film;
      case 'document':
        return FileText;
      default:
        return File;
    }
  };

  const getFileType = (mimeType: string): SafeFile['type'] => {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType.includes('pdf') || mimeType.includes('document') || mimeType.includes('text')) return 'document';
    return 'other';
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleSetPin = () => {
    if (pin.length >= 4) {
      localStorage.setItem('safefolder-pin', pin);
      setStoredPin(pin);
      setIsSettingPin(false);
      setIsLocked(false);
      setPin('');
    }
  };

  

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    Array.from(selectedFiles).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const newFile: SafeFile = {
          id: `file-${Date.now()}-${Math.random()}`,
          name: file.name,
          type: getFileType(file.type),
          size: formatFileSize(file.size),
          dateAdded: new Date().toISOString(),
          content: reader.result as string,
        };
        onAddFile(newFile);
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  if (isSettingPin) {
    return (
      <div className="space-y-4">
        <div className="text-center">
          <div className="mx-auto w-24 h-24 rounded-full bg-amber-500/20 flex items-center justify-center">
            <Lock className="w-12 h-12 text-amber-500" />
          </div>
          <h3 className="text-white font-medium mt-4">Set Your PIN</h3>
          <p className="text-gray-400 text-sm mt-1">Create a 4-digit PIN to secure your files</p>
        </div>

        <div className="flex justify-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center text-2xl font-bold ${
                pin[i] ? 'border-amber-500 bg-amber-500/10 text-amber-500' : 'border-gray-600 text-gray-600'
              }`}
            >
              {pin[i] ? '•' : ''}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map((num, i) => (
            <button
              key={i}
              onClick={() => {
                if (num === 'del') {
                  setPin(pin.slice(0, -1));
                } else if (num !== '' && pin.length < 4) {
                  setPin(pin + num);
                }
              }}
              className={`py-4 rounded-xl text-xl font-medium transition-all ${
                num === '' ? 'invisible' : 'bg-gray-800 text-white hover:bg-gray-700 active:scale-95'
              }`}
            >
              {num === 'del' ? '⌫' : num}
            </button>
          ))}
        </div>

        <button
          onClick={handleSetPin}
          disabled={pin.length < 4}
          className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-medium hover:from-amber-600 hover:to-amber-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Set PIN
        </button>
      </div>
    );
  }

  if (isLocked) {
    return (
      <div className="space-y-4">
        <div className="text-center">
          <div className="mx-auto w-24 h-24 rounded-full bg-amber-500/20 flex items-center justify-center">
            <FolderLock className="w-12 h-12 text-amber-500" />
          </div>
          <h3 className="text-white font-medium mt-4">Safe Folder Locked</h3>
          <p className="text-gray-400 text-sm mt-1">Enter your PIN to access</p>
        </div>

        <div className="flex justify-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center text-2xl font-bold ${
                pin[i] ? 'border-amber-500 bg-amber-500/10 text-amber-500' : 'border-gray-600 text-gray-600'
              }`}
            >
              {pin[i] ? '•' : ''}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map((num, i) => (
            <button
              key={i}
              onClick={() => {
                if (num === 'del') {
                  setPin(pin.slice(0, -1));
                } else if (num !== '' && pin.length < 4) {
                  const newPin = pin + num;
                  setPin(newPin);
                  if (newPin.length === 4) {
                    setTimeout(() => {
                      if (newPin === storedPin) {
                        setIsLocked(false);
                        setPin('');
                      } else {
                        setPin('');
                      }
                    }, 200);
                  }
                }
              }}
              className={`py-4 rounded-xl text-xl font-medium transition-all ${
                num === '' ? 'invisible' : 'bg-gray-800 text-white hover:bg-gray-700 active:scale-95'
              }`}
            >
              {num === 'del' ? '⌫' : num}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Unlock className="w-5 h-5 text-green-500" />
          <span className="text-white font-medium">Safe Folder</span>
        </div>
        <button
          onClick={() => setIsLocked(true)}
          className="px-3 py-1.5 bg-gray-800 text-gray-300 text-sm rounded-lg hover:bg-gray-700 transition-colors"
        >
          Lock
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        className="hidden"
        accept="image/*,video/*,.pdf,.doc,.docx,.txt"
      />

      {files.length === 0 ? (
        <div className="text-center py-8">
          <div className="mx-auto w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-3">
            <FolderLock className="w-8 h-8 text-gray-500" />
          </div>
          <p className="text-gray-400">No files in safe folder</p>
          <p className="text-gray-500 text-sm">Add files to keep them secure</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {files.map((file) => {
            const FileIcon = getFileIcon(file.type);
            return (
              <div
                key={file.id}
                className="bg-gray-800/50 rounded-xl p-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="p-2 rounded-lg bg-amber-500/20">
                    <FileIcon className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{file.name}</p>
                    <p className="text-gray-500 text-xs">{file.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {file.type === 'image' && file.content && (
                    <button
                      onClick={() => setShowPreview(showPreview === file.id ? null : file.id)}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                      {showPreview === file.id ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  )}
                  <button
                    onClick={() => onRemoveFile(file.id)}
                    className="p-2 text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showPreview && (
        <div className="bg-gray-800 rounded-xl p-2">
          <img
            src={files.find(f => f.id === showPreview)?.content}
            alt="Preview"
            className="w-full rounded-lg object-contain max-h-48"
          />
        </div>
      )}

      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-medium hover:from-amber-600 hover:to-amber-700 transition-all flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add Files
      </button>
    </div>
  );
}
