import { Component } from "react";
import { Link } from "react-router-dom";

export default class AppErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Portfolio render error", error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main id="main" className="flex min-h-screen items-center justify-center bg-green-50 px-6 text-center">
        <div className="max-w-lg rounded-3xl border border-green-100 bg-white p-8 shadow-xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">Portfolio notice</p>
          <h1 className="mt-3 text-3xl font-black text-gray-900">Something did not load correctly.</h1>
          <p className="mt-4 text-gray-600">Please refresh the page. You can also continue exploring the portfolio while the service reconnects.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => window.location.reload()} className="rounded-full bg-green-600 px-5 py-3 font-bold text-white transition hover:bg-green-700">Refresh page</button>
            <Link to="/contact-me" className="rounded-full border border-green-600 px-5 py-3 font-bold text-green-700 transition hover:bg-green-50">Contact Jackson</Link>
          </div>
        </div>
      </main>
    );
  }
}
