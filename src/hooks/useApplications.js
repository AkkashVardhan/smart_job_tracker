import { useAppContext } from '../context/ApplicationContext';

export function useApplications() {
  const {
    applications,
    loading,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    getApplication,
  } = useAppContext();

  const bookmarkedApps = applications.filter((a) => a.bookmarked);

  const getByStatus = (status) => applications.filter((a) => a.status === status);

  const stats = {
    total: applications.length,
    interviewing: applications.filter((a) => a.status === 'Interviewing').length,
    offers: applications.filter((a) => a.status === 'Offer').length,
    rejected: applications.filter((a) => a.status === 'Rejected').length,
    applied: applications.filter((a) => a.status === 'Applied').length,
  };

  return {
    applications,
    bookmarkedApps,
    loading,
    stats,
    getByStatus,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    getApplication,
  };
}

export default useApplications;
