export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string; // Path inside the /static directory
  credentialUrl?: string;
  tags?: string[];
}

export const certificates: Certificate[] = [
  {
    id: "cert-lks-pesantren-provinsi-2026",
    title: "Juara I IT Software Solution for Business LKS SMK Pondok Pesantren",
    issuer: "MKKS SMK Ma'arif NU Provinsi Jawa Timur",
    date: "16 Januari 2026",
    image: "/assets/certificates/lks-pesantren-provinsi-2026.jpg", // Updated with actual certificate image
    credentialUrl: "#",
    tags: ["Enterprise", "C#", "LKS Championship"]
  },
  {
    id: "cert-lks-provinsi-2026",
    title: "Peserta LKS IT Software Solutions for Business Tingkat Provinsi Jawa Timur Ke-34",
    issuer: "Dinas Pendidikan Provinsi Jawa Timur",
    date: "10 April 2026",
    image: "/assets/certificates/lks-provinsi-2026.jpg",
    credentialUrl: "#",
    tags: ["Software Solutions", "C#", "SQL Server"]
  },
  {
    id: "cert-ubig-bootcamp-2025",
    title: "Bootcamp LKS SMK Tingkat Provinsi Jawa Timur",
    issuer: "PT Universal Big Data (UBIG)",
    date: " April 2025",
    image: "/assets/certificates/ubig-bootcamp-2025.jpg",
    credentialUrl: "https://ubig.co.id",
    tags: ["Big Data", "Enterprise", "Bootcamp"]
  },
  {
    id: "cert-lks-provinsi-2025",
    title: "Peserta LKS IT Software Solutions for Business Tingkat Provinsi Jawa Timur Ke-33",
    issuer: "Dinas Pendidikan Provinsi Jawa Timur",
    date: "25 April 2025",
    image: "/assets/certificates/lks-provinsi-2025.jpg",
    credentialUrl: "#",
    tags: ["Software Solutions", "Desktop", "Database"]
  },
  {
    id: "cert-lks-kab-malang-2025",
    title: "Juara II IT Software Solutions for Business LKS Tingkat Kabupaten Malang",
    issuer: "Lomba Kompetensi Siswa (LKS) Dikmen Kabupaten Malang",
    date: "25 Februari 2025",
    image: "/assets/certificates/lks-kab-malang-2025.jpg",
    credentialUrl: "#",
    tags: ["C#", "Desktop", "LKS Championship"]
  },
  {
    id: "cert-lks-kab-malang-2026",
    title: "Juara II IT Software Solutions for Business LKS Tingkat Kabupaten Malang",
    issuer: "Lomba Kompetensi Siswa (LKS) Dikmen Kabupaten Malang",
    date: "09 Februari 2026",
    image: "/assets/certificates/lks-kab-malang-2026.jpg",
    credentialUrl: "#",
    tags: ["C#", "Desktop", "LKS Championship"]
  }
];