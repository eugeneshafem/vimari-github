import { cn } from '@/lib/cn';

type FormFieldProps = {
  id: string;
  label: string;
  /** обязательное поле — звёздочка у подписи и проверка в lib/site/forms.ts */
  required?: boolean;
  error: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  placeholder: string;
  defaultValue?: string;
  autoComplete?: string;
  /** поле смены пароля: current / new / repeat — правило проверки в lib/site/forms.ts (passwordOk) */
  pass?: 'current' | 'new' | 'repeat';
  className?: string;
};

/** Поле формы с подписью и текстом ошибки (.form-item.is-error показывает ошибку). Пароль — с «глазиком» */
export function FormField({ id, label, required, error, type = 'text', pass, className, ...input }: FormFieldProps) {
  const field = (
    <input type={type} id={id} name={id} className="input input--lg" required={required} data-pass={pass} {...input} />
  );
  return (
    <div className={cn('form-item', className)}>
      <label className="field-label" htmlFor={id}>
        {label}
        {required && <i aria-hidden="true">*</i>}
      </label>
      {type === 'password' ? (
        <div className="pass-field">
          {field}
          <button
            type="button"
            className="pass-toggle"
            aria-label="Показати пароль"
            aria-pressed="false"
            data-pass-toggle=""
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M1.67 10S4.7 4.17 10 4.17 18.33 10 18.33 10 15.3 15.83 10 15.83 1.67 10 1.67 10Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
      ) : (
        field
      )}
      <p className="form-error">{error}</p>
    </div>
  );
}
