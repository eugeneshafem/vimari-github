// Формы .js-form (подписка, обратный звонок, личные данные) и «глазик» у пароля.
// Перенесено из js/scripts.js CALÉ (initForms, initPasswordToggle).
import intlTelInput from 'intl-tel-input';
import { SETTINGS } from '@/config/settings';
import { TEXT } from '@/config/texts';
import { $, $$, type Cleanup } from './dom';
import { notify, notifyError, toast } from './notify';

type Iti = ReturnType<typeof intlTelInput>;
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Пароль: «Показати / Сховати» */
export function initPasswordToggle(signal: AbortSignal) {
  $$('[data-pass-toggle]').forEach((btn) =>
    btn.addEventListener(
      'click',
      () => {
        const field = btn.closest('.pass-field');
        const input = field && $<HTMLInputElement>('input', field);
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(show));
        btn.setAttribute('aria-label', show ? TEXT.passHide : TEXT.passShow);
      },
      { signal },
    ),
  );
}

/**
 * Формы .js-form, вид — в data-form: newsletter, callback, profile.
 * Ошибка поля — класс .is-error на .form-item, текст ошибки уже есть в разметке.
 * data-notify у формы — при ошибках ещё и красное уведомление «Помилка! …».
 * BACKEND: отправка формы — см. done ниже.
 */
export function initForms(signal: AbortSignal): Cleanup | undefined {
  const forms = $$<HTMLFormElement>('.js-form');
  if (!forms.length) return;

  // Телефоны [data-phone]: флаг Украины, +380 и маска. На странице их может быть несколько (форма + футер)
  const phones = new Map<HTMLInputElement, Iti>();
  const observers: ResizeObserver[] = [];
  $$<HTMLInputElement>('[data-phone]').forEach((phoneInput) => {
    if (phoneInput.closest('.iti')) return; // уже подключён (поле в футере живёт между страницами)
    const iti = intlTelInput(phoneInput, {
      initialCountry: 'ua',
      onlyCountries: ['ua'],
      allowDropdown: false,
      separateDialCode: true,
      strictMode: true,
      loadUtils: () => import('intl-tel-input/utils'),
    });
    phones.set(phoneInput, iti);
    // Библиотека при старте мерит кнопку страны неверно, и поле вылезает за свою колонку.
    // Ставим отступ по фактической ширине кнопки.
    const countryBox = phoneInput.closest('.iti')?.querySelector<HTMLElement>('.iti__country-container');
    const syncPhonePadding = () => {
      if (countryBox?.offsetWidth) phoneInput.style.paddingLeft = `${countryBox.offsetWidth + 8}px`;
    };
    syncPhonePadding();
    window.addEventListener('load', syncPhonePadding, { signal });
    document.fonts?.ready.then(() => !signal.aborted && syncPhonePadding());
    phoneInput.addEventListener('countrychange', syncPhonePadding, { signal });
    if (countryBox) {
      const ro = new ResizeObserver(syncPhonePadding);
      ro.observe(countryBox);
      observers.push(ro);
    }
  });
  // поле, подключённое на прошлой странице, — берём его экземпляр у библиотеки
  $$<HTMLInputElement>('[data-phone]').forEach((input) => {
    const iti = intlTelInput.getInstance(input);
    if (iti && !phones.has(input)) phones.set(input, iti);
  });

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const MIN_PHONE_DIGITS = 9; // украинский номер без кода страны
  const phoneDigitsOk = (input: Field) => input.value.replace(/\D/g, '').length >= MIN_PHONE_DIGITS;

  // Смена пароля: все три поля пустые — не меняем; начали заполнять — нужны текущий, новый и совпавший повтор
  const passwordOk = (input: HTMLInputElement) => {
    const form = input.form;
    const [current, next, repeat] = ['current', 'new', 'repeat'].map(
      (k) => (form && $<HTMLInputElement>(`[data-pass="${k}"]`, form)?.value) || '',
    );
    if (!current && !next && !repeat) return true;
    if (input.dataset.pass === 'current') return current.length > 0;
    if (input.dataset.pass === 'new') return next.length >= SETTINGS.passwordMin;
    return repeat.length > 0 && repeat === next;
  };
  const isValid = (input: Field) => {
    const value = input.value.trim();
    const required = input.hasAttribute('required');
    if (input instanceof HTMLInputElement) {
      if (input.type === 'checkbox') return input.checked || !required;
      if (input.hasAttribute('data-pass')) return passwordOk(input);
    }
    if (!value) return !required; // необязательное поле можно оставить пустым
    if (input.type === 'email') return EMAIL_RE.test(value);
    if (input.type === 'tel') {
      const iti = phones.get(input as HTMLInputElement);
      return iti ? (iti.isValidNumber() ?? phoneDigitsOk(input)) : phoneDigitsOk(input);
    }
    return value.length >= (Number(input.getAttribute('minlength')) || 1);
  };
  const validateField = (input: Field) => {
    const ok = isValid(input);
    input.closest('.form-item')?.classList.toggle('is-error', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  // Скрытые поля и служебные поля библиотек не проверяем
  const getFields = (root: HTMLElement) =>
    $$<Field>('input, select, textarea', root).filter(
      (f) => f.type !== 'radio' && !f.closest('[hidden], .iti__country-container'),
    );
  /** Проверяет поля; при ошибке — фокус на первое и красное уведомление (если у формы data-notify) */
  const validate = (form: HTMLFormElement) => {
    const bad = getFields(form).filter((f) => !validateField(f));
    if (!bad.length) return true;
    bad[0].focus({ preventScroll: true });
    bad[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
    if ('notify' in form.dataset) notifyError();
    return false;
  };
  // Что происходит после успешной проверки. BACKEND: отправить new FormData(form) на form.action,
  // эти действия — по успешному ответу; телефон в полном формате — phones.get(input).getNumber()
  const done: Record<string, (form: HTMLFormElement) => void> = {
    newsletter: (form) => {
      toast(TEXT.formNewsletter);
      form.reset();
      const agree = $<HTMLInputElement>('input[type="checkbox"]', form);
      if (agree) agree.checked = true; // согласие отмечено по умолчанию, по макету
    },
    callback: (form) => {
      toast(TEXT.formCallback);
      form.reset();
    },
    profile: (form) => {
      notify(TEXT.profileSaved);
      $$<HTMLInputElement>('[data-pass]', form).forEach((f) => {
        f.value = '';
      });
    },
  };
  forms.forEach((form) => {
    // После первой ошибки поле перепроверяется на каждый ввод, чтобы ошибка исчезла сразу
    const recheck = (e: Event) => {
      const t = e.target as Field;
      if (t.closest?.('.form-item')?.classList.contains('is-error')) validateField(t);
    };
    form.addEventListener('input', recheck, { signal });
    form.addEventListener('change', recheck, { signal });
    form.addEventListener(
      'submit',
      (e) => {
        e.preventDefault();
        if (validate(form)) done[form.dataset.form || '']?.(form);
      },
      { signal },
    );
  });
  return () => observers.forEach((ro) => ro.disconnect());
}
