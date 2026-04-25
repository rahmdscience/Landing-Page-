const SITE_CONFIG = {
    name: "Rahmad Sains",
    role: "Mahasiswa Vokasi",
    status: {
        label: "Semester Break",
        state: "holiday",
        note: "Manually updated by Rahmad Sains"
    },
    social: {
        email: "rsainsalhafidz@gmail.com",
        instagram: "rahmdsai",
        github: "rahmdscience"
    },
    quote: "Stay curious, stay humble."
};

const LAST_UPDATED = "April 2026";
const TRANSPARENT_PIXEL = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3C/svg%3E";
const GUESTBOOK_STORAGE_KEY = "rahmad_sains_guestbook";
const SHORTCUTS_DATA = [
    { key: "H", label: "Home" },
    { key: "P", label: "Projects" },
    { key: "J", label: "Journal" },
    { key: "G", label: "Gallery" },
    { key: "A", label: "About" },
    { key: "C", label: "Contact" },
    { key: "Ctrl/Cmd + K", label: "Command Palette" },
    { key: "?", label: "Shortcut Help" },
    { key: "Esc", label: "Close Modal" }
];
const FOOTER_LINKS = [
    { key: "home", label: "Home" },
    { key: "projects", label: "Projects" },
    { key: "blog", label: "Journal" }
];

// [SEPARATED] Data khusus untuk 3 foto tumpuk di halaman About
const ABOUT_STACK_DATA = [
    "./foto/a1.webp"
];

// [UPDATED] Data Galeri dengan dukungan Video & Deskripsi
const GALLERY_DATA = {
    title: "Gallery",
    description: "Moments, places, and details I find interesting.",
    items: []
};

