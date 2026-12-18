import { createGlobalStyle } from "styled-components";
// Fonte da assinatura reduzida só às letras de "Thais Araujo" (100 KB -> poucos KB)
import AmsterdamTwo from "../assets/fonts/amsterdam-two-thais.woff2";

export const GlobalStyle = createGlobalStyle`
    @font-face {
        font-family: "AmsterdamTwo";
        src: url(${AmsterdamTwo}) format("woff2");
        font-weight: 700;
        font-style: normal;
        font-display: swap;
    }

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html {
        scrollbar-color: ${(props) => props.theme["beige-700"]} ${(props) => props.theme["beige-400"]};
        -webkit-text-size-adjust: 100%;
    }

    @media (prefers-reduced-motion: no-preference) {
        html {
            scroll-behavior: smooth;
        }
    }

    body {
        background-color: ${(props) => props.theme["beige-500"]};
        color: ${(props) => props.theme.text};
        font-family: "Poppins", system-ui, -apple-system, "Segoe UI", sans-serif;
        -webkit-font-smoothing: antialiased;
    }

    /* espaço no fim da página para os botões flutuantes não cobrirem o "Enviar" no celular */
    main {
        padding-bottom: 7rem;
    }

    @media (min-width: 720px) {
        main {
            padding-bottom: 4rem;
        }
    }

    img {
        max-width: 100%;
        display: block;
    }

    button,
    input,
    textarea {
        font: inherit;
        color: inherit;
    }

    :focus-visible {
        outline: 3px solid ${(props) => props.theme["beige-700"]};
        outline-offset: 3px;
        border-radius: 2px;
    }

    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
`;
