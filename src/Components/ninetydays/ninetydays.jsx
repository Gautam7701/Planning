import { useState } from "react";

const accent = "#00ff87";
const accentDim = "#00cc6a";
const bg0 = "#0a0a0a";
const bg1 = "#111111";
const bg2 = "#191919";
const bg3 = "#27292d";
const textPrimary = "#f0f0f0";
const textMuted = "#888";
const red = "#ff4444";
const yellow = "#ffd166";
const blue = "#60a5fa";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const PHASES = [
  { id: 1, label: "Phase 1", title: "Foundation Lockdown", weeks: "1–4", color: "#00ff87", desc: "Fix your JavaScript and React fundamentals. Stop going into interviews with gaps." },
  { id: 2, label: "Phase 2", title: "Build & Apply", weeks: "5–8", color: "#60a5fa", desc: "Start DSA seriously. Apply daily. Begin cold outreach. Upgrade your projects." },
  { id: 3, label: "Phase 3", title: "Interview Mode", weeks: "9–12", color: "#ffd166", desc: "Mock interviews. CS fundamentals. Aggressive application push. Convert offers." },
];

const WEEKS = [
  {
    week: 1, phase: 1, title: "JS Core I",
    milestone: "Can explain closures, scope, hoisting, and execution context without notes",
    tasks: [
      { day: "Mon", items: ["Execution Context & Call Stack – 1.5h", "Variable declarations (var/let/const) – 1h", "Write 3 code snippets showing hoisting – 1h", "Apply to 5 jobs (LinkedIn/Wellfound) – 1h", "LeetCode: Two Sum (brute force only) – 1h"] },
      { day: "Tue", items: ["Scope: lexical, block, function – 1.5h", "Closures – theory + 5 examples – 1.5h", "Write closure quiz questions for yourself – 1h", "Cold message 2 LinkedIn connections – 30m", "LeetCode: Contains Duplicate – 1h"] },
      { day: "Wed", items: ["Closures deep dive: counter, memoize, private vars – 2h", "this keyword: 4 binding rules – 1.5h", "Apply to 5 jobs – 1h", "LeetCode: Best Time to Buy/Sell Stock – 1h"] },
      { day: "Thu", items: ["Prototypes & Prototype Chain – 1.5h", "Object creation patterns – 1h", "Write 10 JS interview Q&A in your own words – 1.5h", "LeetCode: Valid Anagram – 1h", "Apply to 5 jobs – 30m"] },
      { day: "Fri", items: ["Event Loop + Microtask Queue – 2h", "Call Stack animation (build in browser console) – 1h", "Interview simulation: explain closures out loud – 1h", "Apply to 5 jobs – 1h", "LeetCode: Two Sum (hashmap) – 1h"] },
      { day: "Sat", items: ["Full revision: Week 1 JS topics – 2h", "Record yourself explaining execution context – 1h", "Weekly review + fill tracker – 1h", "Apply to 10 jobs – 2h", "Review your resume once – 1h"] },
      { day: "Sun", items: ["REST day OR catch-up on missed tasks only", "Plan next week's schedule – 30m"] },
    ]
  },
  {
    week: 2, phase: 1, title: "JS Core II",
    milestone: "Can explain Promises, async/await, and the event loop from memory",
    tasks: [
      { day: "Mon", items: ["Callbacks: definition, callback hell – 1.5h", "Promises: creation, .then/.catch/.finally – 2h", "Apply to 5 jobs – 1h", "LeetCode: Maximum Subarray (brute) – 1h"] },
      { day: "Tue", items: ["Promise chaining – 1.5h", "Promise.all / Promise.race / Promise.allSettled – 1.5h", "Write 5 examples from scratch – 1h", "Cold message 3 startup founders on LinkedIn – 1h", "LeetCode: Maximum Subarray (Kadane) – 1h"] },
      { day: "Wed", items: ["async/await syntax + error handling – 2h", "Fetch API with async/await – 1h", "Build tiny weather fetcher in browser console – 1h", "Apply to 5 jobs – 1h", "LeetCode: Merge Sorted Array – 45m"] },
      { day: "Thu", items: ["Event loop deep dive: macro vs micro tasks – 2h", "Run tricky event loop code snippets – 1h", "Explain Promises + async/await out loud (record) – 1h", "Apply to 5 jobs – 1h", "LeetCode: Move Zeroes – 45m"] },
      { day: "Fri", items: ["Array methods: map, filter, reduce, find, some, every – 2h", "Write 3 real-world examples for each – 1h", "Interview Q&A: 10 async JS questions – 1h", "Apply to 5 jobs – 1h", "LeetCode: Product of Array Except Self – 1h"] },
      { day: "Sat", items: ["Revision: Week 2 full – 2h", "Mock interview: JS Core I + II topics (with a friend or record yourself) – 1.5h", "Apply to 10 jobs – 2h", "Update GitHub README for one project – 1h"] },
      { day: "Sun", items: ["Rest OR catch-up", "Plan Week 3 – 30m"] },
    ]
  },
  {
    week: 3, phase: 1, title: "JS Core III + React I",
    milestone: "Solid on ES6+, DOM; can explain useState and useEffect confidently",
    tasks: [
      { day: "Mon", items: ["Destructuring, spread, rest – 1.5h", "Optional chaining, nullish coalescing – 1h", "Modules (import/export) – 1h", "Apply to 5 jobs – 1h", "LeetCode: Find Pivot Index – 45m"] },
      { day: "Tue", items: ["DOM: querySelector, event listeners, bubbling/capturing – 2h", "Build a todo list in vanilla JS (no framework) – 1.5h", "Apply to 5 jobs – 1h", "LeetCode: Is Subsequence – 45m"] },
      { day: "Wed", items: ["React: JSX, components, props – 1.5h", "useState: all edge cases – 1.5h", "Build a counter with increment/decrement/reset – 1h", "Apply to 5 jobs – 1h", "LeetCode: Longest Common Prefix – 45m"] },
      { day: "Thu", items: ["useEffect: dependencies, cleanup, side effects – 2h", "Build a timer with useEffect – 1h", "Common useEffect bugs and fixes – 1h", "Apply to 5 jobs – 1h", "LeetCode: Valid Palindrome – 45m"] },
      { day: "Fri", items: ["React interview Q&A: 15 core questions – 1.5h", "Explain Virtual DOM + reconciliation out loud – 1h", "Write your answers to 'what is React?' and 'why use React?' – 1h", "Apply to 5 jobs – 1h", "LeetCode: Reverse String – 30m"] },
      { day: "Sat", items: ["Revision: All JS + React Week 3 – 2h", "Record yourself doing a mock interview – 1.5h", "Apply to 10 jobs + 3 cold messages – 2h", "Update LinkedIn Featured section – 1h"] },
      { day: "Sun", items: ["Rest OR catch-up"] },
    ]
  },
  {
    week: 4, phase: 1, title: "React II + Project Deep Dive",
    milestone: "Can walk through your HyrStack project like a senior developer would",
    tasks: [
      { day: "Mon", items: ["useContext – theory + example – 1.5h", "useReducer – counter example + todo example – 1.5h", "Apply to 5 jobs – 1h", "LeetCode: Two Sum (Array version) – 30m"] },
      { day: "Tue", items: ["useMemo and useCallback – why, when, how – 2h", "useRef – DOM refs + storing mutable values – 1h", "Apply to 5 jobs – 1h", "LeetCode: Ransom Note – 45m"] },
      { day: "Wed", items: ["HyrStack: write down every feature from scratch – 1h", "For each feature: explain tech choice, challenge faced, how you solved it – 2h", "Prepare 'Tell me about your project' answer (2 min) – 1h", "Apply to 5 jobs – 1h"] },
      { day: "Thu", items: ["HyrStack: prepare answers to 20 possible project questions – 2h", "Simulate project interview out loud – 1h", "Write down 3 things you'd improve in the project – 1h", "Apply to 5 jobs – 1h", "LeetCode: Group Anagrams – 1h"] },
      { day: "Fri", items: ["React performance: lazy loading, code splitting, memo – 1.5h", "React Router: setup, nested routes, params – 1h", "Apply to 5 jobs – 1h", "LeetCode: Top K Frequent Elements – 1h", "Cold message 5 startups – 1h"] },
      { day: "Sat", items: ["PHASE 1 MOCK INTERVIEW – Full 45 min (JS + React + Project) – 2h", "Review and note all gaps – 1h", "Apply to 15 jobs – 2h", "Update resume with any new improvements – 1h"] },
      { day: "Sun", items: ["Rest. Mandatory."] },
    ]
  },
  {
    week: 5, phase: 2, title: "DSA Foundations + Application Push",
    milestone: "Solve 20 Easy LeetCode problems. Apply to 50 jobs total so far.",
    tasks: [
      { day: "Mon", items: ["Arrays: two pointers pattern – 2h", "LeetCode: Valid Palindrome II, 3Sum, Container with Most Water – 2h", "Apply to 5 jobs – 1h", "Review Week 4 React notes – 1h"] },
      { day: "Tue", items: ["Sliding window basics – 2h", "LeetCode: Max Average Subarray, Minimum Size Subarray Sum – 2h", "Apply to 5 jobs – 1h", "Cold message 3 recruiters – 30m"] },
      { day: "Wed", items: ["Hashing: HashMap patterns – 1.5h", "LeetCode: Two Sum, Longest Substring Without Repeating Chars – 2h", "Apply to 5 jobs – 1h", "Update GitHub profile README – 1h"] },
      { day: "Thu", items: ["Strings: reversal, palindrome, anagram patterns – 1.5h", "LeetCode: 3 string problems – 1.5h", "JS Revision: closures + promises – 1h", "Apply to 5 jobs – 1h"] },
      { day: "Fri", items: ["Revision: all DSA patterns this week – 1.5h", "Timed session: solve 3 Easy problems in 45 min – 45m", "Apply to 5 jobs – 1h", "React: build a small feature you haven't before – 2h"] },
      { day: "Sat", items: ["Full DSA revision + re-solve 5 problems – 2h", "Apply to 15 jobs – 2h", "Cold outreach: 5 startup founders – 1h", "Weekly review – 1h"] },
      { day: "Sun", items: ["Rest or light revision"] },
    ]
  },
  {
    week: 6, phase: 2, title: "DSA Medium + CS Fundamentals I",
    milestone: "Attempt first Medium LeetCode. Understand OOPs + DBMS basics.",
    tasks: [
      { day: "Mon", items: ["OOPs: classes, objects, inheritance, polymorphism – 2h", "Write OOPs examples in JS (class syntax) – 1h", "LeetCode: Sliding Window Maximum (Medium) – 1.5h", "Apply to 5 jobs – 1h"] },
      { day: "Tue", items: ["DBMS: normalization, ACID, transactions – 2h", "SQL: joins (inner, outer, left, right) – 1.5h", "LeetCode: 2 Easy problems revision – 1h", "Apply to 5 jobs – 1h"] },
      { day: "Wed", items: ["SQL: GROUP BY, HAVING, subqueries, indexes – 1.5h", "Write 10 SQL query questions and answer them – 1.5h", "LeetCode: Subarray Sum Equals K – 1.5h", "Apply to 5 jobs – 1h"] },
      { day: "Thu", items: ["OS: process vs thread, deadlock, memory management – 2h", "Prepare 10 OS interview Q&A – 1h", "LeetCode: Minimum Window Substring (read solution, understand only) – 1h", "Apply to 5 jobs – 1h"] },
      { day: "Fri", items: ["Computer Networks: TCP/IP, HTTP vs HTTPS, DNS, REST – 2h", "Prepare 10 CN interview Q&A – 1h", "Apply to 5 jobs – 1h", "Cold message 5 people – 1h", "LeetCode: Longest Repeating Character Replacement – 1h"] },
      { day: "Sat", items: ["Mock Interview: CS Fundamentals only – 1.5h", "Apply to 15 jobs – 2h", "Weekly review – 1h", "Revise project talking points – 1h"] },
      { day: "Sun", items: ["Rest"] },
    ]
  },
  {
    week: 7, phase: 2, title: "Linked List + Stack/Queue + React Project",
    milestone: "Can implement linked list operations. Build one new React mini-project.",
    tasks: [
      { day: "Mon", items: ["Linked List: nodes, traversal, insertion, deletion – 2h", "LeetCode: Reverse Linked List, Middle of LL, Detect Cycle – 2h", "Apply to 5 jobs – 1h"] },
      { day: "Tue", items: ["Stack: push/pop, use cases, implementation – 1.5h", "Queue: enqueue/dequeue, use cases – 1h", "LeetCode: Valid Parentheses, Min Stack – 1.5h", "Apply to 5 jobs – 1h"] },
      { day: "Wed", items: ["Basic Recursion: base case, recursive case, call stack – 2h", "LeetCode: Fibonacci, Pow(x,n), Reverse String recursively – 1.5h", "Apply to 5 jobs – 1h", "React: start new mini-project (expense tracker / job tracker) – 1h"] },
      { day: "Thu", items: ["React mini-project: build core features – 2h", "LeetCode: 2 revision problems – 1h", "Apply to 5 jobs – 1h", "JS Revision: this keyword + prototypes – 1h"] },
      { day: "Fri", items: ["Finish React mini-project + push to GitHub – 2h", "LeetCode: 2 new Easy/Medium – 1.5h", "Apply to 5 jobs – 1h", "Cold outreach: 5 people – 1h"] },
      { day: "Sat", items: ["Mock Interview: DSA focus (Easy/Medium arrays + LL) – 1.5h", "Apply to 15 jobs – 2h", "Weekly review – 1h"] },
      { day: "Sun", items: ["Rest"] },
    ]
  },
  {
    week: 8, phase: 2, title: "Full Stack Review + Application Blitz",
    milestone: "50 total job applications sent. 2 mini-projects on GitHub.",
    tasks: [
      { day: "Mon", items: ["Review all JS notes – 2h", "LeetCode: 3 problems (mixed Easy/Medium) – 1.5h", "Apply to 8 jobs – 1h", "Cold message 5 startups – 1h"] },
      { day: "Tue", items: ["Review all React notes – 2h", "Build React component from memory: infinite scroll or autocomplete – 1.5h", "Apply to 8 jobs – 1h"] },
      { day: "Wed", items: ["Review CS fundamentals notes – 1.5h", "Prepare 5 behavioral answers (STAR format) – 1.5h", "Apply to 8 jobs – 1h", "LeetCode: 2 problems – 1h"] },
      { day: "Thu", items: ["Full project run-through: HyrStack + mini-projects – 2h", "Prepare GitHub README for all projects – 1h", "Apply to 8 jobs – 1h", "LeetCode: 2 problems – 1h"] },
      { day: "Fri", items: ["Resume final polish pass – 1h", "Portfolio live review + fix any broken links – 1h", "Apply to 10 jobs – 1.5h", "Cold outreach: 5 people – 1h", "LeetCode: 2 problems – 1h"] },
      { day: "Sat", items: ["PHASE 2 MOCK INTERVIEW – JS + React + DSA + Project (60 min) – 2h", "Review gaps + make a hit list for Phase 3 – 1h", "Apply to 15 jobs – 2h"] },
      { day: "Sun", items: ["Full rest. You earned it."] },
    ]
  },
  {
    week: 9, phase: 3, title: "Interview Simulation Week",
    milestone: "Complete 3 mock interviews. Get feedback. Fix top 3 gaps.",
    tasks: [
      { day: "Mon", items: ["Mock interview 1: JS fundamentals only (45 min) – 1.5h", "Review recording or notes – 1h", "Fix identified gaps – 1.5h", "Apply to 8 jobs – 1h", "LeetCode: 2 problems – 1h"] },
      { day: "Tue", items: ["Mock interview 2: React only (45 min) – 1.5h", "Fix gaps – 1.5h", "Apply to 8 jobs – 1h", "LeetCode: 2 problems – 1h"] },
      { day: "Wed", items: ["Mock interview 3: Project discussion (45 min) – 1.5h", "Fix gaps – 1.5h", "Apply to 8 jobs – 1h", "LeetCode: 2 problems – 1h"] },
      { day: "Thu", items: ["HR interview prep: Tell me about yourself, strengths, weaknesses, why this company – 2h", "Prepare salary discussion strategy – 1h", "Apply to 8 jobs – 1h", "LeetCode: 2 problems – 1h"] },
      { day: "Fri", items: ["Full mock interview: All rounds back to back – 2.5h", "Review + note remaining gaps – 1h", "Apply to 10 jobs – 1.5h", "Cold outreach: 5 people – 1h"] },
      { day: "Sat", items: ["Apply to 20 jobs – 3h", "Revision: weakest JS/React topics – 2h", "Weekly review – 1h"] },
      { day: "Sun", items: ["Rest"] },
    ]
  },
  {
    week: 10, phase: 3, title: "CS Fundamentals II + DSA Consolidation",
    milestone: "Solve 50 total LeetCode problems. CS fundamentals interview-ready.",
    tasks: [
      { day: "Mon", items: ["Deep dive: OS process scheduling + memory – 1.5h", "Deep dive: DBMS transactions + isolation levels – 1.5h", "LeetCode: 3 problems – 1.5h", "Apply to 8 jobs – 1h"] },
      { day: "Tue", items: ["Deep dive: CN - HTTP methods, REST vs GraphQL, websockets – 1.5h", "Deep dive: OOPs SOLID principles – 1.5h", "LeetCode: 3 problems – 1.5h", "Apply to 8 jobs – 1h"] },
      { day: "Wed", items: ["SQL advanced: window functions, CTEs, explain plan – 1.5h", "Write 15 SQL queries from scratch – 1.5h", "LeetCode: 2 problems – 1h", "Apply to 8 jobs – 1h"] },
      { day: "Thu", items: ["DSA: Binary Search patterns – 2h", "LeetCode: Binary Search, Search in Rotated Array – 1.5h", "Apply to 8 jobs – 1h", "Revision: closures + async – 1h"] },
      { day: "Fri", items: ["DSA: Tree basics (if time allows) OR consolidate arrays/LL/stack – 2h", "LeetCode: 3 problems – 1.5h", "Apply to 10 jobs – 1.5h", "Cold outreach: 5 people – 1h"] },
      { day: "Sat", items: ["Mock Interview: CS fundamentals – 1.5h", "Apply to 20 jobs – 3h", "Weekly review – 1h"] },
      { day: "Sun", items: ["Rest"] },
    ]
  },
  {
    week: 11, phase: 3, title: "Startup Outreach Blitz + Full Stack Interview Prep",
    milestone: "50 cold messages sent total. 100+ jobs applied to. 2 real interviews booked.",
    tasks: [
      { day: "Mon", items: ["Research 20 startups on Wellfound/LinkedIn – 1.5h", "Send 10 cold messages to startup founders/CTOs – 1.5h", "Full JS revision – 1.5h", "LeetCode: 2 problems – 1h", "Apply to 8 jobs – 1h"] },
      { day: "Tue", items: ["Research 20 more startups – 1.5h", "Send 10 cold messages – 1.5h", "Full React revision – 1.5h", "LeetCode: 2 problems – 1h", "Apply to 8 jobs – 1h"] },
      { day: "Wed", items: ["Ask 3 connections for referrals (prepare specific ask) – 1h", "Mock interview: startup-style (product thinking + code) – 2h", "LeetCode: 3 problems – 1.5h", "Apply to 8 jobs – 1h"] },
      { day: "Thu", items: ["Revisit top 10 weakest interview questions – 2h", "Practice explaining your projects to a non-technical person – 1h", "LeetCode: 2 problems – 1h", "Apply to 8 jobs – 1h", "Cold outreach: 5 more – 1h"] },
      { day: "Fri", items: ["Full mock interview: Complete simulation (HR + Technical + Project) – 2.5h", "Fix remaining gaps – 1h", "Apply to 10 jobs – 1.5h"] },
      { day: "Sat", items: ["Apply to 20 jobs – 3h", "Portfolio: final polish and deploy – 1.5h", "Weekly review – 1h"] },
      { day: "Sun", items: ["Rest"] },
    ]
  },
  {
    week: 12, phase: 3, title: "Final Conversion Week",
    milestone: "150+ applications sent. 5+ mock interviews done. Offer pipeline active.",
    tasks: [
      { day: "Mon", items: ["Rapid revision: entire JS notes in 3 hours – 3h", "Apply to 10 jobs – 1.5h", "LeetCode: 3 problems – 1.5h"] },
      { day: "Tue", items: ["Rapid revision: entire React notes in 3 hours – 3h", "Apply to 10 jobs – 1.5h", "Cold outreach: 5 people – 1h"] },
      { day: "Wed", items: ["Rapid revision: CS fundamentals – 2h", "Mock interview: all rounds back to back – 2.5h", "Apply to 8 jobs – 1h"] },
      { day: "Thu", items: ["Rapid revision: DSA patterns review – 2h", "Go through all project answers one last time – 1.5h", "Apply to 10 jobs – 1h", "Follow up on all pending applications – 1h"] },
      { day: "Fri", items: ["Final mock interview – 2h", "Write down your top 5 strengths as a developer – 30m", "Apply to 10 jobs – 1.5h", "Cold outreach: 10 people – 1h", "Celebrate the 90 days. Seriously. – 30m"] },
      { day: "Sat", items: ["Apply to 20 jobs – 3h", "Reach out to everyone who showed interest – 1.5h", "Final weekly review + plan Week 13+ – 1h"] },
      { day: "Sun", items: ["Reassess. You are not the same developer you were 90 days ago."] },
    ]
  },
];

