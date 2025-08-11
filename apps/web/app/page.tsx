import { headers } from "next/headers";

export default async function Home() {
  const hdrs = await headers();
  const host = hdrs.get("host") ?? "";
  const headerSlug = hdrs.get("x-tenant-slug");
  const slug = headerSlug ?? host.split(":")[0].split(".")[0] ?? "unknown";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="text-center p-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Hello tenant{" "}
          <span className="text-indigo-600 dark:text-indigo-400">{slug}</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Multi-tenant SaaS Platform - AI QSR
        </p>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-md mx-auto">
          <h2 className="text-lg font-semibold mb-2">Current Tenant:</h2>
          <code className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded text-sm">
            {slug}
          </code>
        </div>
      </div>
    </div>
  );
}
