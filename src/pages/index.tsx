import { GetServerSideProps } from "next";
import { getCharacters } from "@/services/api";
import { Character } from "@/types/character";
import { useCharacters } from "@/context/CharactersContext";
import { CharacterCard } from "@/components/CharacterCard";

interface HomeProps {
    characters: Character[];
}

export default function Home({ characters }: HomeProps) {
    const { setCharacterList } = useCharacters();

    setCharacterList(characters);

    return (
        <main>
            <h1>Rick and Morty Characters</h1>
            <div className="character-grid">
                {characters.map((char) => (
                    <CharacterCard key={char.id} character={char} />
                ))}
            </div>
        </main>
    );
}

export const getServerSideProps: GetServerSideProps = async () => {
    const data = await getCharacters();
        return {
            props: {
                characters: data.results,
            },
    };
};
