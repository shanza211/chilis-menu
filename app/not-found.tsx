import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="container-custom text-center py-20">
                <h1 className="text-9xl font-bold gradient-text mb-4">404</h1>
                <h2 className="text-4xl font-bold mb-6 text-gray-800">Page Not Found</h2>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                    Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/" className="btn btn-primary">
                        Go to Homepage
                    </Link>
                    <Link href="/menu-prices" className="btn btn-outline">
                        View Menu
                    </Link>
                </div>
            </div>
        </div>
    );
}
