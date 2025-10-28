import { ReactNode } from "react";

export interface CardProps {
    id?: string | number;
    author: string;
    category?: string;
    quote: string;
}

export interface FilterButtonProps {
    filterValue: string;
    handleFunction: (value: string) => void;
}

export interface LongMenuProps {
  children: ReactNode;
}

export interface TitleProps {
    section_title: string;
}