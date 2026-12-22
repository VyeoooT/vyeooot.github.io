import type { Locale } from "../context/language"

export type ProjectScope = "full" | "template" | "homepage"
export type ProjectStatus = "live" | "demo" | "figma" | "archive"

export interface ThuyThuProject {
  index: number
  code: string
  slug: string
  name: string
  rawName: string
  year: number
  scope: ProjectScope
  status: ProjectStatus
  liveUrl: string | null
  demoUrl: string | null
  figmaUrl: string | null
  note: string | null
  extraTag: string | null
  screenshot: string | null
  captureNote: string | null
}

export interface ExperienceEntry {
  id: string
  role: Record<Locale, string>
  company: string
  kind: Record<Locale, string>
  period: string
  stack: string[]
  bullets: Record<Locale, string[]>
  hasShowcaseLink?: boolean
  liveUrl?: string
  pendingLinkNote?: Record<Locale, string>
}

export interface FreelanceHighlight {
  id: string
  title: string
  period: string
  stack: string[]
  router: string
  summary: Record<Locale, string>
  status: Record<Locale, string>
  url?: string
  screenshot?: string
}

export interface SkillGroup {
  id: string
  label: Record<Locale, string>
  items: string[]
}

export const PROFILE = {
  name: "Truong Vu Linh",
  role: {
    en: "Frontend Developer",
    vi: "Lập trình viên Frontend",
  },
  location: {
    en: "Ho Chi Minh City, Vietnam",
    vi: "TP. Hồ Chí Minh, Việt Nam",
  },
  phoneDisplay: "0918 037 359",
  phoneHref: "+84918037359",
  zaloUrl: "https://zalo.me/0918037359",
  email: "vlinh52000@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/vulinhtruong/",
  githubUrl: "https://github.com/VyeoooT",
  resumeUrl: "/resume.pdf",
  experienceYears: "3+",
}

