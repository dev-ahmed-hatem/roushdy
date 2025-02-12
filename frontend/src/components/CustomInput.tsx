import { Input } from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import React from "react";
import { Controller, RegisterOptions, useFormContext } from "react-hook-form";

export type CustomInputProps = {
  id: string;
  name: string;
  label?: string;
  control?: any;
  autoFocus?: boolean;
  type: string;
  size?: SizeType;
  placeholder: string;
  className?: String;
  inputClassName: string;
  validationRules: RegisterOptions;
};

const CustomInput: React.FC<CustomInputProps> = ({
  name,
  autoFocus = false,
  ...rest
}) => {
  const {
    formState: { errors },
  } = useFormContext();

  return (
    <div className={`form-element flex flex-col gap-y-2 ${rest.className}`}>
      {rest.label && (
        <label htmlFor={rest.id} className="text-gray-600">
          {rest.label}
        </label>
      )}
      <Controller
        name={name}
        control={rest.control}
        rules={rest.validationRules}
        render={({ field, fieldState }) => (
          <>
            <Input
              autoFocus={autoFocus}
              type={rest.type}
              size={rest.size}
              id={rest.id}
              placeholder={rest.placeholder}
              className={rest.inputClassName}
              {...field}
            />
            {fieldState.invalid && (
              <p className="text-red-600 -mt-2 ms-2 text-sm">
                {fieldState.error?.message?.toString()}
              </p>
            )}
          </>
        )}
      />
    </div>
  );
};

export default CustomInput;
