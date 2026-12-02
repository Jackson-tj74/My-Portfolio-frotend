export default function PublicDataNotice({ message = "Live portfolio content is temporarily unavailable. Showing portfolio highlights instead." }) {
  return (
    <div className="mx-auto mb-8 max-w-4xl rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900" role="status">
      {message}
    </div>
  );
}