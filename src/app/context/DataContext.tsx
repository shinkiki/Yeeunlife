import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Director {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
}

export interface BurialSite {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
}

interface DataContextType {
  directors: Director[];
  addDirector: (director: Omit<Director, "id">) => void;
  updateDirector: (id: string, director: Omit<Director, "id">) => void;
  deleteDirector: (id: string) => void;
  
  burialSites: BurialSite[];
  addBurialSite: (site: Omit<BurialSite, "id">) => void;
  deleteBurialSite: (id: string) => void;
}

const initialDirectors: Director[] = [];

const initialBurialSites: BurialSite[] = [];

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [directors, setDirectors] = useState<Director[]>(initialDirectors);
  const [burialSites, setBurialSites] = useState<BurialSite[]>(initialBurialSites);

  const addDirector = (director: Omit<Director, "id">) => {
    setDirectors(prev => [...prev, { ...director, id: Date.now().toString() }]);
  };

  const updateDirector = (id: string, updated: Omit<Director, "id">) => {
    setDirectors(prev => prev.map(d => d.id === id ? { ...updated, id } : d));
  };

  const deleteDirector = (id: string) => {
    setDirectors(prev => prev.filter(d => d.id !== id));
  };

  const addBurialSite = (site: Omit<BurialSite, "id">) => {
    setBurialSites(prev => [...prev, { ...site, id: Date.now().toString() }]);
  };

  const deleteBurialSite = (id: string) => {
    setBurialSites(prev => prev.filter(s => s.id !== id));
  };

  return (
    <DataContext.Provider value={{
      directors, addDirector, updateDirector, deleteDirector,
      burialSites, addBurialSite, deleteBurialSite
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
