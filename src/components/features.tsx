const features = [
    "MIDI device support",
    "Scale and chord generation",
    "Key highlighting",
    "Inversions",
    "Song transcription",
    "Sheet music support"

];
export function Features(){
    return (
        <div className="flex flex-col mb-4 items-center text-center sm:items-start sm:text-left">
            <h2 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                Features
            </h2>
            <ul className="">
                {
                    features.map((feature) => {
                        return (
                            <li key={feature}>{feature}</li>
                        )
                    })
                }
            </ul>
        </div>
    );
}