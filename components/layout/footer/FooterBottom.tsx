import Image from 'next/image';
import { Icon } from '@/components/icons/Icon';

/** Нижняя полоса: оплата, копирайт, документы, «Розроблено», «наверх» (ПК) */
export function FooterBottom() {
  return (
    <>
      <div className="container pb-[28px] pt-[28px] lg:border-t lg:border-white/15 lg:pb-md">
        <div className="flex flex-col items-center gap-[14px] text-center text-13 leading-[16px] text-white lg:flex-row lg:justify-between lg:gap-lg lg:text-left lg:text-14 lg:leading-normal">
          <div className="flex flex-wrap justify-center gap-[10px] lg:flex-none">
            <Image
              src="/images/icons/pay-visa.svg"
              width="51"
              height="36"
              alt="Visa"
              className="h-[36px] w-auto"
              loading="lazy"
            />
            <Image
              src="/images/icons/pay-mastercard.svg"
              width="51"
              height="36"
              alt="Mastercard"
              className="h-[36px] w-auto"
              loading="lazy"
            />
            <Image
              src="/images/icons/pay-apple.svg"
              width="51"
              height="36"
              alt="Apple Pay"
              className="h-[36px] w-auto"
              loading="lazy"
            />
            <Image
              src="/images/icons/pay-google.svg"
              width="51"
              height="36"
              alt="Google Pay"
              className="h-[36px] w-auto"
              loading="lazy"
            />
            <span
              className="flex h-[36px] w-[51px] items-center justify-center rounded-[5px] border border-[#D9D9D9] bg-white"
              title="Оплата частинами monobank"
            >
              <Icon name="paw" className="h-[18px] w-[18px] text-black" />
            </span>
          </div>
          <div className="contents lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-lg xxxl:max-w-[1210px]">
            <div className="contents lg:flex lg:flex-wrap lg:items-center lg:gap-x-lg lg:gap-y-xs">
              <p className="max-lg:order-3">© 2026 CALÉ. Всі права захищені.</p>
              <a href="#" className="transition-colors hover:text-rose max-lg:order-2">
                Договір публічної оферти
              </a>
              <a href="#" className="transition-colors hover:text-rose max-lg:order-2 max-lg:mt-[2px]">
                Політика конфіденційності
              </a>
            </div>
            <a
              href="https://shafem.com"
              target="_blank"
              rel="noopener"
              className="flex shrink-0 items-center gap-[7px] text-[12px] transition-opacity hover:opacity-80 lg:gap-xs lg:text-14 max-lg:order-4"
            >
              Розроблено{' '}
              <Image
                src="/images/shafem.svg"
                width="95"
                height="21"
                alt="SHAFEM"
                className="h-[18px] w-auto lg:h-[21px]"
                loading="lazy"
              />
            </a>
            <button
              type="button"
              className="fill fill--rose flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-white text-plum max-lg:hidden"
              aria-label="Нагору"
              data-scroll-top=""
            >
              <Icon name="arrow" className="h-[16px] w-[12px] -rotate-90" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
