import Image from 'next/image';
import { Icon } from '@/components/icons/Icon';

/** Основная часть футера: о компании, соцсети, «Каталог» и «Покупцям» (аккордеон на мобильном), контакты, «Швидкий зв'язок» */
export function FooterMain() {
  return (
    <>
      <div className="container border-t border-white/15 pt-[28px] lg:pb-lg lg:pt-[60px]">
        <div className="grid lg:grid-cols-[1.3fr_1fr_1fr_1.1fr_1.4fr] lg:gap-x-lg xxl:grid-cols-[minmax(0,400px)_minmax(0,300px)_minmax(0,230px)_minmax(0,260px)_minmax(0,380px)] xxl:justify-between">
          <div className="max-lg:mb-[28px]">
            <Image
              src="/images/logo-white.svg"
              width="133"
              height="44"
              alt="CALÉ"
              className="h-[44px] w-auto"
              loading="lazy"
            />
            <p className="mt-[14px] text-14 font-light leading-155 text-white/90 lg:mt-sm lg:max-w-[360px] lg:text-[17px]">
              CALÉ - онлайн-простір краси, створений, щоб зробити ваш догляд простішим, приємнішим
              і&nbsp;результативнішим
            </p>
            <div className="mt-[14px] flex gap-[10px] lg:mt-md lg:gap-xs">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener"
                className="fill fill--rose flex h-[41px] w-[41px] items-center justify-center rounded-full border border-white/60 hover:border-rose hover:text-plum lg:h-[40px] lg:w-[40px]"
                aria-label="Instagram"
              >
                <Icon name="instagram" className="h-[18px] w-[18px]" />
              </a>
              <a
                href="#"
                className="fill fill--rose flex h-[41px] w-[41px] items-center justify-center rounded-full border border-white/60 hover:border-rose hover:text-plum lg:h-[40px] lg:w-[40px]"
                aria-label="Telegram"
              >
                <Icon name="telegram" className="h-[18px] w-[18px]" />
              </a>
              <a
                href="#"
                className="fill fill--rose flex h-[41px] w-[41px] items-center justify-center rounded-full border border-white/60 hover:border-rose hover:text-plum lg:h-[40px] lg:w-[40px]"
                aria-label="Viber"
              >
                <Icon name="viber" className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
          <div className="f-acc border-b border-white/20 lg:border-0" data-f-acc="">
            <button
              type="button"
              className="flex w-full items-center justify-between py-[14px] text-left text-16 font-bold uppercase leading-[20px] tracking-[0.08em] lg:pointer-events-none lg:pb-sm lg:pt-0 lg:leading-normal"
              aria-expanded="false"
              aria-controls="f-acc-1"
              data-f-acc-btn=""
            >
              Каталог
              <Icon
                name="chevron-down-sm"
                className="f-acc__chevron h-[14px] w-[14px] text-white transition-transform lg:hidden"
              />
            </button>
            <div className="f-acc__body" id="f-acc-1">
              <ul className="flex flex-col gap-[11px] pb-[14px] lg:gap-midsm lg:pb-0">
                <li>
                  <a href="#" className="footer-link">
                    Догляд за обличчям
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Догляд за волоссям
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Догляд за тілом
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Декоративна косметика
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Парфумерія
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Аксесуари
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Б&apos;юті-гаджети
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Подарункові набори
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="f-acc border-b border-white/20 lg:border-0" data-f-acc="">
            <button
              type="button"
              className="flex w-full items-center justify-between py-[14px] text-left text-16 font-bold uppercase leading-[20px] tracking-[0.08em] lg:pointer-events-none lg:pb-sm lg:pt-0 lg:leading-normal"
              aria-expanded="false"
              aria-controls="f-acc-2"
              data-f-acc-btn=""
            >
              Покупцям
              <Icon
                name="chevron-down-sm"
                className="f-acc__chevron h-[14px] w-[14px] text-white transition-transform lg:hidden"
              />
            </button>
            <div className="f-acc__body" id="f-acc-2">
              <ul className="flex flex-col gap-[11px] pb-[14px] lg:gap-midsm lg:pb-0">
                <li>
                  <a href="#" className="footer-link">
                    Про нас
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Бренди
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Бестселери
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Знижки
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Оплата та доставка
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Обмін та повернення
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Блог
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Контакти
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="max-lg:mt-[28px]">
            <p className="pb-[38px] text-16 font-bold uppercase leading-[20px] tracking-[0.08em] lg:pb-sm lg:leading-normal">
              Контакти
            </p>
            <ul className="flex flex-col gap-sm text-15 leading-[20px] lg:gap-midsm lg:leading-normal">
              <li>
                <a href="tel:+380967873165" className="footer-link flex items-center gap-midsm lg:gap-xs">
                  <Icon name="phone" className="h-[20px] w-[20px] lg:h-[18px] lg:w-[18px]" />
                  096&nbsp;787&nbsp;31&nbsp;65
                </a>
              </li>
              <li>
                <a href="mailto:cale.inform@gmail.com" className="footer-link flex items-center gap-midsm lg:gap-xs">
                  <Icon name="mail" className="h-[20px] w-[20px] lg:h-[18px] lg:w-[18px]" />
                  cale.inform@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-midsm text-white/90 lg:gap-xs">
                <Icon name="clock" className="h-[20px] w-[20px] lg:h-[18px] lg:w-[18px]" />
                Пн-Нд: 10:00-20:00
              </li>
              <li className="flex items-center gap-midsm text-white/90 lg:gap-xs">
                <Icon name="pin" className="h-[20px] w-[20px] lg:h-[18px] lg:w-[18px]" />
                м. Київ (офіс)
              </li>
            </ul>
            <a href="#" className="button-cta button-cta--rose button-cta--manager mt-sm lg:mt-md">
              Написати менеджеру
            </a>
          </div>
          <div className="rounded-22 bg-white p-[25px] text-black lg:rounded-24 lg:p-md max-lg:mt-[28px]">
            <p className="text-18 font-bold leading-[22px] text-plum lg:text-20 lg:leading-normal">
              Швидкий зв&apos;язок
            </p>
            <p className="mt-[13px] text-[12.6px] font-light leading-155 lg:mt-xs lg:text-14">
              Залиште номер - менеджер зв&apos;яжеться з&nbsp;вами та допоможе з&nbsp;вибором.
            </p>
            <form
              className="js-form mt-[13px] flex flex-col gap-[13px] lg:mt-sm lg:gap-xs"
              action="#"
              method="post"
              data-form="callback"
              noValidate
            >
              <div className="form-item">
                <label htmlFor="cb-name" className="sr-only">
                  Ваше ім&apos;я
                </label>
                <input
                  type="text"
                  id="cb-name"
                  name="name"
                  className="input"
                  placeholder="Ваше ім'я"
                  autoComplete="name"
                  required
                  minLength={2}
                />
                <p className="form-error">Введіть ім&apos;я</p>
              </div>
              <div className="form-item">
                <label htmlFor="cb-phone" className="sr-only">
                  Телефон
                </label>
                <input
                  type="tel"
                  id="cb-phone"
                  name="phone"
                  className="input"
                  autoComplete="tel"
                  required
                  data-phone=""
                />
                <p className="form-error">Введіть коректний номер телефону</p>
              </div>
              <button type="submit" className="button-cta w-full lg:mt-xs max-lg:h-[47px]">
                Відправити
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
