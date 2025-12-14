"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Controller,
  DefaultValues,
  FieldValues,
  Path,
  useForm,
} from "react-hook-form";
import { toast } from "sonner";
import { z, ZodType } from "zod";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

// Define field configuration type
export type FieldConfig = {
  type?: "text" | "email" | "password" | "number" | "textarea" | "select";
  placeholder?: string;
  label?: string;
  options?: { label: string; value: string }[]; // For select fields
};

export type FieldsConfig<T extends FieldValues> = {
  [K in keyof T]?: FieldConfig;
};

interface AutoFormProps<T extends FieldValues> {
  schema: ZodType<T>;
  defaultValues: T;
  onSubmit: (data: T) => void;
  fieldsConfig?: FieldsConfig<T>;
}

function AutoForm<T extends FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  fieldsConfig = {},
}: AutoFormProps<T>) {
  type SchemaType = z.infer<typeof schema>;

  const form = useForm({
    resolver: zodResolver(schema as ZodType<T, FieldValues>),
    defaultValues: defaultValues as DefaultValues<T>,
  });

  const handleSubmit = (data: SchemaType) => {
    toast("You submitted the following values:", {
      description: (
        <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius) + 4px)",
      } as React.CSSProperties,
    });

    onSubmit(data);
  };

  // Helper function to render the appropriate input component
  const renderField = (
    fieldName: keyof T,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fieldProps: any,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fieldState: any
  ) => {
    const config = fieldsConfig[fieldName] || {};
    const fieldType = config.type || "text";
    const placeholder = config.placeholder || String(fieldName);

    switch (fieldType) {
      case "textarea":
        return (
          <Textarea
            {...fieldProps}
            id={`form-rhf-demo-${String(fieldName)}`}
            aria-invalid={fieldState.invalid}
            placeholder={placeholder}
            rows={4}
          />
        );

      case "select":
        return (
          <Select
            onValueChange={fieldProps.onChange}
            defaultValue={fieldProps.value}
          >
            <SelectTrigger
              id={`form-rhf-demo-${String(fieldName)}`}
              aria-invalid={fieldState.invalid}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {config.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      default:
        return (
          <Input
            {...fieldProps}
            type={fieldType}
            id={`form-rhf-demo-${String(fieldName)}`}
            aria-invalid={fieldState.invalid}
            placeholder={placeholder}
            autoComplete="off"
          />
        );
    }
  };

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>User Registration</CardTitle>
        <CardDescription>
          Fill out the form to create an account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            {(Object.keys(defaultValues) as Array<keyof T>).map((field) => {
              const config = fieldsConfig[field] || {};
              const label =
                config.label ||
                String(field).charAt(0).toUpperCase() + String(field).slice(1);

              return (
                <Controller
                  key={String(field)}
                  name={field as Path<T>}
                  control={form.control}
                  render={({ field: fieldProps, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={`form-rhf-demo-${String(field)}`}>
                        {label}
                      </FieldLabel>
                      {renderField(field, fieldProps, fieldState)}
                      {fieldState.invalid && fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              );
            })}
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="form-rhf-demo">
            Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}

export default AutoForm;
