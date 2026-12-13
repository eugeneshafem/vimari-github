import type { Metadata } from 'next';
import { AccountLayout } from '@/components/account/AccountLayout';
import { FormField } from '@/components/ui/FormField';

// «Особисті дані» (макет 815:6517 / моб. 815:7208). Проверка, «глазик» и уведомление «Дані успішно збережені» —
// lib/site/forms.ts. ЗАГЛУШКА: значения полей. BACKEND: данные пользователя и сохранение
export const metadata: Metadata = { title: 'Особисті дані' };

export default function ProfilePage() {
  return (
    <AccountLayout active="profile">
      <div className="flex items-center justify-between gap-midsm">
        <h2 className="acc-title">Особисті дані</h2>
        <button
          type="submit"
          form="profile-form"
          className="button-cta h-[40px] shrink-0 whitespace-nowrap px-sm text-13 font-semibold lg:h-[48px] lg:px-lg lg:text-16"
        >
          Зберегти зміни
        </button>
      </div>
      <form
        id="profile-form"
        className="js-form flex flex-col gap-md lg:gap-[28px]"
        action="#"
        method="post"
        data-form="profile"
        data-notify=""
        noValidate
      >
        <div className="grid gap-sm lg:grid-cols-2 lg:gap-x-sm lg:gap-y-midmd">
          <FormField
            id="first-name"
            label="Імʼя"
            required
            placeholder="Ваше імʼя"
            defaultValue="Уляна"
            autoComplete="given-name"
            error="Введіть імʼя"
          />
          <FormField
            id="last-name"
            label="Прізвище"
            required
            placeholder="Ваше прізвище"
            defaultValue="Дудка"
            autoComplete="family-name"
            error="Введіть прізвище"
          />
          <FormField
            id="email"
            type="email"
            label="E-mail адреса"
            placeholder="Ваша E-mail адреса"
            defaultValue="ulyana@example.com"
            autoComplete="email"
            error="Введіть коректний E-mail"
            className="lg:col-span-2"
          />
        </div>
        <fieldset className="flex flex-col gap-sm rounded-20 bg-ivory p-sm lg:gap-midmd lg:rounded-24 lg:p-[28px]">
          <legend className="float-left mb-xxs text-18 font-semibold text-plum lg:text-20">Зміна пароля</legend>
          <FormField
            id="pass-current"
            type="password"
            pass="current"
            label="Поточний пароль (залиште порожнім, щоб не змінювати)"
            placeholder="Поточний пароль"
            autoComplete="current-password"
            error="Введіть поточний пароль"
          />
          <FormField
            id="pass-new"
            type="password"
            pass="new"
            label="Новий пароль (залиште порожнім, щоб не змінювати)"
            placeholder="Новий пароль"
            autoComplete="new-password"
            error="Не менше 8 символів"
          />
          <FormField
            id="pass-repeat"
            type="password"
            pass="repeat"
            label="Повторіть новий пароль"
            placeholder="Повторіть новий пароль"
            autoComplete="new-password"
            error="Паролі не збігаються"
          />
        </fieldset>
      </form>
    </AccountLayout>
  );
}
