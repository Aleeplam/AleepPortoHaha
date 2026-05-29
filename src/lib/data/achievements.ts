export interface Achievement {
  id: string;
  title: string;
  rank: string;
  level: "Provinsi" | "Kabupaten" | "Nasional" | "Internasional";
  competition: string;
  description: string;
  date: string;
  tags: string[];
}

export const achievements: Achievement[] = [
  {
    id: "lks-pesantren-provinsi-2026",
    title: "Juara 1 Lomba IT Software Solution for Business LKS SMK Pondok Pesantren",
    rank: "Juara 1 (Medali Emas)",
    level: "Provinsi",
    competition: "LKS SMK Pondok Pesantren Provinsi Jawa Timur 2026",
    description: "Memenangkan peringkat pertama kejuaraan tingkat provinsi Jawa Timur jenjang SMK Pondok Pesantren dalam merancang dan membangun arsitektur sistem enterprise, modul logic modular C#, dan integrasi dynamic database relasional.",
    date: "Januari 2026",
    tags: ["Software Solutions", "C#", "Database Logic", "Enterprise Architecture"]
  },
  {
    id: "lks-kabupaten-malang-2025",
    title: "Juara 2 Lomba IT Software Solutions for Business LKS Kabupaten Malang",
    rank: "Juara 2 (Medali Perak)",
    level: "Kabupaten",
    competition: "Lomba Kompetensi Siswa (LKS) Tingkat Kabupaten Malang 2025",
    description: "Meraih medali perak tingkat Kabupaten Malang dengan akumulasi skor tinggi dalam pemodelan sistem bisnis terpadu, pembuatan API endpoints yang aman, serta reporting dashboard analitis modular.",
    date: "Februari 2025",
    tags: ["Software Solutions", "C#", "SQL Server", "System Modeling"]
  },
  {
    id: "lks-kabupaten-malang-2026",
    title: "Juara 2 Lomba IT Software Solutions for Business LKS Kabupaten Malang",
    rank: "Juara 2 (Medali Perak)",
    level: "Kabupaten",
    competition: "Lomba Kompetensi Siswa (LKS) Tingkat Kabupaten Malang 2026",
    description: "Meraih medali perak tingkat Kabupaten Malang dengan akumulasi skor tinggi dalam pemodelan sistem bisnis terpadu, pembuatan API endpoints yang aman, serta reporting dashboard analitis modular.",
    date: "Februari 2026",
    tags: ["Software Solutions", "C#", "SQL Server", "System Modeling"]
  }
];
