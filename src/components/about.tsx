const paragraphs = ["OpenChordMIDI teaches you chords.", "The program is opensource, you can check out the code"];
const link = <a className="text-blue-300 underline hover:text-blue-400" href="https://github.com/julian-garcia-hernandez/openchordmidi">here</a>;

export function About(){
    return (
        <div className="flex flex-col mb-4 items-center text-center sm:items-start sm:text-left">
            <h2 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                About
            </h2>
            <div className="">
                {
                    paragraphs.map((paragraph, index) => {
                        if (index){
                            return (
                                <p key={paragraph} className="">{paragraph} {link}.</p>
                            );
                        } else {
                            return (
                                <p key={paragraph} className="">{paragraph}</p>
                            );
                        }
                    })
                }
            </div>
        </div>
    );
}