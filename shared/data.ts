export interface Row { id: number; name: string; team: string; projects: number }
export const makeRows = (count: number): Row[] => Array.from({ length: count }, (_, id): Row => ({ id, name: `Person ${id}`, team: `Team ${id % 10}`, projects: id % 100 }));
export const updateRows = (rows: Row[]): Row[] => rows.map((row, index): Row => index % 10 === 0 ? { ...row, projects: row.projects + 1 } : row);