const JS_CHECKLIST = [
  "Execution context and call stack", "var/let/const differences", "Hoisting (variables and functions)",
  "Scope: global, function, block, lexical", "Closures (counter, memoize, private vars)",
  "this keyword: 4 binding rules", "Prototypes and prototype chain",
  "Object.create vs new keyword", "Callbacks and callback hell",
  "Promises: creation, chaining, error handling", "Promise.all, Promise.race, Promise.allSettled",
  "async/await with error handling", "Event loop: macro vs micro tasks",
  "DOM manipulation from memory", "Event bubbling and capturing",
  "Array methods: map, filter, reduce, find, every, some, flat",
  "Destructuring, spread, rest operators", "Optional chaining (?.) and nullish coalescing (??)",
  "ES6 modules (import/export)", "Fetch API + async/await pattern",
  "Debounce and throttle implementation", "Deep clone vs shallow clone",
  "WeakMap and WeakRef basics", "Generator functions basics",
];

const REACT_CHECKLIST = [
  "What is Virtual DOM and reconciliation?", "Why React (vs vanilla JS)?",
  "useState: all edge cases and batching", "useEffect: dependencies, cleanup, infinite loops",
  "useContext: global state without redux", "useReducer: complex state logic",
  "useMemo: memoizing values", "useCallback: memoizing functions",
  "useRef: DOM refs and storing values", "Custom hooks (build one from scratch)",
  "Controlled vs uncontrolled components", "React.memo and when to use it",
  "Key prop and why it matters", "React Router: setup, routes, params, programmatic navigation",
  "Lazy loading with React.lazy + Suspense", "Error boundaries",
  "Code splitting strategies", "Props drilling and solutions",
  "State lifting pattern", "React with TypeScript basics (at least read about it)",
];

