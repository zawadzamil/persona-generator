export interface PersonaData {
  [domain: string]: {
    [role: string]: string;
  };
}

export interface PersonaGeneratorProps {
  onGenerate: (role: string) => Promise<string>;
}
