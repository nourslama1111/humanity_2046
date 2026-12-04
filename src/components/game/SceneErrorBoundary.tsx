import { Component, type ReactNode } from 'react';

interface State {
  failed: boolean;
}

/** Shows a readable message instead of a blank screen if WebGL cannot start. */
export class SceneErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div role="alert" className="relative z-50 flex h-full items-center justify-center bg-void p-8 text-center">
        <p className="max-w-md text-slate-300">
          The 3D view could not start. Check that WebGL and hardware acceleration are enabled, then reload the page.
        </p>
      </div>
    );
  }
}
