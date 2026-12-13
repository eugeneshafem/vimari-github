// Уведомления. toast — короткая плашка (вместо Toastify в CALÉ, те же классы .toastify в globals.css);
// notify — фирменное уведомление UI-кита (815:6077): зелёное «успех» или красное «ошибка».
import { SETTINGS } from '@/config/settings';
import { TEXT } from '@/config/texts';
import { $, $$ } from './dom';

const box = () => {
  let el = $('.toasts');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toasts';
    document.body.append(el);
  }
  return el;
};

const CLOSE_SVG =
  '<svg width="10" height="10" viewBox="-1 -1 10 10" fill="none" aria-hidden="true"><path d="M0 0l8 8M8 0L0 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

const dismiss = (el: HTMLElement, cls: string) => {
  el.classList.add(cls);
  el.style.opacity = '0';
  setTimeout(() => el.parentNode?.removeChild(el), 300);
};

export const toast = (text: string, type: 'success' | 'error' = 'success') => {
  const el = document.createElement('div');
  el.className = 'toastify';
  el.setAttribute('role', 'status');
  Object.assign(el.style, {
    background: SETTINGS.colors[type],
    color: '#fff',
    padding: '12px 20px',
    opacity: '0',
    transition: 'opacity 0.3s ease, transform 0.3s ease',
  });
  el.innerHTML = `<span></span><button type="button" aria-label="${TEXT.close}" style="opacity:.6;display:flex">${CLOSE_SVG}</button>`;
  $('span', el)!.textContent = text;
  const hide = () => {
    el.classList.toggle('on', false);
    dismiss(el, 'is-hiding');
  };
  $('button', el)!.addEventListener('click', hide);
  box().prepend(el); // стопка .toasts перевёрнута (column-reverse): новые — снизу
  requestAnimationFrame(() => {
    el.classList.add('on');
    el.style.opacity = '1';
  });
  setTimeout(hide, SETTINGS.toastDuration);
};

const NOTICE_ICON = {
  success: 'M2.25 6.375L4.65 8.625L9.75 3.375',
  error: 'M6 2.5v4.25M6 9.4v.1',
};

export const notify = (title: string, text = '', type: 'success' | 'error' = 'success') => {
  const toasts = box();
  const el = document.createElement('div');
  el.className = `notice notice--${type}`;
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  el.innerHTML = `<span class="notice__icon"><svg width="16" height="16" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="${NOTICE_ICON[type]}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <span class="min-w-0"><span class="notice__title block"></span><span class="notice__text block"></span></span>
      <button type="button" class="notice__close" aria-label="${TEXT.close}">${CLOSE_SVG}</button>`;
  $('.notice__title', el)!.textContent = title;
  const textEl = $('.notice__text', el)!;
  if (text) textEl.textContent = text;
  else textEl.parentNode?.removeChild(textEl);
  const hide = () => dismiss(el, 'is-hiding');
  $('.notice__close', el)!.addEventListener('click', hide);
  setTimeout(hide, SETTINGS.noticeDuration);
  if (type === 'error') $$('.notice--error', toasts).forEach((old) => old.parentNode?.removeChild(old));
  toasts.append(el);
};

export const notifyError = () => notify(TEXT.errorTitle, TEXT.errorText, 'error');
