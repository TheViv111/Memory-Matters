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
import { useAuth } from '@/context/AuthContext';
import { Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';

const AdminLoginModal: React.FC = () => {
  const { isLoginModalOpen, closeLoginModal, login, isAuthenticated, userName, logout } = useAuth();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!password.trim()) {
      setError('Please enter your access password.');
      return;
    }

    const res = login(password);
    if (res.success) {
      setPassword('');
      setError(null);
    } else {
      setError(res.message || 'Incorrect password.');
    }
  };

  const handleClose = () => {
    setPassword('');
    setError(null);
    closeLoginModal();
  };

  return (
    <Dialog open={isLoginModalOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-md bg-white border border-medical-teal/20 shadow-2xl">
        <DialogHeader className="text-center sm:text-center pb-2">
          <div className="w-12 h-12 rounded-full bg-medical-teal/10 text-medical-teal flex items-center justify-center mx-auto mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <DialogTitle className="font-playfair text-2xl text-medical-charcoal">
            {isAuthenticated ? 'Admin Portal' : 'Doctor & Admin Access'}
          </DialogTitle>
          <DialogDescription className="font-inter text-gray-600 text-sm">
            {isAuthenticated
              ? `You are currently logged in as ${userName}.`
              : 'Enter your authorization passcode to manage clinic resources and events.'}
          </DialogDescription>
        </DialogHeader>

        {isAuthenticated ? (
          <div className="space-y-4 pt-2">
            <div className="bg-medical-teal/10 border border-medical-teal/30 p-4 rounded-xl flex items-center space-x-3">
              <ShieldCheck className="w-6 h-6 text-medical-teal flex-shrink-0" />
              <div>
                <p className="font-inter font-medium text-medical-charcoal text-sm">Authorized Session Active</p>
                <p className="font-inter text-xs text-gray-600">Logged in as {userName}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 font-inter text-center">
              You can now add or remove resources and events directly on the website.
            </p>
            <div className="flex justify-end space-x-3 pt-2">
              <Button
                variant="outline"
                onClick={handleClose}
                className="border-gray-300 font-inter text-gray-700"
              >
                Close
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  logout();
                  handleClose();
                }}
                className="font-inter"
              >
                Logout
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1 font-inter">
                Passcode
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter passcode..."
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  autoFocus
                  className="pr-10 font-inter"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {error && (
                <p className="text-red-600 text-xs mt-2 font-inter">
                  {error}
                </p>
              )}
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="border-gray-300 font-inter text-gray-700"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-medical-teal hover:bg-medical-teal/90 text-white font-inter"
              >
                Sign In
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AdminLoginModal;
