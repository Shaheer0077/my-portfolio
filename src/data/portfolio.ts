import { Project, SkillCategory, Experience, Education, Certification, Service, StatCard } from "@/types";

export const personalInfo = {
  name: "Shaheer Afzaal",
  title: "Full Stack MERN Developer",
  shortBio: "I design and build high-performance, responsive web applications with modern technologies. Specializing in the React ecosystem, Node.js, and cloud deployments.",
  longBio: "I am a passionate Full Stack Developer with 1.5+ years of professional experience building scalable web applications. I love solving complex engineering problems and turning ideas into production-ready web apps. My expertise lies in designing robust backend APIs, building elegant and accessible frontend interfaces, and configuring smooth cloud pipelines.",
  email: "shaheerrajpoot07@gmail.com",
  phone: "+92 3078182447",
  location: "Islamabad, Pakistan",
  github: "https://github.com/Shaheer0077",
  linkedin: "https://www.linkedin.com/in/shaheerafzaal/",
  resumeUrl: "/resume/Shaheer Afzaal CV.pdf"
};

export const stats: StatCard[] = [
  { id: "1", value: "1.5+", label: "Years Experience", iconName: "Briefcase" },
  { id: "2", value: "20+", label: "Projects Completed", iconName: "FolderGit2" },
  { id: "3", value: "15+", label: "Happy Clients", iconName: "Users" },
  { id: "4", value: "12+", label: "Technologies Mastered", iconName: "Cpu" }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "Monitor",
    skills: [
      {
        name: "React",
        color: "#61DAFB",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.278 1.375-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38a2.167 2.167 0 0 0-1.092-.278zm-.005 1.09c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44a23.476 23.476 0 0 0-3.107-.534A23.892 23.892 0 0 0 12 9.504a23.42 23.42 0 0 0-1.755-1.433 23.526 23.526 0 0 0-.539-1.49c-.757-1.932-1.977-3.044-2.986-3.044-.096 0-.19.007-.282.02-.49.082-.94.29-1.19.68C4.948 4.857 4.58 6.3 4.88 8.267c.063.415.159.845.278 1.284a23.23 23.23 0 0 0-3.063.553c-.048-.184-.096-.372-.14-.562C1.3 7.038 1.94 5.38 2.82 4.88c.175-.1.374-.145.587-.145.795 0 1.888.54 3.02 1.558.242.217.483.455.722.714A23.92 23.92 0 0 0 9 9.504a23.92 23.92 0 0 0 2.851-2.497c.24-.26.48-.498.72-.714 1.133-1.018 2.226-1.558 3.02-1.558zm.005 4.77a23.26 23.26 0 0 1 2.05 1.498 23.26 23.26 0 0 1-2.05 1.498 23.26 23.26 0 0 1 2.05-1.498zM12 10.558a23.32 23.32 0 0 1 1.513 1.446A23.32 23.32 0 0 1 12 13.45a23.32 23.32 0 0 1-1.513-1.446A23.32 23.32 0 0 1 12 10.558zm-5.27 2.004a23.26 23.26 0 0 1 2.05-1.498 23.26 23.26 0 0 1-2.05 1.498 23.26 23.26 0 0 1 2.05 1.498 23.26 23.26 0 0 1-2.05-1.498z"/></svg>`
      },
      {
        name: "Next.js",
        color: "#ffffff",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.584.3802 8.3666.1082 10.255c-.0962.659-.108.8537-.108 1.7474.0001.9938.0117 1.1886.1082 1.8474.6962 4.766 3.9817 8.7263 8.6283 10.3686.8079.2902 1.6484.4876 2.6119.6029.3619.0413 1.9475.0413 2.3094 0 1.6212-.1851 2.9897-.6017 4.3618-1.3568.2079-.1062.2478-.1346.2192-.1598-.0186-.0166-1.1847-1.5684-2.5895-3.4567l-2.5551-3.4274-3.1987-4.7345c-1.7594-2.6065-3.2053-4.7302-3.2166-4.7302-.0107 0-.0215 2.0986-.0269 4.6637-.0054 4.4916-.0076 4.6741-.0487 4.7532-.0562.1088-.1056.1551-.2036.2005-.0743.0344-.1396.0413-.4889.0413h-.3961l-.1055-.0659c-.0681-.0424-.1181-.0996-.1522-.168l-.048-.1036.0054-6.2595.0067-6.2609.0715-.0901c.0373-.0494.1147-.1137.1704-.1427.0934-.047.1305-.052.5514-.052.4942 0 .576.0145.7026.1215.0377.0315 1.7799 2.6537 3.8713 5.8285 3.7938 5.7289 5.5374 8.3587 7.9752 12.0392.9309 1.4025 1.7099 2.5696 1.7299 2.5913.0201.0215-.0295.0583-.1454.1064-.7551.3148-1.5558.5376-2.4072.6676-.2746.0415-.4639.055-.9476.055-1.2636 0-2.4943-.339-3.5984-.9839-1.1041-.6449-2.0499-1.5737-2.6919-2.6907-.2957-.517-.5396-1.0855-.7094-1.6839-.3395-1.1969-.3382-2.4617.0026-3.6432.5694-1.9765 1.9499-3.6245 3.8256-4.6044.7375-.3865 1.5335-.6397 2.3764-.7473.2764-.0355.9999-.0479 1.2804-.0208.7989.0781 1.5395.2872 2.2375.6374.9374.4729 1.7263 1.1746 2.2995 2.0243.1826.2726.4443.7527.5588 1.0341.2665.6595.3821 1.3244.3821 2.1588 0 .7895-.1133 1.4601-.3659 2.1106-.1139.2943-.2504.5791-.4209.8654-.0534.0899-.0965.1648-.0965.1673 0 .0024.2108.0047.4682.0047h.4683l.0509-.0801c.4186-.6579.7512-1.4248.9527-2.2384.1399-.5676.1916-1.0145.1892-1.6358-.0031-.779-.0997-1.4029-.3339-2.1101-.2282-.6902-.5547-1.3147-1.0022-1.888-.7891-.9888-1.8498-1.7327-3.0572-2.1632-.7505-.2694-1.5229-.4052-2.3496-.4169-.2256-.003-.4563-.0035-.6819-.0007z"/></svg>`
      },
      {
        name: "TypeScript",
        color: "#3178C6",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg>`
      },
      {
        name: "Tailwind CSS",
        color: "#06B6D4",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>`
      },
      {
        name: "Framer Motion",
        color: "#FF0080",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"/></svg>`
      },
    ]
  },
  {
    title: "Backend",
    icon: "Server",
    skills: [
      {
        name: "Node.js",
        color: "#339933",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.998.006c-.321 0-.643.083-.924.25L1.35 5.754A1.848 1.848 0 0 0 .426 7.352v10.994c0 .66.354 1.274.924 1.601l2.537 1.467c1.226.608 1.661.599 2.217.599 1.813 0 2.852-1.099 2.852-3.004V8.085c0-.16-.131-.283-.291-.283h-1.28c-.162 0-.293.123-.293.283v10.924c0 .845-.876 1.681-2.302 1.001L2.26 18.377a.27.27 0 0 1-.134-.232V7.151c0-.096.05-.182.134-.232l9.724-5.498a.27.27 0 0 1 .267 0l9.724 5.498a.27.27 0 0 1 .134.232v10.994a.267.267 0 0 1-.134.232l-9.724 5.498a.265.265 0 0 1-.267 0l-2.488-1.437c-.155-.089-.336-.13-.476-.05-.676.382-.8.434-1.429.658-.158.056-.396.146.089.422l3.243 1.87c.28.162.593.248.912.248s.632-.086.912-.248l9.724-5.498a1.849 1.849 0 0 0 .924-1.601V7.352a1.847 1.847 0 0 0-.924-1.598L12.922.256A1.843 1.843 0 0 0 11.998.006zm2.35 6.53c-2.698 0-4.3 1.139-4.3 3.049 0 2.065 1.594 2.635 4.197 2.889 3.1.3 3.338.751 3.338 1.353 0 1.044-.839 1.488-2.812 1.488-2.484 0-3.029-.622-3.214-1.856-.026-.16-.164-.279-.327-.279h-1.307c-.18 0-.323.146-.323.325 0 1.882 1.024 4.123 5.171 4.123 3.091 0 4.869-1.219 4.869-3.343 0-2.109-1.428-2.665-4.434-3.063-3.04-.401-3.101-.6-3.101-1.302 0-.582.26-1.36 2.243-1.36 1.797 0 2.461.386 2.736 1.597.033.153.17.263.326.263h1.307c.089 0 .174-.036.238-.101a.321.321 0 0 0 .088-.235C23.12 8.108 21.6 6.536 14.348 6.536z"/></svg>`
      },
      {
        name: "Express.js",
        color: "#ffffff",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 18.588a1.529 1.529 0 0 1-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 0 1-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 0 1 1.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 0 1 1.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 0 0 0 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 0 0 2.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 0 1-2.589 3.957 6.272 6.272 0 0 1-7.306-.933 6.575 6.575 0 0 1-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 0 1 0 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z"/></svg>`
      },
      {
        name: "REST APIs",
        color: "#00bcd4",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12h6"/><path d="M12 9v6"/><circle cx="12" cy="12" r="9"/><path d="M4.93 4.93a10 10 0 0 1 14.14 0M19.07 19.07a10 10 0 0 1-14.14 0"/></svg>`
      },
      {
        name: "CodeIgniter",
        color: "#EF4223",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.998 0C5.366 0 0 5.367 0 12c0 6.634 5.366 12 11.998 12C18.633 24 24 18.634 24 12c0-6.633-5.367-12-12.002-12zM12 4.333c1.177 0 2.125.948 2.125 2.125 0 1.177-.948 2.122-2.125 2.122-1.174 0-2.122-.945-2.122-2.122 0-1.177.948-2.125 2.122-2.125zm5.626 12.064c-.204.293-.465.54-.768.727-.312.193-.655.31-1.012.35l-.163.01c-.405 0-.801-.115-1.15-.335-.357-.22-.63-.535-.79-.91l-.753-1.85c-.083-.216-.175-.431-.27-.644a4.86 4.86 0 0 0-.264-.535.992.992 0 0 0-.285-.322.617.617 0 0 0-.37-.112.62.62 0 0 0-.366.112.99.99 0 0 0-.285.322 4.82 4.82 0 0 0-.267.535c-.095.213-.187.428-.27.644l-.754 1.85c-.16.375-.433.69-.79.91-.349.22-.745.335-1.15.335l-.163-.01a2.505 2.505 0 0 1-1.78-1.077l-.003-.005a2.495 2.495 0 0 1-.377-1.857l.003-.011 1.458-6.3c.048-.21.18-.395.368-.511.187-.117.415-.16.632-.12l.015.003a.832.832 0 0 1 .628.955l-1.235 5.347.53-1.301c.13-.318.277-.633.445-.937a4.16 4.16 0 0 1 .59-.834 2.676 2.676 0 0 1 .803-.583 2.411 2.411 0 0 1 1.97 0c.305.135.576.336.803.583.217.248.413.531.59.834.168.304.315.619.445.937l.53 1.3-1.234-5.346a.832.832 0 0 1 .627-.955l.015-.003c.217-.04.445.003.632.12.188.116.32.3.368.511l1.458 6.3.003.011c.085.65-.045 1.306-.38 1.857z"/></svg>`
      },
    ]
  },
  {
    title: "Database",
    icon: "Database",
    skills: [
      {
        name: "MongoDB",
        color: "#47A248",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0 1 11.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"/></svg>`
      },
      {
        name: "PostgreSQL",
        color: "#4169E1",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5454 11.4463C23.2466 9.87668 22.6369 8.68614 21.7299 7.90267C21.0358 7.29718 20.1875 6.9694 19.2155 6.92819C18.7877 6.90936 18.3795 6.95609 17.9998 7.06088C17.6877 6.83944 17.3557 6.63814 17.0052 6.46024C15.2549 5.58033 13.2153 5.57397 11.4621 6.44133C11.0726 6.2435 10.6606 6.08208 10.2314 5.95788C9.48337 5.74551 8.71183 5.69877 7.95869 5.82004C6.89418 5.99241 5.95386 6.47565 5.20436 7.25276C4.2919 8.21042 3.75195 9.50899 3.62421 11.1142C3.56669 11.843 3.56315 12.6037 3.6133 13.3705C3.76174 15.5737 4.36016 17.3987 5.3958 18.7874C6.16382 19.8284 7.14769 20.4856 8.24744 20.6437C8.45 20.673 8.65292 20.687 8.85372 20.687C9.66028 20.687 10.4245 20.4456 11.1264 19.9671L11.3101 19.8456L11.5067 19.9542C12.3309 20.4074 13.2118 20.6373 14.1217 20.6373C14.2942 20.6373 14.468 20.628 14.6414 20.6096C15.6826 20.4981 16.6266 19.9842 17.4411 19.084C17.8208 18.6629 18.1555 18.1728 18.4434 17.6184C18.6127 17.2894 18.7677 16.9384 18.9065 16.5683C19.0469 16.1941 19.1734 15.7998 19.2851 15.3866C19.3938 14.9847 19.4908 14.5588 19.5755 14.1115C19.9117 12.3495 20.0022 10.5131 19.9976 9.70965C20.1695 9.75638 20.3316 9.82763 20.4831 9.92289C21.0003 10.243 21.3836 10.7888 21.6234 11.5424C21.7977 12.0975 21.8801 12.7508 21.8683 13.4837C21.854 14.3698 21.69 15.2226 21.3873 16.0184C21.1363 16.6785 20.7988 17.2452 20.3839 17.7041C20.0379 18.0857 19.6315 18.3938 19.1741 18.6221C19.0625 18.6778 18.9484 18.7268 18.8323 18.7695C18.5742 18.866 18.3086 18.9231 18.0382 18.9406C18.0148 18.9423 17.9914 18.9431 17.968 18.9431C17.8388 18.9431 17.7107 18.931 17.5854 18.9072C17.2898 18.8501 17.0047 18.7289 16.7373 18.5476C16.5916 18.4491 16.4534 18.3349 16.3228 18.2057C16.2208 18.1052 16.1246 17.9967 16.035 17.8805C15.6956 17.4517 15.4346 16.9203 15.2573 16.3052C15.0705 15.6536 14.9797 14.9155 14.9897 14.1218L14.9897 14.1036C14.9906 13.9916 14.9974 13.8807 15.0097 13.7717C15.0355 13.5512 15.0813 13.3359 15.1459 13.1303C15.2792 12.7051 15.4927 12.3382 15.7787 12.0397C16.1178 11.6858 16.5451 11.4449 17.0493 11.3253C17.1757 11.295 17.306 11.2752 17.4385 11.2671C17.5162 11.2624 17.5948 11.2601 17.6739 11.2601C17.9512 11.2601 18.2288 11.2954 18.5013 11.3651C18.9003 11.4677 19.2691 11.6455 19.5983 11.8946C19.8657 12.0976 20.1009 12.3481 20.299 12.6418C20.4498 12.8695 20.5784 13.1241 20.6808 13.4001C20.8427 12.824 20.9302 12.2115 20.9302 11.5834C20.9302 11.2025 20.9 10.8225 20.8407 10.4498Z"/></svg>`
      },
      {
        name: "MySQL",
        color: "#4479A1",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 0 0-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 0 0-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.211 1.124.41-1.064.7-2.22.868-3.469l.842.086zm7.903 4.08h-2.504v-5.53h.903v4.819h1.6v.71zm5.872 0h-1.77l-1.078-2.427h-.008v2.427h-.88v-5.53h.88v2.28h.008l.99-2.28h1.603l-1.21 2.424 1.464 3.106zM19.98 4.964c-.185-.04-.384-.053-.596-.053-.403 0-.71.11-.917.326-.183.19-.274.412-.274.665 0 .253.07.456.21.606.14.148.354.252.638.31.286.057.484.133.594.224.11.09.165.207.165.352 0 .228-.096.398-.29.51-.19.112-.44.168-.748.168-.307 0-.58-.053-.815-.16v.537c.262.12.568.18.92.18.454 0 .81-.104 1.07-.312.26-.207.39-.49.39-.85 0-.257-.076-.468-.228-.63-.152-.162-.398-.28-.736-.35-.29-.06-.487-.14-.59-.236-.102-.097-.153-.21-.153-.34 0-.218.092-.39.275-.52.183-.13.41-.195.682-.195.26 0 .5.054.72.16v-.52z"/></svg>`
      },
      {
        name: "Mongoose",
        color: "#880000",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.795 6.975c-.28-.785-.546-1.685-.63-2.52a5.36 5.36 0 0 1-.165 1.05c-.255.93-.735 1.755-1.41 2.43l-.225.21c-.855.795-2.01 1.335-3.255 1.335-1.02 0-1.98-.3-2.775-.84-.795 2.505-.33 5.34 1.485 7.35.855.96 1.95 1.635 3.135 1.965.09-.645.315-1.29.705-1.86.57-.84 1.395-1.44 2.34-1.74v3.6c.015.015.015.045.03.06h.03c.015-.015.015-.045.03-.06v-3.6c.945.3 1.77.9 2.34 1.74.39.57.615 1.215.705 1.86 1.185-.33 2.28-1.005 3.135-1.965 1.815-2.01 2.28-4.845 1.485-7.35-.795.54-1.755.84-2.775.84-1.245 0-2.4-.54-3.255-1.335z"/></svg>`
      },
    ]
  },
  {
    title: "DevOps & Cloud",
    icon: "Cloud",
    skills: [
      {
        name: "Vercel",
        color: "#ffffff",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 22.525H0l12-21.05 12 21.05z"/></svg>`
      },
      {
        name: "GitHub Actions",
        color: "#2088FF",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.984 13.836a.5.5 0 0 1-.353-.146l-3.676-3.676a.5.5 0 0 1 .354-.854h1.328V9.16H6.695a.5.5 0 0 0-.354.854l.354.353-2.475 2.475-1.768-1.769 2.121-2.121.353.354a.5.5 0 0 0 .854-.354V7.625a.5.5 0 0 0-.854-.354L3.573 8.624 1.305 6.357l2.268-2.268 2.475 2.476-.354.353a.5.5 0 0 0 .354.854h1.328V6.027H5.048a.5.5 0 0 1-.354-.854l3.676-3.676a.5.5 0 0 1 .707 0l3.676 3.676a.5.5 0 0 1-.353.854h-1.328v2.477l.354-.354a.5.5 0 0 1 .706 0l3.676 3.676a.5.5 0 0 1 0 .707l-3.676 3.676a.5.5 0 0 1-.353.146z"/></svg>`
      }
    ]
  },
  {
    title: "Tools & Others",
    icon: "Wrench",
    skills: [
      {
        name: "Git & GitHub",
        color: "#F05032",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.999 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm3.518 15.975a.77.77 0 0 1-1.088.22l-3.348-2.281h-.056V17.5a.77.77 0 0 1-.77.77.77.77 0 0 1-.77-.77v-6.166a.77.77 0 0 1 .77-.77.77.77 0 0 1 .77.77v1.972l.057-.001 3.263-2.237a.77.77 0 0 1 1.064.228.77.77 0 0 1-.228 1.063l-2.78 1.906 2.866 1.952a.77.77 0 0 1 .246 1.058z"/></svg>`
      },
      {
        name: "Postman",
        color: "#FF6C37",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-4.863 4.861l4.44-4.44a.62.62 0 0 1 .906.849l-4.44 4.441-.906-.85zm-1.103-.657l.663.663a.62.62 0 0 1-.01.877l-2.39 2.302a.635.635 0 0 1-.877-.01l-.663-.663a.62.62 0 0 1 .01-.877l2.39-2.302a.635.635 0 0 1 .877.01zm7.276-5.09l-.87.087-.663.663-.087.87-.87-.087-.663-.663-.087-.87.87-.087.663-.663.087-.87.87.087.663.663.087.87z"/></svg>`
      },
      {
        name: "Figma",
        color: "#F24E1E",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49 4.49 2.014 4.49 4.49-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.097c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-.097z"/></svg>`
      },
      {
        name: "VS Code",
        color: "#007ACC",
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/></svg>`
      },
    ]
  },
];


export const experiences: Experience[] = [
  {
    id: "exp1",
    role: "Full Stack MERN Developer",
    company: "WebSphere Innovations",
    location: "Islamabad, Pakistan",
    period: "2025 - Present",
    description: [
      "Developed and maintained scalable MERN stack web applications using React.js, Node.js, Express.js, and MongoDB.",
      "Built secure REST APIs with JWT authentication and integrated frontend with backend services.",
      "Implemented responsive user interfaces using Tailwind CSS and modern React practices.",
      "Collaborated with designers and developers to deliver production-ready applications while optimizing performance and code quality."
    ],
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"]
  },
  {
    id: "exp2",
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    location: "Remote",
    period: "2024 - Present",
    description: [
      "Delivered custom business websites and web applications for international clients.",
      "Developed admin dashboards, authentication systems, and REST APIs using the MERN stack.",
      "Converted Figma designs into responsive and pixel-perfect web interfaces.",
      "Provided maintenance, bug fixes, and feature enhancements for existing applications."
    ],
    skills: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"]
  },
  {
    id: "exp3",
    role: "Freelance Lead Generation ",
    company: "Self-Employed",
    location: "Remote",
    period: "2023 - Present",
    description: [
      "Provided lead generation and social media management services for multiple clients.",
      "Built targeted B2B prospect lists using LinkedIn and online research tools.",
      "Managed client communication and delivered remote digital solutions.",
      "Assisted businesses in improving online presence and customer outreach."
    ],
    skills: ["Lead Generation", "LinkedIn", "CRM", "Digital Marketing"]
  }
];

export const projects: Project[] = [
  {
    id: "proj1",
    title: "Plant Disease Detection System",
    description: "AI-powered web application that detects plant diseases from uploaded leaf images.",
    longDescription:
      "Developed a full-stack web application that uses Artificial Intelligence to identify plant diseases through image analysis. Farmers and users can upload plant images and receive disease predictions with relevant information and recommendations. Built with a modern responsive interface and secure backend services.",
    image: "/images/PDDS.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "AI", "Image Processing"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "https://plant-disease-detection-sigma.vercel.app/",
    category: "AI / Full Stack",
    featured: true
  },

  {
    id: "proj2",
    title: "Product Customizer (AI Integrated)",
    description: "AI-powered product customization platform for creating personalized products.",
    longDescription:
      "Built an intelligent product customization platform where users can personalize products using AI-generated designs and text suggestions. Features include live preview, image uploads, customization options, secure authentication, and order management with a responsive user experience.",
    image: "/images/fabricon.png",
    tags: ["React", "Next.js", "Node.js", "MongoDB", "AI", "Tailwind CSS"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "https://fabricon-lac.vercel.app/",
    category: "AI / Full Stack",
    featured: true
  },

  {
    id: "proj3",
    title: "Clinic Management System",
    description: "Complete healthcare management solution for clinics and medical staff.",
    longDescription:
      "Developed a comprehensive clinic management system enabling patient registration, appointment scheduling, doctor management, medical records, billing, and administrative reporting. Implemented secure authentication and role-based access control for different user types.",
    image: "/images/cms.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "",
    category: "Full Stack",
    featured: true
  },

  {
    id: "proj4",
    title: "Vitamin Store E-Commerce",
    description: "Modern e-commerce platform for purchasing health and vitamin products.",
    longDescription:
      "Designed and developed a responsive online vitamin store featuring product catalog management, shopping cart, user authentication, order management, search and filtering, and an intuitive admin dashboard for inventory management.",
    image: "/images/vitamin.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "https://my-vitamin-store.vercel.app/",
    category: "E-Commerce",
    featured: true
  },
  {
    id: "proj5",
    title: "Corporate Financial Website (Surion Financial Group)",
    description: "Developed and enhanced a professional corporate website for a financial services company.",
    longDescription:
      "Worked on the development and improvement of a corporate website for :contentReference[oaicite:0]{index=0}. Focused on building a clean, responsive, and performance-optimized user interface to represent financial services professionally. Implemented modern UI components, improved site structure, and ensured mobile responsiveness and cross-browser compatibility for better user experience.",
    image: "/images/sfg.png",
    tags: ["React", "Next.js", "Tailwind CSS", "Responsive Design", "UI/UX"],
    githubLink: "https://github.com/Shaheer0077",
    liveLink: "https://surionfinancialgroup.com/",
    category: "Corporate Website",
    featured: true
  }
];

export const services: Service[] = [
  {
    id: "srv1",
    title: "Full Stack Development",
    description: "End-to-end web applications constructed with React/Next.js and secure, scalable Node.js backend architectures.",
    iconName: "Layers"
  },
  {
    id: "srv2",
    title: "React Development",
    description: "Creating highly interactive and performant single-page apps (SPAs) or server-rendered layouts using advanced hooks and state handlers.",
    iconName: "Atom"
  },
  {
    id: "srv3",
    title: "REST API Development",
    description: "Designing structured, documented, and secure RESTful Web APIs using Node.js, Express, and JWT authentication.",
    iconName: "Server"
  },
  {
    id: "srv4",
    title: "Database Design",
    description: "Modeling robust SQL and NoSQL data architectures for fast retrieval speed, high integrity, and query efficiency.",
    iconName: "Database"
  },
  {
    id: "srv5",
    title: "UI Implementation",
    description: "Translating complex design concepts (Figma/Adobe) into responsive, responsive, accessible, pixel-perfect layouts using Tailwind CSS.",
    iconName: "Palette"
  },
  {
    id: "srv6",
    title: "Website Maintenance",
    description: "Optimizing application performance, fixing responsive breakages, updating packages, and verifying security integrity.",
    iconName: "Wrench"
  }
];

export const educationList: Education[] = [
  {
    id: "edu1",
    degree: "Bachelor of Science in Software Engineering",
    institute: "Foundation University School of Science and Technology, Islamabad",
    period: "2021 - 2025",
    description: "Graduated with Honors. Specialized in Software Engineering and Database Systems."
  },
  {
    id: "edu2",
    degree: "Intermediate (Pre-Engineering)",
    institute: "Shaheen Public School & College, Rawalpindi",
    period: "2019 - 2021",
    description: "Completed with outstanding distinctions in Mathematics, Physics, and Computer Science."
  }
];

export const certificationsList: Certification[] = [
  {
    id: "cert1",
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services (AWS)",
    year: "2025",
    url: "https://aws.amazon.com",
    credentialId: "AWS-DEV-99882"
  },
  {
    id: "cert2",
    title: "MongoDB Certified Developer Associate",
    issuer: "MongoDB University",
    year: "2024",
    url: "https://mongodb.com",
    credentialId: "MDB-99018"
  },
  {
    id: "cert3",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Coursera / Meta",
    year: "2023",
    url: "https://coursera.org",
    credentialId: "META-FED-7728A"
  }
];
