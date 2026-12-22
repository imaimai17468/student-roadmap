interface StartOption {
  readonly id: string;
  readonly label: string;
}

interface StartOptionListProps<Option extends StartOption> {
  readonly onPick: (option: Option) => void;
  readonly options: readonly Option[];
}

/** The answers a view of the guide offers, each a button as large as the others. */
export const StartOptionList = <Option extends StartOption>({
  onPick,
  options,
}: StartOptionListProps<Option>) => (
  <ul className="grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2">
    {options.map((option) => (
      <li className="flex" key={option.id}>
        <button
          className="min-h-12 w-full cursor-pointer rounded-xl border px-5 py-2 text-left leading-snug font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg"
          data-start-choice={option.id}
          onClick={() => {
            onPick(option);
          }}
          type="button"
        >
          {option.label}
        </button>
      </li>
    ))}
  </ul>
);