// [UPDATED] Data Pop-up dari rrrttt.json
const POPUP_DATA = {
    setup_and_gear: {
        linux: {
            title: "Why Linux",
            intro: "Linux just feels right to me. I like knowing what my system is doing instead of letting it decide everything on my behalf.",
            points: [
                "I can shape the setup around how I work, not the other way around.",
                "It usually stays predictable once everything is in place.",
                "It makes me curious enough to learn what is really happening under the hood."
            ],
            footer: "I want my computer to feel like a tool, not a boss."
        },
        endeavouros: {
            title: "Why EndeavourOS",
            intro: "EndeavourOS gives me the Arch feeling I like without making every small step unnecessarily exhausting.",
            points: [
                "It starts light, so I only add what I actually need.",
                "It still feels flexible and hands-on, which is the whole appeal.",
                "For me, it hits a nice middle ground between control and convenience."
            ],
            footer: "It feels serious, but not hostile."
        },
        wayland: {
            title: "Why Wayland",
            intro: "Wayland feels cleaner in everyday use. Once I got used to it, going back felt awkward.",
            points: [
                "Everything feels a bit smoother when moving around the desktop.",
                "Touchpad gestures and general responsiveness feel more natural to me.",
                "It gives the whole system a more modern feel without shouting about it."
            ],
            footer: "After a while, X11 starts to feel like the older compromise."
        },
        browser: { 
            title: "Why Zen Browser",
            intro: "I like Zen because it feels calm, focused, and not overloaded with things I never asked for.",
            points: [
                "It keeps the Firefox foundation that I already trust.",
                "It feels less noisy than most mainstream browsers.",
                "The extra customization is useful without turning the whole thing into a gimmick."
            ],
            footer: "A browser should help me focus, not quietly study me."
        },
        keyboard: {
            title: "Why Vortex Mono 75%",
            intro: "I like keyboards that stay compact without making me give up the keys I actually use.",
            points: [
                "The 75 percent layout keeps things tight without feeling cramped.",
                "It is more comfortable for longer sessions on a smaller desk.",
                "It makes the whole setup feel cleaner and more intentional."
            ],
            footer: "Less wasted space, same focus."
        },
        gamepad: {
            title: "Why 8BitDo Ultimate 2C",
            intro: "I like gear that does not create drama, and this controller mostly just works when I need it to.",
            points: [
                "Setup is easy, which matters more than people admit.",
                "It stays comfortable even during longer gaming sessions.",
                "So far it has felt dependable, and that is enough for me."
            ],
            footer: "The best hardware is the kind you stop thinking about."
        },
        device: {
            title: "Why Acer and Samsung",
            intro: "My setup is not built around flex. I just want devices that are practical, comfortable, and honest about what they can do.",
            points: [
                "They fit my budget without making everything feel cheap.",
                "They are comfortable enough for daily use, which matters more than flashy specs.",
                "For what I need right now, they have been reliable companions."
            ],
            footer: "Good tools do not need to be expensive to be useful."
        },
        storage: {
            title: "Why Adata",
            intro: "This one is simple. It works, it still holds up, and it also carries a bit of personal value for me.",
            points: [
                "It was a gift from my brothers, so I naturally value it more.",
                "It still handles what I need without making storage feel like a daily problem.",
                "Sometimes dependable is more important than impressive."
            ],
            footer: "Reliable storage is one less thing to worry about."
        },
        
    },
    obsessions_and_interests: {
        motorsports: {
            title: "Why Motorsports",
            intro: "What pulls me into motorsports is not just the speed. It is the pressure, the decision-making, and how small details can decide everything.",
            points: [
                "You can immediately see who stays calm when everything gets chaotic.",
                "Tiny mistakes become huge at racing speed.",
                "It is one of the clearest examples of precision under pressure."
            ],
            footer: "This is the kind of environment where mentality gets exposed fast."
        },
        sports: {
            title: "Why Sports",
            intro: "I never watch sports only for the score. I watch for the momentum shifts, the pressure, and the stories hidden inside the result.",
            points: [
                "Big moments usually reveal more about people than interviews ever do.",
                "Failure is frustrating, but it is also part of what makes growth believable.",
                "Pressure is where reputations are either built or broken."
            ],
            footer: "Numbers matter, but they never tell the whole story."
        },
        coding: {
            title: "Why Coding",
            intro: "Coding keeps teaching me that building things is only half of it. The bigger lesson is learning how to think clearly when something does not work.",
            points: [
                "Most problems get easier once you break them into smaller parts.",
                "Patience usually beats rushing, especially when debugging.",
                "Small mistakes can waste hours, so details really matter."
            ],
            footer: "It keeps my logic sharp and my ego in check."
        },
        technology: {
            title: "Why Technology",
            intro: "I have always liked the part behind the surface. Not just using technology, but understanding why it works the way it does.",
            points: [
                "I would rather understand a tool than just consume it blindly.",
                "The best technology usually feels quiet when it works well.",
                "Bad design always reveals itself sooner or later."
            ],
            footer: "Good tools should make life clearer, not noisier."
        },
        coffee: {
            title: "Why Coffee",
            intro: "For me, coffee is less about energy and more about atmosphere. It helps create a pause in the day.",
            points: [
                "Making it properly forces me to slow down for a moment.",
                "It creates a small space to think, not just to consume caffeine.",
                "Sometimes that slower rhythm is exactly what I need."
            ],
            footer: "Not every good habit has to be fast."
        }
    }
};

const TECH_STACK_DATA = [
    { label: "OS", value: "Linux", popupId: "linux" },
    { label: "Distro", value: "EndeavourOS", popupId: "endeavouros" },
    { label: "Display", value: "Wayland", popupId: "wayland" },
    { label: "Browser", value: "Zen Browser", popupId: "browser" },
    { label: "Keyboard", value: "Vortex Mono 75%", popupId: "keyboard" },
    { label: "Gamepad", value: "8BitDo Ultimate 2C", popupId: "gamepad" },
    { label: "Device", value: "Acer & Samsung", popupId: "device" }, 
    { label: "Storage", value: "ADATA", popupId: "storage" }       
];

const INTERESTS_DATA = [
    { id: "motorsports", label: "Motorsports", icon: "flag", desc: "Pure Competition", rotation: "-2deg", popupId: "motorsports" },
    { id: "sports", label: "Sports", icon: "activity", desc: "Pressure & Redemption", rotation: "2deg", popupId: "sports" },
    { id: "coding", label: "Coding", icon: "terminal", desc: "Logic & Patience", rotation: "-1deg", popupId: "coding" },
    { id: "tech", label: "Technology", icon: "cpu", desc: "Under the Hood", rotation: "3deg", popupId: "technology" }, 
    { id: "coffee", label: "Coffee", icon: "coffee", desc: "The Ritual", rotation: "-3deg", popupId: "coffee" }
];

