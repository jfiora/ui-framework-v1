import { useFonts } from "expo-font";
import { CalSans_400Regular } from "@expo-google-fonts/cal-sans";
import { Geist_400Regular, Geist_500Medium, Geist_600SemiBold } from "@expo-google-fonts/geist";
import { GeistMono_400Regular, GeistMono_500Medium } from "@expo-google-fonts/geist-mono";

/** Nombres de familia registrados (RN no sintetiza pesos: una familia por peso). */
export const fontFamily = {
  display: "CalSans_400Regular",
  sans: { 400: "Geist_400Regular", 500: "Geist_500Medium", 600: "Geist_600SemiBold" },
  mono: { 400: "GeistMono_400Regular", 500: "GeistMono_500Medium" },
} as const;

/** Cargá esto en el _layout raíz antes de renderizar. Devuelve [loaded, error]. */
export function useLaunchkitFonts() {
  return useFonts({
    CalSans_400Regular,
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
    GeistMono_400Regular,
    GeistMono_500Medium,
  });
}
