import { useEffect } from 'react';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { SerializedError } from '@reduxjs/toolkit';
import { useToast } from './useToast';

const getErrorMessage = (error: FetchBaseQueryError | SerializedError): string => {
  if ('status' in error) {
    // FetchBaseQueryError
    if (error.status === 'FETCH_ERROR') {
      return "No internet connection";
    }
    if (error.status === 'TIMEOUT_ERROR') {
      return "Request timeout exceeded";
    }
    if (typeof error.status === 'number') {
      switch (error.status) {
        case 401:
          return "Unauthorized access";
        case 403:
          return "Forbidden access";
        case 404:
          return "Resource not found";
        case 429:
          return "Too many requests. Please try again later";
        case 500:
          return "Server error";
        default:
          return `Error ${error.status}`;
      }
    }
  }
  
  if ('message' in error) {
    // SerializedError
    return error.message || "An unexpected error occurred";
  }
  
  return "An unexpected error occurred";
};

interface UseHandleErrorOptions {
  enabled?: boolean;
  customMessage?: string;
  reportToSentry?: boolean;
}

export const useHandleError = (
  error: FetchBaseQueryError | SerializedError | undefined,
  options?: UseHandleErrorOptions
) => {
  const { enabled = true, customMessage, reportToSentry = false } = options || {};
  const { showError } = useToast();

  useEffect(() => {
    if (error && enabled) {
      const message = customMessage || getErrorMessage(error);
      
      // Show toast notification
      showError(message);
      
      // Future: Report to Sentry/error tracking
      if (reportToSentry) {
        // TODO: Add Sentry.captureException(error);
        console.error('Error reported to monitoring:', error);
      }
    }
  }, [error, enabled, customMessage, reportToSentry, showError]);
};

export default useHandleError;
