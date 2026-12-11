import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Folder,
  FolderOpen,
  Play,
  Trash2,
  ArrowLeft,
  Search,
  Video as VideoIcon,
  Layers,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { VideoResource, deleteCustomResource, DEFAULT_VIDEOS } from '@/services/resourceStore';
import { useAuth } from '@/context/AuthContext';

interface VideoFolderExplorerProps {
  searchQuery?: string;
  onClearSearch?: () => void;
  videos?: VideoResource[];
  onDeleted?: () => void;
}

interface FolderSummary {
  name: string;
  count: number;
  description: string;
  previewTitles: string[];
}

const FOLDER_DESCRIPTIONS: Record<string, string> = {
  'Anxiety in the Elderly':
    'Clinical insights on symptoms, diagnosis, evidence-based treatments, FAQs, and senior spouse guidance.',
  'Dementia & Memory Care':
    'Specialized care models, memory clinics, community support, and managing cognitive decline in Indian healthcare.',
  'Family Dynamics & Therapy':
    'Navigating resistance to mental health therapy, safety when parents live alone, and family communication.',
  'Cognitive Health & Prevention':
    'Late-life cognitive changes, adaptive vs maladaptive anxiety, and preventive mental wellness strategies.',
};

const VideoFolderExplorer: React.FC<VideoFolderExplorerProps> = ({
  searchQuery = '',
  onClearSearch,
  videos = DEFAULT_VIDEOS,
  onDeleted,
}) => {
  const { isAuthenticated } = useAuth();
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);

  // Group videos by folder
  const folderMap = useMemo(() => {
    const map = new Map<string, VideoResource[]>();
    videos.forEach((video) => {
      const folderName = video.folder?.trim() || 'General Resources';
      if (!map.has(folderName)) {
        map.set(folderName, []);
      }
      map.get(folderName)!.push(video);
    });
    return map;
  }, [videos]);

  // Summaries for the folder grid view
  const folders: FolderSummary[] = useMemo(() => {
    const list: FolderSummary[] = [];
    folderMap.forEach((vids, name) => {
      list.push({
        name,
        count: vids.length,
        description:
          FOLDER_DESCRIPTIONS[name] ||
          `Collection of ${vids.length} educational video${vids.length === 1 ? '' : 's'} on this topic.`,
        previewTitles: vids.slice(0, 2).map((v) => v.title),
      });
    });
    return list;
  }, [folderMap]);

  // Check if search is active
  const isSearchActive = searchQuery.trim().length > 0;

  // Filtered videos when searching globally
  const searchResults = useMemo(() => {
    if (!isSearchActive) return [];
    const q = searchQuery.toLowerCase().trim();
    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        (v.folder && v.folder.toLowerCase().includes(q))
    );
  }, [videos, isSearchActive, searchQuery]);

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to remove the video "${title}"?`)) {
      await deleteCustomResource(id);
      if (onDeleted) onDeleted();
    }
  };

  // If search is active, show flat global search results across all folders
  if (isSearchActive) {
    return (
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Header Banner */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-medical-teal/5 border border-medical-teal/20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-medical-teal text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-playfair text-xl font-bold text-medical-charcoal">
                  Search Results for "{searchQuery}"
                </h3>
                <p className="font-inter text-xs text-gray-600">
                  {searchResults.length} video{searchResults.length === 1 ? '' : 's'} matched across all folders
                </p>
              </div>
            </div>

            {onClearSearch && (
              <Button
                variant="outline"
                size="sm"
                onClick={onClearSearch}
                className="font-inter text-medical-charcoal hover:bg-medical-teal hover:text-white transition-colors"
              >
                Clear Search & View Folders
              </Button>
            )}
          </div>

          {searchResults.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl bg-gray-50 border border-gray-200">
              <VideoIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="font-playfair text-lg text-gray-700 mb-2">No videos matched "{searchQuery}"</p>
              <p className="font-inter text-sm text-gray-500 max-w-md mx-auto mb-5">
                Try searching for other keywords like "anxiety", "medication", "family", or explore our folders below.
              </p>
              {onClearSearch && (
                <Button onClick={onClearSearch} className="bg-medical-teal text-white font-inter">
                  Back to All Folders
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {searchResults.map((video) => (
                <Card
                  key={video.id || video.videoId}
                  className="hover:shadow-lg transition-all duration-300 relative group flex flex-col justify-between border-medical-teal/15"
                >
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="aspect-video mb-4 bg-gray-100 rounded-lg overflow-hidden shadow-inner">
                      <iframe
                        width="100%"
                        height="100%"
                        src={video.embedUrl || `https://www.youtube.com/embed/${video.videoId}`}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      ></iframe>
                    </div>

                    <div className="mb-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-medical-teal/10 text-medical-teal">
                        <Folder className="w-3 h-3 mr-1" />
                        {video.folder || 'General Resources'}
                      </span>
                    </div>

                    <div className="flex items-start justify-between space-x-2 mb-3">
                      <div className="flex items-start space-x-2">
                        <Play className="w-4 h-4 text-medical-teal flex-shrink-0 mt-1" />
                        <h4 className="font-playfair text-lg text-medical-charcoal font-semibold leading-snug">
                          {video.title}
                        </h4>
                      </div>

                      {isAuthenticated && video.isCustom && (
                        <button
                          onClick={() => handleDelete(video.id, video.title)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                          title="Delete video"
                          aria-label="Delete video"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {video.segmentLabel && <p className="text-xs font-inter text-medical-teal mb-2">{video.segmentLabel}</p>}

                    <p className="font-inter text-gray-600 text-sm leading-relaxed mt-auto">
                      {video.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  // Inside a selected folder
  if (selectedFolder !== null) {
    const currentVideos = folderMap.get(selectedFolder) || [];
    return (
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb & Navigation Bar */}
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-white border border-medical-teal/20 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center flex-wrap gap-2 text-sm font-inter text-gray-600">
              <button
                onClick={() => setSelectedFolder(null)}
                className="flex items-center text-medical-teal hover:underline font-medium"
              >
                <Layers className="w-4 h-4 mr-1.5" />
                All Folders
              </button>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <span className="flex items-center font-semibold text-medical-charcoal">
                <FolderOpen className="w-4 h-4 text-medical-teal mr-1.5" />
                {selectedFolder}
              </span>
              <span className="ml-2 text-xs px-2.5 py-0.5 rounded-full bg-medical-teal/10 text-medical-teal font-medium">
                {currentVideos.length} video{currentVideos.length === 1 ? '' : 's'}
              </span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedFolder(null)}
              className="flex items-center self-start sm:self-auto border-medical-teal/30 text-medical-charcoal hover:bg-medical-teal hover:text-white transition-colors rounded-xl font-inter text-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
              Back to All Folders
            </Button>
          </div>

          {/* Folder Header */}
          <div className="mb-8">
            <h2 className="font-playfair text-2xl sm:text-3xl text-medical-charcoal mb-2">
              {selectedFolder}
            </h2>
            <p className="font-inter text-gray-600 text-sm sm:text-base max-w-3xl">
              {FOLDER_DESCRIPTIONS[selectedFolder] ||
                `Browse all educational videos categorized under ${selectedFolder}.`}
            </p>
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentVideos.map((video) => (
              <Card
                key={video.id || video.videoId}
                className="hover:shadow-lg transition-all duration-300 relative group flex flex-col justify-between border-medical-teal/15"
              >
                <CardContent className="p-5 flex-1 flex flex-col">
                  <div className="aspect-video mb-4 bg-gray-100 rounded-lg overflow-hidden shadow-inner">
                    <iframe
                      width="100%"
                      height="100%"
                      src={video.embedUrl || `https://www.youtube.com/embed/${video.videoId}`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>

                  <div className="flex items-start justify-between space-x-2 mb-3">
                    <div className="flex items-start space-x-2">
                      <Play className="w-4 h-4 text-medical-teal flex-shrink-0 mt-1" />
                      <h3 className="font-playfair text-lg text-medical-charcoal font-semibold leading-snug">
                        {video.title}
                      </h3>
                    </div>

                    {video.segmentLabel && <p className="text-xs font-inter text-medical-teal mb-2">{video.segmentLabel}</p>}

                    {isAuthenticated && video.isCustom && (
                      <button
                        onClick={() => handleDelete(video.id, video.title)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                        title="Delete video resource"
                        aria-label="Delete video"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <p className="font-inter text-gray-600 text-sm leading-relaxed mt-auto">
                    {video.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Root Folders View (File Explorer Style)
  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-medical-teal/10 text-medical-teal mb-3">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Organized Video Topics
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl text-medical-charcoal mb-4">
            Educational Video Library
          </h2>
          <p className="font-inter text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Choose a broad topic folder below to view related clinical discussions by Dr. Soumya Hegde,
            or search above for specific terms.
          </p>
          <p className="font-inter text-xs text-gray-400 mt-2">
            Tip: Click or double-click any folder to explore its contents.
          </p>
        </div>

        {/* Folders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {folders.map((folder) => (
            <div
              key={folder.name}
              tabIndex={0}
              role="button"
              aria-label={`Open folder: ${folder.name}`}
              onClick={() => setSelectedFolder(folder.name)}
              onDoubleClick={() => setSelectedFolder(folder.name)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedFolder(folder.name);
                }
              }}
              className="group cursor-pointer text-left bg-gradient-to-br from-white to-gray-50/80 border-2 border-medical-teal/15 hover:border-medical-teal rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-medical-teal flex flex-col justify-between"
            >
              <div>
                {/* Folder Top Bar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-medical-teal/10 group-hover:bg-medical-teal group-hover:text-white text-medical-teal flex items-center justify-center transition-colors duration-300 shadow-sm">
                    <Folder className="w-7 h-7 group-hover:hidden" />
                    <FolderOpen className="w-7 h-7 hidden group-hover:block" />
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 group-hover:bg-medical-teal/10 group-hover:text-medical-teal transition-colors">
                    <VideoIcon className="w-3 h-3 mr-1" />
                    {folder.count} {folder.count === 1 ? 'video' : 'videos'}
                  </span>
                </div>

                {/* Folder Name & Description */}
                <h3 className="font-playfair text-xl font-bold text-medical-charcoal group-hover:text-medical-teal transition-colors mb-2">
                  {folder.name}
                </h3>
                <p className="font-inter text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  {folder.description}
                </p>

                {/* Preview sample titles */}
                {folder.previewTitles.length > 0 && (
                  <div className="pt-3 border-t border-gray-100 text-xs text-gray-500 font-inter space-y-1">
                    <p className="font-medium text-gray-600 text-[11px] uppercase tracking-wider">
                      Includes:
                    </p>
                    {folder.previewTitles.map((t, idx) => (
                      <p key={idx} className="truncate text-gray-500 flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-medical-teal mr-2 flex-shrink-0" />
                        <span className="truncate">{t}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Button Affordance */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-medical-teal group-hover:text-medical-teal font-inter">
                <span className="group-hover:underline">Open Folder</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoFolderExplorer;
