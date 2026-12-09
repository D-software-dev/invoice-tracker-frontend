// ErrorPage.jsx
import { useRouteError, Link, isRouteErrorResponse } from "react-router-dom";
import ThemeContext from "../../utils/contexts/themes";
import { useContext } from "react";

export default function ErrorPage() {
  // const error = useRouteError();

  // // Handles formal HTTP network errors (404, 500, etc.) thrown via Response objects
  // if (isRouteErrorResponse(error)) {
  //   return (
  //     <div style={{ padding: "20px", color: "red" }}>
  //       <h1>
  //         {error.status} - {error.statusText}
  //       </h1>
  //       <p>{error.data || "Something went wrong on this route"}</p>
  //     </div>
  //   );
  // }

  // // Handles standard JavaScript/Runtime exceptions (code crashes)
  // return (
  //   <div style={{ padding: "20px", textAlign: "center", color: "darkred" }}>
  //     <h1>Application Error</h1>
  //     <p style={{ color: "red" }}>
  //       {error.message || "An unexpected error occured"}
  //     </p>
  //     <Link to="/">Back to Home Screen</Link>
  //   </div>
  // );
  const { theme } = useContext(ThemeContext);
  const error = useRouteError();
  console.error("Global Error Captured:", error);

  // Default fallback details
  let title = "Application Error";
  let message = "An unexpected error occurred in your local session.";
  // let title;
  // let message;
  let statusText = "";

  // CASE 1: The error is a thrown Response object (400, 404, 500, etc.)
  console.log(isRouteErrorResponse(error));
  if (error instanceof Response || isRouteErrorResponse(error)) {
    console.log("Definitely a route error", error);
    statusText = `${error.status} ${error.statusText}`;

    switch (error.status) {
      case 404:
        title = "Page Not Found";
        message =
          "The path or local storage view you are looking for does not exist.";
        break;
      case 400:
        title = "Bad Request";
        message =
          error.data || "The parameters provided to this view are invalid.";
        break;
      case 500:
        title = "Server or Execution Error";
        message = "A critical system level routing block failed to initialize.";
        break;
      default:
        title = "Routing Exception";
        message =
          error.data || "Something went wrong navigating to this module.";
    }
  }
  // CASE 2: The error is a raw JavaScript Exception (Dexie Database crashes, runtime code typos)
  else if (error instanceof Error || Error.isError(error)) {
    title = "Database & Engine Error";
    message = error.message; // Captures Dexie's "Table does not exist" or permission blocks
  }

  // UI styling layout temEplate
  return (
    <div className="main-layout" data-theme={theme}>
      <div style={styles.container}>
        {statusText && <div style={styles.badge}>{statusText}</div>}
        <h1 style={styles.title}>
          {title} - {error.status}
        </h1>
        <p style={styles.message}>{message}</p>

        {/* If it's a code stack trace, display technical logs to assist developer debugging */}
        {/* {error && !isRouteErrorResponse(error) && (
        <pre style={styles.stack}>{error.stack || error.toString()}</pre>
      )} */}

        <div style={styles.actions}>
          <Link to="/invoices" style={styles.primaryBtn}>
            Back to Invoices page
          </Link>
          <button
            onClick={() => window.location.reload()}
            style={styles.secondaryBtn}
          >
            Reload Application
          </button>
        </div>
      </div>
    </div>
  );
}

// Minimal styling object
const styles = {
  container: {
    textAlign: "center",
    padding: "60px 20px",
    fontFamily: "system-ui, sans-serif",
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  badge: {
    display: "inline-block",
    background: "var(--error-badge-bg)",
    color: "var(--error-badge-color)",
    padding: "4px 12px",
    borderRadius: "12px",
    fontWeight: "bold",
    fontSize: "14px",
    marginBottom: "12px",
  },
  title: {
    fontSize: "32px",
    color: "var(--text-p-a-color)",
    margin: "0 0 12px 0",
  },
  message: {
    fontSize: "16px",
    color: "var(--text-p-b-color)",
    maxWidth: "500px",
    margin: "0 auto 24px auto",
    lineHeight: "1.5",
  },
  stack: {
    textAlign: "left",
    background: "#f3f4f6",
    padding: "16px",
    borderRadius: "8px",
    maxWidth: "600px",
    margin: "20px auto",
    overflowX: "auto",
    fontSize: "13px",
    color: "#374151",
  },
  actions: { display: "flex", gap: "12px", justifyContent: "center" },
  primaryBtn: {
    background: "var(--primary-bg-500)",
    color: "var(--text-p-a-color)",
    padding: "10px 20px",
    textDecoration: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
  },
  secondaryBtn: {
    background: "var(--status-draft-bg)",
    color: "var(--status-draft-color)",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
  },
};
