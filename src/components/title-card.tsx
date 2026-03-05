export function TitleCard() {
  return (
    <div className="flex flex-col items-center mb-4 text-center sm:items-start sm:text-left">
      <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
        OpenChordMIDI
      </h1>
      <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        A chord learning tool for midi enthusiasts.
      </p>
    </div>
  );
}