const IDOLS_DATA = [
    { name: "Cristiano Ronaldo", role: "Al Nassr", icon: "⚽", link: "https://www.transfermarkt.com/cristiano-ronaldo/profil/spieler/8198" },
    { name: "Max Verstappen", role: "Red Bull Racing", icon: "🏎️", link: "https://www.formula1.com/en/drivers/max-verstappen.html" },
    { name: "Carlos Sainz", role: "Williams", icon: "🏎️", note: "Name similarity!", link: "https://www.formula1.com/en/drivers/carlos-sainz.html" }
];

const CURRENT_OBSESSIONS_DATA = [
    {
        title: "Max Verstappen",
        label: "F1",
        icon: "trophy",
        desc: "Cold execution, ruthless racecraft, and the kind of focus that makes chaos look controlled."
    },
    {
        title: "Rally & WRC",
        label: "Stages",
        icon: "flag",
        desc: "Pure commitment. Narrow roads, changing surfaces, and no room for soft decisions."
    },
    {
        title: "WEC & 24H Racing",
        label: "Endurance",
        icon: "clock-3",
        desc: "I love the mix of pace, patience, strategy, and mechanical survival over one long fight."
    },
    {
        title: "Diecast Collecting",
        label: "Miniatures",
        icon: "package",
        desc: "Small objects, big stories. I like the way a model can freeze a whole era of racing."
    },
    {
        title: "Real Madrid",
        label: "Football",
        icon: "shield",
        desc: "Pressure, history, impossible comebacks, and a mentality that refuses to die quietly."
    },
    {
        title: "Wagon Cars",
        label: "Culture",
        icon: "car-front",
        desc: "Functional shapes, underrated style, and the strange charm of cars built for everything."
    }
];

const CHANGELOG_DATA = [
    {
        date: "Dec 2025",
        title: "Project started quietly",
        desc: "The first idea for this website showed up as a simple personal page. At that point it was mostly a place to experiment and stop overthinking."
    },
    {
        date: "Jan 2026",
        title: "The visual direction clicked",
        desc: "I leaned into a calmer stone palette, stronger typography, and a layout that felt more like a personal journal than a school assignment."
    },
    {
        date: "Feb 2026",
        title: "Projects and journal got real structure",
        desc: "The site stopped being a landing page only and became a place to show both what I build and what I think."
    },
    {
        date: "Mar 2026",
        title: "Mobile experience became a priority",
        desc: "Navigation, footer balance, and small interaction details were reshaped so the site still felt intentional on a phone."
    },
    {
        date: "Apr 2026",
        title: "The site started feeling alive",
        desc: "Smooth scrolling, keyboard help, visitor touches, and richer content made the website feel maintained instead of archived."
    }
];

