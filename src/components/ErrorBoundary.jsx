import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("Error caught by ErrorBoundary:", error, info);
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ border: "1px solid red", padding: 20 }}>
          <h2>Something went wrong</h2>
          <p>{this.props.message || this.state.error?.message}</p>
          <button onClick={this.resetError}>Reset</button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;