import Stat from '../shared/ui/Stat'
import LinkButton from '../shared/ui/LinkButton'

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-[1312px] flex-col items-center gap-12 px-4 py-4 lg:flex-row lg:justify-between lg:gap-16 lg:px-16">
      <div className="flex w-full flex-col lg:max-w-1/2">
        <h1 className="text-5xl font-extrabold leading-[0.98] tracking-[-1.5px] lg:text-[88px] lg:tracking-[-3px]">
          Угадай <span className="text-accent">песню</span> за 30 секунд
        </h1>
        <p className="mt-5 mb-8 text-lg leading-normal text-muted lg:mt-7 lg:mb-10 lg:text-[22px]">
          Короткие отрывки из каталога iTunes, четыре варианта ответа и бонусы за серию правильных ответов.
        </p>
        <div className="flex gap-3 lg:gap-4">
          <LinkButton to="/settings" variant="primary">Играть</LinkButton>
          <LinkButton to="/rating" variant="outline">Рекорды</LinkButton>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-6 lg:mt-14 lg:gap-12">
          <Stat value="30 с" label="отрывок песни" />
          <Stat value="4" label="варианта ответа" />
          <Stat value="×2" label="за серию из 5" />
        </div>
      </div>

      <div className="relative isolate mx-auto w-full max-w-[320px] lg:mx-0 lg:max-w-[520px]">
        <img
          src="/pink-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full rotate-6"
        />
        <img src="/home-page-img.png" alt="Превью игры" className="relative w-full" />
      </div>
    </section>
  )
}