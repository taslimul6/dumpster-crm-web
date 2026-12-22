import { Legal } from "@/components/legal";

export const metadata = { title: "Terms and Conditions" };

export default function Terms() {
  return (
    <Legal title="Terms and Conditions" sections={[
      ["Accounts", "Provide accurate information and keep your password private."],
      ["Pickups", "Pickup dates and time slots are requests until a collector is assigned."],
      ["Waste you hand over", "Sort it honestly. Declare hazardous items and never hide them in other waste."],
      ["Cancellations", "You may cancel a request before it has been collected."],
      ["Reward points", "Points are based on the recycled weight we record and have no cash value."],
    ]} />
  );
}
