import { Component } from 'react';

// Assignment Requirement:
// React Error Boundary - error boundaries must be class components; there is
// no hook equivalent to getDerivedStateFromError/componentDidCatch. This
// catches render-time exceptions anywhere below it (bad data shapes, thrown
// errors in child components) and shows a recoverable fallback UI instead of
// a blank white screen.
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In a real production app this would report to a monitoring service.
    console.error('Nexus Explorer crashed:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="state-panel state-panel--error error-boundary" role="alert">
          <div className="state-panel__icon" aria-hidden="true">
            💥
          </div>
          <h3 className="state-panel__title">Unexpected error</h3>
          <p className="state-panel__message">
            {this.state.error?.message || 'Something broke while rendering this section.'}
          </p>
          <button type="button" className="btn btn--primary" onClick={this.handleReset}>
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
