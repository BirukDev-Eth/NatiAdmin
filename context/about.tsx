"use client";

import { createContext, useState, ReactNode } from "react";

export interface Experience {
  id?: number;
  start_date: string;
  end_date: string;
  role: string;
  company: string;
}

export interface Education {
  id?: number;
  start_date: string;
  end_date: string;
  degree: string;
  school: string;
}

export interface Profile {
  name: string;
  description: string;
  image: string;
}
interface AboutContextType {
  // Personal Info
  name: string;
  setName: (val: string) => void;
  description: string;
  setDescription: (val: string) => void;
  image: string;
  setProfileImageUrl?: (val: string) => void;
  isloading: boolean;
  issetLoading: (val: boolean) => void;


  // Experiences
  experiences: Experience[];
  setExperiences: (val: Experience[]) => void;
  expStart: string;
  setExpStart: (val: string) => void;
  expEnd: string;
  setExpEnd: (val: string) => void;
  expRole: string;
  setExpRole: (val: string) => void;
  expCompany: string;
  setExpCompany: (val: string) => void;

  // Inline edit for experience
  editingId: number | null;
  setEditingId: (val: number | null) => void;
  editRole: string;
  setEditRole: (val: string) => void;
  editCompany: string;
  setEditCompany: (val: string) => void;
  editStart: string;
  setEditStart: (val: string) => void;
  editEnd: string;
  setEditEnd: (val: string) => void;

  // Education
  educations: Education[];
  setEducations: (val: Education[]) => void;
  eduStart: string;
  setEduStart: (val: string) => void;
  eduEnd: string;
  setEduEnd: (val: string) => void;
  eduDegree: string;
  setEduDegree: (val: string) => void;
  eduSchool: string;
  setEduSchool: (val: string) => void;

  // Inline edit for education
  editingEduId: number | null;
  setEditingEduId: (val: number | null) => void;
  editEduStart: string;
  setEditEduStart: (val: string) => void;
  editEduEnd: string;
  setEditEduEnd: (val: string) => void;
  editEduDegree: string;
  setEditEduDegree: (val: string) => void;
  editEduSchool: string;
  setEditEduSchool: (val: string) => void;

  // Resume
  resume: string | null;
  setResume: (val: string | null) => void;
  isresumeloading: boolean;
  issetResumeloading: (val: boolean) => void;

  // Profile toggle
  profile: boolean;
  setProfile: (val: boolean) => void;
}

export const AboutContext = createContext<AboutContextType | undefined>(
  undefined
);

interface ProviderProps {
  children: ReactNode;
}

export const AboutProvider = ({ children }: ProviderProps) => {
  // Personal info
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setProfileImageUrl] = useState<string>("");
  const [isloading, issetLoading] = useState<boolean>(true);
  const [isresumeloading, issetResumeloading] = useState<boolean>(true);
  // Experiences
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [expStart, setExpStart] = useState("");
  const [expEnd, setExpEnd] = useState("");
  const [expRole, setExpRole] = useState("");
  const [expCompany, setExpCompany] = useState("");

  // Experience edit
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editRole, setEditRole] = useState("");
  const [editCompany, setEditCompany] = useState("");
  const [editStart, setEditStart] = useState("");
  const [editEnd, setEditEnd] = useState("");

  // Educations
  const [educations, setEducations] = useState<Education[]>([]);
  const [eduStart, setEduStart] = useState("");
  const [eduEnd, setEduEnd] = useState("");
  const [eduDegree, setEduDegree] = useState("");
  const [eduSchool, setEduSchool] = useState("");

  // Education edit
  const [editingEduId, setEditingEduId] = useState<number | null>(null);
  const [editEduStart, setEditEduStart] = useState("");
  const [editEduEnd, setEditEduEnd] = useState("");
  const [editEduDegree, setEditEduDegree] = useState("");
  const [editEduSchool, setEditEduSchool] = useState("");

  // Resume
  const [resume, setResume] = useState<string | null>('');

  // Profile
  const [profile, setProfile] = useState(false);

  return (
    <AboutContext.Provider
      value={{
        name,
        setName,
        description,
        setDescription,
        experiences,
        setExperiences,
        expStart,
        setExpStart,
        expEnd,
        setExpEnd,
        expRole,
        setExpRole,
        expCompany,
        setExpCompany,
        editingId,
        setEditingId,
        editRole,
        setEditRole,
        editCompany,
        setEditCompany,
        editStart,
        setEditStart,
        editEnd,
        setEditEnd,
        educations,
        setEducations,
        eduStart,
        setEduStart,
        eduEnd,
        setEduEnd,
        eduDegree,
        setEduDegree,
        eduSchool,
        setEduSchool,
        editingEduId,
        setEditingEduId,
        editEduStart,
        setEditEduStart,
        editEduEnd,
        setEditEduEnd,
        editEduDegree,
        setEditEduDegree,
        editEduSchool,
        setEditEduSchool,
        resume,
        setResume,
        profile,
        setProfile,
        setProfileImageUrl,
        image,
        isloading,
        issetLoading,
        isresumeloading,
        issetResumeloading,
      }}
    >
      {children}
    </AboutContext.Provider>
  );
};
