"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Character } from "@/types/character";

interface CharacterContextType {
  characterList: Character[];
  setCharacterList: (characters: Character[]) => void;
}

const CharacterContext = createContext<CharacterContextType | undefined>(undefined);

export const CharacterProvider = ({ children }: { children: ReactNode }) => {
  const [characterList, setCharacterList] = useState<Character[]>([]);

  return (
    <CharacterContext.Provider value={{ characterList, setCharacterList }}>
      {children}
    </CharacterContext.Provider>
  );
};

export const useCharacters = () => {
  const context = useContext(CharacterContext);
  if (!context) {
    throw new Error("useCharacters must be used within a CharacterProvider");
  }
  return context;
};
