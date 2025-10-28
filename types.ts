export interface Lecture {
  id: string;
  title: string;
  story: string;
  coverImage: string; // base64 string
  readTime: number; // in minutes
  fileCount: number;
}

export enum Character {
  Toqeer = 'Toqeer',
  Lubna = 'Lubna',
  Ahmad = 'Ahmad',
  MissFatima = 'Miss Fatima',
  UncleJavaid = 'Uncle Javaid',
}

export enum StorySetting {
  School = 'School',
  Office = 'Office',
  Shop = 'Shop',
  Home = 'Home',
  ChaiDukaan = 'Chai Dukaan',
}

export enum PakistaniCity {
  Lahore = 'Lahore',
  Karachi = 'Karachi',
  Islamabad = 'Islamabad',
  Faisalabad = 'Faisalabad',
  Multan = 'Multan',
}

export enum ExampleType {
  Food = 'Food',
  Travel = 'Travel',
  Business = 'Business',
  Family = 'Family',
  Education = 'Education',
}

export type GroundingChunk = {
  web?: {
    uri: string;
    title: string;
  }
};
