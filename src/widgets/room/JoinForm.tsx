import Button from '../../shared/ui/Button'
import type { SubmitEvent } from 'react'

interface Props {
    onSubmit: (e: SubmitEvent<HTMLFormElement>) => void
    error: string | null
}

export default function JoinForm({ onSubmit, error }: Props) {
    return (
        <form onSubmit={onSubmit} className="flex w-full flex-col gap-6 rounded-2xl bg-white p-5 text-ink lg:max-w-[593px] lg:gap-8 lg:rounded-[28px] lg:p-11">
            <div className="flex flex-col gap-3">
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
            </div>

            <Button variant="solid" type="submit" name="action" value="create" className="h-14 w-full lg:h-16">
                Создать комнату
            </Button>

            <div className="flex items-center gap-4 text-sm font-bold text-ink/40">
                <span className="h-px flex-1 bg-muted" />
                ИЛИ
                <span className="h-px flex-1 bg-muted" />
            </div>

            <div className="flex flex-col gap-3">
                <label htmlFor="room-code" className="text-sm font-bold text-ink/60 lg:text-[15px]">
                    КОД КОМНАТЫ
                </label>
                <div className="flex gap-3">
                    <input
                        id="room-code"
                        name="code"
                        type="text"
                        placeholder="K7QF"
                        maxLength={4}
                        autoComplete="off"
                        className="h-12 min-w-0 flex-1 rounded-2xl border-2 border-muted px-4 text-center text-xl font-extrabold uppercase tracking-[0.3em] lg:h-15 lg:text-2xl"
                    />
                    <Button variant="primary" type="submit" name="action" value="join" className="h-12 px-6 lg:h-15 lg:px-8">
                        Войти
                    </Button>
                </div>
            </div>
            {error && (
                <p role="alert" className="font-bold text-danger">
                    {error}
                </p>
            )}
        </form>
    )
}
