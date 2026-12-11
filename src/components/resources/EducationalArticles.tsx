import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Trash2, Newspaper, Bookmark, Folder, FolderOpen, ArrowLeft, Layers, ChevronRight, Search } from 'lucide-react';
import { ArticleResource, deleteCustomResource, DEFAULT_ARTICLES } from '@/services/resourceStore';
import { useAuth } from '@/context/AuthContext';

interface EducationalArticlesProps {
  searchQuery?: string;
  articles?: ArticleResource[];
  onDeleted?: () => void;
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'Dementia & Memory Care': 'Practical care guidance, memory services, and family support for people living with dementia.',
  'Research & Clinical Practice': 'Clinical research, diagnosis, treatment, and ethical questions in dementia care.',
  'Media & Community': 'News features, public conversations, and community perspectives on ageing and elder care.',
  'Healthy Ageing & Wellbeing': 'Resources on mental health, prevention, and wellbeing in later life.',
};

const getArticleFolder = (article: ArticleResource): string => {
  const category = article.category.toLowerCase();
  if (/research|clinical|diagnosis|epidemiology|ethics|medical management|psychotherapy|academic/.test(category)) {
    return 'Research & Clinical Practice';
  }
  if (/media|event|profile|handbook|book/.test(category)) return 'Media & Community';
  if (/ageing|aging|wellbeing|wellness|prevention|general health/.test(category)) return 'Healthy Ageing & Wellbeing';
  return 'Dementia & Memory Care';
};

