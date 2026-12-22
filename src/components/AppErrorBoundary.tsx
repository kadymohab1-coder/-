import {Component} from 'react';
import type {ErrorInfo, ReactNode} from 'react';
import {RefreshCw} from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<Props, State> {
  state: State = {hasError: false};

  static getDerivedStateFromError(): State {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('App runtime boundary caught error:', error.message, info.componentStack?.slice(0, 300));
  }

  private handleReload = (): void => {
    this.setState({hasError: false});
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-dvh flex items-center justify-center p-6 bg-cream-100 dark:bg-burgundy-950 text-burgundy-900 dark:text-cream-50"
        >
          <div className="heritage-card-elevated rounded-3xl p-6 max-w-sm w-full text-center space-y-4">
            <h1 className="font-display text-2xl font-bold">حدث خطأ غير متوقع</h1>
            <p className="text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed">
              نعتذر عن هذا الانقطاع المؤقت. بياناتك المحفوظة محلياً لم تتأثر. اضغط لإعادة تحميل الصفحة.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="heritage-btn-gold w-full min-h-[44px] rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>إعادة التحميل</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