const PROJECTS_DATA = [
    {
        id: 1,
        title: "AIO Calculator",
        category: "Technology",
        status: "Completed",
        desc: "AIO Calculator is a multi-purpose, browser-based calculator designed to provide users with a flexible and user-friendly interface.",
        learning: "Basic logic",
        link: "https://rahmdscience.github.io/kalkulator-serbaguna/",
        image: "./foto/aiocalculator.webp" 
    },
    {
        id: 2,
        title: "AIO File Suit",
        category: "Technology",
        status: "Completed",
        desc: "A lightweight file utility to help users manage, analyze, and process files directly within a web environment.",
        learning: "Fetching complex JSON data and handling API rate limits.",
        link: "https://rahmdscience.github.io/all-in-one-file-suit/",
        image: "./foto/aiofile.webp"
    },
    {
        id: 3,
        title: "Daily Puzzle",
        category: "Technology",
        status: "Completed",
        desc: "A browser-based interactive game designed to engage users with a new challenge on a regular basis.",
        learning: "Responsive grid layouts and image optimization.",
        link: "https://rahmdscience.github.io/daily-puzzle/",
        image: "./foto/puzzle.webp"
    },
    {
        id: 4,
        title: "Scoreboard",
        category: "Sports",
        status: "Completed",
        desc: "Browser-based web application designed to assist users in tracking and displaying scores for multiple participants.",
        learning: "Markdown parsing and static site generation concepts.",
        link: "https://rahmdscience.github.io/score-board/",
        image: "./foto/scoreboard.webp"
    },
    {
        id: 5,
        title: "Telemetry Notes",
        category: "Experiment",
        status: "In Progress",
        desc: "A concept for collecting race-weekend thoughts, strategy notes, and performance observations in one cleaner place.",
        learning: "Thinking through information architecture before building too much UI.",
        link: "#",
        image: ""
    },
    {
        id: 6,
        title: "Weekend Garage",
        category: "Design",
        status: "Planned",
        desc: "An idea for a more visual space about wagon cars, diecast finds, and the kind of automotive details I keep revisiting.",
        learning: "Still shaping the right visual language for it.",
        link: "#",
        image: ""
    },
    {
        id: 7,
        category: "Technology",
        status: "Planned",
        title: "Energy Logbook",
        desc: "A future utility for organizing study notes, concepts, and small engineering references in a way that feels less messy.",
        learning: "Figuring out how academic notes can become a better tool.",
        link: "#",
        image: ""
    }
];

