export interface Profile {
  name: string;
  fullName: string;
  titles: string[];
  bio: string;
  shortBio: string;
  avatar: string;
  resumeUrl: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  stats: { label: string; value: string }[];
}

export const profile: Profile = {
  name: "Aleep",
  fullName: "Aliflammim Sir Eisy As Sanusi",
  titles: [
    "Backend Developer",
    "Android Developer",
    "Desktop Developer"
  ],
  shortBio: "Backend, Desktop, and Android developer.",
  bio: "Hi, I'm Aliflammim Sir Eisy As Sanusi. I am an IT student focused on backend development with ASP.NET Web API, Android development using Jetpack Compose, and desktop application development. I enjoy building clean, functional, and user-friendly software. My interest started from curiosity about how systems work, and I keep learning by building practical projects.",
  avatar: "", // Empty will fallback to a beautiful stylized matrix avatar in the UI
  resumeUrl: "#",
  email: "aliflam.mim357@gmail.com",
  github: "https://github.com",
  linkedin: "https://www.linkedin.com/in/alif-lammim-sir-eisyi-as-sanusi-955437378/",
  instagram: "https://instagram.com/aliif.mim",
  stats: [
    { label: "LKS Championships", value: "3" },
    { label: "Projects Shipped", value: "10+" },
    { label: "Certificates", value: "6+" },
    { label: "Security & QA Checks", value: "40+" }
  ]
};
