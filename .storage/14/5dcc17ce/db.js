// Database utility for Court-Data Fetcher application using localStorage

const DB_KEY = 'court_case_queries';
const DB_RESPONSES_KEY = 'court_case_responses';

// Initialize database if it doesn't exist
const initDatabase = () => {
  if (!localStorage.getItem(DB_KEY)) {
    localStorage.setItem(DB_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_RESPONSES_KEY)) {
    localStorage.setItem(DB_RESPONSES_KEY, JSON.stringify({}));
  }
};

// Log a new query to the database
export const logQuery = (query) => {
  initDatabase();
  
  const queryId = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const queryWithId = {
    id: queryId,
    ...query,
    timestamp: new Date().toISOString()
  };
  
  try {
    const queries = JSON.parse(localStorage.getItem(DB_KEY)) || [];
    queries.unshift(queryWithId); // Add to beginning of array
    
    // Keep only the last 100 queries
    const trimmedQueries = queries.slice(0, 100);
    localStorage.setItem(DB_KEY, JSON.stringify(trimmedQueries));
    
    return queryId;
  } catch (error) {
    console.error('Error logging query to database:', error);
    return null;
  }
};

// Store the API response for a query
export const storeResponse = (queryId, response) => {
  initDatabase();
  
  try {
    const responses = JSON.parse(localStorage.getItem(DB_RESPONSES_KEY)) || {};
    responses[queryId] = {
      response,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem(DB_RESPONSES_KEY, JSON.stringify(responses));
    return true;
  } catch (error) {
    console.error('Error storing response in database:', error);
    return false;
  }
};

// Get all queries from the database
export const getQueries = (limit = 100) => {
  initDatabase();
  
  try {
    const queries = JSON.parse(localStorage.getItem(DB_KEY)) || [];
    return queries.slice(0, limit);
  } catch (error) {
    console.error('Error retrieving queries from database:', error);
    return [];
  }
};

// Get a specific response by query ID
export const getResponseByQueryId = (queryId) => {
  initDatabase();
  
  try {
    const responses = JSON.parse(localStorage.getItem(DB_RESPONSES_KEY)) || {};
    return responses[queryId]?.response || null;
  } catch (error) {
    console.error('Error retrieving response from database:', error);
    return null;
  }
};

// Delete a specific query and its response
export const deleteQuery = (queryId) => {
  initDatabase();
  
  try {
    // Delete the query
    const queries = JSON.parse(localStorage.getItem(DB_KEY)) || [];
    const updatedQueries = queries.filter(q => q.id !== queryId);
    localStorage.setItem(DB_KEY, JSON.stringify(updatedQueries));
    
    // Delete the response
    const responses = JSON.parse(localStorage.getItem(DB_RESPONSES_KEY)) || {};
    delete responses[queryId];
    localStorage.setItem(DB_RESPONSES_KEY, JSON.stringify(responses));
    
    return true;
  } catch (error) {
    console.error('Error deleting query from database:', error);
    return false;
  }
};

// Clear all queries and responses
export const clearDatabase = () => {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify([]));
    localStorage.setItem(DB_RESPONSES_KEY, JSON.stringify({}));
    return true;
  } catch (error) {
    console.error('Error clearing database:', error);
    return false;
  }
};