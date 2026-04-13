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

const initialDirectors: Director[] = [
  {
    id: "1",
    name: "김예은",
    role: "수석 장례지도사",
    imageUrl:
      "https://images.unsplash.com/photo-1665224752136-4dbe2dfc8195?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMHdvbWFuJTIwc3VpdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NTY1NzU4NHww&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "유가족의 슬픔을 함께 나누며, 마지막 가시는 길을 정성으로 모시겠습니다.",
  },
  {
    id: "2",
    name: "이민준",
    role: "책임 장례지도사",
    imageUrl:
      "https://images.unsplash.com/photo-1543132220-4bf3de6e10ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzU2NTc1ODR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "투명하고 정직한 예식 진행으로 가족들의 부담을 덜어드립니다.",
  },
];

const initialBurialSites: BurialSite[] = [
  {
    id: "1",
    title: "하늘공원 수목장",
    location: "경기도 양평군",
    imageUrl:
      "https://images.unsplash.com/photo-1766229788929-048d6cd460b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW1vcmlhbCUyMHBhcmslMjBncmFzcyUyMG1vbnVtZW50fGVufDF8fHx8MTc3NTY1NzU4NHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "2",
    title: "푸른솔 추모공원",
    location: "경기도 용인시",
    imageUrl:
      "https://images.unsplash.com/photo-1759538575060-1ed61d690d28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMHplbiUyMGdhcmRlbiUyMHRyZWVzfGVufDF8fHx8MTc3NTY1NzU4NHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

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
