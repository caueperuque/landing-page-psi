import { styled } from "styled-components";
import { SectionCard } from "../../styles/layout";

export const AboutMeCard = styled(SectionCard)`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (min-width: 900px) {
    display: grid;
    grid-template-columns: minmax(220px, 300px) 1fr;
    align-items: start;
    gap: 3.5rem;
  }
`;

export const Credential = styled.p`
  margin-top: 0.35rem;
  font-size: 0.95rem;
  color: ${(props) => props.theme["text-muted"]};
`;

export const ImageComponent = styled.div`
  display: flex;
  justify-content: center;

  img {
    width: 100%;
    max-width: 19rem;
    height: auto;
    aspect-ratio: 828 / 1443;
    object-fit: cover;
    border-radius: 0.25rem;
    background: ${(props) => props.theme["beige-400"]};
  }

  @media (min-width: 900px) {
    position: sticky;
    top: 2rem;

    img {
      max-width: none;
    }
  }
`;