const PROJECT_DETAILS = {
    1: {
        year: "2025",
        stack: ["HTML", "CSS", "JavaScript"],
        challenge: "Designing one calculator space that could handle several utility flows without feeling cluttered.",
        outcome: "A practical browser tool that pushed me to organize logic, input handling, and UI states more carefully.",
        highlights: [
            "Built multiple calculator flows into a single interface.",
            "Focused on keeping the controls fast and readable.",
            "Learned how small UI choices affect usability more than expected."
        ],
        screenshots: [
            { src: "./foto/aiocalculator.webp", caption: "Main calculator interface" },
            { src: "./foto/aiocalculator.webp", caption: "Utility panel focus" },
            { src: "./foto/aiocalculator.webp", caption: "Workflow overview" }
        ],
        changelog: [
            { date: "Jan 2025", note: "Started sketching the calculator layout and deciding which tools belonged together." },
            { date: "Feb 2025", note: "Unified the UI so multiple calculations could live in one cleaner workspace." },
            { date: "Mar 2025", note: "Polished the interaction flow and shipped the public version." }
        ]
    },
    2: {
        year: "2025",
        stack: ["HTML", "CSS", "JavaScript", "APIs"],
        challenge: "Working with more complex file-related workflows and dealing with rate limits while keeping the app responsive.",
        outcome: "A compact web utility that helped me understand fetch-heavy interfaces and more defensive client-side logic.",
        highlights: [
            "Handled multiple file actions inside one browser tool.",
            "Worked through API edge cases and rate-limit behavior.",
            "Pushed myself beyond purely static interactions."
        ],
        screenshots: [
            { src: "./foto/aiofile.webp", caption: "File utility dashboard" },
            { src: "./foto/aiofile.webp", caption: "Processing flow snapshot" },
            { src: "./foto/aiofile.webp", caption: "Compact tools layout" }
        ],
        changelog: [
            { date: "Feb 2025", note: "Defined the core file tools I actually wanted to use myself." },
            { date: "Mar 2025", note: "Integrated fetch-heavy features and worked around external API friction." },
            { date: "Apr 2025", note: "Stabilized the utility flow and simplified the interface." }
        ]
    },
    3: {
        year: "2025",
        stack: ["HTML", "CSS", "JavaScript"],
        challenge: "Making a puzzle feel playful on both desktop and mobile without losing visual clarity.",
        outcome: "A browser game that taught me a lot about responsive grids, image handling, and keeping interaction loops simple.",
        highlights: [
            "Designed the puzzle to feel lightweight and replayable.",
            "Improved image loading and layout stability.",
            "Balanced game feel with a clear interface."
        ],
        screenshots: [
            { src: "./foto/puzzle.webp", caption: "Puzzle board layout" },
            { src: "./foto/puzzle.webp", caption: "Responsive mobile view" },
            { src: "./foto/puzzle.webp", caption: "Gameplay loop snapshot" }
        ],
        changelog: [
            { date: "Apr 2025", note: "Turned the first game idea into a simple working puzzle loop." },
            { date: "May 2025", note: "Refined the grid behavior and improved the feel on smaller screens." },
            { date: "Jun 2025", note: "Cleaned up the image loading flow and shipped the playable version." }
        ]
    },
    4: {
        year: "2025",
        stack: ["HTML", "CSS", "JavaScript"],
        challenge: "Creating a scoreboard that stayed readable during quick updates and different match scenarios.",
        outcome: "A simple score-tracking app that sharpened my thinking around state, layout rhythm, and clarity under pressure.",
        highlights: [
            "Built around quick manual interaction and legibility.",
            "Kept the flow simple so it works in real-time use.",
            "Learned how much polish matters even in a tiny utility."
        ],
        screenshots: [
            { src: "./foto/scoreboard.webp", caption: "Primary scoreboard screen" },
            { src: "./foto/scoreboard.webp", caption: "Live score interaction view" },
            { src: "./foto/scoreboard.webp", caption: "Minimal display layout" }
        ],
        changelog: [
            { date: "Jun 2025", note: "Started from the idea of a scoreboard that stayed readable under pressure." },
            { date: "Jul 2025", note: "Simplified score controls and tuned the visual hierarchy." },
            { date: "Aug 2025", note: "Finalized the display and published the browser version." }
        ]
    },
    5: {
        year: "2026",
        stack: ["Research", "JavaScript", "Content Design"],
        challenge: "Turning scattered motorsport observations into something structured instead of random notes.",
        outcome: "Still in progress, but the goal is to make race notes feel searchable, intentional, and worth revisiting.",
        highlights: [
            "Built around race-weekend thinking rather than generic note-taking.",
            "Trying to keep the interface analytical without feeling cold.",
            "Still deciding how much should be public versus private."
        ],
        screenshots: [],
        changelog: [
            { date: "Apr 2026", note: "Started shaping the idea around strategy notes and race observations." },
            { date: "Apr 2026", note: "Began narrowing it down into a cleaner, more focused concept." }
        ]
    },
    6: {
        year: "2026",
        stack: ["Visual Direction", "Layout Planning"],
        challenge: "Making a car culture page feel personal instead of just another moodboard.",
        outcome: "Still planned, but the intention is to mix wagon car taste, diecast details, and calmer editorial design.",
        highlights: [
            "Built around visual taste more than utility.",
            "Trying to avoid generic automotive cliches.",
            "Still experimenting with how image-heavy it should be."
        ],
        screenshots: [],
        changelog: [
            { date: "Apr 2026", note: "Collected references and started defining what kind of car page would actually feel like mine." }
        ]
    },
    7: {
        year: "2026",
        stack: ["Planning", "Information Design"],
        challenge: "Making study notes and technical references feel usable instead of buried in random folders.",
        outcome: "A future utility focused on turning scattered energy engineering notes into something cleaner and easier to revisit.",
        highlights: [
            "Inspired by my own study flow, not just productivity aesthetics.",
            "Trying to make it practical before making it pretty.",
            "Still deciding how broad the note system should be."
        ],
        screenshots: [],
        changelog: [
            { date: "Apr 2026", note: "Outlined the idea as a study companion rather than a generic notes app." }
        ]
    }
};

const getProjectRecord = (id) => {
    const project = PROJECTS_DATA.find((item) => item.id === Number(id));
    if (!project) return null;

    const fallbackDetails = {
        year: "2026",
        stack: ["Research", "Planning"],
        challenge: "Still shaping the right direction for this idea.",
        outcome: "This project is intentionally in planning mode while I figure out the best scope and execution.",
        highlights: [
            "Idea is active, but details are still being refined.",
            "Visual direction and goals are being explored.",
            "More information will land here once the build takes shape."
        ],
        screenshots: [],
        changelog: [
            { date: "Apr 2026", note: "The concept is active, but the final direction is still being figured out." }
        ]
    };

    return {
        ...project,
        ...(PROJECT_DETAILS[project.id] || fallbackDetails)
    };
};