const EducationalArticles: React.FC<EducationalArticlesProps> = ({
  searchQuery = '',
  articles = DEFAULT_ARTICLES,
  onDeleted,
}) => {
  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const query = searchQuery.trim().toLowerCase();
  const filteredArticles = useMemo(() => articles.filter((article) =>
    [article.title, article.description, article.category, article.source].some((value) => value.toLowerCase().includes(query))
  ), [articles, query]);

  const categoryMap = useMemo(() => {
    const map = new Map<string, ArticleResource[]>();
    articles.forEach((article) => {
      const category = getArticleFolder(article);
      map.set(category, [...(map.get(category) || []), article]);
    });
    return map;
  }, [articles]);

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to remove the article "${title}"?`)) {
      await deleteCustomResource(id);
      onDeleted?.();
    }
  };

  if (!filteredArticles.length) return null;
  const visibleArticles = query
    ? filteredArticles
    : selectedCategory
      ? (categoryMap.get(selectedCategory) || [])
      : [];

  const renderArticle = (article: ArticleResource) => (
    <Card key={article.id || article.url} className="hover:shadow-xl transition-all duration-300 border-medical-teal/20 bg-white relative flex flex-col justify-between rounded-2xl overflow-hidden group hover:-translate-y-1">
      <div>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-medical-teal/10 text-medical-teal">
              <Bookmark className="w-3 h-3 mr-1" />{article.category}
            </span>
            {isAuthenticated && article.isCustom && (
              <button onClick={() => handleDelete(article.id, article.title)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0" title="Delete article resource" aria-label="Delete article">
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
          <CardTitle className="font-playfair text-xl text-medical-charcoal leading-snug group-hover:text-medical-teal transition-colors">{article.title}</CardTitle>
          <div className="flex items-center text-xs font-inter text-gray-500 pt-1">
            <span className="font-semibold text-gray-700">Source:</span>
              <span className="ml-1 px-2 py-0.5 rounded bg-gray-100 font-medium text-gray-700">{article.source}</span>
          </div>
          {article.publishedDate && <p className="mt-2 text-xs font-inter text-gray-500">{article.publicationType ? `${article.publicationType} · ` : ''}{article.publishedDate}</p>}
        </CardHeader>
        <CardContent className="pt-0"><p className="font-inter text-gray-600 text-sm leading-relaxed line-clamp-4">{article.description}</p></CardContent>
      </div>
      <div className="p-6 pt-0 mt-4 border-t border-gray-100">
        <Button variant="outline" className="w-full group/btn hover:bg-medical-teal hover:text-white hover:border-medical-teal transition-all duration-300 rounded-xl font-inter text-sm" onClick={() => window.open(article.url, '_blank', 'noopener,noreferrer')}>
          Read Full Article <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </div>
    </Card>
  );

  return (
    <section className="py-16 bg-medical-beige/30 border-t border-medical-teal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-medical-teal/10 text-medical-teal mb-3"><Newspaper className="w-3.5 h-3.5 mr-1.5" />Articles & Publications</div>
          <h2 className="font-playfair text-3xl md:text-4xl text-medical-charcoal mb-3">Articles & Publications by Dr. Soumya Hegde</h2>
          <p className="font-inter text-gray-600 text-sm sm:text-base leading-relaxed">Browse clinical research, media features, and practical guides by topic, or search across the full collection.</p>
        </div>

        {query ? (
          <>
            <div className="mb-8 flex items-center gap-3 p-4 rounded-2xl bg-medical-teal/5 border border-medical-teal/20">
              <Search className="w-5 h-5 text-medical-teal" />
              <p className="font-inter text-sm text-gray-700">{filteredArticles.length} article{filteredArticles.length === 1 ? '' : 's'} found for “{searchQuery}” across all folders</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{visibleArticles.map(renderArticle)}</div>
          </>
        ) : selectedCategory ? (
          <>
            <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-white border border-medical-teal/20 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center flex-wrap gap-2 text-sm font-inter text-gray-600">
                <button onClick={() => setSelectedCategory(null)} className="flex items-center text-medical-teal hover:underline font-medium"><Layers className="w-4 h-4 mr-1.5" />All Folders</button>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <span className="flex items-center font-semibold text-medical-charcoal"><FolderOpen className="w-4 h-4 text-medical-teal mr-1.5" />{selectedCategory}</span>
                <span className="ml-2 text-xs px-2.5 py-0.5 rounded-full bg-medical-teal/10 text-medical-teal">{visibleArticles.length} {visibleArticles.length === 1 ? 'article' : 'articles'}</span>
              </div>
              <Button variant="outline" size="sm" onClick={() => setSelectedCategory(null)} className="flex items-center self-start sm:self-auto border-medical-teal/30 text-medical-charcoal hover:bg-medical-teal hover:text-white rounded-xl font-inter text-xs"><ArrowLeft className="w-3.5 h-3.5 mr-1.5" />Back to All Folders</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{visibleArticles.map(renderArticle)}</div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from(categoryMap.entries()).map(([category, items]) => (
              <button key={category} onClick={() => setSelectedCategory(category)} className="group cursor-pointer text-left bg-gradient-to-br from-white to-gray-50/80 border-2 border-medical-teal/15 hover:border-medical-teal rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-medical-teal flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-medical-teal/10 group-hover:bg-medical-teal group-hover:text-white text-medical-teal flex items-center justify-center transition-colors"><Folder className="w-7 h-7 group-hover:hidden" /><FolderOpen className="w-7 h-7 hidden group-hover:block" /></div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-700 group-hover:bg-medical-teal/10 group-hover:text-medical-teal">{items.length} {items.length === 1 ? 'article' : 'articles'}</span>
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-medical-charcoal group-hover:text-medical-teal mb-2">{category}</h3>
                  <p className="font-inter text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">{CATEGORY_DESCRIPTIONS[category] || `Articles and publications filed under ${category}.`}</p>
                  <div className="pt-3 border-t border-gray-100 text-xs text-gray-500 font-inter space-y-1">
                    <p className="font-medium text-gray-600 text-[11px] uppercase tracking-wider">Includes:</p>
                    {items.slice(0, 2).map((article) => <p key={article.id} className="truncate">• {article.title}</p>)}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-medical-teal font-inter"><span className="group-hover:underline">Open Folder</span><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default EducationalArticles;
