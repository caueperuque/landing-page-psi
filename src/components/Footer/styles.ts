import styled from "styled-components";

export const FooterLayout = styled.footer`
  position: relative;
  z-index: 2;
  background: ${(props) => props.theme["beige-700"]};
  color: ${(props) => props.theme["beige-300"]};
  padding: 3rem 1.25rem calc(7rem + env(safe-area-inset-bottom));

  @media (min-width: 720px) {
    padding: 3.5rem 1.5rem 3rem;
  }

  a {
    color: inherit;
  }

  :focus-visible {
    outline-color: ${(props) => props.theme["beige-300"]};
  }
`;

export const FooterInner = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  font-size: 0.95rem;
  line-height: 1.6;

  .identidade .nome {
    font-family: "AmsterdamTwo", cursive;
    font-size: 2.5rem;
    line-height: 1.6;
    margin-bottom: 0.75rem;
    color: ${(props) => props.theme["beige-400"]};
  }

  .contatos {
    list-style: none;

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      min-height: 2.75rem;
      text-decoration: none;
      word-break: break-word;

      &:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }

    svg {
      flex-shrink: 0;
      width: 1.2rem;
      height: 1.2rem;
    }
  }

  .copy {
    font-size: 0.85rem;
    opacity: 0.85;
  }

  @media (min-width: 900px) {
    grid-template-columns: 1fr 1fr;
    column-gap: 4rem;

    > :first-child,
    > #privacidade,
    > .copy {
      grid-column: 1 / -1;
    }
  }
`;

export const CrisisNote = styled.p`
  padding: 1rem 1.25rem;
  border: 1px solid ${(props) => props.theme["beige-400"]};
  border-radius: 0.5rem;
  background: rgba(242, 217, 201, 0.08);

  a {
    font-weight: 600;
    text-underline-offset: 3px;
  }
`;

export const Privacy = styled.details`
  border-top: 1px solid rgba(242, 217, 201, 0.3);
  padding-top: 1rem;

  summary {
    display: flex;
    align-items: center;
    min-height: 2.75rem;
    cursor: pointer;
    font-weight: 500;
    list-style: none;
    gap: 0.75rem;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: "+";
      font-size: 1.25rem;
      line-height: 1;
    }
  }

  &[open] summary::after {
    content: "–";
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding-top: 0.5rem;
    max-width: 70ch;
  }
`;
