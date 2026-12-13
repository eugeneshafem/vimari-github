import Image from 'next/image';
import { Icon } from '@/components/icons/Icon';
import { INSTA_POSTS } from '@/data/footer';

/** Instagram: слайдер постов (Swiper, lib/site/sliders.ts). ЗАГЛУШКА: посты — статичные картинки. BACKEND: последние посты ленты */
export function FooterInsta() {
  return (
    <>
      <section className="container pt-[36px] lg:pt-[60px]" aria-labelledby="insta-title">
        <div className="mb-sm flex items-center gap-sm lg:mb-[36px] lg:gap-[22px]" data-aos="fade-up-small">
          <span className="flex h-[63px] w-[63px] shrink-0 items-center justify-center rounded-full bg-white lg:h-[84px] lg:w-[84px]">
            <Image src="/images/logo-avatar.svg" width="60" height="20" alt="" className="w-[46px] lg:w-[61px]" />
          </span>
          <div>
            <h2 className="text-19 font-bold lg:text-26 max-lg:leading-[24px]" id="insta-title">
              @cale.ua в&nbsp;Instagram
            </h2>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener"
              className="link-line mt-xs inline-block text-12 font-bold text-rose hover:text-white lg:mt-[10px] lg:text-16 max-lg:leading-[15px]"
            >
              Підписатися
            </a>
          </div>
        </div>
        <div className="relative" data-aos="fade-up-small" data-aos-delay="50">
          <div className="swiper slider-overflow lg:!overflow-hidden" data-slider="insta">
            <div className="swiper-wrapper">
              {INSTA_POSTS.map((post, i) => (
                <div className="swiper-slide" key={i}>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener"
                    className="group relative block aspect-[290/380] overflow-hidden rounded-8 bg-white/10 lg:rounded-18"
                    aria-label="Пост CALÉ в Instagram"
                  >
                    <Image
                      src={`/images/instagram/post-${post.img}.webp`}
                      width="582"
                      height="640"
                      alt="Пост CALÉ в Instagram"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span
                      className="absolute inset-0 bg-plum/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    ></span>
                    <Icon
                      name={post.type}
                      className="absolute right-xs top-xs h-[12px] w-[12px] text-white drop-shadow-[0_0.5px_3px_rgba(0,0,0,0.35)] lg:right-sm lg:top-sm lg:h-[26px] lg:w-[26px] lg:drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]"
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="round-btn absolute left-0 top-1/2 z-3 -translate-x-1/3 -translate-y-1/2 max-lg:hidden"
            data-prev=""
            aria-label="Попередній пост"
          >
            <Icon name="chevron-sm" className="h-[20px] w-[20px] rotate-180 xxl:h-[27px] xxl:w-[27px]" />
          </button>
          <button
            type="button"
            className="round-btn absolute right-0 top-1/2 z-3 -translate-y-1/2 translate-x-1/3 max-lg:hidden"
            data-next=""
            aria-label="Наступний пост"
          >
            <Icon name="chevron-sm" className="h-[20px] w-[20px] xxl:h-[27px] xxl:w-[27px]" />
          </button>
          <div className="dots dots--light lg:hidden" data-dots=""></div>
        </div>
      </section>
    </>
  );
}
