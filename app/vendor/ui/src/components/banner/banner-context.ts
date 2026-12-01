import { createContext, useContext } from "react";

const BannerTruncateContext = createContext(true);

export function useBannerTruncate(): boolean {
  return useContext(BannerTruncateContext);
}

export const BannerTruncateProvider = BannerTruncateContext.Provider;
