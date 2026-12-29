import { useEffect } from "react";
import { useShop } from "../hooks/useShop";

const VISIBLE_MS = 7000;

const Notice = () => {
  const { notice, closeNotice } = useShop();

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(closeNotice, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [notice, closeNotice]);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-20 z-30 flex justify-center lg:bottom-6"
    >
      {notice && (
        <div
          key={notice.id}
          className="notice pointer-events-auto flex items-center gap-4 rounded bg-ink py-2 pr-2 pl-4 text-sm text-surface shadow-lg"
        >
          {notice.text}
          <button
            onClick={() => {
              notice.undo();
              closeNotice();
            }}
            className="rounded px-3 py-1.5 font-bold underline underline-offset-4"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
};

export default Notice;
