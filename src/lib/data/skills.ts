export interface Skill {
  name: string;
  level: number; // 0 to 100
  iconName: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  iconName: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Backend Development",
    description: "Membangun API tangguh, aman, dan berkinerja tinggi menggunakan arsitektur enterprise.",
    skills: [
      { name: "ASP.NET Web API", level: 92, iconName: "dotnet", description: "Pengembangan RESTful API, dynamic filters, custom middlewares." },
      { name: "C#", level: 88, iconName: "csharp", description: "Pemrograman berorientasi objek tingkat lanjut, asynchronous task, LINQ." },
      { name: "Entity Framework", level: 85, iconName: "efcore", description: "ORM, query optimization, migrations, repository patterns." },
      { name: "JWT Authentication", level: 90, iconName: "jwt", description: "Implementasi sistem otorisasi token aman, cookies, claim roles." }
    ]
  },
  {
    category: "Mobile Development",
    description: "Merancang aplikasi Android modern dengan UI deklaratif yang responsif dan fluid.",
    skills: [
      { name: "Kotlin", level: 85, iconName: "kotlin", description: "Fitur modern bahasa Kotlin, Coroutines, StateFlow." },
      { name: "Jetpack Compose", level: 88, iconName: "compose", description: "UI deklaratif modular, custom canvas drawing, state management." },
      { name: "Android SDK", level: 82, iconName: "android", description: "Manajemen lifecycle, background service, local database." }
    ]
  },
  {
    category: "Database Systems",
    description: "Mengelola penyimpanan relasional yang aman dengan integritas data tinggi.",
    skills: [
      { name: "SQL Server", level: 86, iconName: "sqlserver", description: "Optimasi query kompleks, indexing, SP, database design." },
    ],
  },
  {
    category: "Development Tools",
    description: "Mendukung alur kerja modern, pengkodean profesional, dan kolaborasi.",
    skills: [
      { name: "Git & GitHub", level: 90, iconName: "git", description: "Version control, branching, PR review, git rebase." },
      { name: "Visual Studio", level: 88, iconName: "vs", description: "Debugging tingkat lanjut, profiling, editor optimization." },
      { name: "Android Studio", level: 85, iconName: "androidstudio", description: "Layout inspector, logcat analysis, gradle build configuration." },
      { name: "draw.io", level: 70, iconName: "drawio", description: "Diagramming tool for architecture, flowcharts, and UI mockups." }
    ]
  },
  {
    category: "Desktop Development",
    description: "Membangun aplikasi desktop modern dengan .NET dan C#.",
    skills: [
      { name: "C#", level: 88, iconName: "csharp", description: "Desktop apps with WinForms, WPF, .NET MAUI." },
      { name: "WinForms", level: 80, iconName: "winforms", description: "Rapid UI development for Windows." }
    ]
  },
  {
    category: "Cyber Security Interest",
    description: "Meneliti keamanan sistem informasi, kerentanan perangkat lunak, dan penulisan kode aman.",
    skills: [
      { name: "Secure Coding Practices", level: 80, iconName: "shield", description: "Pencegahan kerentanan OWASP Top 10, enkripsi, sanitasi data." },
      { name: "Bug Exploration & Analysis", level: 75, iconName: "bug", description: "Eksplorasi vulnerability logika aplikasi, audit API endpoints." }
    ]
  }
];
