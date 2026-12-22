import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { useCategories } from "@/lib/use-categories";

export function SortingForm({ request, onSave }) {
  const { nameOf } = useCategories();
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSave(request.categories.map((category) => ({
      category,
      recycledKg: data.get(`${category}-recycled`),
      disposedKg: data.get(`${category}-disposed`),
    })));
  }
  return (
    <form onSubmit={submit} className="space-y-2">
      {request.categories.map((c) => (
        <div key={c} className="grid max-w-lg grid-cols-2 gap-2">
          <Field label={`${nameOf(c)}: recycled kg`} name={`${c}-recycled`} type="number" min="0" step="0.1" />
          <Field label="Disposed kg" name={`${c}-disposed`} type="number" min="0" step="0.1" />
        </div>
      ))}
      <Button type="submit">Save sorting</Button>
    </form>
  );
}
