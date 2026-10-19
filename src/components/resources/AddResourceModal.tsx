import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Video, BookOpen, PlusCircle, Folder } from 'lucide-react';
import { addCustomResource, extractYouTubeId } from '@/services/resourceStore';

interface AddResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdded?: () => void;
}

const PRESET_FOLDERS = [
  'Anxiety in the Elderly',
  'Dementia & Memory Care',
  'Family Dynamics & Therapy',
  'Cognitive Health & Prevention',
];

const AddResourceModal: React.FC<AddResourceModalProps> = ({ isOpen, onClose, onAdded }) => {
  const [resourceType, setResourceType] = useState<'video' | 'article'>('video');

  // Video fields
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoFolder, setVideoFolder] = useState(PRESET_FOLDERS[0]);
  const [customFolder, setCustomFolder] = useState('');
  const [isCustomFolder, setIsCustomFolder] = useState(false);
  const [videoDescription, setVideoDescription] = useState('');

  // Article fields
  const [articleTitle, setArticleTitle] = useState('');
  const [articleSource, setArticleSource] = useState('');
  const [articleCategory, setArticleCategory] = useState('Caregiving');
  const [articleUrl, setArticleUrl] = useState('');
  const [articleDescription, setArticleDescription] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setVideoTitle('');
    setVideoUrl('');
    setVideoFolder(PRESET_FOLDERS[0]);
    setCustomFolder('');
    setIsCustomFolder(false);
    setVideoDescription('');
    setArticleTitle('');
    setArticleSource('');
    setArticleCategory('Caregiving');
    setArticleUrl('');
    setArticleDescription('');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      if (resourceType === 'video') {
        if (!videoTitle.trim()) {
          setError('Please provide a title for the video.');
          setIsSubmitting(false);
          return;
        }
        const videoId = extractYouTubeId(videoUrl);
        if (!videoId) {
          setError('Please provide a valid YouTube link or 11-character Video ID.');
          setIsSubmitting(false);
          return;
        }
        if (isCustomFolder && !customFolder.trim()) {
          setError('Please provide a name for the new folder.');
          setIsSubmitting(false);
          return;
        }
        if (!videoDescription.trim()) {
          setError('Please provide a brief description for the video.');
          setIsSubmitting(false);
          return;
        }

        const chosenFolder = isCustomFolder ? customFolder.trim() : videoFolder;

        await addCustomResource({
          type: 'video',
          title: videoTitle.trim(),
          videoId,
          folder: chosenFolder || 'General Resources',
          description: videoDescription.trim(),
        });
      } else {
        if (!articleTitle.trim()) {
          setError('Please provide a title for the article.');
          setIsSubmitting(false);
          return;
        }
        if (!articleSource.trim()) {
          setError('Please specify the source (e.g. The Hindu, Dementia Care Notes, Mayo Clinic).');
          setIsSubmitting(false);
          return;
        }
        if (!articleUrl.trim()) {
          setError('Please provide the full URL for the article.');
          setIsSubmitting(false);
          return;
        }
        if (!articleDescription.trim()) {
          setError('Please provide a brief summary of the article.');
          setIsSubmitting(false);
          return;
        }

        await addCustomResource({
          type: 'article',
          title: articleTitle.trim(),
          source: articleSource.trim(),
          category: articleCategory.trim() || 'General',
          url: articleUrl.trim(),
          description: articleDescription.trim(),
        });
      }

      resetForm();
      onClose();
      if (onAdded) onAdded();
    } catch (err) {
      console.error(err);
      setError('An error occurred while saving. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-medical-teal/20 shadow-2xl">
        <DialogHeader>
          <div className="flex items-center space-x-2 text-medical-teal mb-1">
            <PlusCircle className="w-5 h-5" />
            <span className="text-xs uppercase font-semibold tracking-wider font-inter">Doctor & Admin Portal</span>
          </div>
          <DialogTitle className="font-playfair text-2xl text-medical-charcoal">
            Add New Resource
          </DialogTitle>
          <DialogDescription className="font-inter text-gray-600 text-sm">
            Categorize educational videos into topic folders or add clinical publications.
          </DialogDescription>
        </DialogHeader>

        {/* Classification Selector */}
        <div className="grid grid-cols-2 gap-3 my-2">
          <button
            type="button"
            onClick={() => setResourceType('video')}
            className={`flex items-center justify-center space-x-2 p-3.5 rounded-xl border-2 transition-all font-inter text-sm font-medium ${
              resourceType === 'video'
                ? 'border-medical-teal bg-medical-teal/10 text-medical-teal shadow-sm'
                : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Educational Video</span>
          </button>

          <button
            type="button"
            onClick={() => setResourceType('article')}
            className={`flex items-center justify-center space-x-2 p-3.5 rounded-xl border-2 transition-all font-inter text-sm font-medium ${
              resourceType === 'article'
                ? 'border-medical-teal bg-medical-teal/10 text-medical-teal shadow-sm'
                : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Educational Article</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          {resourceType === 'video' ? (
            <>
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                  Video Title *
                </label>
                <Input
                  placeholder="e.g. Understanding Memory Changes in Seniors"
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  className="font-inter"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                  Topic Folder / Category *
                </label>
                <div className="space-y-2">
                  <select
                    value={isCustomFolder ? '__custom__' : videoFolder}
                    onChange={(e) => {
                      if (e.target.value === '__custom__') {
                        setIsCustomFolder(true);
                      } else {
                        setIsCustomFolder(false);
                        setVideoFolder(e.target.value);
                      }
                    }}
                    className="w-full h-10 px-3 py-2 text-sm bg-white border border-input rounded-md font-inter focus:outline-none focus:ring-2 focus:ring-medical-teal"
                  >
                    {PRESET_FOLDERS.map((f) => (
                      <option key={f} value={f}>
                        📁 {f}
                      </option>
                    ))}
                    <option value="__custom__">➕ Create New Topic Folder...</option>
                  </select>

                  {isCustomFolder && (
                    <div className="flex items-center space-x-2 pt-1">
                      <Folder className="w-4 h-4 text-medical-teal flex-shrink-0" />
                      <Input
                        placeholder="Enter new folder name (e.g. Sleep & Dementia)..."
                        value={customFolder}
                        onChange={(e) => setCustomFolder(e.target.value)}
                        className="font-inter text-sm"
                        autoFocus
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                  YouTube Link or Video ID *
                </label>
                <Input
                  placeholder="https://www.youtube.com/watch?v=... or ID"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="font-inter"
                />
                <p className="text-xs text-gray-500 mt-1 font-inter">
                  Paste any standard YouTube link (e.g. https://youtu.be/... or https://youtube.com/watch?v=...)
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                  Description *
                </label>
                <Textarea
                  placeholder="Provide a concise description of what patients and families will learn..."
                  value={videoDescription}
                  onChange={(e) => setVideoDescription(e.target.value)}
                  rows={3}
                  className="font-inter"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                  Article Title *
                </label>
                <Input
                  placeholder="e.g. Guide to Managing Caregiver Fatigue"
                  value={articleTitle}
                  onChange={(e) => setArticleTitle(e.target.value)}
                  className="font-inter"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                    Source / Publisher *
                  </label>
                  <Input
                    placeholder="e.g. The Hindu, Dementia Care Notes, Mayo Clinic"
                    value={articleSource}
                    onChange={(e) => setArticleSource(e.target.value)}
                    className="font-inter"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                    Category *
                  </label>
                  <select
                    value={articleCategory}
                    onChange={(e) => setArticleCategory(e.target.value)}
                    className="w-full h-10 px-3 py-2 text-sm bg-white border border-input rounded-md font-inter focus:outline-none focus:ring-2 focus:ring-medical-teal"
                  >
                    <option value="Memory Care & Clinics">Memory Care & Clinics</option>
                    <option value="Caregiver Resilience">Caregiver Resilience</option>
                    <option value="Alzheimer's & Brain Health">Alzheimer's & Brain Health</option>
                    <option value="Dementia Home Care">Dementia Home Care</option>
                    <option value="Clinical Research & Ethics">Clinical Research & Ethics</option>
                    <option value="Dementia Diagnosis & Epidemiology">Dementia Diagnosis & Epidemiology</option>
                    <option value="Psychotherapy & Clinical Care">Psychotherapy & Clinical Care</option>
                    <option value="Academic & Training Leadership">Academic & Training Leadership</option>
                    <option value="Medical Management">Medical Management</option>
                    <option value="Physical Care & Comfort">Physical Care & Comfort</option>
                    <option value="Daily Health & Hygiene">Daily Health & Hygiene</option>
                    <option value="Nutrition & Swallowing">Nutrition & Swallowing</option>
                    <option value="Palliative Care & Ethics">Palliative Care & Ethics</option>
                    <option value="Caregiver Support">Caregiver Support</option>
                    <option value="General Health">General Health</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                  Article URL *
                </label>
                <Input
                  placeholder="https://..."
                  value={articleUrl}
                  onChange={(e) => setArticleUrl(e.target.value)}
                  className="font-inter"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                  Brief Summary / Description *
                </label>
                <Textarea
                  placeholder="Brief overview of the article contents..."
                  value={articleDescription}
                  onChange={(e) => setArticleDescription(e.target.value)}
                  rows={3}
                  className="font-inter"
                />
              </div>
            </>
          )}

          {error && (
            <p className="text-red-600 text-xs font-inter bg-red-50 p-2.5 rounded-lg border border-red-200">
              {error}
            </p>
          )}

          <div className="flex justify-end space-x-3 pt-3 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
              className="font-inter text-gray-700"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-medical-teal hover:bg-medical-teal/90 text-white font-inter"
            >
              {isSubmitting ? 'Saving...' : 'Add Resource'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddResourceModal;
