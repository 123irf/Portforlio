import { useState, useRef, useEffect } from 'react';
import {
  LuX,
  LuUpload,
  LuLink,
  LuGithub,
  LuImage,
  LuSparkles,
  LuCheck,
  LuTrash2,
  LuRefreshCw,
} from 'react-icons/lu';
import { storeImageBlob, getImageBlob } from '../utils/videoStorage';

export default function ProjectModal({
  isOpen,
  onClose,
  onSave,
  initialData = null,
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [github, setGithub] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [imageMode, setImageMode] = useState('upload');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewSrc, setImagePreviewSrc] = useState('');
  const [existingImageKey, setExistingImageKey] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fileInputRef = useRef(null);
  const previewBlobUrlRef = useRef(null);

  // Initialize modal state when opened or initialData changes
  useEffect(() => {
    if (!isOpen) return;

    setErrorMsg('');
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setLink(initialData.link || '');
      setGithub(initialData.github || '');
      setTagsInput(Array.isArray(initialData.tags) ? initialData.tags.join(', ') : '');
      setImageFile(null);

      if (initialData.image) {
        if (initialData.image.startsWith('idb:')) {
          setImageMode('upload');
          setImageUrl('');
          setImagePreviewSrc('');
          setExistingImageKey(initialData.image);
          const key = initialData.image.replace('idb:', '');
          getImageBlob(key).then((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              previewBlobUrlRef.current = url;
              setImagePreviewSrc(url);
            }
          });
        } else {
          setImageMode('url');
          setImageUrl(initialData.image);
          setImagePreviewSrc(initialData.image);
          setExistingImageKey('');
        }
      } else {
        setImageMode('upload');
        setImageUrl('');
        setImagePreviewSrc('');
        setExistingImageKey('');
      }
    } else {
      // New project default state
      setTitle('');
      setDescription('');
      setLink('');
      setGithub('');
      setTagsInput('');
      setImageMode('upload');
      setImageUrl('');
      setImageFile(null);
      setImagePreviewSrc('');
      setExistingImageKey('');
    }

    return () => {
      if (previewBlobUrlRef.current) {
        URL.revokeObjectURL(previewBlobUrlRef.current);
        previewBlobUrlRef.current = null;
      }
    };
  }, [isOpen, initialData]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, WebP, or GIF).');
      return;
    }

    setErrorMsg('');
    setImageFile(file);

    if (previewBlobUrlRef.current) {
      URL.revokeObjectURL(previewBlobUrlRef.current);
    }
    const localUrl = URL.createObjectURL(file);
    previewBlobUrlRef.current = localUrl;
    setImagePreviewSrc(localUrl);
    setExistingImageKey('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileChange(file);
  };

  const clearImage = () => {
    if (previewBlobUrlRef.current) {
      URL.revokeObjectURL(previewBlobUrlRef.current);
      previewBlobUrlRef.current = null;
    }
    setImageFile(null);
    setImageUrl('');
    setImagePreviewSrc('');
    setExistingImageKey('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Please enter a project title.');
      return;
    }

    try {
      setIsSaving(true);
      setErrorMsg('');

      let finalImage = '';

      if (imageFile) {
        const key = `img_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
        await storeImageBlob(key, imageFile);
        finalImage = `idb:${key}`;
      } else if (existingImageKey) {
        finalImage = existingImageKey;
      } else if (imageMode === 'url' && imageUrl.trim()) {
        finalImage = imageUrl.trim();
      }

      // Parse tags
      const tags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const projectData = {
        id: initialData?.id || `proj_${Date.now()}`,
        title: title.trim(),
        description: description.trim(),
        link: link.trim(),
        github: github.trim(),
        image: finalImage,
        tags,
      };

      onSave(projectData);
      onClose();
    } catch (err) {
      console.error('Failed to save project:', err);
      setErrorMsg('Error saving image. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Dialog Card */}
      <div
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-[#090d16] border border-blue-500/30 shadow-[0_0_50px_rgba(0,112,255,0.25)] text-white overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 bg-gradient-to-r from-blue-950/40 to-transparent">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 border border-blue-500/40 text-blue-400">
              <LuSparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">
                {initialData ? 'Edit Project' : 'Add New Project'}
              </h3>
              <p className="text-xs text-gray-400">
                Configure project details and showcase image
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LuX className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {errorMsg && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-2.5 text-xs text-red-300">
              {errorMsg}
            </div>
          )}

          {/* Project Title */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5">
              Project Title <span className="text-sky-400">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Kidzofi Platform, SaaS Dashboard..."
              className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
          </div>

          {/* Project URL & GitHub URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5">
                <LuLink className="h-3.5 w-3.5 text-sky-400" />
                <span>Project URL (Live Demo)</span>
              </label>
              <input
                type="url"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5">
                <LuGithub className="h-3.5 w-3.5 text-sky-400" />
                <span>GitHub Repository (Optional)</span>
              </label>
              <input
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe key features, challenges solved, architecture, and results..."
              className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400 resize-none"
            />
          </div>

          {/* Tech Stack Tags */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5">
              Technologies / Tags (comma separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="React, Node.js, PostgreSQL, Tailwind CSS"
              className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
          </div>

          {/* Project Image Section */}
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                <LuImage className="h-4 w-4" />
                <span>Project Showcase Image</span>
              </label>

              {/* Toggle Upload vs URL */}
              <div className="flex items-center rounded-lg bg-black/60 p-0.5 border border-white/10 text-xs">
                <button
                  type="button"
                  onClick={() => setImageMode('upload')}
                  className={`rounded-md px-3 py-1 font-medium transition-colors ${
                    imageMode === 'upload'
                      ? 'bg-sky-500 text-white shadow'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Upload File
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode('url')}
                  className={`rounded-md px-3 py-1 font-medium transition-colors ${
                    imageMode === 'url'
                      ? 'bg-sky-500 text-white shadow'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Image URL
                </button>
              </div>
            </div>

            {/* Image Input Based on Mode */}
            {imageMode === 'upload' ? (
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFileChange(f);
                  }}
                  className="hidden"
                />

                {!imagePreviewSrc ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/20 p-6 text-center cursor-pointer hover:border-sky-400/80 hover:bg-sky-500/[0.04] transition-all"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 mb-2">
                      <LuUpload className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-white">
                      Click to browse or drag & drop an image
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Supports PNG, JPG, WebP, and GIF images.
                    </p>
                  </div>
                ) : null}
              </div>
            ) : (
              <div>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setImagePreviewSrc(e.target.value);
                    setImageFile(null);
                    setExistingImageKey('');
                  }}
                  placeholder="https://example.com/project-screenshot.webp"
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
                />
              </div>
            )}

            {/* Image Preview */}
            {imagePreviewSrc && (
              <div className="relative mt-3 rounded-xl overflow-hidden border border-sky-500/30 bg-black aspect-video">
                <img src={imagePreviewSrc} alt="Project preview" className="h-full w-full object-cover" />
                <div className="absolute top-2 left-2 flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-sky-300 border border-sky-500/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse"></span>
                  <span>Image Preview</span>
                </div>

                <div className="absolute top-2 right-2 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={clearImage}
                    title="Remove Image"
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500/80 text-white hover:bg-red-500 transition-colors"
                  >
                    <LuTrash2 className="h-3 w-3" />
                  </button>
                </div>

                {imageFile && (
                  <div className="absolute bottom-2 left-2 rounded-lg bg-black/80 px-2 py-0.5 text-[11px] text-gray-300 border border-white/10">
                    {imageFile.name} ({(imageFile.size / (1024 * 1024)).toFixed(1)} MB)
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,112,255,0.4)] hover:from-blue-500 hover:to-sky-400 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <LuRefreshCw className="h-4 w-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <LuCheck className="h-4 w-4" />
                  <span>{initialData ? 'Update Project' : 'Save Project'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
