import { MessagePage } from "@/components/message-page";

export const metadata = { title: "Unauthorized" };

export default function Unauthorized() {
  return <MessagePage code="401" title="Please log in" text="You need to log in to see this page." href="/login" action="Go to login" />;
}
