export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string; // Empty will fallback to a premium custom stylized high-tech card generator
  techStack: string[];
  features: string[];
  githubUrl: string;
  demoUrl?: string;
  category: "backend" | "android" | "security" | "other";
}

export const projects: Project[] = [
  {
    id: "student-api",
    title: "Student Management API",
    description: "Sistem backend tangguh untuk pengelolaan data mahasiswa dengan autentikasi berbasis JWT, paging, sorting, filtering, dan arsitektur repositori yang bersih.",
    thumbnail: "",
    techStack: ["ASP.NET Web API", "C#", "SQL Server", "Entity Framework", "JWT Auth", "Swagger"],
    features: [
      "Otorisasi & Autentikasi aman berbasis Token JWT.",
      "Desain pola arsitektur Repository dan Unit of Work.",
      "Fitur pagination dinamis, sorting fleksibel, dan filtering data.",
      "Validasi request berlapis menggunakan FluentValidation."
    ],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    category: "backend"
  },
  {
    id: "travel-app-api",
    title: "Travel Booking Platform API",
    description: "API web berskala besar untuk platform pemesanan perjalanan, mencakup pencarian rute, transaksi pembayaran mock, manajemen pengguna, dan relasi database kompleks.",
    thumbnail: "",
    techStack: ["ASP.NET Web API", "C#", "SQL Server", "EF Core", "LINQ", "AutoMapper"],
    features: [
      "Pemetaan relasi database SQL Server yang kompleks dengan EF Core.",
      "Manajemen transaksi aman untuk pemesanan tiket.",
      "Pencarian rute berkinerja tinggi menggunakan View Database terindeks.",
      "Unit testing API terintegrasi untuk menjamin keandalan endpoint."
    ],
    githubUrl: "https://github.com",
    category: "backend"
  },
  {
    id: "android-student-app",
    title: "Android Student Hub App",
    description: "Aplikasi Android native untuk mengonsumsi Student API, menampilkan UI deklaratif modern, local database caching, dan dynamic data-state binding.",
    thumbnail: "",
    techStack: ["Kotlin", "Jetpack Compose", "Retrofit", "Room DB", "Coroutines", "Dagger Hilt"],
    features: [
      "Antarmuka deklaratif yang indah dan modular dengan Jetpack Compose.",
      "Penyimpanan offline caching dengan database SQLite lokal menggunakan Room.",
      "Sinkronisasi data real-time dengan backend API via Retrofit dan Flow.",
      "Penerapan arsitektur bersih dengan pola desain MVVM."
    ],
    githubUrl: "https://github.com",
    category: "android"
  },
  {
    id: "photo-vending-machine-app",
    title: "Photo Vending Machine Controller",
    description: "Sistem aplikasi Android khusus yang berinteraksi dengan hardware mesin vending foto, melayani payment gateway integration, print triggers, dan custom image filters.",
    thumbnail: "",
    techStack: ["Kotlin", "Jetpack Compose", "Coroutines", "USB-Serial OTG", "Local Storage"],
    features: [
      "Kontrol serial USB OTG untuk memicu hardware pencetakan foto fisik.",
      "Dashboard monitor reaktif dengan Compose Canvas.",
      "Pemrosesan filter gambar lokal instan sebelum proses cetak.",
      "Pencatatan log diagnostik otomatis jika terjadi error pada hardware."
    ],
    githubUrl: "https://github.com",
    category: "android"
  },
  {
    id: "face-detection-python",
    title: "Real-time Face Detection System",
    description: "Aplikasi deteksi wajah real-time berbasis Python menggunakan OpenCV dan dlib, mampu mendeteksi profil pengguna secara instan dan menguji input keamanan data kamera.",
    thumbnail: "",
    techStack: ["Python", "OpenCV", "Dlib", "NumPy", "Tkinter"],
    features: [
      "Pelacakan wajah real-time dengan latensi sangat rendah via OpenCV.",
      "Penyelarasan kontur wajah menggunakan 68 facial landmark points.",
      "Audit keamanan siber: teknik pencegahan spoofing kamera.",
      "Sistem logging sistem lokal dengan pelaporan telemetri terintegrasi."
    ],
    githubUrl: "https://github.com",
    category: "security"
  }
];