export const COPY = {
  nav: {
    overview: { en: "Overview", vi: "Tổng quan" },
    experience: { en: "Experience", vi: "Kinh nghiệm" },
    skills: { en: "Skills", vi: "Kỹ năng" },
    contact: { en: "Contact", vi: "Liên hệ" },
    showcase: { en: "Showcase (61)", vi: "Showcase (61)" },
    resume: { en: "Resume PDF", vi: "Tải CV PDF" },
    home: { en: "Portfolio", vi: "Trang chủ" },
    skip: { en: "Skip to content", vi: "Chuyển tới nội dung" },
    openMenu: { en: "Open navigation menu", vi: "Mở menu điều hướng" },
    closeMenu: { en: "Close navigation menu", vi: "Đóng menu điều hướng" },
    backToTop: { en: "Back to top", vi: "Lên đầu trang" },
  },
  hero: {
    summary: {
      en: "3+ years building responsive, fast web interfaces across WordPress/ACF production sites and modern React / Next.js applications.",
      vi: "Hơn 3 năm xây dựng giao diện web nhanh, tương thích đa thiết bị từ WordPress/ACF đến các ứng dụng React / Next.js hiện đại.",
    },
    primaryCta: {
      en: "Explore 61-site showcase",
      vi: "Xem 61 dự án Thủy Thủ",
    },
    secondaryCta: {
      en: "Download CV PDF",
      vi: "Tải CV PDF",
    },
    stageHint: {
      en: "Move cursor across the preview or switch featured builds below",
      vi: "Di chuột lên khung xem hoặc chuyển nhanh các dự án bên dưới",
    },
    openLive: {
      en: "Visit live site",
      vi: "Mở trang thực tế",
    },
    viewAll: {
      en: "All 61 projects",
      vi: "Xem đủ 61 dự án",
    },
  },
  highlights: {
    heading: {
      en: "Selected delivery at a glance",
      vi: "Tổng quan các sản phẩm đã bàn giao",
    },
    archiveTitle: {
      en: "Thuy Thu Agency Archive",
      vi: "Kho dự án Thủy Thủ Agency",
    },
    archiveBody: {
      en: "61 websites coded from Figma designs into responsive WordPress core with ACF dynamic content across 2024–2026.",
      vi: "61 website dựng từ Figma sang WordPress core, tối ưu responsive và quản trị động bằng ACF trong giai đoạn 2024–2026.",
    },
    archiveCta: {
      en: "Open interactive gallery",
      vi: "Mở trang showcase riêng",
    },
    freelanceTitle: {
      en: "Freelance Next.js builds",
      vi: "Dự án freelance Next.js",
    },
    freelanceSub: {
      en: "Selected client interfaces built with Next.js, Tailwind CSS, ESLint, and Prettier.",
      vi: "Ba giao diện khách hàng xây dựng bằng Next.js, Tailwind CSS, ESLint và Prettier.",
    },
    metricsYearsLabel: {
      en: "Years experience",
      vi: "Năm kinh nghiệm",
    },
    metricsSitesLabel: {
      en: "Agency sites shipped",
      vi: "Dự án agency đã code",
    },
    metricsLiveLabel: {
      en: "Public live URLs",
      vi: "Link live hoạt động",
    },
    metricsRolesLabel: {
      en: "Roles & engagements",
      vi: "Vị trí & dự án",
    },
  },
  experience: {
    heading: {
      en: "Experience",
      vi: "Kinh nghiệm làm việc",
    },
    subheading: {
      en: "Select any role to inspect responsibilities, tooling, and shipped outcomes.",
      vi: "Chọn từng vị trí để xem chi tiết trách nhiệm, công nghệ và kết quả bàn giao.",
    },
    inspectShowcase: {
      en: "Inspect all 61 Thuy Thu projects",
      vi: "Xem trọn bộ 61 dự án Thủy Thủ",
    },
    visitSite: {
      en: "Visit live site",
      vi: "Mở website thực tế",
    },
  },
  skills: {
    heading: {
      en: "Skills & Education",
      vi: "Kỹ năng & Học vấn",
    },
    subheading: {
      en: "Core stack used daily across modern React/Next.js builds and high-volume WordPress delivery.",
      vi: "Nhóm công nghệ sử dụng thực tế trong các dự án React/Next.js và WordPress sản xuất.",
    },
    educationLabel: {
      en: "Education",
      vi: "Học vấn",
    },
    school: "University of Information Technology (UIT)",
    program: {
      en: "Information Technology",
      vi: "Công nghệ Thông tin",
    },
  },
  contact: {
    heading: {
      en: "Let's talk",
      vi: "Liên hệ làm việc",
    },
    subheading: {
      en: "Open to full-time Frontend Developer roles in Ho Chi Minh City or remote.",
      vi: "Sẵn sàng trao đổi cho vị trí Frontend Developer toàn thời gian tại TP.HCM hoặc remote.",
    },
    copyEmail: {
      en: "Copy email",
      vi: "Sao chép email",
    },
    copied: {
      en: "Copied",
      vi: "Đã sao chép",
    },
    callPhone: {
      en: "Phone",
      vi: "Điện thoại",
    },
    emailLabel: {
      en: "Email",
      vi: "Email",
    },
    locationLabel: {
      en: "Based in",
      vi: "Địa điểm",
    },
    downloadCv: {
      en: "Download full resume (PDF)",
      vi: "Tải CV đầy đủ (PDF)",
    },
    portraitCaption: {
      en: "Truong Vu Linh · Ho Chi Minh City",
      vi: "Trương Vũ Linh · TP. Hồ Chí Minh",
    },
    footerNote: {
      en: "Built with React, TypeScript, Tailwind CSS, and Framer Motion.",
      vi: "Xây dựng bằng React, TypeScript, Tailwind CSS và Framer Motion.",
    },
  },
  showcase: {
    title: {
      en: "Thuy Thu Agency Showcase",
      vi: "Showcase Thủy Thủ Agency",
    },
    subtitle: {
      en: "All 61 websites coded from 2024 to 2026 — filter by year, delivery scope, or availability, and click any item for Quick Look preview.",
      vi: "Toàn bộ 61 website thực hiện từ 2024 đến 2026 — lọc theo năm, phạm vi triển khai hoặc trạng thái link, nhấn từng dự án để xem nhanh.",
    },
    searchPlaceholder: {
      en: "Search project...",
      vi: "Tìm dự án...",
    },
    yearAll: { en: "All", vi: "Tất cả" },
    scopeAll: { en: "All scopes", vi: "Mọi phạm vi" },
    scopeFull: { en: "Full Site", vi: "Trọn gói" },
    scopeTemplate: { en: "Template", vi: "Áp mẫu" },
    scopeHomepage: { en: "Homepage", vi: "Trang chủ" },
    statusAll: { en: "All status", vi: "Mọi trạng thái" },
    statusLive: { en: "Live", vi: "Đang chạy" },
    statusDemo: { en: "Demo", vi: "Demo" },
    statusFigma: { en: "Figma", vi: "Figma" },
    statusArchive: { en: "No link", vi: "Chưa có link" },
    gridView: { en: "Gallery", vi: "Lưới ảnh" },
    listView: { en: "List", vi: "Danh sách" },
    results: {
      en: "projects",
      vi: "dự án",
    },
    clearFilters: {
      en: "Reset filters",
      vi: "Xóa bộ lọc",
    },
    empty: {
      en: "No projects match your current filters.",
      vi: "Không có dự án nào phù hợp bộ lọc hiện tại.",
    },
    openLive: { en: "Open live site", vi: "Mở website" },
    openDemo: { en: "Open staging demo", vi: "Mở bản demo" },
    openFigma: { en: "Open Figma design", vi: "Mở file Figma" },
    noPublicLink: { en: "No public URL recorded", vi: "Chưa ghi nhận link công khai" },
    captureUnavailable: { en: "Preview unavailable", vi: "Không chụp được ảnh xem trước" },
    previous: { en: "Previous", vi: "Trước" },
    next: { en: "Next", vi: "Tiếp" },
    close: { en: "Close preview", vi: "Đóng xem nhanh" },
    backHome: { en: "Back to portfolio", vi: "Về trang portfolio" },
    rawNoteLabel: { en: "Note", vi: "Ghi chú" },
    keyboardHint: {
      en: "Use ← → arrow keys to browse · Esc to close",
      vi: "Dùng phím ← → để chuyển dự án · Esc để đóng",
    },
    prevPage: { en: "Previous page", vi: "Trang trước" },
    nextPage: { en: "Next page", vi: "Trang sau" },
    pageLabel: { en: "Page", vi: "Trang" },
    showing: { en: "Showing", vi: "Hiển thị" },
  },
}