const DSA_CHECKLIST = [
  "Arrays: traversal, two pointers, prefix sum",
  "Sliding window: fixed and variable size",
  "HashMap/HashSet patterns",
  "String manipulation: reversal, palindrome, anagram",
  "Binary Search: standard + on rotated array",
  "Linked List: traversal, reversal, cycle detection",
  "Stack: push/pop, balanced parentheses",
  "Queue: enqueue/dequeue, BFS intro",
  "Basic recursion: factorial, fibonacci, subsets",
  "Solved 50+ LeetCode Easy problems",
  "Attempted 10+ LeetCode Medium problems",
  "Can explain time and space complexity for each pattern",
];

const MISTAKES = [
  { title: "Studying without applying", desc: "You can master JavaScript perfectly and still get zero interviews if you don't apply. Applications come first. No exceptions." },
  { title: "Preparing for interviews you haven't booked yet", desc: "Apply aggressively. The interview date forces you to prepare. Without a deadline, you'll prepare forever." },
  { title: "One-day revision sprints", desc: "You know you do this. It doesn't work. Daily 1-hour revision beats 8-hour cramming every time." },
  { title: "Not being able to explain your own projects", desc: "If you can't confidently demo and explain HyrStack in 5 minutes, interviewers will not believe you built it." },
  { title: "Avoiding DSA completely", desc: "Even for frontend roles, Easy DSA questions appear. Skipping DSA entirely closes doors. You only need Easy + a few Mediums." },
  { title: "Sending generic cold messages", desc: "Nobody replies to 'Hi, I am a fresher seeking opportunities.' Research the company. Be specific. Make it about them." },
  { title: "Not following up", desc: "70% of opportunities die because nobody followed up. Send a polite follow-up 5–7 days after applying or messaging." },
  { title: "Waiting for perfect before applying", desc: "Apply now. Apply with the resume you have. Fix it along the way. There is no perfect time." },
  { title: "GitHub with empty or broken projects", desc: "Recruiters check GitHub. If your repo has no README, no demo link, and broken code, it actively hurts you." },
  { title: "Being inconsistent for more than 3 consecutive days", desc: "Three days of inactivity is the tipping point. It becomes a week, then a month. Build in non-negotiable minimums." },
];

