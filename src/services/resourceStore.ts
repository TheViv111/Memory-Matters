import { useEffect, useState } from 'react';

export interface VideoResource {
  id: string;
  type: 'video';
  title: string;
  videoId: string;
  description: string;
  channel?: string;
  url?: string;
  embedUrl?: string;
  startSeconds?: number;
  endSeconds?: number;
  segmentLabel?: string;
  publishedDate?: string;
  folder?: string;
  isCustom?: boolean;
  createdAt?: number;
}

export interface ArticleResource {
  id: string;
  type: 'article';
  title: string;
  source: string;
  category: string;
  url: string;
  description: string;
  publishedDate?: string;
  publicationType?: string;
  isCustom?: boolean;
  createdAt?: number;
}

export type Resource = VideoResource | ArticleResource;

export const DEFAULT_VIDEOS: VideoResource[] = [
  // Folder: Anxiety in the Elderly
  {
    id: 'default-vid-1',
    type: 'video',
    folder: 'Anxiety in the Elderly',
    title: "Anxiety in the elderly with Dr Soumya Hegde",
    videoId: "uNzQu1L2jXk",
    description: "Comprehensive overview of geriatric anxiety, late-life mental health challenges, and evidence-based treatment approaches."
  },
  {
    id: 'default-vid-3',
    type: 'video',
    folder: 'Anxiety in the Elderly',
    title: "Anxiety in the elderly: What's different?",
    videoId: "_iJAqVlbocY",
    description: "Understanding how anxiety symptoms present differently in older adults and how families can provide meaningful support."
  },
  {
    id: 'default-vid-4',
    type: 'video',
    folder: 'Anxiety in the Elderly',
    title: "Diagnosing anxiety in the elderly",
    videoId: "7ocAVulSUw8",
    description: "Essential clinical information on identifying warning signs, standardized screening, and diagnosing anxiety in seniors."
  },
  {
    id: 'default-vid-5',
    type: 'video',
    folder: 'Anxiety in the Elderly',
    title: "Treating anxiety in the elderly",
    videoId: "hF81KFUUHyY",
    description: "Comprehensive guide to pharmacological and psychological treatments for anxiety in seniors, and when to seek specialist help."
  },
  {
    id: 'default-vid-6',
    type: 'video',
    folder: 'Anxiety in the Elderly',
    title: "Anxiety in the elderly: FAQs",
    videoId: "sqWZzesfSiI",
    description: "Frequently asked questions answered by Dr. Soumya Hegde on early detection, medication safety, and routine management."
  },
  {
    id: 'default-vid-9',
    type: 'video',
    folder: 'Anxiety in the Elderly',
    title: "I'm a senior citizen and my spouse has anxiety",
    videoId: "mt_-GIwBRd0",
    description: "Practical coping strategies and communication advice for senior spouses supporting a partner with persistent anxiety."
  },

  // Folder: Family Dynamics & Resistance to Therapy
  {
    id: 'default-vid-7',
    type: 'video',
    folder: 'Family Dynamics & Therapy',
    title: "My father refuses to seek therapy",
    videoId: "rSMVthBsBG0",
    description: "Understanding the psychological resistance to mental health therapy in older adults and constructive ways families can navigate it."
  },
  {
    id: 'default-vid-8',
    type: 'video',
    folder: 'Family Dynamics & Therapy',
    title: "My mother lives alone",
    videoId: "UCud3PegZCk",
    description: "Key safety checklists, neurological health warning signs, and protective care strategies for aging parents living independently."
  },

  // Folder: Cognitive Health & Brain Wellness
  {
    id: 'default-vid-2',
    type: 'video',
    folder: 'Cognitive Health & Prevention',
    title: "Anxiety: An alarm and a motivator",
    videoId: "d2DLgziAR0Y",
    description: "Important insights into cognitive health changes as we age, adaptive vs maladaptive anxiety, and preventive mental wellness."
  },

  // Folder: Dementia & Memory Care
  {
    id: 'default-vid-10',
    type: 'video',
    folder: 'Dementia & Memory Care',
    title: "Dementia Care Models – Indian Perspectives",
    videoId: "GfM68-ipbb8",
    description: "Keynote presentation by Dr. Soumya Hegde on memory clinics, community day care, caregiver training, and palliative dementia pathways in India."
  },
  {
    id: 'default-vid-11',
    type: 'video',
    folder: 'Dementia & Memory Care',
    title: "Ageing and Mental Health: Navigating Cognitive Changes",
    videoId: "sEue2QhFaBA",
    description: "In-depth clinical and community talk by Dr. Soumya Hegde on healthy psychological aging, distinguishing normal age-related changes from cognitive decline, and proactive family steps."
  },
  {
    id: 'default-vid-12', type: 'video', folder: 'Dementia & Memory Care',
    title: 'Demystifying Dementia: An Insight into Alzheimer\'s Disease',
    videoId: 'aKi6aSdA3KQ', channel: 'Indian Academy of Geriatrics Student Chapter',
    url: 'https://www.youtube.com/watch?v=aKi6aSdA3KQ&t=4550s',
    embedUrl: 'https://www.youtube.com/embed/aKi6aSdA3KQ?start=4550&end=8510', startSeconds: 4550, endSeconds: 8510,
    segmentLabel: '1:15:50 – 2:21:50 (Dr. Hegde\'s talk & Q&A)', publishedDate: '2021-01-26',
    description: 'Dr. Soumya Hegde discusses behavioural and psychological symptoms of dementia (BPSD), caregiver burnout, safety strategies for wandering, and holistic clinical management.'
  },
  {
    id: 'default-vid-13', type: 'video', folder: 'Dementia & Memory Care',
    title: 'Alzheimer\'s, Caregiving and More', videoId: 'Qk-bizvR3g0', channel: 'EldersIndia',
    url: 'https://www.youtube.com/watch?v=Qk-bizvR3g0&t=499s',
    embedUrl: 'https://www.youtube.com/embed/Qk-bizvR3g0?start=499&end=1905', startSeconds: 499, endSeconds: 1905,
    segmentLabel: '0:08:19 – 0:31:45 (Solo presentation; also joins Q&A from 0:50:10 – 1:09:30)', publishedDate: '2023-09-23',
    description: 'Dr. Soumya Hegde explains early warning signs of dementia, normal ageing vs. dementia, modifiable risk factors like hearing loss, and current and emerging treatments.'
  },
  {
    id: 'default-vid-14', type: 'video', folder: 'Cognitive Health & Prevention',
    title: 'Mental Health of Elderly Women & Legal Provisions Available', videoId: 'ONZbnL48em4', channel: 'Janaseva Foundation',
    url: 'https://www.youtube.com/watch?v=ONZbnL48em4&t=7526s',
    embedUrl: 'https://www.youtube.com/embed/ONZbnL48em4?start=7526&end=9288', startSeconds: 7526, endSeconds: 9288,
    segmentLabel: '2:05:26 – 2:34:48 (Dr. Hegde\'s session)', publishedDate: '2021-03-08',
    description: 'Talk by Dr. Soumya Hegde on mental health challenges facing elderly women and available legal protections, from the National Webinar on Rights & Issues of Elderly Women.'
  }
];

