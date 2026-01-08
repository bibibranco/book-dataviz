export interface Book {
  title: string;
  author: string;
  firstPublication: number | null;
  authorCountry: string;
  status: string;
  yearRead: number | null;
  category: string;
  language: string;
  observation: string;
  culturalSetting: string;
}

export interface BookFilters {
  yearRead: number[];
  status: string[];
}

export interface BookStats {
  totalBooks: number;
  booksByDecade: Record<string, number>;
  booksByNationality: Record<string, number>;
  booksByAuthor: Record<string, number>;
  booksByYearRead: Record<string, number>;
}

