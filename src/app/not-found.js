import { MessagePage } from "@/components/message-page";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return <MessagePage code="404" title="Page not found" text="The page you are looking for does not exist or has moved." />;
}
