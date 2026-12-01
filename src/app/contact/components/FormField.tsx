import { Children, cloneElement, isValidElement, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Icon } from '@ui/icon';
import type { FieldError } from 'react-hook-form';

interface FormFieldProps {
  label: string;
  id: string;
  error?: FieldError;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  required?: boolean;
}

export function FormField({
  label,
  id,
  error,
  description,
  children,
  className,
  required = false,
}: FormFieldProps) {
  return (
    <div className={cn('col-span-1', className)}>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-slate-800 dark:text-slate-100"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {description && (
        <div className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
          {description}
        </div>
      )}

      <div className="mt-2">
        {Children.map(children, (child) => {
          if (!isValidElement(child)) return child;

          const element = child as React.ReactElement<any>;

          return cloneElement(element, {
            id,
            className: cn(
              'w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 transition',
              'placeholder:text-slate-400',
              'focus:border-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-600/10',
              'dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500',
              'dark:border-slate-700',
              error
                ? 'border-red-500'
                : 'border-slate-300 dark:border-slate-700',
              element.props.className
            ),
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? `${id}-error` : undefined,
          });
        })}
      </div>

      <ValidationError error={error} id={id} />
    </div>
  );
}

export function ValidationError({
  error,
  id,
}: {
  error?: FieldError;
  id?: string;
}) {
  if (!error) return null;

  return (
    <p
      id={id ? `${id}-error` : undefined}
      className="mt-2 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
      role="alert"
    >
      <Icon name="AlertCircle" className="h-3.5 w-3.5 shrink-0" />
      {error.message}
    </p>
  );
}
