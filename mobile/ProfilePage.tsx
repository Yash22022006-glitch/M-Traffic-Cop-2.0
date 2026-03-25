
import React from 'react';
import { User } from '../types';
import Button from '../components/Button';

interface ProfilePageProps {
  loggedInUser: User;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ loggedInUser }) => {
  const handleUpdateKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      // After selection, the app usually reloads or the key is injected.
      // Assuming successful selection as per guidelines.
    }
  };

  if (!loggedInUser) {
    return (
      <div className="p-4 bg-gray-900 min-h-full text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <p className="text-gray-400">Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-900 min-h-full text-white">
      <h2 className="text-2xl font-bold mb-6 text-center">My Profile</h2>
      
      <div className="bg-gray-800 p-6 rounded-lg shadow-md space-y-4">
        <div>
          <p className="text-sm font-medium text-gray-400">User ID:</p>
          <p className="text-lg font-semibold">{loggedInUser.id}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-400">Email:</p>
          <p className="text-lg">{loggedInUser.email}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-400">Role:</p>
          <p className="text-lg">{loggedInUser.role.replace(/_/g, ' ')}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-400">Unit:</p>
          <p className="text-lg">{loggedInUser.unit}</p>
        </div>
        {loggedInUser.phone && (
          <div>
            <p className="text-sm font-medium text-gray-400">Phone:</p>
            <p className="text-lg">{loggedInUser.phone}</p>
          </div>
        )}
      </div>

      <div className="mt-8 space-y-4">
        <div className="p-4 bg-indigo-900/30 rounded-lg border border-indigo-500/50">
          <p className="text-sm font-medium text-indigo-200 mb-2">API Usage & Quota</p>
          <p className="text-xs text-indigo-300/70 mb-4 leading-relaxed">
            If you encounter "Quota Exceeded" errors, you can use your own Google Cloud paid API key for dedicated throughput.
          </p>
          <Button 
            variant="primary" 
            className="w-full" 
            onClick={handleUpdateKey}
          >
            Update API Key
          </Button>
          <p className="text-[10px] text-center mt-2 text-indigo-400/50">
            Visit <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline">Billing Docs</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
