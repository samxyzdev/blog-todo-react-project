import { useRouteError, isRouteErrorResponse } from "react-router-dom";

export function ErrorPage() {
  // Catch the error thrown by React Router (from loaders, actions, or rendering)
  const error = useRouteError();

  // Check if we are in development mode
  // Note: Change to process.env.NODE_ENV === "development" if using Create React App
  const isDevelopment = import.meta.env.MODE === "development";

  // Safely extract the error message and stack trace
  let errorMessage = "An unknown error occurred.";
  let errorStack = "";

  if (isRouteErrorResponse(error)) {
    // Handles specific React Router responses (e.g., throwing a 404 response in a loader)
    errorMessage = `${error.status} ${error.statusText}: ${error.data}`;
  } else if (error instanceof Error) {
    // Handles standard JavaScript syntax/runtime errors
    errorMessage = error.message;
    errorStack = error.stack || "";
  } else if (typeof error === "string") {
    errorMessage = error;
  }

  return (
    <div
      className="container"
      style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}
    >
      <h1 style={{ color: "#d9534f" }}>Oops! Something went wrong.</h1>

      {/* --- PRODUCTION VIEW --- */}
      {!isDevelopment && (
        <p style={{ fontSize: "1.2rem", color: "#555" }}>
          We are sorry, but an unexpected error has occurred while trying to
          load this page. Please try refreshing or come back later.
        </p>
      )}

      {/* --- DEVELOPMENT VIEW --- */}
      {isDevelopment && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            backgroundColor: "#fdf2f2",
            border: "1px solid #f5c6c6",
            borderRadius: "8px",
          }}
        >
          <h2 style={{ color: "#c9302c", margin: "0 0 1rem 0" }}>
            Development Error Details
          </h2>
          <p>
            <strong>Message:</strong> {errorMessage}
          </p>

          {errorStack && (
            <div style={{ marginTop: "1rem" }}>
              <strong>Stack Trace:</strong>
              <pre
                style={{
                  backgroundColor: "#282c34",
                  color: "#abb2bf",
                  padding: "1rem",
                  borderRadius: "4px",
                  overflowX: "auto",
                  fontSize: "14px",
                }}
              >
                {errorStack}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
