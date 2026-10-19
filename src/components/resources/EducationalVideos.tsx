import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Trash2 } from 'lucide-react';
import { VideoResource, deleteCustomResource, DEFAULT_VIDEOS } from '@/services/resourceStore';
import { useAuth } from '@/context/AuthContext';

interface EducationalVideosProps {
  searchQuery?: string;
  videos?: VideoResource[];
  onDeleted?: () => void;
}

const EducationalVideos: React.FC<EducationalVideosProps> = ({
  searchQuery = '',
  videos = DEFAULT_VIDEOS,
  onDeleted,
}) => {
  const { isAuthenticated } = useAuth();

  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    video.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to remove the video "${title}"?`)) {
      await deleteCustomResource(id);
      if (onDeleted) onDeleted();
    }
  };

  if (filteredVideos.length === 0) {
    return (
      <section className="py-12 bg-white">
        <div className="text-center text-gray-500 font-inter">
          No video resources found matching "{searchQuery}"
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl text-medical-charcoal mb-6">
            Educational Videos
          </h2>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            Watch our collection of educational videos covering important topics in anxiety and mental health care for elderly patients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video) => (
            <Card key={video.id || video.videoId} className="hover:shadow-lg transition-shadow duration-300 relative group">
              <CardContent className="p-6">
                <div className="aspect-video mb-4 bg-gray-100 rounded-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="flex items-start justify-between space-x-2 mb-3">
                  <div className="flex items-start space-x-3">
                    <Play className="w-5 h-5 text-medical-teal flex-shrink-0 mt-1" />
                    <h3 className="font-playfair text-xl text-medical-charcoal">
                      {video.title}
                    </h3>
                  </div>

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
                <p className="font-inter text-gray-700 text-sm leading-relaxed">
                  {video.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationalVideos;
