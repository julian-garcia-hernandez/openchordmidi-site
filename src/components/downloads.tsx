const platforms = ["macOS", "Windows", "Linux", "Android", "iOS"];
export function Downloads(){
    return (
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <h2 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                Downloads
            </h2>
            <div className="h-full flex space-x-4">
                {
                    platforms.map((platform) => {
                        return (
                            <button key={platform}>{platform}</button>
                        )
                    })
                }

            </div>
        </div>
    );
}