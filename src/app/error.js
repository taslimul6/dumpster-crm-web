"use client";

import { MessagePage } from "@/components/message-page";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }) {
  return (
    <MessagePage code="500" title="Something went wrong" text="An unexpected error happened. Please try again.">
      <Button variant="outline" onClick={reset}>Try again</Button>
    </MessagePage>
  );
}
