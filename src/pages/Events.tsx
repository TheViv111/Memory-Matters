import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useEvents, deleteCustomEvent } from '@/services/eventStore';
import { useAuth } from '@/context/AuthContext';
import AddEventModal from '@/components/events/AddEventModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Calendar,
  Clock,
  MapPin,
  Plus,
  ShieldCheck,
  Trash2,
  ExternalLink,
  Search,
  Sparkles,
  Phone,
  AlertCircle,
  CalendarDays
} from 'lucide-react';

const Events = () => {
  const { events, reload } = useEvents();
  const { isAuthenticated, userName } = useAuth();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Screening Camp',
    'Caregiver Group',
    'Workshop',
    'Seminar',
    'Webinar',
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to remove the event "${title}"?`)) {
      await deleteCustomEvent(id);
      reload();
    }
  };

  return (
    <div className="min-h-screen bg-medical-beige">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-10 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-1.5 bg-medical-teal/10 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-medical-teal mr-2" />
            <span className="text-medical-teal font-inter text-xs sm:text-sm font-medium">
              Community Outreach & Educational Programs
            </span>
          </div>

          <h1 className="font-playfair text-4xl md:text-5xl text-medical-charcoal mb-5 font-bold">
            Events & Workshops
          </h1>
          <p className="font-inter text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
            Memory screening camps, interactive caregiver support circles, and expert-led
            educational seminars designed to support brain health and empower families.
          </p>

          {/* Under Construction / Schedule Being Finalized Banner */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="bg-amber-50 border-2 border-amber-200/80 rounded-2xl p-4 sm:p-5 flex items-start space-x-3 text-left shadow-sm">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-inter font-semibold text-amber-900 text-sm sm:text-base">
                  Schedule Under Preparation
                </p>
                <p className="font-inter text-xs sm:text-sm text-amber-800 mt-1 leading-relaxed">
                  We are currently finalizing dates and topics for our upcoming 2026 memory screening camps, caregiver support circles, and clinical workshops. Confirmed dates will be published here shortly.
                </p>
                <p className="font-inter text-xs text-amber-900 font-medium mt-2">
                  For immediate program inquiries or to register your interest, call us at{' '}
                  <a href="tel:+918904418172" className="underline font-bold text-amber-950 hover:text-black">
                    +91 89044 18172
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          {events.length > 0 && (
            <>
              {/* Search bar */}
              <div className="max-w-md mx-auto relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search events, workshops, topics..."
                  className="pl-10 py-3 text-base font-inter"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-inter transition-all ${
                      selectedCategory === cat
                        ? 'bg-medical-teal text-white shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Admin Action Bar (Only visible to Dr. Soumya Hegde & Vivaan) */}
      {isAuthenticated && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-8 relative z-20">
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
                  Publish upcoming community workshops, webinars, or memory screening sessions.
                </p>
              </div>
            </div>
            <Button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-medical-teal hover:bg-medical-teal/90 text-white font-inter shadow-md hover:shadow-lg transition-all rounded-xl px-5 py-2.5 flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Event
            </Button>
          </div>
        </div>
      )}

      {/* Events Listing */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {events.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-medical-teal/20 shadow-lg max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-medical-teal/10 text-medical-teal flex items-center justify-center mx-auto mb-5 shadow-sm">
                <CalendarDays className="w-8 h-8" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-medical-charcoal mb-3">
                New Schedule Launching Soon
              </h3>
              <p className="font-inter text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                Our team is currently preparing the next series of senior wellness sessions, memory screening camps, and caregiver circles. Please check back soon or call our clinic directly.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <a href="tel:+918904418172">
                  <Button className="w-full sm:w-auto bg-medical-teal hover:bg-medical-teal/90 text-white font-inter shadow-md">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Clinic (+91 89044 18172)
                  </Button>
                </a>
                {isAuthenticated && (
                  <Button
                    onClick={() => setIsAddModalOpen(true)}
                    variant="outline"
                    className="w-full sm:w-auto border-medical-teal text-medical-teal font-inter"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add First Event
                  </Button>
                )}
              </div>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center text-gray-500 font-inter border border-gray-200">
              No events found matching your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <Card
                  key={event.id}
                  className="bg-white hover:shadow-xl transition-all duration-300 border-medical-teal/15 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    <div className="h-2 bg-gradient-to-r from-medical-teal to-medical-deep-blue" />
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-inter bg-medical-teal/10 text-medical-teal">
                          {event.category}
                        </span>

                        {isAuthenticated && (
                          <button
                            onClick={() => handleDelete(event.id, event.title)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete event"
                            aria-label="Delete event"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <CardTitle className="font-playfair text-xl text-medical-charcoal leading-snug group-hover:text-medical-teal transition-colors">
                        {event.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-3 pt-0">
                      <div className="space-y-1.5 text-xs sm:text-sm font-inter text-gray-600 bg-slate-50 p-3 rounded-xl border border-gray-100">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-medical-teal flex-shrink-0" />
                          <span className="font-medium text-gray-800">{event.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-medical-teal flex-shrink-0" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-medical-teal flex-shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>
                      </div>

                      <CardDescription className="font-inter text-gray-600 text-sm leading-relaxed pt-2 line-clamp-3">
                        {event.description}
                      </CardDescription>
                    </CardContent>
                  </div>

                  <div className="p-6 pt-0 border-t border-gray-100 mt-4">
                    {event.registrationUrl ? (
                      <Button
                        variant="outline"
                        className="w-full border-medical-teal text-medical-teal hover:bg-medical-teal hover:text-white font-inter transition-all group-hover:border-medical-teal"
                        onClick={() => {
                          if (event.registrationUrl?.startsWith('tel:') || event.registrationUrl?.startsWith('mailto:')) {
                            window.location.href = event.registrationUrl;
                          } else {
                            window.open(event.registrationUrl, '_blank');
                          }
                        }}
                      >
                        {event.registrationUrl.startsWith('tel:') ? (
                          <>
                            <Phone className="w-4 h-4 mr-2" />
                            Call to Inquire
                          </>
                        ) : (
                          <>
                            Register / Inquire
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    ) : (
                      <a href="tel:+918904418172" className="block w-full">
                        <Button
                          variant="outline"
                          className="w-full border-medical-teal text-medical-teal hover:bg-medical-teal hover:text-white font-inter"
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Call Clinic to Inquire
                        </Button>
                      </a>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <AddEventModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdded={reload}
      />

      <Footer />
    </div>
  );
};

export default Events;
