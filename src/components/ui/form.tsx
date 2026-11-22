import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useForm, type DefaultValues, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useT } from "@/i18n";

/**
 * Minimal shadcn/ui-style form primitives so the contact form has accessible,
 * consistent labelling and error messaging without extra dependencies.
 */

interface FormFieldContextValue {
  error?: string;
}

const FormFieldContext = createContext<FormFieldContextValue | null>(null);

export function FormField({ error, children }: { error?: string; children: ReactNode }) {
  return <FormFieldContext.Provider value={{ error }}>{children}</FormFieldContext.Provider>;
}

export function FormItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`space-y-1.5 ${className}`}>{children}</div>;
}

export function FormLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[12.5px] font-600 text-navy">
      {children}
    </label>
  );
}

export function FormMessage() {
  const t = useT();
  const error = useContext(FormFieldContext)?.error;
  if (!error) return null;
  return (
    <p className="flex items-start gap-1.5 text-[12px] font-500 text-red-600" aria-live="polite">
      <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      {t(error)}
    </p>
  );
}

export function FormSuccess({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 text-[13px] font-500 text-[#0f7a45]" role="status">
      <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

/**
 * Wrapper around react-hook-form that binds a Zod schema resolver.
 * The generic mirrors `useForm`'s input/output types so `handleSubmit`
 * receives the parsed (output) values rather than the raw input shape.
 */
export function useZodForm<
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues extends FieldValues | undefined = undefined,
>(
  schema: z.ZodType<TTransformedValues extends undefined ? TFieldValues : TTransformedValues>,
  defaultValues: DefaultValues<TFieldValues>,
) {
  return useForm<TFieldValues, TContext, TTransformedValues>({
    resolver: zodResolver(schema as never),
    defaultValues,
    mode: "onBlur",
  });
}

/** Locks body scroll while a modal is open and restores it on unmount. */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
