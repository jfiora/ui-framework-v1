import { SymbolView } from "expo-symbols";

/** Íconos SF Symbols (iOS) / Material (Android, web) vía expo-symbols. */
export const icons = {
  home: (c: string) => <SymbolView name={{ ios: "house.fill", android: "home", web: "home" }} tintColor={c} size={22} />,
  explore: (c: string) => <SymbolView name={{ ios: "magnifyingglass", android: "search", web: "search" }} tintColor={c} size={22} />,
  profile: (c: string) => <SymbolView name={{ ios: "person.crop.circle", android: "account_circle", web: "account_circle" }} tintColor={c} size={22} />,
};
