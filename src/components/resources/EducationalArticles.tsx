import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, BookOpen, Trash2, Newspaper, Bookmark } from 'lucide-react';
import { ArticleResource, deleteCustomResource, DEFAULT_ARTICLES } from '@/services/resourceStore';
import { useAuth } from '@/context/AuthContext';

interface EducationalArticlesProps {
  searchQuery?: string;
  articles?: ArticleResource[];
  onDeleted?: () => void;
}

const EducationalArticles: React.FC<EducationalArticlesProps> = ({
  searchQuery = '',
  articles = DEFAULT_ARTICLES,
  onDeleted,
}) => {
  const { isAuthenticated } = useAuth();

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.source.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to remove the article "${title}"?`)) {
      await deleteCustomResource(id);
      if (onDeleted) onDeleted();
    }
  };

  if (filteredArticles.length === 0) {
    if (searchQuery.trim().length > 0) {
      return null; // Search has no article results, so let video results speak for themselves or empty state
    }
    return null;
  }

  return (
    <section className="py-16 bg-medical-beige/30 border-t border-medical-teal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-medical-teal/10 text-medical-teal mb-3">
            <Newspaper className="w-3.5 h-3.5 mr-1.5" />
            Clinical Publications & Columns
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl text-medical-charcoal mb-3">
            Articles & Publications by Dr. Soumya Hegde
          </h2>
          <p className="font-inter text-gray-600 text-sm sm:text-base leading-relaxed">
            Peer-reviewed research papers in medical journals, national newspaper columns in <em>The Hindu</em>,
            and clinical dementia guides written by or featuring Dr. Soumya Hegde.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <Card
              key={article.id || article.url}
              className="hover:shadow-xl transition-all duration-300 border-medical-teal/20 bg-white relative flex flex-col justify-between rounded-2xl overflow-hidden group hover:-translate-y-1"
            >
              <div>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-medical-teal/10 text-medical-teal">
                      <Bookmark className="w-3 h-3 mr-1" />
                      {article.category}
                    </span>

                    {isAuthenticated && article.isCustom && (
                      <button
                        onClick={() => handleDelete(article.id, article.title)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                        title="Delete article resource"
                        aria-label="Delete article"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <CardTitle className="font-playfair text-xl text-medical-charcoal leading-snug group-hover:text-medical-teal transition-colors">
                    {article.title}
                  </CardTitle>

                  <div className="flex items-center text-xs font-inter text-gray-500 pt-1">
                    <span className="font-semibold text-gray-700">Source:</span>
                    <span className="ml-1 px-2 py-0.5 rounded bg-gray-100 font-medium text-gray-700">
                      {article.source}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="font-inter text-gray-600 text-sm leading-relaxed line-clamp-4">
                    {article.description}
                  </p>
                </CardContent>
              </div>

              <div className="p-6 pt-0 mt-4 border-t border-gray-100">
                <Button
                  variant="outline"
                  className="w-full group/btn hover:bg-medical-teal hover:text-white hover:border-medical-teal transition-all duration-300 rounded-xl font-inter text-sm"
                  onClick={() => window.open(article.url, '_blank', 'noopener,noreferrer')}
                >
                  Read Full Article
                  <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationalArticles;