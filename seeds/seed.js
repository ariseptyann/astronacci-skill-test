const db = require("../config/database");
const bcrypt = require("bcryptjs");

console.log("🌱 Seeding database...");

// Clear existing data
db.exec("DELETE FROM articles");
db.exec("DELETE FROM videos");
db.exec("DELETE FROM users");

// Reset auto increment
db.exec("DELETE FROM sqlite_sequence");

// Seed Users
const users = [
    {
        name: "User Basic",
        email: "basic@example.com",
        password: bcrypt.hashSync("password123", 10),
        membership_type: "A",
    },
    {
        name: "User Standard",
        email: "standard@example.com",
        password: bcrypt.hashSync("password123", 10),
        membership_type: "B",
    },
    {
        name: "User Premium",
        email: "premium@example.com",
        password: bcrypt.hashSync("password123", 10),
        membership_type: "C",
    },
];

const insertUser = db.prepare(
    "INSERT INTO users (name, email, password, membership_type) VALUES (?, ?, ?, ?)",
);
users.forEach((user) => {
    insertUser.run(user.name, user.email, user.password, user.membership_type);
});
console.log(`✅ Inserted ${users.length} users`);

// Seed Articles
const articles = [
    {
        title: "Pengenalan JavaScript Modern",
        content:
        "JavaScript adalah bahasa pemrograman yang sangat populer dan digunakan secara luas dalam pengembangan web. Dalam artikel ini, kita akan membahas fitur-fitur modern JavaScript seperti arrow functions, destructuring, async/await, dan banyak lagi.\n\nArrow functions memungkinkan kita menulis fungsi dengan sintaks yang lebih ringkas. Contohnya:\n\nconst add = (a, b) => a + b;\n\nDestructuring memudahkan kita mengekstrak nilai dari objek atau array:\n\nconst { name, age } = person;\n\nAsync/await membuat penanganan operasi asynchronous menjadi lebih mudah dibaca dan dipahami.",
    },
    {
        title: "Dasar-dasar React.js",
        content:
        "React.js adalah library JavaScript untuk membangun user interface. Dikembangkan oleh Facebook, React menggunakan pendekatan berbasis komponen yang membuat pengembangan UI menjadi lebih modular dan terorganisir.\n\nKonsep utama dalam React meliputi:\n1. Components - Building blocks dari aplikasi React\n2. JSX - Sintaks yang mirip HTML untuk mendefinisikan UI\n3. State - Data yang dapat berubah dalam komponen\n4. Props - Data yang diteruskan dari parent ke child component\n5. Hooks - Fitur untuk menggunakan state dan lifecycle dalam function components",
    },
    {
        title: "Express.js untuk Backend Development",
        content:
        "Express.js adalah framework Node.js yang minimal dan fleksibel untuk membangun aplikasi web dan API. Express menyediakan fitur-fitur robust untuk web dan mobile application development.\n\nDengan Express, Anda dapat:\n- Membuat routing dengan mudah\n- Menangani berbagai HTTP methods\n- Menggunakan middleware untuk berbagai keperluan\n- Mengintegrasikan dengan template engines\n- Membangun RESTful API",
    },
    {
        title: "Database SQL vs NoSQL",
        content:
        "Pemilihan database yang tepat sangat penting untuk aplikasi Anda. SQL dan NoSQL memiliki karakteristik yang berbeda.\n\nSQL Database (seperti MySQL, PostgreSQL):\n- Struktur data yang ketat (schema)\n- ACID compliant\n- Relational data\n- Powerful querying dengan SQL\n\nNoSQL Database (seperti MongoDB, Redis):\n- Schema yang fleksibel\n- Horizontal scaling\n- Berbagai model data (document, key-value, graph)\n- Cocok untuk data yang tidak terstruktur",
    },
    {
        title: "Tailwind CSS: Utility-First CSS Framework",
        content:
        "Tailwind CSS adalah framework CSS yang menggunakan pendekatan utility-first. Berbeda dengan framework tradisional seperti Bootstrap, Tailwind menyediakan utility classes tingkat rendah yang dapat dikombinasikan untuk membangun desain custom.\n\nKeuntungan Tailwind CSS:\n- Tidak perlu menulis CSS custom\n- Desain yang konsisten\n- File CSS yang lebih kecil dengan PurgeCSS\n- Responsive design yang mudah\n- Dark mode support built-in",
    },
    {
        title: "Authentication dengan Passport.js",
        content:
        "Passport.js adalah middleware authentication untuk Node.js yang sangat fleksibel. Passport mendukung lebih dari 500 strategi authentication termasuk local, OAuth, OpenID, dan banyak lagi.\n\nDalam artikel ini kita membahas:\n- Setup Passport.js\n- Local Strategy untuk email/password\n- OAuth dengan Google dan Facebook\n- Session management\n- JWT tokens",
    },
    {
        title: "Git dan Version Control",
        content:
        "Git adalah sistem version control yang paling banyak digunakan. Dengan Git, Anda dapat melacak perubahan kode, berkolaborasi dengan tim, dan mengelola berbagai versi project.\n\nKonsep penting dalam Git:\n- Repository\n- Commit\n- Branch\n- Merge\n- Pull Request\n\nPlatform populer untuk hosting Git repository: GitHub, GitLab, Bitbucket.",
    },
    {
        title: "RESTful API Design Best Practices",
        content:
        "REST (Representational State Transfer) adalah arsitektur untuk mendesain web services. API yang mengikuti prinsip REST disebut RESTful API.\n\nBest Practices:\n1. Gunakan HTTP methods dengan benar (GET, POST, PUT, DELETE)\n2. Gunakan noun untuk endpoint, bukan verb\n3. Implementasi proper status codes\n4. Versioning API\n5. Pagination untuk data yang banyak\n6. Rate limiting\n7. Dokumentasi yang baik",
    },
    {
        title: "Docker untuk Development",
        content:
        "Docker adalah platform untuk developing, shipping, dan running aplikasi dalam containers. Container memungkinkan Anda untuk package aplikasi beserta semua dependensinya.\n\nManfaat Docker:\n- Konsistensi antar environment\n- Isolasi aplikasi\n- Reproducible builds\n- Easy scaling\n- Microservices architecture\n\nKomponen Docker: Image, Container, Dockerfile, Docker Compose.",
    },
    {
        title: "Testing dalam JavaScript",
        content:
        "Testing adalah bagian penting dari software development. Dengan testing, Anda dapat memastikan kode berjalan sesuai ekspektasi.\n\nJenis testing:\n1. Unit Testing - Test fungsi atau komponen individual\n2. Integration Testing - Test interaksi antar komponen\n3. E2E Testing - Test alur lengkap aplikasi\n\nTools populer: Jest, Mocha, Chai, Cypress, Testing Library.",
    },
    {
        title: "Progressive Web Apps (PWA)",
        content:
        "PWA adalah web application yang menggunakan teknologi modern untuk memberikan pengalaman seperti native app. PWA dapat bekerja offline, menerima push notifications, dan diinstal di device.\n\nTeknologi PWA:\n- Service Workers\n- Web App Manifest\n- HTTPS\n- Responsive Design\n- App Shell Architecture",
    },
    {
        title: "Security Best Practices untuk Web Developer",
        content:
        "Keamanan adalah aspek critical dalam web development. Berikut security best practices:\n\n1. Never trust user input - selalu validasi dan sanitasi\n2. Use HTTPS everywhere\n3. Implement proper authentication\n4. Protect against XSS dan CSRF\n5. Keep dependencies updated\n6. Use security headers\n7. Encrypt sensitive data\n8. Implement rate limiting\n9. Regular security audits",
    },
    {
        title: "GraphQL vs REST",
        content:
        "GraphQL adalah query language untuk API yang dikembangkan oleh Facebook. Berbeda dengan REST, GraphQL memungkinkan client untuk request data spesifik yang dibutuhkan.\n\nKelebihan GraphQL:\n- Single endpoint\n- No over-fetching atau under-fetching\n- Strongly typed schema\n- Real-time dengan subscriptions\n- Self-documenting\n\nKapan menggunakan REST vs GraphQL tergantung pada use case dan kompleksitas aplikasi.",
    },
    {
        title: "Deployment Modern Applications",
        content:
        "Deployment aplikasi modern melibatkan berbagai tools dan services. Platform populer untuk deployment:\n\n1. Vercel - Optimal untuk Next.js dan frontend\n2. Netlify - Static sites dan serverless functions\n3. AWS - Full infrastructure control\n4. DigitalOcean - Simple cloud hosting\n5. Heroku - Easy deployment untuk various stacks\n6. Railway - Modern deployment platform\n\nCI/CD pipeline penting untuk automated deployment.",
    },
    {
        title: "State Management dalam React",
        content:
        "State management adalah cara kita mengelola data dalam aplikasi React. Untuk aplikasi kompleks, built-in state mungkin tidak cukup.\n\nSolusi state management:\n1. React Context - Built-in, cocok untuk state sederhana\n2. Redux - Predictable state container\n3. Zustand - Lightweight alternative\n4. Recoil - Facebook experimental library\n5. Jotai - Atomic state management\n6. MobX - Simple, scalable state management",
    },
];

