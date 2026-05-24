import { Component } from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container error-boundary">
          <h1>Something went wrong</h1>
          <p>Please refresh the page or return home.</p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      );
    }

    return this.props.children;
  }
}
