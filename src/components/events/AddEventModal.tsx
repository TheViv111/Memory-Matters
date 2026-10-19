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
import { CalendarPlus } from 'lucide-react';
import { addCustomEvent, EventItem } from '@/services/eventStore';

interface AddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdded?: () => void;
}

const AddEventModal: React.FC<AddEventModalProps> = ({ isOpen, onClose, onAdded }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<EventItem['category']>('Workshop');
  const [description, setDescription] = useState('');
  const [registrationUrl, setRegistrationUrl] = useState('');
  const [contactInfo, setContactInfo] = useState('+91 89044 18172');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setTitle('');
    setDate('');
    setTime('');
    setLocation('');
    setCategory('Workshop');
    setDescription('');
    setRegistrationUrl('');
    setContactInfo('+91 89044 18172');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Please provide an event title.');
      return;
    }
    if (!date.trim()) {
      setError('Please provide the event date (e.g., Saturday, Nov 22, 2026 or Every Month).');
      return;
    }
    if (!time.trim()) {
      setError('Please provide the event time (e.g., 10:00 AM – 1:00 PM).');
      return;
    }
    if (!location.trim()) {
      setError('Please specify the location or platform (e.g. Clinic, Zoom, etc.).');
      return;
    }
    if (!description.trim()) {
      setError('Please provide a brief event overview.');
      return;
    }

    setIsSubmitting(true);
    try {
      await addCustomEvent({
        title: title.trim(),
        date: date.trim(),
        time: time.trim(),
        location: location.trim(),
        category,
        description: description.trim(),
        registrationUrl: registrationUrl.trim() || undefined,
        contactInfo: contactInfo.trim() || undefined,
      });

      resetForm();
      onClose();
      if (onAdded) onAdded();
    } catch (err) {
      console.error(err);
      setError('Failed to save event. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-medical-teal/20 shadow-2xl">
        <DialogHeader>
          <div className="flex items-center space-x-2 text-medical-teal mb-1">
            <CalendarPlus className="w-5 h-5" />
            <span className="text-xs uppercase font-semibold tracking-wider font-inter">Doctor Portal</span>
          </div>
          <DialogTitle className="font-playfair text-2xl text-medical-charcoal">
            Add New Event / Workshop
          </DialogTitle>
          <DialogDescription className="font-inter text-gray-600 text-sm">
            Publish an upcoming clinic event, screening camp, or caregiver support workshop.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
              Event Title *
            </label>
            <Input
              placeholder="e.g. Dementia Awareness & Family Care Workshop"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="font-inter"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                Date *
              </label>
              <Input
                placeholder="e.g. Saturday, Dec 6, 2026"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="font-inter"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                Time *
              </label>
              <Input
                placeholder="e.g. 10:00 AM – 12:30 PM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="font-inter"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                Location / Format *
              </label>
              <Input
                placeholder="e.g. In-Clinic or Virtual (Zoom)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="font-inter"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EventItem['category'])}
                className="w-full h-10 px-3 py-2 text-sm bg-white border border-input rounded-md font-inter focus:outline-none focus:ring-2 focus:ring-medical-teal"
              >
                <option value="Workshop">Workshop</option>
                <option value="Screening Camp">Screening Camp</option>
                <option value="Caregiver Group">Caregiver Group</option>
                <option value="Seminar">Seminar</option>
                <option value="Webinar">Webinar</option>
                <option value="Community Outreach">Community Outreach</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
              Event Description *
            </label>
            <Textarea
              placeholder="Detailed description of the session, who should attend, and what will be covered..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="font-inter"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                Registration URL (Optional)
              </label>
              <Input
                placeholder="https://..."
                value={registrationUrl}
                onChange={(e) => setRegistrationUrl(e.target.value)}
                className="font-inter"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1 font-inter">
                Contact / Phone
              </label>
              <Input
                placeholder="+91 89044 18172"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                className="font-inter"
              />
            </div>
          </div>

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
              {isSubmitting ? 'Publishing...' : 'Publish Event'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddEventModal;
