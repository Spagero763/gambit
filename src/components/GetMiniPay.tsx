import { Wallet } from "lucide-react";
import { GET_MINIPAY_URL } from "@/lib/minipay";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * The website's only way into money play. There is no sign-in on the web:
 * matches for money run inside MiniPay, so this sends people there (and to the
 * store when they don't have it yet). Free play needs none of this.
 */
export function GetMiniPay({ label = "Play for money in MiniPay", note = true, className }: { label?: string; note?: boolean; className?: string }) {
  return (
    <div className={className}>
      <a href={GET_MINIPAY_URL} className={buttonClass("primary", "lg", "w-full")}>
        <Wallet className="h-4 w-4" /> {label}
      </a>
      {note && (
        <p className="mt-2 text-center text-[14px] text-ink-faint">
          MiniPay is a free stablecoin wallet. Open Gambit from it to play for money. Playing against the AI works right here.
        </p>
      )}
    </div>
  );
}