const DAILY_TEMPLATE = [
  { time: "8:00–9:30 AM", task: "JavaScript or React study (primary topic of the week)", type: "study" },
  { time: "9:30–10:00 AM", task: "Short break. Walk. No phone.", type: "break" },
  { time: "10:00–11:30 AM", task: "LeetCode (1–2 problems max). No peeking at solution for 20 min.", type: "dsa" },
  { time: "11:30 AM–12:30 PM", task: "Job applications: 5 minimum (LinkedIn/Wellfound/Naukri/Internshala)", type: "jobs" },
  { time: "12:30–2:00 PM", task: "Lunch + rest", type: "break" },
  { time: "2:00–3:30 PM", task: "Deep work: project practice OR CS fundamentals OR cold outreach", type: "study" },
  { time: "3:30–3:45 PM", task: "Break", type: "break" },
  { time: "3:45–5:00 PM", task: "Revision of yesterday's topic (out loud or write from memory)", type: "study" },
  { time: "5:00–6:00 PM", task: "Build something small OR extend a project feature", type: "build" },
  { time: "6:00–6:30 PM", task: "Cold messages OR LinkedIn engagement (comment on 3 posts)", type: "jobs" },
  { time: "6:30–7:00 PM", task: "Daily tracker update + plan tomorrow", type: "review" },
];

