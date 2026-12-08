import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  sectionId?: number;
  sectionType?: string;
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class SectionErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (process.env.NODE_ENV === "development") {
      console.error(
        `[Homepage] Section failed to render (id=${this.props.sectionId}, type=${this.props.sectionType}):`,
        error,
        errorInfo
      );
    }
  }

  public render() {
    if (this.state.hasError) {
      return null;
    }

    return this.props.children;
  }
}

export default SectionErrorBoundary;