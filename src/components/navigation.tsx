const navigation = ['Download', 'Learn', 'About', 'Support'];

export function Navigation() {
    return (
        <header className="relative mx-auto max-w-2xl lg:max-w-7xl">
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-24 items-center justify-between max-w-2xl lg:max-w-none mx-auto">
                    <div className="hidden h-full lg:flex space-x-4">
                        {
                            navigation.map((page) => {
                                return (
                                    <span key={page}
                                    className="flex items-center text-sm font-medium">
                                        {page}
                                    </span>
                                )
                            })
                        }
                    </div>
                </div>
            </nav>
        </header>
    );
}