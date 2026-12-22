import { Legal } from "@/components/legal";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" sections={[
      ["What we collect", "Your name, email, account type, pickup addresses, phone numbers, request details and dumping reports."],
      ["How we use it", "Only to run your account, arrange collections, record recycling results and follow up on reports."],
      ["Sharing", "Pickup details are shared with the collector assigned to your request. We do not sell your data."],
      ["Cookies", "We use a session cookie to keep you signed in."],
      ["Your choices", "You can ask us to correct or delete your data by contacting us."],
    ]} />
  );
}
