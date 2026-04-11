import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { projectId, publicAnonKey } from "../../../utils/supabase/info";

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
  addDirector: (director: Omit<Director, "id">) => Promise<void>;
  updateDirector: (id: string, director: Omit<Director, "id">) => Promise<void>;
  deleteDirector: (id: string) => Promise<void>;
  
  burialSites: BurialSite[];
  addBurialSite: (site: Omit<BurialSite, "id">) => Promise<void>;
  deleteBurialSite: (id: string) => Promise<void>;
  
  isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-60b87be0`;

export function DataProvider({ children }: { children: ReactNode }) {
  const [directors, setDirectors] = useState<Director[]>([]);
  const [burialSites, setBurialSites] = useState<BurialSite[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${publicAnonKey}`
  };

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [directorsRes, burialSitesRes] = await Promise.all([
        fetch(`${API_BASE}/directors`, { headers: fetchHeaders }),
        fetch(`${API_BASE}/burial-sites`, { headers: fetchHeaders })
      ]);
      
      if (directorsRes.ok) {
        const data = await directorsRes.json();
        setDirectors(Array.isArray(data) ? data : []);
      }
      
      if (burialSitesRes.ok) {
        const data = await burialSitesRes.json();
        setBurialSites(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addDirector = async (director: Omit<Director, "id">) => {
    try {
      const res = await fetch(`${API_BASE}/directors`, {
        method: "POST",
        headers: fetchHeaders,
        body: JSON.stringify(director)
      });
      if (res.ok) {
        const newDirector = await res.json();
        setDirectors(prev => [...prev, newDirector]);
      }
    } catch (error) {
      console.error("Error adding director:", error);
    }
  };

  const updateDirector = async (id: string, updated: Omit<Director, "id">) => {
    try {
      const res = await fetch(`${API_BASE}/directors/${id}`, {
        method: "PUT",
        headers: fetchHeaders,
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        const updatedDirector = await res.json();
        setDirectors(prev => prev.map(d => d.id === id ? updatedDirector : d));
      }
    } catch (error) {
      console.error("Error updating director:", error);
    }
  };

  const deleteDirector = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/directors/${id}`, {
        method: "DELETE",
        headers: fetchHeaders
      });
      if (res.ok) {
        setDirectors(prev => prev.filter(d => d.id !== id));
      }
    } catch (error) {
      console.error("Error deleting director:", error);
    }
  };

  const addBurialSite = async (site: Omit<BurialSite, "id">) => {
    try {
      const res = await fetch(`${API_BASE}/burial-sites`, {
        method: "POST",
        headers: fetchHeaders,
        body: JSON.stringify(site)
      });
      if (res.ok) {
        const newSite = await res.json();
        setBurialSites(prev => [...prev, newSite]);
      }
    } catch (error) {
      console.error("Error adding burial site:", error);
    }
  };

  const deleteBurialSite = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/burial-sites/${id}`, {
        method: "DELETE",
        headers: fetchHeaders
      });
      if (res.ok) {
        setBurialSites(prev => prev.filter(s => s.id !== id));
      }
    } catch (error) {
      console.error("Error deleting burial site:", error);
    }
  };

  return (
    <DataContext.Provider value={{
      directors, addDirector, updateDirector, deleteDirector,
      burialSites, addBurialSite, deleteBurialSite,
      isLoading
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
