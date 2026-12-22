const CHOICE =
  "rounded-md border border-strong bg-map-card px-3 py-2 text-left text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-strong aria-pressed:text-on-strong";

export interface LessonSharingChoicesProps<Value extends string> {
  readonly legend: string;
  readonly onValueChange: (value: Value) => void;
  readonly options: readonly (readonly [Value, string])[];
  readonly value: Value;
}

/** A row of buttons under a legend in the sharing material, the one in use pressed. */
export const LessonSharingChoices = <Value extends string>({
  legend,
  onValueChange,
  options,
  value: current,
}: LessonSharingChoicesProps<Value>) => (
  <fieldset>
    <legend className="pb-2 text-sm text-muted-foreground">{legend}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map(([value, label]) => (
        <button
          aria-pressed={value === current}
          className={CHOICE}
          key={value}
          onClick={() => {
            onValueChange(value);
          }}
          type="button"
        >
          {label}
        </button>
      ))}
    </div>
  </fieldset>
);
