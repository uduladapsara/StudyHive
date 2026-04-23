import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "Something went wrong while loading the page.",
    };
  }

  componentDidCatch(error) {
    // Keep the runtime error visible in dev tools for easier debugging.
    console.error("StudyHive render error:", error);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    const { hasError, message } = this.state;
    if (!hasError) return this.props.children;

    return (
      <div className="section">
        <div className="container">
          <div className="card" style={{ padding: 24 }}>
            <h1 style={{ marginTop: 0 }}>Something Went Wrong</h1>
            <p style={{ color: "#4f5f63" }}>{message}</p>
            <button className="btn btn-primary" onClick={this.handleReload}>
              Reload Page
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
