import { useId, useRef } from "react";
import { CircleCheck, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { useSiteForm } from "@/components/kit/submitForm";

type SelectedPlan = {
  name: string;
  price: string;
  period?: string;
};

type PlanOrderModalProps = {
  plan: SelectedPlan;
  onClose: () => void;
};

const MODAL_SPRING = { type: "spring", bounce: 0.18, duration: 0.65 } as const;

const PlanOrderModal = ({ plan, onClose }: PlanOrderModalProps) => {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const contactId = useId();
  const messageId = useId();
  const form = useSiteForm();

  useMenuDialog(true, panelRef, onClose);

  const inputClass =
    "w-full rounded-[var(--radius-image)] border border-border bg-background px-4 py-3 text-[length:var(--text-body)] leading-[1.5] text-foreground placeholder:text-muted-foreground transition-colors duration-200 focus:border-foreground focus:outline-none";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-deep/60 p-[var(--gutter)] backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
        transition={reduce ? { duration: 0 } : MODAL_SPRING}
        className="relative w-full max-w-[32rem] max-h-[calc(100svh-2*var(--gutter))] overflow-y-auto rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.25rem)] text-card-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-accent-foreground whitespace-nowrap">
              {plan.name}
            </span>
            <span className="rounded-full bg-background px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-foreground whitespace-nowrap">
              {plan.price}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-background text-foreground transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {form.sent ? (
          <div className="mt-8 flex flex-col items-center text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <CircleCheck className="size-7" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h2
              id={titleId}
              className="mt-5 text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)]"
            >
              Заявка отправлена
            </h2>
            <p className="mt-3 max-w-[26rem] text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
              Спасибо! Мы получили вашу заявку на тариф «{plan.name}» и свяжемся с вами в ближайшее время.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary bg-background text-foreground mt-8 w-full"
            >
              Закрыть
            </button>
          </div>
        ) : (
          <>
            <h2
              id={titleId}
              className="mt-5 text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)]"
            >
              Оформить заявку
            </h2>
            <p className="mt-2 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
              Оставьте контакты, и мы свяжемся с вами для запуска проекта по тарифу «{plan.name}».
            </p>

            <form onSubmit={form.onSubmit} className="mt-6 flex flex-col gap-4">
              {form.honeypot}
              <input type="hidden" name="plan" value={`${plan.name} (${plan.price}${plan.period ? `, ${plan.period}` : ""})`} />

              <div className="flex flex-col gap-1.5">
                <label htmlFor={nameId} className="text-[length:var(--text-small)] leading-[1.5] text-foreground">
                  Имя
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Ваше имя"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={emailId} className="text-[length:var(--text-small)] leading-[1.5] text-foreground">
                  Email
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Введите ваш email"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={contactId} className="text-[length:var(--text-small)] leading-[1.5] text-foreground">
                  Телефон или Telegram
                </label>
                <input
                  id={contactId}
                  name="contact"
                  type="text"
                  required
                  placeholder="Номер телефона или @username"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor={messageId} className="text-[length:var(--text-small)] leading-[1.5] text-foreground">
                  О проекте <span className="text-muted-foreground">(необязательно)</span>
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={3}
                  placeholder="Коротко расскажите о вашем бизнесе и задачах"
                  className={`${inputClass} resize-y min-h-[5.5rem]`}
                />
              </div>

              {form.failed && (
                <p
                  role="alert"
                  className="rounded-[var(--radius-image)] border border-destructive/30 bg-destructive/10 px-4 py-3 text-[length:var(--text-small)] leading-[1.5] text-destructive"
                >
                  Не удалось отправить заявку. Пожалуйста, попробуйте ещё раз.
                </p>
              )}

              <button
                type="submit"
                disabled={form.sending}
                className="btn-primary mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {form.sending ? "Отправляем..." : form.failed ? "Попробовать снова" : "Отправить заявку"}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

export default PlanOrderModal;
