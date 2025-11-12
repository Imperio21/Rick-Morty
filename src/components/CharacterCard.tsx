import { Character } from "@/types/character";

interface CharacterCardProps {
    character: Character;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
    return (
        <div className="character-card">
            <img src={character.image} alt={character.name} />
            <div className="character-overlay">
                <h3>{character.name}</h3>
            </div>
        </div>
    );
};
