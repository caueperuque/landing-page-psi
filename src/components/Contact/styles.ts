import { styled } from "styled-components";
import { SectionCard } from "../../styles/layout";

export const ContactCard = styled(SectionCard)`
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  margin-bottom: 0;

  @media (min-width: 900px) {
    display: grid;
    grid-template-columns: minmax(16rem, 22rem) 1fr;
    gap: 4rem;
  }
`;

export const ContactIntro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  > p {
    line-height: 1.7;
    max-width: 34ch;
  }
`;

export const DataContactComponent = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const DataContactItem = styled.li`
  a,
  .static {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-height: 2.75rem;
    color: ${(props) => props.theme.text};
    text-decoration: none;
    font-size: 0.98rem;
    word-break: break-word;
  }

  a:hover span {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  svg {
    flex-shrink: 0;
    width: 1.25rem;
    height: 1.25rem;
    color: ${(props) => props.theme["beige-700"]};
  }
`;

export const FormComponent = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const FieldsComponent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;

  @media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;

    > :first-child {
      grid-column: 1 / -1;
    }
  }
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  label {
    font-size: 0.9rem;
    font-weight: 500;
  }

  input,
  textarea {
    width: 100%;
    min-height: 3rem;
    padding: 0.75rem 1rem;
    font-size: 1rem; /* 16px: evita o zoom automático do iPhone ao focar */
    line-height: 1.5;
    background-color: rgba(255, 255, 255, 0.55);
    border: 1px solid ${(props) => props.theme["beige-600"]};
    border-radius: 0.25rem;
    color: ${(props) => props.theme.text};
    transition:
      border-color 0.2s ease,
      box-shadow 0.2s ease,
      background-color 0.2s ease;

    &::placeholder {
      color: ${(props) => props.theme["text-muted"]};
      opacity: 0.8;
    }

    &:focus {
      outline: none;
      background-color: ${(props) => props.theme.white};
      border-color: ${(props) => props.theme["beige-700"]};
      box-shadow: 0 0 0 3px rgba(107, 58, 33, 0.25);
    }

    &[aria-invalid="true"] {
      border-color: ${(props) => props.theme.error};
    }
  }

  textarea {
    resize: vertical;
    min-height: 9rem;
  }
`;

export const FieldError = styled.p`
  font-size: 0.875rem;
  color: ${(props) => props.theme.error};
`;

export const FormNote = styled.p`
  font-size: 0.85rem;
  color: ${(props) => props.theme["text-muted"]};

  a {
    color: ${(props) => props.theme["beige-700"]};
    font-weight: 500;
    text-underline-offset: 3px;
  }
`;

export const Button = styled.button`
  align-self: stretch;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 3rem;
  padding: 0.85rem 2rem;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  background-color: ${(props) => props.theme["beige-700"]};
  color: ${(props) => props.theme.white};
  font-size: 1rem;
  font-weight: 500;
  transition: background-color 0.2s ease;

  &:not(:disabled):hover {
    background-color: ${(props) => props.theme["olive-green-500"]};
  }

  &:disabled {
    opacity: 0.75;
    cursor: progress;
  }

  .spinner {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (min-width: 600px) {
    align-self: flex-start;
  }
`;

export const NotificacaoComponent = styled.div<{ $tipo: "sucesso" | "erro" }>`
  position: fixed;
  left: 50%;
  bottom: calc(1rem + env(safe-area-inset-bottom));
  transform: translateX(-50%);
  width: min(26rem, calc(100% - 2rem));
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-radius: 0.5rem;
  background-color: ${(props) =>
    props.$tipo === "sucesso" ? props.theme.success : props.theme.error};
  color: ${(props) => props.theme.white};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  font-size: 0.95rem;
  line-height: 1.5;
  z-index: 9999;

  button {
    flex-shrink: 0;
    width: 2.75rem;
    height: 2.75rem;
    margin: -0.75rem -0.75rem -0.75rem auto;
    border: none;
    background: transparent;
    color: inherit;
    font-size: 1.5rem;
    cursor: pointer;
  }
`;
