import SettingsCard from '../widgets/settings/SingleSettingForm'

export default function SettingsPage() {
  return (
    <section className="mx-auto flex w-full max-w-[1312px] flex-col items-center gap-8 px-4 py-4 lg:flex-row lg:justify-between lg:gap-16 lg:px-16">
      <div className="flex w-full flex-col lg:max-w-[567px]">
        <h1 className="text-5xl font-extrabold leading-[0.98] tracking-[-1.5px] lg:text-[88px] lg:tracking-[-3px]">
          Соберите <span className="text-accent">свою</span> игру
        </h1>
        <p className="mt-5 text-lg leading-normal text-muted lg:mt-7 lg:text-[22px]">
          Выберите жанр или любимого исполнителя и сколько раундов хотите сыграть.
        </p>
      </div>
      <SettingsCard />
    </section>
  )
}
