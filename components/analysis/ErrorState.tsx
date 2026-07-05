"use client";

import { Button } from "@/components/ui/Button";
import { AlertTriangle } from "lucide-react";

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <section className="mx-auto max-w-md px-4 py-24 text-center sm:px-6">
      <div className="card px-6 py-8">
        <AlertTriangle size={22} className="mx-auto text-danger" />
        <h2 className="mt-3 font-display text-lg font-semibold">Analysis failed</h2>
        <p className="mt-1 text-sm text-muted">{message}</p>
        <Button className="mt-5" variant="secondary" onClick={onRetry}>
          Back to input
        </Button>
      </div>
    </section>
  );
}
