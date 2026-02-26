export type Entry = {
  id: number;
  titel: string;
  nachricht: string;
  typ: "Angebot" | "Anfrage" | string;
  sitzplaetze: number;
};

export type NewEntry = {
  titel: string;
  nachricht: string;
  typ: "Angebot" | "Anfrage";
  sitzplaetze: number;
};
