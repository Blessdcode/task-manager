// The message sent by the API, or the fallback when there is none
// (e.g. the server could not be reached)
export const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback;
