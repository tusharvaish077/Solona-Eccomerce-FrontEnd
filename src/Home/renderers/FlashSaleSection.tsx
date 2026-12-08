import React, { useEffect, useMemo, useState } from "react";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import { HomepageSection } from "../../types/homepage";
import StorefrontProductCard from "./StorefrontProductCard";

interface Props {
  section: HomepageSection;
}

const formatCountdown = (ms: number) => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hours)}h : ${pad(minutes)}m : ${pad(seconds)}s`;
};

const FlashSaleSection: React.FC<Props> = ({ section }) => {
  const config = section.config ?? {};
  const products = section.products ?? [];

  const targetTime = useMemo(() => {
    if (section.endAt) {
      const parsed = new Date(section.endAt).getTime();
      if (!isNaN(parsed)) return parsed;
    }
    const hours = Number(config.durationHours) || 24;
    return Date.now() + hours * 60 * 60 * 1000;
  }, [section.endAt, config.durationHours]);

  const [remainingMs, setRemainingMs] = useState(() =>
    Math.max(0, targetTime - Date.now())
  );

  useEffect(() => {
    if (!config.showCountdown) return;
    const interval = setInterval(() => {
      setRemainingMs(Math.max(0, targetTime - Date.now()));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetTime, config.showCountdown]);

  if (products.length === 0) {
    return null;
  }

  const limit = Number(config.limit) || 8;

  return (
    <section className="py-10 bg-gradient-to-b from-red-50/80 to-white border-y border-red-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-xs">
              <FlashOnIcon fontSize="small" />
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {section.title}
            </h2>
          </div>

          {config.showCountdown && (
            <div className="inline-flex items-center gap-2 self-start sm:self-auto bg-red-600 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono font-bold shadow-xs">
              <span>Ends in</span>
              <span>{formatCountdown(remainingMs)}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {products.slice(0, limit).map((product) => (
            <StorefrontProductCard
              key={product.id}
              product={product}
              accent="sale"
              showDiscountBadge={config.showDiscountBadge !== false}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlashSaleSection;