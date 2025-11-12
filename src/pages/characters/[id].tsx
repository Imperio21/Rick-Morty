import { GetServerSideProps } from "next";
import { Character } from "@/types/character";
import axios from "axios";

interface CharacterPageProps {
  character: Character;
}

export default function CharacterPage({ character }: CharacterPageProps) {
  return (
    <main>
      <h1>{character.name}</h1>
      <img src={character.image} alt={character.name} />
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Gender: {character.gender}</p>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const { id } = params!;
  const response = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);

  return {
    props: {
      character: response.data,
    },
  };
};
