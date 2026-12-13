/** Подписка на новости: email + согласие. Проверка и уведомление — lib/site/forms.ts */
export function FooterNewsletter() {
  return (
    <>
      <section className="container py-[28px] lg:py-[60px]" aria-labelledby="news-title">
        <div className="grid gap-midsm lg:grid-cols-2 lg:items-start lg:gap-xl max-lg:border-t max-lg:border-white/15 max-lg:pt-[28px]">
          <div data-aos="fade-up-small">
            <h2 className="text-20 font-bold leading-[24px] lg:text-30 lg:leading-125" id="news-title">
              Ставай частиною світу Cale
            </h2>
            <p className="mt-midsm max-w-[560px] text-14 font-light leading-165 text-white/90 lg:mt-xs lg:text-15">
              Підписуйтесь на&nbsp;розсилку, щоб першими дізнаватися про новинки, акції та закриті пропозиції -
              а&nbsp;також отримати знижку -10% на&nbsp;наступне замовлення.
            </p>
          </div>
          <form
            className="js-form"
            action="#"
            method="post"
            data-form="newsletter"
            noValidate
            data-aos="fade-up-small"
            data-aos-delay="50"
          >
            <div className="flex flex-col gap-midsm sm:flex-row sm:gap-xs">
              <div className="form-item flex-1">
                <label htmlFor="news-email" className="sr-only">
                  Email
                </label>
                <input
                  type="email"
                  id="news-email"
                  name="email"
                  className="input max-lg:h-[48px]"
                  placeholder="Введіть свою електронну пошту"
                  autoComplete="email"
                  required
                />
                <p className="form-error">Введіть коректну електронну пошту</p>
              </div>
              <button type="submit" className="button-cta button-cta--rose sm:self-start sm:px-xl max-lg:h-[48px]">
                Підписатися
              </button>
            </div>
            <div className="form-item mt-midsm">
              <label className="checkbox text-13 max-lg:gap-[20px] max-lg:leading-[16px]">
                <input type="checkbox" name="agree" required defaultChecked />
                <span className="checkbox__box"></span>
                <span>
                  Я погоджуюсь з&nbsp;умовами{' '}
                  <a href="#" className="link-line text-rose hover:text-white">
                    публічної оферти
                  </a>{' '}
                  та&nbsp;
                  <a href="#" className="link-line text-rose hover:text-white">
                    політикою конфіденційності
                  </a>
                </span>
              </label>
              <p className="form-error !pl-0">Потрібна ваша згода</p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