const BLOG_DATA = [
    {
        id: 1,
        title: "Why I Idolise Max Verstappen?",
        category: "Motorsports",
        mood: "Analysis",
        date: "23 Dec 2021",
        readTime: "4 min",
        pinned: true, 
        excerpt: "Max Verstappen isn’t here to be liked—he’s here to win. Ruthless, focused, and unapologetic.",
        content: `Disclaimer: All articles reflect my personal thoughts, opinions, and learning journey.

        I idolise Max Verstappen because he represents raw, no-nonsense racing in its purest form. He doesn’t try to be liked, doesn’t play the PR game, and honestly doesn’t give a d*mn about outside noise. When Max gets into the car, everything else disappears—no excuses, no drama, just pure intent to win. That kind of focus is rare, especially in a sport full of media pressure and fake politeness.

        People love saying he’s too aggressive, but that’s honestly bllsht. Formula 1 isn’t about being nice; it’s about commitment, confidence, and having the guts to send it when others hesitate. Max races on the limit because he trusts himself more than anyone else on the grid. He doesn’t back out, he doesn’t flinch, and that mentality is exactly why he breaks rivals mentally before the race is even over.

        What I respect most is how quiet and direct he is. No long speeches, no overhyped celebrations—just results. Win or lose, he stays the same: calm, cold, and already thinking about the next race. His loyalty to Red Bull and his ability to turn dominance into something that looks effortless prove that his success isn’t luck. It’s control.

        Max Verstappen isn’t here to be a hero for everyone, and that’s the whole point. He’s here to be the best, even if that means being hated. In a world full of fake energy and empty talk, Max is brutally honest performance—and yeah, that’s f***ing inspiring.`,
        image: "./foto/max.webp"
    },
    {
        id: 2,
        title: "Why Football Manager Is So Addictive",
        category: "Technology",
        mood: "Reflection",
        date: "1 Jan 2025",
        readTime: "5 min",
        excerpt: "Football Manager isn’t just a game, it’s a trap built on control, emotion, and endless hope.",
        content: `Disclaimer: All articles reflect my personal thoughts, opinions, and learning journey.

        My first experience with Football Manager was FM 2017. Back then, it was interesting, but not life-changing. I played it casually, messed around with tactics, did a few seasons, then left it there. It felt complex, sure, but I hadn’t fully fallen into the rabbit hole yet. I didn’t realise at the time that FM was just warming me up.

        Everything changed with FM 21. That’s when the game stopped feeling like “just a football game” and started feeling personal. The depth hit harder, the realism felt sharper, and suddenly every decision mattered more than I expected. I wasn’t just clicking buttons anymore—I was thinking, planning, worrying. One bad result stayed in my head, one good run made me feel untouchable. That’s when FM properly got its hooks into me.

        What FM 21 did brilliantly was make me care. Players weren’t just names; they were projects. Youngsters I trusted, veterans I relied on, deadwood I couldn’t get rid of. Wins felt earned, losses felt like my fault, and that’s a dangerous combo. Instead of quitting after failure, I stayed up later trying to fix it, convinced I was one tweak away from greatness. That mindset is addictive as h*ll.

        From that point on, FM stopped being something I played and became something I committed to. Seasons blended together, rebuilds felt necessary, and stopping mid-save felt wrong. FM didn’t force me to play—it convinced me that I wanted to. And once a game does that, you’re already done.

        Football Manager didn't grab me instantly. It waited. FM 2017 introduced me, but FM 21 locked me in. And honestly? I don't even mind. Some addictions come with trophies, memories, and stories you'll never forget-and this one's worth every lost hour.`,
        image: "./foto/fm.webp"
    },
    {
        id: 3,
        title: "Real Madrid’s Impossible Road to the 2022 Champions League",
        category: "Football",
        mood: "Opinion",
        date: "05 Jul 2025",
        readTime: "5 min",
        excerpt: "Real Madrid’s 2022 Champions League run defied logic from start to finish.",
        content: `Disclaimer: All articles reflect my personal thoughts, opinions, and learning journey.

        Real Madrid’s 2022 Champions League win wasn’t about tactics, possession, or pretty football. It was about belief that refused to die. This wasn’t a clean campaign. It was messy, brutal, and absolutely insane. From start to finish, Madrid lived on the edge, surviving when they had no right to, winning when logic said it was over. This wasn’t a title run—it was a football miracle stretched over 13 matches.

        Against PSG, Madrid were dead and buried. Dominated, outplayed, written off. Then Karim Benzema decided reality was optional. One mistake, one goal, then suddenly the Bernabéu woke up and PSG collapsed like a house of cards. Same story against Chelsea. Madrid were cruising, then completely lost control. Stamford Bridge went quiet, Madrid were panicking, and still—one Luka Modrić assist that made no sense flipped the entire tie. At that point, it was clear this team wasn’t running on tactics alone. Something else was carrying them.

        Then came Manchester City. Peak Guardiola football. Control, possession, dominance. Madrid barely touched the ball. City were better, faster, sharper—and with minutes left at the Bernabéu, it was over. Literally over. The win probability was around 1%. One. Percent. Any normal team dies there. Real Madrid? They laughed at the numbers.

        Rodrygo scored. Then scored again. Ninety seconds. Absolute chaos. City froze, Madrid smelled blood, and the stadium turned into madness. Extra time came, Benzema buried the penalty, and just like that, one of the best teams in Europe was mentally destroyed. It wasn’t skill anymore—it was aura. Pure Champions League heritage doing its thing.

        The final against Liverpool felt almost calm in comparison. Madrid suffered, yes, but they were comfortable in suffering. Courtois turned into a wall, Valverde ran himself into the ground, and Vinícius finished the job. One goal. That’s all Madrid needed. Because when you’ve survived hell, finals don’t scare you.

        This Champions League wasn’t won with dominance. It was won with refusal. Refusal to accept defeat, refusal to follow logic, refusal to die quietly. Real Madrid didn’t have the best squad, the best stats, or the best odds. What they had was belief—and in this competition, belief beats everything.

        2022 wasn’t just another Champions League. It was proof that as long as there’s time on the clock, Real Madrid are never finished. Even at 1%. Especially at 1%.`,
        image: "./foto/rm.webp"
    },
    {
        id: 4,
        title: "Why European Countries Look So Different",
        category: "Thoughts",
        mood: "Opinion",
        date: "30 Nov 2025",
        readTime: "5 min",
        excerpt: "To people from the tropics, European countries often look unreal—softer light, quieter streets...",
        content: `Disclaimer: All articles reflect my personal thoughts, opinions, and learning journey.
        
        People from tropical countries often feel something strange when looking at photos of Europe. It’s not just “nice” or “beautiful”—it feels different. Almost unreal. Calm streets, soft colours, quiet skies. And no, it’s not just because Europe is richer. There’s more going on, and it messes with our perception more than we realise.

        First, it’s the climate. Tropical life is loud—bright sun, harsh shadows, intense colours, constant heat. Europe, especially in autumn and winter, looks softer. Muted tones, grey skies, longer shadows. To our eyes, used to high contrast and strong light, Europe feels cinematic. Like a movie still rather than real life.

        Then there’s architecture and space. European cities are old. Really old. Streets weren’t built for speed, but for walking, living, and time. Stone buildings, narrow roads, uneven layouts—it all screams history. For people raised around modern concrete blocks and rapid development, that kind of age feels foreign, almost romantic.

        Another reason is how “quiet” Europe looks in photos. Fewer signs, fewer cables, less visual chaos. Tropical cities are alive but messy—crowded signs, tangled wires, movement everywhere. Europe, in comparison, looks clean and organised, even when it’s not. Our brains read that as “peaceful”, even if reality says otherwise.

        There’s also media bias, let’s be honest. We mostly see Europe through curated photos: golden-hour streets, old towns, snow, cafés, and empty roads. We don’t see the boring suburbs, the rain, the grind. Just like people abroad don’t see our real daily chaos either. It’s selective beauty, and it works.

        So when people from tropical countries look at Europe, we’re not just seeing a place—we’re seeing contrast. Different light, different rhythm, different history. It feels distant because it is distant, not just geographically, but visually and emotionally.

        Europe isn’t a dreamland. The tropics aren’t chaos. They’re just different worlds, and difference is powerful. That’s why one photo can hit harder than expected.`,
        image: "./foto/eu.webp"
    }
];

