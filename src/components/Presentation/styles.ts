import { styled } from "styled-components";

export const TopicTabs = styled.div`
  display: flex;
  gap: 0.5rem;
  margin: 1.75rem -1.25rem 0;
  padding: 0 1.25rem 0.25rem;
  overflow-x: auto;
  scrollbar-width: none;
  scroll-snap-type: x proximity;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 720px) {
    margin: 2rem 0 0;
    padding: 0;
    overflow: visible;
    flex-wrap: wrap;
  }
`;

export const TopicTab = styled.button<{ $ativo: boolean }>`
  flex: 0 0 auto;
  scroll-snap-align: start;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  border: 1px solid
    ${(props) => (props.$ativo ? props.theme["beige-700"] : props.theme["beige-600"])};
  background: ${(props) => (props.$ativo ? props.theme["beige-700"] : "transparent")};
  color: ${(props) => (props.$ativo ? props.theme["beige-300"] : props.theme.text)};
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  .numero {
    font-size: 0.75rem;
    opacity: 0.75;
    font-variant-numeric: tabular-nums;
  }

  &:hover {
    border-color: ${(props) => props.theme["beige-700"]};
  }
`;

export const TopicPanel = styled.div`
  margin-top: 1.75rem;
  min-height: 14rem;
`;

export const TopicComponent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  h3 {
    font-size: 1.15rem;
    font-weight: 600;
    color: ${(props) => props.theme.text};
  }
`;

export const BulletListComponent = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-left: 1.2rem;
`;

export const NavigationComponent = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid ${(props) => props.theme["beige-600"]};
  max-width: 64ch;

  .contador {
    font-size: 0.875rem;
    color: ${(props) => props.theme["text-muted"]};
    font-variant-numeric: tabular-nums;
  }
`;

export const ArrowButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0 0.85rem;
  border: 1px solid ${(props) => props.theme["beige-600"]};
  border-radius: 999px;
  background: transparent;
  color: ${(props) => props.theme["beige-700"]};
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;

  svg {
    width: 1.1rem;
    height: 1.1rem;
  }

  &:not(:disabled):hover {
    background: rgba(107, 58, 33, 0.08);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const ReferenceText = styled.p`
  margin-top: 2rem;
  max-width: 64ch;
  font-size: 0.8125rem;
  line-height: 1.6;
  font-style: italic;
  color: ${(props) => props.theme["text-muted"]};
`;