const WEEKLY_REVIEW = [
  "How many jobs did I apply to this week? (Target: 35+)",
  "How many cold messages did I send? (Target: 5+)",
  "Did I complete every planned LeetCode problem?",
  "Can I explain this week's JS/React topic without notes right now?",
  "What was the hardest concept? Did I fully understand it or just skim?",
  "What did I skip? Why? What is my plan to catch up?",
  "Did I work on my projects or GitHub this week?",
  "Is my resume up to date? Are my GitHub READMEs good?",
  "Did I do at least one mock interview or recorded explanation?",
  "Am I ahead, on track, or behind? What changes for next week?",
];

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────

const phaseColor = (p) => p === 1 ? accent : p === 2 ? blue : yellow;

function Tag({ label, color }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase",
      padding: "2px 8px", borderRadius: 4, background: color + "22", color: color, border: `1px solid ${color}44`
    }}>{label}</span>
  );
}

function Section({ id, title, children, accent: ac = accent }) {
  return (
    <section id={id} style={{ marginBottom: 56 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div style={{ width: 4, height: 28, background: ac, borderRadius: 2, flexShrink: 0 }} />
        <h2 style={{ fontSize: 20, fontWeight: 800, color: textPrimary, letterSpacing: -0.5, margin: 0 }}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function PhaseCard({ phase }) {
  const c = phaseColor(phase.id);
  return (
    <div style={{
      background: bg2, border: `1px solid ${c}33`, borderRadius: 12, padding: "20px 24px",
      borderLeft: `4px solid ${c}`, flex: "1 1 240px", minWidth: 0
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <Tag label={phase.label} color={c} />
        <Tag label={`Weeks ${phase.weeks}`} color={c} />
      </div>
      <div style={{ fontSize: 16, fontWeight: 800, color: textPrimary, marginBottom: 6 }}>{phase.title}</div>
      <div style={{ fontSize: 13, color: textMuted, lineHeight: 1.6 }}>{phase.desc}</div>
    </div>
  );
}

function WeekCard({ week, expanded, onToggle }) {
  const c = phaseColor(week.phase);
  return (
    <div style={{ background: bg1, border: `1px solid ${bg3}`, borderRadius: 12, overflow: "hidden", marginBottom: 10 }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%", background: "none", border: "none", cursor: "pointer",
          padding: "16px 20px", display: "flex", alignItems: "center", gap: 12,
          textAlign: "left"
        }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: 8, background: c + "22", border: `1px solid ${c}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 800, color: c, flexShrink: 0
        }}>W{week.week}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: textPrimary }}>{week.title}</div>
          <div style={{ fontSize: 12, color: textMuted, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            🎯 {week.milestone}
          </div>
        </div>
        <div style={{ fontSize: 18, color: textMuted, flexShrink: 0 }}>{expanded ? "▲" : "▼"}</div>
      </button>

      {expanded && (
        <div style={{ padding: "0 20px 20px" }}>
          <div style={{ background: c + "11", border: `1px solid ${c}22`, borderRadius: 8, padding: "10px 14px", marginBottom: 16 }}>
            <span style={{ fontSize: 11, color: c, fontWeight: 700, letterSpacing: 1 }}>WEEK MILESTONE — </span>
            <span style={{ fontSize: 13, color: textPrimary }}>{week.milestone}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {week.tasks.map(({ day, items }) => (
              <div key={day}>
                <div style={{ fontSize: 12, fontWeight: 700, color: c, letterSpacing: 1, marginBottom: 8, textTransform: "uppercase" }}>{day}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {items.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: bg3, border: `1px solid ${textMuted}`, marginTop: 5, flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: textPrimary, lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Checklist({ items, storageKey }) {
  const [checked, setChecked] = useState({});
  const toggle = (i) => setChecked(p => ({ ...p, [i]: !p[i] }));
  const done = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((done / items.length) * 100);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1, height: 6, background: bg3, borderRadius: 3, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: accent, borderRadius: 3, transition: "width 0.3s" }} />
        </div>
        <span style={{ fontSize: 12, color: textMuted, whiteSpace: "nowrap" }}>{done}/{items.length} ({pct}%)</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            style={{
              background: checked[i] ? accent + "11" : bg2,
              border: `1px solid ${checked[i] ? accent + "44" : bg3}`,
              borderRadius: 8, padding: "10px 14px",
              display: "flex", gap: 12, alignItems: "flex-start",
              cursor: "pointer", textAlign: "left", transition: "all 0.2s"
            }}
          >
            <div style={{
              width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1,
              background: checked[i] ? accent : "transparent",
              border: `2px solid ${checked[i] ? accent : bg3}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, color: bg0, fontWeight: 900
            }}>{checked[i] ? "✓" : ""}</div>
            <span style={{ fontSize: 13, color: checked[i] ? textMuted : textPrimary, textDecoration: checked[i] ? "line-through" : "none", lineHeight: 1.5 }}>{item}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function MistakeCard({ m, i }) {
  const colors = [red, yellow, accent, blue, "#ff6b9d", "#c084fc", red, yellow, accent, blue];
  const c = colors[i % colors.length];
  return (
    <div style={{
      background: bg2, border: `1px solid ${c}22`, borderRadius: 10, padding: "16px 20px",
      borderLeft: `3px solid ${c}`
    }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <div style={{
          width: 28, height: 28, borderRadius: 6, background: c + "22", flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: c
        }}>{i + 1}</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: textPrimary, marginBottom: 4 }}>{m.title}</div>
          <div style={{ fontSize: 13, color: textMuted, lineHeight: 1.6 }}>{m.desc}</div>
        </div>
      </div>
    </div>
  );
}

function JobTracker() {
  const [apps, setApps] = useState([
    { company: "Example Startup", role: "Frontend Dev", platform: "Wellfound", date: "2026-06-01", status: "Applied" },
  ]);
  const [form, setForm] = useState({ company: "", role: "", platform: "LinkedIn", date: "", status: "Applied" });
  const statuses = ["Applied", "Screening", "Interview", "Rejected", "Offer"];
  const platforms = ["LinkedIn", "Wellfound", "Naukri", "Internshala", "Direct", "Referral", "Other"];
  const statusColors = { Applied: blue, Screening: yellow, Interview: accent, Rejected: red, Offer: "#00ff87" };

  const add = () => {
    if (!form.company || !form.role) return;
    setApps(p => [...p, { ...form, date: form.date || new Date().toISOString().slice(0, 10) }]);
    setForm(p => ({ ...p, company: "", role: "", date: "" }));
  };

  const statusCount = statuses.reduce((acc, s) => ({ ...acc, [s]: apps.filter(a => a.status === s).length }), {});

  return (
    <div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        {statuses.map(s => (
          <div key={s} style={{ background: bg2, border: `1px solid ${statusColors[s]}33`, borderRadius: 8, padding: "8px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: statusColors[s] }}>{statusCount[s]}</div>
            <div style={{ fontSize: 11, color: textMuted, marginTop: 2 }}>{s}</div>
          </div>
        ))}
        <div style={{ background: bg2, border: `1px solid ${bg3}`, borderRadius: 8, padding: "8px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: textPrimary }}>{apps.length}</div>
          <div style={{ fontSize: 11, color: textMuted, marginTop: 2 }}>Total</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {["company", "role"].map(f => (
          <input key={f} placeholder={f === "company" ? "Company name" : "Role"} value={form[f]}
            onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
            style={{ flex: "1 1 140px", background: bg2, border: `1px solid ${bg3}`, borderRadius: 8, padding: "10px 12px", color: textPrimary, fontSize: 13, outline: "none" }}
          />
        ))}
        <select value={form.platform} onChange={e => setForm(p => ({ ...p, platform: e.target.value }))}
          style={{ flex: "1 1 120px", background: bg2, border: `1px solid ${bg3}`, borderRadius: 8, padding: "10px 12px", color: textPrimary, fontSize: 13 }}>
          {platforms.map(p => <option key={p}>{p}</option>)}
        </select>
        <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
          style={{ flex: "1 1 120px", background: bg2, border: `1px solid ${bg3}`, borderRadius: 8, padding: "10px 12px", color: textPrimary, fontSize: 13 }}>
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
          style={{ flex: "1 1 140px", background: bg2, border: `1px solid ${bg3}`, borderRadius: 8, padding: "10px 12px", color: textPrimary, fontSize: 13 }}
        />
        <button onClick={add} style={{ background: accent, color: bg0, fontWeight: 800, fontSize: 13, padding: "10px 20px", borderRadius: 8, border: "none", cursor: "pointer" }}>+ Add</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {apps.map((a, i) => (
          <div key={i} style={{ background: bg2, border: `1px solid ${bg3}`, borderRadius: 8, padding: "12px 16px", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: textPrimary }}>{a.company}</div>
              <div style={{ fontSize: 12, color: textMuted }}>{a.role} · {a.platform} · {a.date}</div>
            </div>
            <Tag label={a.status} color={statusColors[a.status] || textMuted} />
            <button onClick={() => setApps(p => p.filter((_, j) => j !== i))}
              style={{ background: "none", border: "none", color: textMuted, cursor: "pointer", fontSize: 16, padding: 4 }}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function HabitTracker() {
  const habits = ["5+ job applications", "LeetCode (1+ problem)", "JS/React study (90+ min)", "Cold message / outreach", "Revision (30+ min)", "No 3-day gap streak"];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const [checked, setChecked] = useState({});
  const toggle = (h, d) => {
    const key = `${h}-${d}`;
    setChecked(p => ({ ...p, [key]: !p[key] }));
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: "8px 12px", color: textMuted, fontWeight: 600, fontSize: 12, width: "45%" }}>Habit</th>
            {days.map((d, i) => <th key={i} style={{ textAlign: "center", padding: "8px 8px", color: textMuted, fontWeight: 600, fontSize: 12 }}>{d}</th>)}
            <th style={{ textAlign: "center", padding: "8px 8px", color: textMuted, fontWeight: 600, fontSize: 12 }}>%</th>
          </tr>
        </thead>
        <tbody>
          {habits.map((h, hi) => {
            const total = days.reduce((acc, _, di) => acc + (checked[`${hi}-${di}`] ? 1 : 0), 0);
            const pct = Math.round((total / 7) * 100);
            return (
              <tr key={hi} style={{ borderTop: `1px solid ${bg3}` }}>
                <td style={{ padding: "10px 12px", color: textPrimary, lineHeight: 1.4 }}>{h}</td>
                {days.map((_, di) => (
                  <td key={di} style={{ textAlign: "center", padding: "10px 8px" }}>
                    <button onClick={() => toggle(hi, di)} style={{
                      width: 24, height: 24, borderRadius: 6, border: `2px solid ${checked[`${hi}-${di}`] ? accent : bg3}`,
                      background: checked[`${hi}-${di}`] ? accent : "transparent", cursor: "pointer",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, color: bg0, fontWeight: 900
                    }}>{checked[`${hi}-${di}`] ? "✓" : ""}</button>
                  </td>
                ))}
                <td style={{ textAlign: "center", padding: "10px 8px" }}>
                  <span style={{ color: pct >= 80 ? accent : pct >= 50 ? yellow : red, fontWeight: 700, fontSize: 12 }}>{pct}%</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "roadmap", label: "12-Week Roadmap" },
  { id: "daily", label: "Daily Template" },
  { id: "js", label: "JS Checklist" },
  { id: "react", label: "React Checklist" },
  { id: "dsa", label: "DSA Checklist" },
  { id: "jobs", label: "Job Tracker" },
  { id: "habits", label: "Habit Tracker" },
  { id: "weekly", label: "Weekly Review" },
  { id: "mistakes", label: "Top Mistakes" },
];

export default function App() {
  const [tab, setTab] = useState("overview");
  const [expanded, setExpanded] = useState(null);

  return (
    <div style={{ background: bg0, minHeight: "100vh", fontFamily: "'DM Mono', 'Fira Code', 'Courier New', monospace", color: textPrimary }}>
      {/* Header */}
      <div style={{ background: bg1, borderBottom: `1px solid ${bg3}`, padding: "20px 24px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: accent, boxShadow: `0 0 12px ${accent}` }} />
            <h1 style={{ fontSize: 16, fontWeight: 800, color: textPrimary, margin: 0, letterSpacing: 0.5 }}>
              90-DAY FRONTEND DEVELOPER PLAN
            </h1>
            <div style={{ marginLeft: "auto" }}>
              <Tag label="Gautam · 2026 Batch" color={accent} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                background: tab === t.id ? accent : bg2,
                color: tab === t.id ? bg0 : textMuted,
                border: `1px solid ${tab === t.id ? accent : bg3}`,
                borderRadius: 6, padding: "5px 12px", fontSize: 11, fontWeight: 700,
                cursor: "pointer", letterSpacing: 0.5, whiteSpace: "nowrap"
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: textPrimary, lineHeight: 1.2, marginBottom: 8 }}>
                Stop planning.<br />
                <span style={{ color: accent }}>Start executing.</span>
              </div>
              <div style={{ fontSize: 14, color: textMuted, lineHeight: 1.8, maxWidth: 600 }}>
                This is your 90-day transformation system. Not a motivational PDF. An execution framework. Built around the fact that you are inconsistent, you procrastinate, and you study one day before interviews. The plan accounts for all of that.
              </div>
            </div>

            <div style={{ background: red + "11", border: `1px solid ${red}33`, borderRadius: 12, padding: "16px 20px", marginBottom: 32 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: red, marginBottom: 8 }}>⚠ BRUTAL REALITY CHECK</div>
              <div style={{ fontSize: 13, color: textPrimary, lineHeight: 1.8 }}>
                You have internship experience, two shipped projects, and event management credentials. That is more than most freshers. But none of it matters if you cannot explain your projects clearly, cannot solve an Easy LeetCode problem, and are not actively applying. The market does not care about your potential. It cares about what you can demonstrate right now. This plan closes that gap.
              </div>
            </div>

            <Section title="The 3 Phases">
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {PHASES.map(p => <PhaseCard key={p.id} phase={p} />)}
              </div>
            </Section>

            <Section title="Non-Negotiable Daily Minimums">
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  ["5 job applications every single day", accent, "Even on bad days. Even on revision days. 5 minimum."],
                  ["1 LeetCode problem", blue, "Easy. Medium eventually. But every day. No exceptions."],
                  ["90 minutes of JS/React/CS study", yellow, "This is less than 2 hours. You have no excuse."],
                  ["Never go 3 days without working", red, "3 days becomes a week. Build the minimum, not the maximum."],
                ].map(([title, c, desc]) => (
                  <div key={title} style={{ background: bg2, border: `1px solid ${bg3}`, borderLeft: `3px solid ${c}`, borderRadius: 10, padding: "14px 18px" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: textPrimary, marginBottom: 4 }}>{title}</div>
                    <div style={{ fontSize: 12, color: textMuted }}>{desc}</div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="90-Day Targets">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
                {[
                  ["150+", "Jobs Applied", accent],
                  ["50+", "Cold Messages", blue],
                  ["50+", "LeetCode Solved", yellow],
                  ["5+", "Mock Interviews", accent],
                  ["2+", "New Projects/Features", blue],
                  ["1+", "Offer / Strong Pipeline", yellow],
                ].map(([num, label, c]) => (
                  <div key={label} style={{ background: bg2, border: `1px solid ${bg3}`, borderRadius: 10, padding: "16px", textAlign: "center" }}>
                    <div style={{ fontSize: 26, fontWeight: 900, color: c }}>{num}</div>
                    <div style={{ fontSize: 12, color: textMuted, marginTop: 4 }}>{label}</div>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        )}

        {/* ROADMAP */}
        {tab === "roadmap" && (
          <div>
            <div style={{ marginBottom: 24, fontSize: 14, color: textMuted, lineHeight: 1.8 }}>
              Click any week to expand the daily breakdown. Each day has time estimates. Total daily commitment: 6–8 hours.
            </div>
            {[1, 2, 3].map(ph => (
              <div key={ph} style={{ marginBottom: 32 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <Tag label={`Phase ${ph}`} color={phaseColor(ph)} />
                  <span style={{ fontSize: 16, fontWeight: 800, color: textPrimary }}>{PHASES[ph - 1].title}</span>
                  <span style={{ fontSize: 12, color: textMuted }}>Weeks {PHASES[ph - 1].weeks}</span>
                </div>
                {WEEKS.filter(w => w.phase === ph).map(w => (
                  <WeekCard key={w.week} week={w} expanded={expanded === w.week} onToggle={() => setExpanded(expanded === w.week ? null : w.week)} />
                ))}
              </div>
            ))}
          </div>
        )}

        {/* DAILY TEMPLATE */}
        {tab === "daily" && (
          <div>
            <div style={{ marginBottom: 20, fontSize: 14, color: textMuted, lineHeight: 1.8 }}>
              This is your default day. Adjust times to your schedule, but keep the order and the minimums.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {DAILY_TEMPLATE.map((item, i) => {
                const typeColors = { study: accent, dsa: blue, jobs: yellow, break: bg3, build: "#c084fc", review: textMuted };
                const c = typeColors[item.type] || textMuted;
                return (
                  <div key={i} style={{ background: bg2, border: `1px solid ${bg3}`, borderRadius: 10, padding: "14px 18px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: c, minWidth: 110, flexShrink: 0 }}>{item.time}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: textPrimary, lineHeight: 1.5 }}>{item.task}</div>
                    </div>
                    <Tag label={item.type} color={c} />
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 24, background: yellow + "11", border: `1px solid ${yellow}33`, borderRadius: 10, padding: "14px 18px" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: yellow, marginBottom: 6 }}>⚡ Low Motivation Protocol</div>
              <div style={{ fontSize: 13, color: textPrimary, lineHeight: 1.8 }}>
                On days when you don't want to do anything: apply to 5 jobs (non-negotiable), solve 1 Easy LeetCode, revise notes for 30 min. That's 2 hours. Done. Even terrible days advance the plan.
              </div>
            </div>
          </div>
        )}

        {/* CHECKLISTS */}
        {tab === "js" && (
          <Section title="JavaScript Interview Readiness Checklist">
            <Checklist items={JS_CHECKLIST} storageKey="js" />
          </Section>
        )}
        {tab === "react" && (
          <Section title="React Interview Readiness Checklist" accent={blue}>
            <Checklist items={REACT_CHECKLIST} storageKey="react" />
          </Section>
        )}
        {tab === "dsa" && (
          <Section title="DSA Readiness Checklist" accent={yellow}>
            <Checklist items={DSA_CHECKLIST} storageKey="dsa" />
          </Section>
        )}

        {/* JOB TRACKER */}
        {tab === "jobs" && (
          <Section title="Job Application Tracker">
            <JobTracker />
          </Section>
        )}

        {/* HABITS */}
        {tab === "habits" && (
          <Section title="Weekly Habit Tracker">
            <div style={{ marginBottom: 16, fontSize: 13, color: textMuted }}>Track your current week. Reset every Monday.</div>
            <HabitTracker />
            <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[["≥80%", "On track", accent], ["50–79%", "Behind", yellow], ["<50%", "Critical", red]].map(([range, label, c]) => (
                <div key={range} style={{ background: bg2, border: `1px solid ${c}33`, borderRadius: 8, padding: "8px 14px", fontSize: 12, color: c }}>
                  <strong>{range}</strong> <span style={{ color: textMuted }}>= {label}</span>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* WEEKLY REVIEW */}
        {tab === "weekly" && (
          <Section title="Weekly Review Template">
            <div style={{ marginBottom: 16, fontSize: 13, color: textMuted }}>Run through this every Saturday. Honest answers only. No rationalizing.</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {WEEKLY_REVIEW.map((q, i) => (
                <div key={i} style={{ background: bg2, border: `1px solid ${bg3}`, borderRadius: 10, padding: "14px 18px" }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: accent, flexShrink: 0, marginTop: 1 }}>Q{i + 1}</span>
                    <span style={{ fontSize: 13, color: textPrimary, lineHeight: 1.6 }}>{q}</span>
                  </div>
                  <textarea placeholder="Your answer..." style={{
                    width: "100%", marginTop: 10, background: bg3, border: "none", borderRadius: 6,
                    padding: "8px 12px", color: textPrimary, fontSize: 12, resize: "vertical", minHeight: 48,
                    fontFamily: "inherit", outline: "none", boxSizing: "border-box"
                  }} />
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* MISTAKES */}
        {tab === "mistakes" && (
          <Section title="Top Mistakes That Will Kill Your Job Search">
            <div style={{ marginBottom: 16, fontSize: 13, color: textMuted }}>These are not hypothetical. These are the exact patterns that keep prepared candidates unemployed for months.</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {MISTAKES.map((m, i) => <MistakeCard key={i} m={m} i={i} />)}
            </div>
          </Section>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: `1px solid ${bg3}`, padding: "16px 24px", textAlign: "center" }}>
        <span style={{ fontSize: 11, color: bg3 }}>90-DAY PLAN · GAUTAM · CLASS OF 2026</span>
      </div>
    </div>
  );
}