export const DEFAULT_ARTICLES: ArticleResource[] = [
  {
    id: 'default-art-14',
    type: 'article',
    title: "We Want Our Parents in Therapy. Do They Want to Participate?",
    source: "The Hindu",
    description: "Dr. Soumya Hegde discusses why therapy requires voluntary buy-in and insight, why ageing parents often hesitate to enter psychotherapy, and alternative ways families can navigate generational gaps.",
    url: "https://www.thehindu.com/sci-tech/health/we-want-our-parents-in-therapy-do-they-want-to-participate/article71760746.ece",
    category: "Family Dynamics & Therapy"
  },
  {
    id: 'default-art-1',
    type: 'article',
    title: "A Place to Go When Memory Fails: Specialized Memory Care & Rehabilitation",
    source: "The Hindu",
    description: "Clinical feature on Dr. Soumya Hegde's work in geriatric psychiatry, memory clinics, non-pharmacological therapies, and structured caregiver training.",
    url: "https://www.thehindu.com/news/cities/bangalore/a-place-to-go-when-memory-fails/article3377072.ece",
    category: "Memory Care & Clinics"
  },
  {
    id: 'default-art-2',
    type: 'article',
    title: "Bonds That Transcend Memories: Caring for Loved Ones with Dementia",
    source: "The Hindu",
    description: "Dr. Soumya Hegde highlights early Alzheimer's detection, maintaining emotional connections, and building resilience for family caregivers.",
    url: "https://www.thehindu.com/sci-tech/health/policy-and-issues/bonds-that-transcend-memories/article3917999.ece",
    category: "Caregiver Resilience"
  },
  {
    id: 'default-art-9',
    type: 'article',
    title: "Use It or Lose It, Say Doctors: Understanding Younger-Onset Alzheimer's",
    source: "The Hindu",
    description: "Dr. Soumya Hegde discusses early-onset Alzheimer's in productive age groups, distinct behavioral presentations, and why lifestyle interventions and proactive support systems are essential.",
    url: "https://www.thehindu.com/news/national/karnataka/use-it-or-lose-it-say-doctors/article7669499.ece",
    category: "Alzheimer's & Brain Health"
  },
  {
    id: 'default-art-3',
    type: 'article',
    title: "Home Care for Late-Stage Dementia, Part 1: Preparing the Home",
    source: "Dementia Care Notes",
    description: "Expert interview series with Dr. Soumya Hegde covering room organization, essential equipment, daily routines, and home safety for advanced dementia.",
    url: "https://dementiacarenotes.in/late-stage-dementia-care-preparing/",
    category: "Dementia Home Care"
  },
  {
    id: 'default-art-4',
    type: 'article',
    title: "Home Care for Late-Stage Dementia, Part 2: Medical Advice & Managing Decline",
    source: "Dementia Care Notes",
    description: "Dr. Soumya Hegde explains how families can stay coordinated with physicians, monitor vital signs and alertness, and prepare for medical complications.",
    url: "https://dementiacarenotes.in/late-stage-dementia-care-medical-advice/",
    category: "Medical Management"
  },
  {
    id: 'default-art-5',
    type: 'article',
    title: "Home Care for Late-Stage Dementia, Part 3: Skin Care, Massage & Bedsores",
    source: "Dementia Care Notes",
    description: "Practical clinical guidance from Dr. Soumya Hegde on maintaining skin integrity, promoting circulation, and preventing painful bedsores.",
    url: "https://dementiacarenotes.in/late-stage-dementia-care-bruising-exercise-bedsores/",
    category: "Physical Care & Comfort"
  },
  {
    id: 'default-art-6',
    type: 'article',
    title: "Home Care for Late-Stage Dementia, Part 4: Constipation, Catheters & Dental Care",
    source: "Dementia Care Notes",
    description: "Essential advice on hygiene, gastrointestinal health, catheter management, and preserving dignified quality of life in advanced stages.",
    url: "https://dementiacarenotes.in/late-stage-dementia-care-constipation-catheter-dental/",
    category: "Daily Health & Hygiene"
  },
  {
    id: 'default-art-7',
    type: 'article',
    title: "Home Care for Late-Stage Dementia, Part 5: Eating & Swallowing Problems",
    source: "Dementia Care Notes",
    description: "Dr. Soumya Hegde outlines strategies for dysphagia, aspiration prevention, adapted food consistency, and comfortable mealtime assistance.",
    url: "https://dementiacarenotes.in/late-stage-dementia-care-eating-swallowing/",
    category: "Nutrition & Swallowing"
  },
  {
    id: 'default-art-8',
    type: 'article',
    title: "Home Care for Late-Stage Dementia, Part 6: Tube Feeding & Ethical Realities",
    source: "Dementia Care Notes",
    description: "In-depth clinical and ethical discussion by Dr. Soumya Hegde regarding Ryles tubes, PEG procedures, and decision-making for loved ones.",
    url: "https://dementiacarenotes.in/late-stage-dementia-care-tube-feeding/",
    category: "Palliative Care & Ethics"
  },
  {
    id: 'default-art-10',
    type: 'article',
    title: "Capacity Issues and Decision-Making in Dementia",
    source: "Annals of Indian Academy of Neurology (PubMed / PMC)",
    description: "Peer-reviewed medical paper by Dr. Soumya Hegde (Lead Author) and Dr. Ratnavalli Ellajosyula on evaluating legal competence, testamentary capacity, consent, and patient autonomy in dementia.",
    url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5109759/",
    category: "Clinical Research & Ethics"
  },
  {
    id: 'default-art-11',
    type: 'article',
    title: "Delay in the Diagnosis of Dementia in Urban India: Role of Subtype and Age at Onset",
    source: "International Journal of Geriatric Psychiatry (PubMed)",
    description: "Landmark multicenter study co-authored by Dr. Soumya Hegde examining clinical and socio-demographic factors causing delayed dementia diagnosis in urban Indian families.",
    url: "https://pubmed.ncbi.nlm.nih.gov/36383431/",
    category: "Dementia Diagnosis & Epidemiology"
  },
  {
    id: 'default-art-12',
    type: 'article',
    title: "Supportive Psychotherapy in Dementia: Clinical Frameworks & Guidance",
    source: "Advances in Psychiatric Treatment (Cambridge Core)",
    description: "Clinical paper by Dr. Soumya Hegde and Dr. Ola Junaid providing evidence-based frameworks for adapting supportive psychotherapy, validation techniques, and emotional containment in dementia care.",
    url: "https://www.cambridge.org/core/journals/advances-in-psychiatric-treatment/article/supportive-psychotherapy-in-dementia/EA9B50394898BDA34F6EFE7A80B66A8B",
    category: "Psychotherapy & Clinical Care"
  },
  {
    id: 'default-art-13',
    type: 'article',
    title: "Dr. Soumya Hegde — Faculty Profile & International Dementia Masterclass",
    source: "Neurology Academy",
    description: "Official faculty profile detailing Dr. Soumya Hegde's specialist clinical training across the UK and India, and her masterclasses on dementia care models and clinical pathways.",
    url: "https://neurologyacademy.org/profiles/dr-soumya-hegde",
    category: "Academic & Training Leadership"
  },
  {
    id: 'default-art-15', type: 'article', title: 'The Long Forgetting: Inside India\'s Dementia Emergency', source: 'IndiaSpend', category: 'Media Feature',
    publishedDate: '2025-07-20', publicationType: 'Media Feature', url: 'https://www.indiaspend.com/cover-story/the-long-forgetting-inside-indias-dementia-emergency-961448',
    description: 'Cover story on India\'s rising dementia burden quoting Dr. Soumya Hegde on behavioural changes including agitation, delusions, hallucinations, and suspiciousness.'
  },
  {
    id: 'default-art-16', type: 'article', title: 'The Busy Brain: Cognitive Activities with Dementia Patients for Home Care', source: 'The Better India (Silver Talkies)', category: 'Dementia Home Care',
    publishedDate: '2017-07-04', publicationType: 'Guide / Interview', url: 'https://thebetterindia.com/107016/the-busy-brain-cognitive-activities-with-dementia-patients/',
    description: 'Practical home-care guide featuring Dr. Soumya Hegde on tailoring familiar, meaningful daily cognitive activities for people with dementia.'
  },
  {
    id: 'default-art-17', type: 'article', title: 'Late-Stage Dementia Home Care: Challenges and Practical Suggestions for Families', source: 'PatientsEngage', category: 'Dementia Home Care',
    publishedDate: '2017-08-28', publicationType: 'Guide / Interview', url: 'https://www.patientsengage.com/conditions/late-stage-dementia-home-care-challenges-practical-suggestions-families',
    description: 'Single-page overview by Swapna Kishore synthesizing her 6-part Dementia Care Notes interview series with Dr. Soumya Hegde on late-stage home care.'
  },
  {
    id: 'default-art-18', type: 'article', title: 'Dementia Costs Soaring; Govt Unfazed', source: 'Bangalore Mirror', category: 'Media Feature',
    publishedDate: '2016-02-16', publicationType: 'Media Feature', url: 'https://bangaloremirror.indiatimes.com/bangalore/others/dementia-costs-soaring-govt-unfazed/articleshow/51001384.cms',
    description: 'Article quoting Dr. Soumya Hegde on the direct monthly costs of home caregiving and medical supplies for dementia families in India.'
  },
  {
    id: 'default-art-19', type: 'article', title: 'Bringing Spring Back in the Autumn', source: 'The Times of India', category: 'Media Feature',
    publishedDate: '2012-04-02', publicationType: 'Media Feature', url: 'https://timesofindia.indiatimes.com/city/bengaluru/bringing-spring-back-in-the-autumn/articleshow/12498475.cms',
    description: 'Feature quoting Dr. Soumya Hegde on prioritizing psychological and non-pharmacological therapies over heavy medication in elder care.'
  },
  {
    id: 'default-art-20', type: 'article', title: 'Bringing Up a \'Young-Again\' Mom', source: 'Bangalore Mirror', category: 'Media Feature',
    publishedDate: '2013-09-26', publicationType: 'Media Feature', url: 'https://bangaloremirror.indiatimes.com/bangalore/others/marriage-alliance-bangalore-news-alzheimers-day/articleshow/23058768.cms',
    description: 'World Alzheimer\'s Day story following a family\'s care journey under Dr. Soumya Hegde at Nightingales Centre for Ageing and Alzheimer\'s.'
  },
  {
    id: 'default-art-21', type: 'article', title: 'Delays and Underdiagnoses of Dementia in the LMICs: Pathways and Factors', source: 'Alzheimer\'s & Dementia (Vol. 18, S8)', category: 'Dementia Diagnosis & Epidemiology',
    publishedDate: '2022-12-01', publicationType: 'Academic Publication', url: 'https://www.researchgate.net/publication/366456853_Delays_and_underdiagnoses_of_dementia_in_the_LMICs_Pathways_and_factors',
    description: 'Co-authored by Ratnavalli Ellajosyula, Jwala Narayanan, Soumya Hegde, and Peter Watson on diagnostic pathways and delays in urban India.'
  },
  {
    id: 'default-art-22', type: 'article', title: 'Embracing the Golden Years', source: 'Southshore Innovations (Open-Access Handbook)', category: 'Book / Handbook',
    publishedDate: '2023-04-08', publicationType: 'Book / Handbook', url: 'https://southshore.in/api/uploads/openaccess/pdfs/12.pdf',
    description: 'Open-access eldercare handbook listing Dr. Soumya Hegde among its expert contributors.'
  },
  {
    id: 'default-art-23', type: 'article', title: 'Let\'s Get Social: Age is Just a Number', source: 'Bangalore International Centre', category: 'Event / Profile',
    publishedDate: '2019-11-05', publicationType: 'Event / Profile', url: 'https://bangaloreinternationalcentre.org/event/lets-get-social/',
    description: 'Panel event page and speaker biography for Dr. Soumya Hegde on active ageing and community dementia care.'
  }
];

