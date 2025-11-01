
import React, { useState, useEffect, useCallback } from 'react';
import type { Note, NoteFile } from '../../types';

interface NoteModalProps {
  note: Note | null;
  onSave: (note: Note) => void;
  onDelete: (noteId: string) => void;
  onClose: () => void;
}

const FileViewer: React.FC<{ file: NoteFile }> = ({ file }) => {
    if (file.type === 'application/pdf') {
        return <iframe src={file.dataUrl} className="w-full h-96 rounded-md border border-white/20" title={file.name}></iframe>
    }
    if (file.type.startsWith('image/')) {
        return <img src={file.dataUrl} alt={file.name} className="max-w-full max-h-96 object-contain mx-auto rounded-md" />
    }
    return (
        <div className="text-center p-8 bg-black/20 rounded-md">
            <p className="text-slate-300">Preview is not available for this file type.</p>
            <a href={file.dataUrl} download={file.name} className="mt-2 inline-block text-cyan-400 hover:text-cyan-300 transition">
                Download {file.name}
            </a>
        </div>
    )
}

const NoteModal: React.FC<NoteModalProps> = ({ note, onSave, onDelete, onClose }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [currentFile, setCurrentFile] = useState<NoteFile | undefined>(undefined);
  const [fileError, setFileError] = useState<string>('');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setBody(note.body);
      setCurrentFile(note.file);
    }
  }, [note]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxSizeBytes = 50 * 1024 * 1024; // 50 MB
    if (file.size > maxSizeBytes) {
      setFileError('File size exceeds 50MB limit.');
      e.target.value = '';
      return;
    }
    setFileError('');

    const reader = new FileReader();
    reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setCurrentFile({ name: file.name, type: file.type, dataUrl });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const noteToSave: Note = {
      id: note?.id || Date.now().toString(),
      title: title.trim() || 'Untitled',
      body: body.trim(),
      file: currentFile,
      created: note?.created || Date.now()
    };
    onSave(noteToSave);
  };

  const handleDelete = () => {
    if (note && window.confirm('Are you sure you want to delete this note?')) {
        onDelete(note.id);
    }
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl animate-fade-in-up">
      <div className="flex items-start justify-between">
        <h4 className="font-semibold text-lg text-white">{note ? 'Edit Note' : 'New Note'}</h4>
        <button onClick={onClose} className="text-slate-400 hover:text-white transition">✕</button>
      </div>

      <div className="mt-4 space-y-4">
        {currentFile && <FileViewer file={currentFile} />}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full p-3 rounded-md bg-transparent border border-white/20 focus:ring-2 focus:ring-violet-500 focus:outline-none transition"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={6}
          placeholder="Write your note..."
          className="w-full p-3 rounded-md bg-transparent border border-white/20 focus:ring-2 focus:ring-violet-500 focus:outline-none transition"
        ></textarea>
        
        <div>
          <label htmlFor="noteFile" className="text-sm text-slate-400">
            {currentFile ? 'Change attachment' : 'Attach File'} (PDF, image, etc. - Max 50 MB)
          </label>
          <div className="flex items-center gap-3 mt-1">
            <input
              type="file"
              id="noteFile"
              onChange={handleFileChange}
              className="w-full p-2 text-sm rounded-md bg-transparent border border-white/20 text-slate-300 file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-violet-500/20 file:text-violet-300 hover:file:bg-violet-500/40"
            />
            {currentFile && <button onClick={() => { setCurrentFile(undefined); (document.getElementById('noteFile') as HTMLInputElement).value = '' }} className="text-xs text-red-400 hover:underline">Remove</button>}
          </div>
          {fileError && <div className="text-xs text-red-500 mt-1">{fileError}</div>}
        </div>
      </div>
      
      <div className="flex justify-end gap-3 mt-5">
        {note && <button onClick={handleDelete} className="px-4 py-2 rounded-md bg-red-600/80 hover:bg-red-600 text-white font-semibold transition">Delete</button>}
        <button onClick={onClose} className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 transition-colors">Cancel</button>
        <button onClick={handleSave} className="px-5 py-2 rounded-md bg-gradient-to-r from-cyan-500 to-violet-500 text-slate-900 font-semibold transition-transform hover:scale-105">Save</button>
      </div>
    </div>
  );
};

export default NoteModal;