/**
 * --------------------------------------------------------------------------
 * ANIMATION ENGINE
 * --------------------------------------------------------------------------
 */

const loadGuestbookEntries = () => {
    try {
        const raw = localStorage.getItem(GUESTBOOK_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
};

const saveGuestbookEntries = (entries) => {
    try {
        localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(entries));
    } catch (error) {
        // Ignore storage failures quietly.
    }
};

const getReadMinutes = (readTime) => Number.parseInt(readTime, 10) || 4;

const parsePostDate = (value) => {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed;
};

const getLatestJournalPost = () => [...BLOG_DATA].sort((a, b) => parsePostDate(b.date) - parsePostDate(a.date))[0];

const buildSearchIndex = () => [
    { title: "Home", subtitle: "Landing page and intro", route: "home", type: "Page", icon: "home", keywords: "home landing intro rahmad" },
    { title: "Projects", subtitle: "All builds and experiments", route: "projects", type: "Page", icon: "grid", keywords: "projects builds apps tools work" },
    { title: "Journal", subtitle: "Thoughts, opinions, and notes", route: "blog", type: "Page", icon: "book", keywords: "blog journal writing posts thoughts" },
    { title: "Gallery", subtitle: "Visual archive", route: "gallery", type: "Page", icon: "image", keywords: "gallery photos videos visual" },
    { title: "About", subtitle: "Background and philosophy", route: "about", type: "Page", icon: "user", keywords: "about bio background philosophy" },
    { title: "Contact", subtitle: "Reach out and sign the guestbook", route: "contact", type: "Page", icon: "mail", keywords: "contact email guestbook message" },
    ...PROJECTS_DATA.map((project) => ({
        title: project.title,
        subtitle: `${project.category} project`,
        route: `projects/${project.id}`,
        type: "Project",
        icon: "folder-open",
        keywords: `${project.title} ${project.category} ${project.desc} ${project.learning}`
    })),
    ...BLOG_DATA.map((post) => ({
        title: post.title,
        subtitle: `${post.category} journal entry`,
        route: `blog/${post.id}`,
        type: "Post",
        icon: "file-text",
        keywords: `${post.title} ${post.category} ${post.excerpt} ${post.mood}`
    })),
    ...CURRENT_OBSESSIONS_DATA.map((item) => ({
        title: item.title,
        subtitle: "Current obsession",
        route: "home",
        type: "Interest",
        icon: item.icon,
        keywords: `${item.title} ${item.label} ${item.desc}`
    })),
    ...CHANGELOG_DATA.map((entry) => ({
        title: entry.title,
        subtitle: entry.date,
        route: "about",
        type: "Changelog",
        icon: "history",
        keywords: `${entry.date} ${entry.title} ${entry.desc}`
    }))
];

const getCommandPaletteResults = (term) => {
    const query = term.trim().toLowerCase();
    const index = buildSearchIndex();

    if (!query) return index.slice(0, 8);

    return index
        .filter((item) => `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase().includes(query))
        .slice(0, 10);
};

export {
    SITE_CONFIG,
    LAST_UPDATED,
    TRANSPARENT_PIXEL,
    GUESTBOOK_STORAGE_KEY,
    SHORTCUTS_DATA,
    FOOTER_LINKS,
    ABOUT_STACK_DATA,
    GALLERY_DATA,
    POPUP_DATA,
    TECH_STACK_DATA,
    INTERESTS_DATA,
    IDOLS_DATA,
    CURRENT_OBSESSIONS_DATA,
    CHANGELOG_DATA,
    PROJECTS_DATA,
    BLOG_DATA,
    getProjectRecord,
    loadGuestbookEntries,
    saveGuestbookEntries,
    getReadMinutes,
    getLatestJournalPost,
    getCommandPaletteResults
};