export const FREELANCE_HIGHLIGHTS: FreelanceHighlight[] = [
  {
    id: "pension-hohenau",
    title: "Pension Hohenau",
    period: "07/2025 — 08/2025",
    router: "Next.js App Router",
    stack: ["Next.js", "Tailwind CSS", "Swiper.js", "ESLint / Prettier"],
    summary: {
      en: "Responsive hospitality website built with Next.js App Router, interactive Swiper.js sliders, and clean formatting setup.",
      vi: "Website lưu trú responsive xây dựng với Next.js App Router, slider Swiper.js mượt và cấu hình ESLint/Prettier.",
    },
    status: {
      en: "Live",
      vi: "Đang chạy",
    },
    url: "https://pension-hohenau.at/",
    screenshot: "/showcase/freelance-pension-hohenau.jpg",
  },
  {
    id: "fw-group",
    title: "FW Group",
    period: "07/2024 — 09/2024",
    router: "Next.js Pages Router",
    stack: ["Next.js", "Tailwind CSS", "REST API", "Swiper.js"],
    summary: {
      en: "Dynamic corporate interface fetching and rendering data from RESTful APIs with responsive Tailwind layouts.",
      vi: "Giao diện doanh nghiệp động, kết nối và hiển thị dữ liệu từ RESTful API kèm layout Tailwind responsive.",
    },
    status: {
      en: "Delivered",
      vi: "Đã bàn giao",
    },
  },
  {
    id: "zump-storefront",
    title: "Zump Storefront",
    period: "04/2024 — 07/2024",
    router: "Next.js Pages Router",
    stack: ["Next.js", "Tailwind CSS"],
    summary: {
      en: "Responsive e-commerce storefront UI crafted with Next.js Pages Router and Tailwind CSS.",
      vi: "Giao diện cửa hàng thương mại điện tử responsive xây dựng với Next.js Pages Router và Tailwind CSS.",
    },
    status: {
      en: "Live",
      vi: "Đang chạy",
    },
    url: "https://zump.vn/",
    screenshot: "/showcase/freelance-zump.jpg",
  },
]

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "thuy-thu",
    role: { en: "Frontend / WordPress Developer", vi: "Lập trình viên Frontend / WordPress" },
    company: "Thuy Thu - Agency",
    kind: { en: "Agency · Concluded", vi: "Agency · Đã kết thúc" },
    period: "09/2024 — 10/2026",
    stack: ["HTML5", "CSS3", "JavaScript", "WordPress Core", "ACF", "Figma"],
    hasShowcaseLink: true,
    bullets: {
      en: [
        "Developed 61 recorded client websites based on Figma designs using HTML, CSS, and JavaScript within WordPress core.",
        "Ensured responsive, cross-device interface fidelity across desktop, tablet, and mobile breakpoints.",
        "Integrated dynamic editable content via Advanced Custom Fields (ACF) for client teams.",
      ],
      vi: [
        "Phát triển 61 website khách hàng theo thiết kế Figma bằng HTML, CSS, JavaScript trên nền WordPress core.",
        "Đảm bảo giao diện responsive đồng nhất trên desktop, tablet và điện thoại.",
        "Tích hợp nội dung động qua Advanced Custom Fields (ACF) để khách hàng dễ tự quản trị.",
      ],
    },
  },
  {
    id: "pension-hohenau",
    role: { en: "Frontend Developer", vi: "Lập trình viên Frontend" },
    company: "Pension Hohenau",
    kind: { en: "Freelance Website", vi: "Website Freelance" },
    period: "07/2025 — 08/2025",
    stack: ["Next.js (App Router)", "Tailwind CSS", "Swiper.js", "Prettier", "ESLint"],
    liveUrl: "https://pension-hohenau.at/",
    bullets: {
      en: [
        "Built UI with Next.js (App Router).",
        "Implemented responsive UI with Tailwind CSS for consistent design across devices.",
        "Integrated Swiper.js to create interactive and smooth sliding components.",
        "Set up Prettier and ESLint for consistent code quality.",
      ],
      vi: [
        "Xây dựng giao diện bằng Next.js (App Router).",
        "Triển khai UI responsive với Tailwind CSS đồng nhất trên nhiều thiết bị.",
        "Tích hợp Swiper.js cho các thành phần trượt mượt và có tương tác.",
        "Cấu hình Prettier và ESLint giữ chuẩn code sạch.",
      ],
    },
  },
  {
    id: "fw-group",
    role: { en: "Frontend Developer", vi: "Lập trình viên Frontend" },
    company: "FW Group",
    kind: { en: "Freelance Website", vi: "Website Freelance" },
    period: "07/2024 — 09/2024",
    stack: ["Next.js (Pages Router)", "Tailwind CSS", "REST API", "Swiper.js", "ESLint"],
    pendingLinkNote: {
      en: "Details and preview available upon request.",
      vi: "Thông tin chi tiết và bản xem trước sẵn sàng cung cấp khi trao đổi.",
    },
    bullets: {
      en: [
        "Built UI with Next.js (Pages Router).",
        "Implemented responsive UI with Tailwind CSS for consistent design across devices.",
        "Integrated Swiper.js to create interactive and smooth sliding components.",
        "Fetched and rendered dynamic data from RESTful APIs.",
        "Set up Prettier and ESLint.",
      ],
      vi: [
        "Xây dựng giao diện bằng Next.js (Pages Router).",
        "Triển khai UI responsive với Tailwind CSS trên mọi kích thước màn hình.",
        "Tích hợp Swiper.js cho các slider tương tác mượt.",
        "Kết nối và hiển thị dữ liệu động từ RESTful APIs.",
        "Cấu hình Prettier và ESLint.",
      ],
    },
  },
  {
    id: "zump-storefront",
    role: { en: "Frontend Developer", vi: "Lập trình viên Frontend" },
    company: "Zump Storefront",
    kind: { en: "Freelance Website", vi: "Website Freelance" },
    period: "04/2024 — 07/2024",
    stack: ["Next.js (Pages Router)", "Tailwind CSS"],
    liveUrl: "https://zump.vn/",
    bullets: {
      en: [
        "Built UI with Next.js (Pages Router).",
        "Implemented responsive UI with Tailwind CSS for consistent design across devices.",
      ],
      vi: [
        "Xây dựng giao diện với Next.js (Pages Router).",
        "Triển khai UI responsive bằng Tailwind CSS đồng bộ trên các thiết bị.",
      ],
    },
  },
  {
    id: "alena-energy",
    role: { en: "Frontend Developer", vi: "Lập trình viên Frontend" },
    company: "Alena Energy",
    kind: { en: "Full-time", vi: "Toàn thời gian" },
    period: "05/2023 — 02/2024",
    stack: ["WordPress", "HTML5", "CSS3", "JavaScript", "React", "TypeScript"],
    bullets: {
      en: [
        "Built the UI of the WordPress website with custom HTML5, CSS3, and JS page templates.",
        "Built UI for a lucky draw web application using React and TypeScript.",
        "Built UI for a solar power system monitoring app using React and TypeScript.",
      ],
      vi: [
        "Xây dựng giao diện website WordPress bằng page template HTML5, CSS3, JavaScript.",
        "Phát triển giao diện web lucky draw bằng React và TypeScript.",
        "Phát triển giao diện ứng dụng giám sát hệ thống điện mặt trời bằng React và TypeScript.",
      ],
    },
  },
  {
    id: "health-tracking",
    role: { en: "Full-stack / Data Integration", vi: "Lập trình viên Web & Xử lý dữ liệu" },
    company: "Project Health Tracking",
    kind: { en: "Freelance", vi: "Freelance" },
    period: "01/2023 — 04/2023",
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PDF Parsing", "Database"],
    bullets: {
      en: [
        "Built UI with HTML5, CSS3, JS, Bootstrap, and modal workflows.",
        "Analyzed medical examination results extracted from hospital PDF files.",
        "Applied the Adapter design pattern to work with input data and return structured results matching user requests.",
        "Queried database records to display on the frontend and persisted extracted PDF data.",
      ],
      vi: [
        "Xây dựng giao diện với HTML5, CSS3, JS, Bootstrap và hệ thống modal.",
        "Phân tích kết quả khám sức khỏe trích xuất từ file PDF của bệnh viện.",
        "Áp dụng Adapter design pattern để xử lý dữ liệu đầu vào và trả kết quả chuẩn xác theo yêu cầu.",
        "Lưu dữ liệu trích xuất từ PDF vào cơ sở dữ liệu và truy vấn hiển thị lên frontend.",
      ],
    },
  },
  {
    id: "azoda-technology",
    role: { en: "WordPress Developer", vi: "Lập trình viên WordPress" },
    company: "Azoda Technology",
    kind: { en: "Full-time", vi: "Toàn thời gian" },
    period: "09/2021 — 01/2023",
    stack: ["WordPress", "E-commerce", "HTML5", "CSS3", "JavaScript"],
    bullets: {
      en: [
        "Built a WordPress sales website covering shopping cart, user accounts, inventory management, and promotional email flows.",
      ],
      vi: [
        "Xây dựng website bán hàng WordPress gồm giỏ hàng, tài khoản người dùng, quản lý tồn kho và gửi email khuyến mãi.",
      ],
    },
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: { en: "Languages", vi: "Ngôn ngữ" },
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
  },
  {
    id: "frameworks",
    label: { en: "Frameworks & UI", vi: "Framework & UI" },
    items: ["React", "React Native", "Next.js", "Tailwind CSS", "shadcn/ui", "WordPress / ACF"],
  },
  {
    id: "state",
    label: { en: "API & State", vi: "API & State" },
    items: ["REST API", "Zustand"],
  },
  {
    id: "data",
    label: { en: "Databases & BaaS", vi: "Cơ sở dữ liệu & BaaS" },
    items: ["MySQL", "GraphQL", "Firebase", "Supabase"],
  },
  {
    id: "vcs",
    label: { en: "Version Control", vi: "Quản lý mã nguồn" },
    items: ["Git / GitHub", "GitLab"],
  },
  {
    id: "workflow",
    label: { en: "Workflow & AI", vi: "Quy trình & AI" },
    items: ["AI Agents", "Plane", "Jira", "Trello"],
  },
]

/** Featured real sites prioritized for the hero interactive stage (filtered to items with captured screenshots at runtime). */
export const HERO_FEATURED_CODES = [
  "TT-61", // ArtColor
  "TT-24", // MaiA Ho Tram
  "TT-28", // The 6 Villas
  "TT-58", // Sotrans
  "TT-23", // Prospan
  "TT-21", // Long Thanh (iD Town)
]
