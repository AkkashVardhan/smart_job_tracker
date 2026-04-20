import axios from 'axios';
import { SEED_APPLICATIONS } from '../utils/helpers';

const dummyClient = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 8000,
});

// Fetch mock products and transform into job applications shape
export const fetchMockApplications = async () => {
  try {
    const res = await dummyClient.get('/products?limit=5');
    // We just use the API call to simulate a network request;
    // actual seeding is done with SEED_APPLICATIONS
    return res.data.products;
  } catch (err) {
    console.error('Mock API error:', err);
    return [];
  }
};

// Get company logo URL from Clearbit
export const getCompanyLogo = (domain) => {
  if (!domain) return null;
  return `https://logo.clearbit.com/${domain}`;
};

export default dummyClient;
