import React, { Component, ErrorInfo, ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4">
                    <h1 className="text-4xl font-bold mb-4">Something went wrong</h1>
                    <p className="text-muted-foreground mb-8 text-center max-w-md">
                        We encountered an unexpected error. Please try refreshing the page.
                    </p>
                    <div className="p-4 bg-muted/50 rounded-lg mb-8 max-w-2xl overflow-auto w-full">
                        <code className="text-sm font-mono text-red-500">
                            {this.state.error?.message}
                        </code>
                    </div>
                    <Button onClick={() => window.location.reload()}>
                        Refresh Page
                    </Button>
                </div>
            );
        }

        return this.props.children;
    }
}
