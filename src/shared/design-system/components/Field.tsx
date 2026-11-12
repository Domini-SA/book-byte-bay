import { useId, type InputHTMLAttributes, type Ref } from 'react';

import { cn } from '../cn';

/*
 * Field (07): Default, Focus (borda violeta-escura), Filled, Error (borda e texto vermelhos), Disabled (cinza).
 * Rótulo sempre visível; dica ou erro ligados ao campo por aria-describedby.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={cn('on-light text-ink', className)}>
      <label htmlFor={id} className="block text-label font-medium">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-14 w-full border bg-surface px-4 text-body-m text-ink transition-colors duration-(--motion-duration-fast) outline-none placeholder:text-text-soft read-only:bg-disabled focus:border-2 focus:border-focus-on-light focus:px-[15px] disabled:border-disabled disabled:bg-disabled',
          error ? 'border-2 border-error px-[15px]' : 'border-line',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 text-body-s text-error">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-body-s text-text-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
