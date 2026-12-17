import type { SubmitEvent } from 'react'
import Button from '../../shared/ui/Button'

interface Props {
    code: string
    error: string | null
    onSubmit: (e: SubmitEvent<HTMLFormElement>) => void
}

export default function JoinByLinkForm({ code, error, onSubmit }: Props) {
    return (
        <section className="mx-auto flex w-full max-w-[593px] flex-col gap-6 px-4 py-4">
            <h1 className="text-center text-4xl font-extrabold lg:text-6xl">
                Комната <span className="text-accent">{code.toUpperCase()}</span>
            </h1>

            <form
                onSubmit={onSubmit}
                className="flex flex-col gap-5 rounded-2xl bg-white p-5 text-ink lg:rounded-[28px] lg:p-8"
            >
                <label htmlFor="nickname" className="text-sm font-bold text-ink/60 lg:text-[15px]">
                    ВАШ НИК
                </label>
                <input
                    id="nickname"
                    name="nickname"
                    type="text"
                    placeholder="Имя"
                    maxLength={16}
                    required
                    className="h-12 rounded-2xl border-2 border-muted px-4 text-base lg:h-15 lg:px-5 lg:text-lg"
                />
                <Button type="submit" variant="solid" className="h-14 w-full lg:h-16">
                    Войти в комнату
                </Button>
                {error && (
                    <p role="alert" className="font-bold text-danger">
                        {error}
                    </p>
                )}
            </form>
        </section>
    )
}