const LOCAL_STORAGE_KEY = 'mm_custom_resources_list';
const LISTEN_EVENT = 'mm_resources_changed';

export function extractYouTubeId(urlOrId: string): string {
  const trimmed = urlOrId.trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];
  return trimmed;
}

function getLocalCustomResources(): Resource[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed reading custom resources from localStorage', e);
    return [];
  }
}

function saveLocalCustomResources(resources: Resource[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(resources));
    window.dispatchEvent(new Event(LISTEN_EVENT));
  } catch (e) {
    console.error('Failed saving custom resources to localStorage', e);
  }
}

export async function fetchAllResources(): Promise<{ videos: VideoResource[]; articles: ArticleResource[] }> {
  let customItems: Resource[] = [];

  try {
    const res = await fetch('/api/resources', { method: 'GET' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.resources)) {
        customItems = data.resources;
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(customItems));
      }
    } else {
      customItems = getLocalCustomResources();
    }
  } catch {
    customItems = getLocalCustomResources();
  }

  const customVideos = customItems.filter((item): item is VideoResource => item.type === 'video');
  const customArticles = customItems.filter((item): item is ArticleResource => item.type === 'article');

  return {
    videos: [...customVideos, ...DEFAULT_VIDEOS],
    articles: [...customArticles, ...DEFAULT_ARTICLES],
  };
}

