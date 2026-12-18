import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { BiErrorCircle } from "react-icons/bi";
import { t } from "../i18n";

type Options = { title: string; body?: string; confirmLabel?: string; danger?: boolean };
type Ask = (o: Options) => Promise<boolean>;

const Ctx = createContext<Ask>(() => Promise.resolve(false));

/** Our own confirmation dialog in place of the browser's confirm(): styled, translated, keyboard friendly. */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [opts, setOpts] = useState<Options | null>(null);
  const resolver = useRef<(v: boolean) => void>(() => {});
  const okRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const ask = useCallback<Ask>((o) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setOpts(o);
    return new Promise<boolean>((res) => {
      resolver.current = res;
    });
  }, []);

  const close = useCallback((v: boolean) => {
    setOpts(null);
    resolver.current(v);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!opts) return;
    // Safer default: focus Cancel for destructive actions.
    (opts.danger ? cancelRef : okRef).current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(false);
      if (e.key === "Tab") {
        const items = [cancelRef.current, okRef.current].filter(Boolean) as HTMLElement[];
        const i = items.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [opts, close]);

  return (
    <Ctx.Provider value={ask}>
      {children}
      {opts && (
        <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close(false)}>
          <div className="modal" role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby={opts.body ? "modal-body" : undefined}>
            {opts.danger && (
              <span className="modal-icon" aria-hidden="true">
                <BiErrorCircle size={26} />
              </span>
            )}
            <h2 id="modal-title">{opts.title}</h2>
            {opts.body && (
              <p id="modal-body" className="muted">
                {opts.body}
              </p>
            )}
            <div className="modal-actions">
              <button ref={okRef} type="button" className={`btn ${opts.danger ? "btn--danger" : "btn--primary"}`} onClick={() => close(true)}>
                {opts.confirmLabel ?? t("confirm")}
              </button>
              <button ref={cancelRef} type="button" className="btn btn--soft" onClick={() => close(false)}>
                {t("cancel")}
              </button>
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useConfirm = () => useContext(Ctx);
