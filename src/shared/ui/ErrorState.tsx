interface Props {
  message?: string
}

export default function ErrorState({ message }: Props) {
  return (
    <div className="mt-5 flex flex-col items-center gap-3 px-4 text-center">
      <img src="/sad-record.svg" alt="" className="w-48 lg:w-60" />
      <h2 className="text-2xl font-extrabold leading-tight lg:text-[32px]">
        Ой! Что-то пошло не так
      </h2>
      {message && <p className="text-lg font-bold lg:text-2xl">{message}</p>}
    </div>
  )
}