export async function addCustomResource(resource: Omit<VideoResource, 'id'> | Omit<ArticleResource, 'id'>): Promise<Resource> {
  const newItem: Resource = {
    ...resource,
    id: `custom-${resource.type}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    isCustom: true,
    createdAt: Date.now(),
  } as Resource;

  try {
    const res = await fetch('/api/resources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resource: newItem }),
    });
    if (!res.ok) {
      console.warn('API save returned non-200, saving to local storage fallback');
    }
  } catch (e) {
    console.warn('API save failed, using local storage fallback', e);
  }

  const current = getLocalCustomResources();
  saveLocalCustomResources([newItem, ...current]);
  return newItem;
}

export async function deleteCustomResource(id: string): Promise<void> {
  try {
    await fetch('/api/resources', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
  } catch (e) {
    console.warn('API delete failed, proceeding with local delete', e);
  }

  const current = getLocalCustomResources();
  const updated = current.filter((item) => item.id !== id);
  saveLocalCustomResources(updated);
}

export function useResources() {
  const [videos, setVideos] = useState<VideoResource[]>(DEFAULT_VIDEOS);
  const [articles, setArticles] = useState<ArticleResource[]>(DEFAULT_ARTICLES);
  const [loading, setLoading] = useState<boolean>(true);

  const reload = async () => {
    try {
      const data = await fetchAllResources();
      setVideos(data.videos);
      setArticles(data.articles);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();

    const handleUpdate = () => reload();
    window.addEventListener(LISTEN_EVENT, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(LISTEN_EVENT, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return { videos, articles, loading, reload };
}
