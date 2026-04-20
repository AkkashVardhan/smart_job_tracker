import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SEED_APPLICATIONS, generateId, getDomain } from '../utils/helpers';
import { toast } from 'react-toastify';

const ApplicationContext = createContext(null);

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useLocalStorage(
    'sjtd_applications',
    SEED_APPLICATIONS
  );
  const [loading, setLoading] = useState(false);

  // Add a new application
  const addApplication = (data) => {
    const newApp = {
      id: generateId(),
      ...data,
      bookmarked: false,
      domain: getDomain(data.company),
    };
    setApplications((prev) => [newApp, ...prev]);
    toast.success(`✅ "${data.company}" application added!`);
    return newApp;
  };

  // Update existing application
  const updateApplication = (id, data) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? { ...app, ...data, domain: getDomain(data.company || app.company) }
          : app
      )
    );
    toast.success(`✏️ Application updated successfully!`);
  };

  // Delete application
  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
    toast.info(`🗑️ Application deleted.`);
  };

  // Toggle bookmark
  const toggleBookmark = (id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, bookmarked: !app.bookmarked } : app
      )
    );
    const app = applications.find((a) => a.id === id);
    if (app) {
      toast(app.bookmarked ? '🔖 Bookmark removed.' : '🔖 Bookmarked!');
    }
  };

  // Get single application by id
  const getApplication = (id) => applications.find((a) => a.id === id);

  const value = {
    applications,
    loading,
    setLoading,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    getApplication,
  };

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(ApplicationContext);
  if (!ctx) throw new Error('useAppContext must be used within ApplicationProvider');
  return ctx;
}

export default ApplicationContext;
