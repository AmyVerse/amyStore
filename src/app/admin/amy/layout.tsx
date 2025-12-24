export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Admin Dashboard
            </h1>
            <nav className="flex space-x-4">
              <a href="/ansh/amy" className="text-blue-600 hover:text-blue-800">
                Add Product
              </a>
              <a
                href="/ansh/amy/products"
                className="text-blue-600 hover:text-blue-800"
              >
                View Products
              </a>
            </nav>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
