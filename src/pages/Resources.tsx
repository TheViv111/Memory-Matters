import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ResourcesHero from '@/components/resources/ResourcesHero';
import VideoFolderExplorer from '@/components/resources/VideoFolderExplorer';
import EducationalArticles from '@/components/resources/EducationalArticles';
import AddResourceModal from '@/components/resources/AddResourceModal';
import { useResources } from '@/services/resourceStore';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Plus, ShieldCheck } from 'lucide-react';

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { videos, articles, reload } = useResources();
  const { isAuthenticated, userName } = useAuth();

  return (
    <div className="min-h-screen bg-medical-beige">
      <Navigation />
      <ResourcesHero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Admin Action Bar (Only visible when Dr. Soumya Hegde or Vivaan is authenticated) */}
      {isAuthenticated && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-8 relative z-20">
          <div className="bg-white/95 border-2 border-medical-teal/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg backdrop-blur-sm">
            <div className="flex items-center space-x-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-full bg-medical-teal/10 text-medical-teal flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="font-playfair text-lg font-bold text-medical-charcoal">
                  Portal Active — {userName}
                </p>
                <p className="font-inter text-xs text-gray-600">
                  Add new educational videos or clinical articles for patients and families.
                </p>
              </div>
            </div>
            <Button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-medical-teal hover:bg-medical-teal/90 text-white font-inter shadow-md hover:shadow-lg transition-all rounded-xl px-5 py-2.5 flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Resource
            </Button>
          </div>
        </div>
      )}

      {/* Foldered Video Explorer */}
      <VideoFolderExplorer
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery('')}
        videos={videos}
        onDeleted={reload}
      />

      {/* Verified Articles by Dr. Soumya Hegde */}
      <EducationalArticles
        searchQuery={searchQuery}
        articles={articles}
        onDeleted={reload}
      />

      <AddResourceModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdded={reload}
      />

      <Footer />
    </div>
  );
};

export default Resources;
