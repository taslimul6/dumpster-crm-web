import { MessagePage } from "@/components/message-page";

export const metadata = { title: "Access denied" };

export default function AccessDenied() {
  return <MessagePage code="403" title="Access denied" text="Your account does not have permission to open this page." />;
}
