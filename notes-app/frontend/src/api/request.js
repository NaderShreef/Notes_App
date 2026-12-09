const TIMEOUT_MS = 10000;

export const request = async (url, options = {}) => {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    if (err.name === "TimeoutError") {
      throw new Error("The request took too long. Please try again.");
    }
    throw new Error("Could not reach the server");
  }

  let json = null;
  try {
    json = await response.json();
  } catch {}

  if (!response.ok) {
    const error = new Error(
      json?.message || "Something went wrong, please try again",
    );
    error.status = response.status;
    error.emptyFields = json?.emptyFields || [];
    throw error;
  }

  return json;
};
