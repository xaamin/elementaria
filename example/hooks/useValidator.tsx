import { useEffect, useRef, useState } from 'react';
import { Keyboard } from 'react-native';
import Validator from 'validatorjs';
import en from 'validatorjs/src/lang/en';
import es from 'validatorjs/src/lang/es';

Validator.setMessages('es', es);
Validator.setMessages('en', en);

Validator.useLang('es');

type Rules = {
  [key: string]: string | string[];
};

type Messages = {
  [key: string]: string;
};

type Value = {
  [key: string]: any;
};

type BindMeta = {
  type?: 'radio' | 'checkbox' | 'select' | 'file' | 'password';
};

type BindConfig = {
  onChange?: (value: Value) => void;
  onBlurValidation?: boolean;
  onInputChangeValidation?: boolean;
};

const useValidator = <T extends object>(
  rules: Rules,
  initialValues?: Value & Partial<T>,
  messages?: Messages,
  config: BindConfig = {},
) => {
  const [values, setValues] = useState<Value & Partial<T>>(
    () => initialValues ?? ({} as Value & T),
  );
  const [isValid, setIsValid] = useState(false);
  const [errors, setErrors] = useState(undefined as any);

  const prevStateRef = useRef(values);
  const prevErrorsRef = useRef(errors);
  const prevFieldsRef = useRef<Record<string, boolean>>({});
  const validatedFieldsRef = useRef<Record<string, boolean>>({});

  const { onBlurValidation = true, onInputChangeValidation = false } = config;

  useEffect(() => {
    if (initialValues && values !== initialValues) {
      setValues(initialValues);
    }
  }, []);

  useEffect(() => {
    if (values) {
      const validator = new Validator(values, rules, messages);

      setIsValid(validator.passes() === true);
    }

    return () => {
      reset();
    };
  }, []);

  useEffect(() => {
    validate(prevStateRef.current);
  }, [rules]);

  const set = (values: Value) => {
    reset();

    syncValues(values);
  };

  const reset = (onReset?: () => void) => {
    prevStateRef.current = {};
    prevErrorsRef.current = undefined;
    prevFieldsRef.current = {};
    validatedFieldsRef.current = {};

    onReset && onReset();

    setValues({});
    setIsValid(false);
    setErrors(undefined);
  };

  const validate = (values: Value) => {
    const validator = new Validator(values, rules, messages);

    const passes = validator.passes() === true;

    const errors = validator.errors;

    setIsValid(passes);
    setErrors(errors);

    prevErrorsRef.current = errors;

    return passes;
  };

  const handleOnBlur = (onBlur?: () => void, name?: string) => {
    if (onBlurValidation) {
      for (const field of name ? [name] : Object.keys(rules)) {
        prevFieldsRef.current[field] = true;
        validatedFieldsRef.current[field] = true;
      }

      validate(prevStateRef.current);
    }

    onBlur && onBlur();
  };

  const syncValues = (value?: Value) => {
    const newValues = {
      ...prevStateRef.current,
      ...value,
    };

    setValues(newValues);

    const isValidatedAlready =
      Object.keys(validatedFieldsRef.current).length > 0 ||
      (!onBlurValidation && !!prevErrorsRef.current);

    if (onInputChangeValidation || isValidatedAlready) {
      validate(newValues);
    }

    prevStateRef.current = newValues;
  };

  const handleOnChange = (value: Value) => {
    syncValues(value);

    const keys = Object.keys(value);

    config.onChange?.(value);

    prevFieldsRef.current = {
      ...prevFieldsRef.current,
      [keys[0] ?? 'field']: true,
    };
  };

  const handleSubmit =
    (onSubmit: (values: Value & T) => void | Promise<void>) => () => {
      for (const field of Object.keys(rules)) {
        prevFieldsRef.current = {
          ...prevFieldsRef.current,
          [field]: true,
        };

        validatedFieldsRef.current[field] = true;
      }

      if (validate(prevStateRef.current)) {
        onSubmit(prevStateRef.current as T);
      }
    };

  const handleKeyPress = () => {
    Keyboard.dismiss();
  };

  const bind = (name: string, meta: BindMeta = {}) => {
    const isFieldDirty = prevFieldsRef?.current[name] ?? false;
    const showError =
      !onBlurValidation ||
      onInputChangeValidation ||
      validatedFieldsRef.current[name];
    const validations = rules[name] ?? [];

    let isRequired = false;

    if (Array.isArray(validations)) {
      isRequired = validations.includes('required');
    } else {
      isRequired = `${validations}`.includes('required');
    }

    const props: any = {};

    if (!meta.type || meta.type === 'password') {
      // Inputs type=[text | email | number]
      props.onChangeText = (value: string) => handleOnChange({ [name]: value });
    } else if (meta.type === 'checkbox') {
      // Checkbox
      props.onChange = (value: boolean) => handleOnChange({ [name]: value });
      props.isChecked = values[name] === true;
    } else {
      // Select
      props.onValueChange = (value: any) => handleOnChange({ [name]: value });
    }

    const newProps = {
      name: name,
      required: isRequired,
      error: showError ? errors?.first(name) : undefined,
      onBlur: () => handleOnBlur(undefined, name),
      ...props,
      ...meta,
    };

    if (meta.type === 'select') {
      newProps.onClose = () => handleOnBlur(undefined, name);
    }

    if (!meta.type) {
      newProps.onSubmitEditing = handleKeyPress;
    }

    newProps.value = prevStateRef?.current[name];

    if (meta.type !== 'file') {
      newProps.isFieldDirty = isFieldDirty;
    }

    return newProps;
  };

  const sync = syncValues;

  return {
    set,
    bind,
    sync,
    reset,
    values,
    errors,
    isValid,
    setValues,
    syncValues,
    handleOnBlur,
    handleSubmit,
    handleOnChange,
  };
};

export { useValidator };