const insertArticle = db.prepare(
    "INSERT INTO articles (title, content) VALUES (?, ?)",
);
articles.forEach((article) => {
    insertArticle.run(article.title, article.content);
});
console.log(`✅ Inserted ${articles.length} articles`);

// Seed Videos
const videos = [
    {
        title: "Introduction to Node.js",
        description:
        "Pelajari dasar-dasar Node.js dan bagaimana memulai development dengan runtime JavaScript ini.",
        url: "https://www.youtube.com/watch?v=TlB_eWDSMt4",
    },
    {
        title: "React Crash Course 2024",
        description:
        "Tutorial lengkap React.js untuk pemula. Belajar component, state, props, hooks, dan banyak lagi.",
        url: "https://www.youtube.com/watch?v=LDB4uaJ87e0",
    },
    {
        title: "Tailwind CSS Tutorial",
        description:
        "Panduan lengkap menggunakan Tailwind CSS untuk styling modern dan responsive.",
        url: "https://www.youtube.com/watch?v=dFgzHOX84xQ",
    },
    {
        title: "Express.js Full Course",
        description:
        "Kursus lengkap Express.js dari dasar hingga advanced. Buat RESTful API dan web application.",
        url: "https://www.youtube.com/watch?v=SccSCuHhOw0",
    },
    {
        title: "MongoDB Fundamentals",
        description:
        "Pelajari database NoSQL MongoDB dan bagaimana menggunakannya dalam aplikasi Node.js.",
        url: "https://www.youtube.com/watch?v=ofme2o29ngU",
    },
    {
        title: "Git dan GitHub untuk Pemula",
        description:
        "Tutorial version control dengan Git dan kolaborasi menggunakan GitHub.",
        url: "https://www.youtube.com/watch?v=RGOj5yH7evk",
    },
    {
        title: "JavaScript ES6+ Features",
        description:
        "Fitur-fitur modern JavaScript yang wajib Anda ketahui sebagai developer.",
        url: "https://www.youtube.com/watch?v=NCwa_xi0Uuc",
    },
    {
        title: "Docker untuk Developer",
        description:
        "Pelajari containerization dengan Docker untuk development dan deployment.",
        url: "https://www.youtube.com/watch?v=fqMOX6JJhGo",
    },
    {
        title: "TypeScript Crash Course",
        description:
        "Introduction to TypeScript - JavaScript dengan type checking.",
        url: "https://www.youtube.com/watch?v=BCg4U1FzODs",
    },
    {
        title: "Next.js 14 Tutorial",
        description:
        "Framework React terpopuler untuk production. Belajar App Router, Server Components, dan lainnya.",
        url: "https://www.youtube.com/watch?v=ZVnjOPwW4ZA",
    },
    {
        title: "Authentication dengan JWT",
        description:
        "Implementasi JSON Web Tokens untuk authentication dalam aplikasi Node.js.",
        url: "https://www.youtube.com/watch?v=mbsmsi7l3r4",
    },
    {
        title: "CSS Grid Layout Complete Guide",
        description:
        "Master CSS Grid untuk membuat layout yang kompleks dengan mudah.",
        url: "https://www.youtube.com/watch?v=EiNiSFIPIQE",
    },
    {
        title: "Testing JavaScript Applications",
        description:
        "Unit testing, integration testing, dan E2E testing dengan Jest dan React Testing Library.",
        url: "https://www.youtube.com/watch?v=FgnxcUQ5vho",
    },
    {
        title: "GraphQL Explained",
        description:
        "Alternatif REST API - pelajari query language modern untuk API.",
        url: "https://www.youtube.com/watch?v=ZQL7tL2S0oQ",
    },
    {
        title: "Deployment dengan Vercel",
        description:
        "Deploy aplikasi frontend dan fullstack dengan Vercel secara gratis.",
        url: "https://www.youtube.com/watch?v=eSMP1Xvq8GE",
    },
];

const insertVideo = db.prepare(
    "INSERT INTO videos (title, description, url) VALUES (?, ?, ?)",
);
videos.forEach((video) => {
    insertVideo.run(video.title, video.description, video.url);
});
console.log(`✅ Inserted ${videos.length} videos`);

console.log("");
console.log("🎉 Database seeded successfully!");
console.log("");
console.log("📧 Test Accounts:");
console.log("   Basic (Type A)    : basic@example.com / password123");
console.log("   Standard (Type B) : standard@example.com / password123");
console.log("   Premium (Type C)  : premium@example.com / password123");
console.log("");
