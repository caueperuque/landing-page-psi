import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "./styles/themes/default";
import { GlobalStyle } from "./styles/global";
import { Home } from "./Home";

export function App() {
  return (
    <ThemeProvider theme={defaultTheme}>
      <MotionConfig reducedMotion="user">
        <GlobalStyle />
        <Home />
      </MotionConfig>
    </ThemeProvider>
  );
}
