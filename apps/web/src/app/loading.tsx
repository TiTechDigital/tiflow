export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="w-full max-w-4xl space-y-6 animate-pulse">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="h-7 w-48 rounded-md bg-[#EAE9E6]" />
            <div className="h-4 w-72 rounded-md bg-[#F1F0EE]" />
          </div>
          <div className="h-9 w-28 rounded-lg bg-[#EAE9E6]" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="h-20 rounded-xl bg-[#F6F5F4] border border-[#EAE9E6]" />
          <div className="h-20 rounded-xl bg-[#F6F5F4] border border-[#EAE9E6]" />
          <div className="h-20 rounded-xl bg-[#F6F5F4] border border-[#EAE9E6]" />
          <div className="h-20 rounded-xl bg-[#F6F5F4] border border-[#EAE9E6]" />
        </div>
        <div className="h-64 rounded-xl bg-[#F6F5F4] border border-[#EAE9E6]" />
      </div>
    </div>
  );
}
