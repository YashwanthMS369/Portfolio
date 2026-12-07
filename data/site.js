/*
 * All the text on the site lives in this file.
 * Edit the values below, save, and upload. You never need to touch index.html,
 * the CSS or the JavaScript to change content.
 *
 * Your photo and resume are in the /profile folder:
 *   profile/photo.jpg   (photo.png or photo.webp also work)
 *   profile/resume.pdf
 * Replace those files with new ones under the same names and the site picks them up.
 */
window.SITE = {
  name: "Yashwanth M S",
  role: "M.Tech Computer Science, IISc Bangalore",
  location: "Bangalore, India",
  email: "yashwanth.ms.369@gmail.com",
  links: {
    github: "https://github.com/YashwanthMS369",
    linkedin: "https://www.linkedin.com/in/yash-ms",
  },

  // Files in /profile. Leave as they are unless you rename the files.
  photo: ["profile/photo.jpg", "profile/photo.png", "profile/photo.webp"],
  resume: "profile/resume.pdf",

  // One or two sentences shown under your name.
  intro:
    "Systems software engineer interested in computer architecture, GPU computing and systems security. M.Tech student at the Indian Institute of Science, with four years of industry experience before that.",

  // Short facts shown in the top section.
  highlights: [
    { value: "AIR 85", label: "GATE 2026, Computer Science" },
    { value: "4+ years", label: "Industry experience" },
    { value: "IISc", label: "M.Tech CS, since Aug 2026" },
  ],

  about: [
    "I build systems software and measure it carefully. At IISc I work on memory isolation for LLM inference servers, GPU kernel optimization, CPU co-scheduling and cache replacement.",
    "Before that I spent four years in industry, first testing AR/VR hardware and applications, then designing and building interfaces for Unity-based AR, VR and PC applications and integrating them with backend services.",
  ],

  // Main projects. Add, remove or reorder entries freely.
  projects: [
    {
      title: "mpk-kv-guard: Hardware Memory Isolation for Multi-User LLM Inference",
      context: "Course project, Computer Systems Security (E0-256), IISc",
      date: "Fall 2026",
      image: "assets/images/projects/mpk-architecture.webp",
      imageAlt:
        "Architecture: one server process with a trusted dispatcher and monitor, one protection-key domain per user, and a shared read-only key for the model weights.",
      summary:
        "A llama.cpp server keeps every user's conversation state (the KV cache) in one process next to the shared model weights, so one memory bug lets any user read another's chat. This system gives each user their own Intel MPK protection key, so the CPU itself blocks cross-user access.",
      metrics: [
        { value: "5 / 5", label: "injected memory-safety attacks blocked" },
        { value: "74 ns", label: "per user switch, 147× cheaper than mprotect" },
        { value: "0.2%", label: "decode slowdown on Qwen2.5-0.5B" },
      ],
      points: [
        "Designed and built a trusted monitor in about 2,000 lines of C and x86-64 assembly, extending ERIM's single trusted/untrusted boundary to many mutually distrusting users.",
        "Implemented ERIM-style call gates that switch and verify PKRU on every request, a per-user malloc that tags all of llama.cpp's allocations, and a binary inspector that rejects unchecked WRPKRU instructions.",
        "Injected five LAVA-style bugs (including a Heartbleed-style over-read); all five leaked or corrupted data without isolation and were blocked by the CPU with MPK, while other users kept being served.",
        "Closed kernel bypasses that MPK cannot see (process_vm_readv, /proc/self/mem, pkey_mprotect) with a seccomp-BPF filter.",
      ],
      tags: ["C", "x86-64 assembly", "C++", "Python", "llama.cpp", "Intel MPK", "seccomp-BPF", "Linux"],
      links: [],
    },
    {
      title: "Grouped GEMM Optimization on GPU",
      context: "High Performance Computer Architecture (E0-243), IISc",
      date: "Nov 2026",
      summary:
        "Optimized a grouped matrix multiply with fused bias and ReLU on an NVIDIA RTX 2080 Ti through five CUDA versions, each targeting the bottleneck the profiler showed in the previous one.",
      metrics: [
        { value: "27.4×", label: "speedup over the baseline" },
        { value: "100%", label: "global store efficiency, up from 12.5%" },
        { value: "204 → 1", label: "kernel launches on the 256-group case" },
      ],
      points: [
        "Coalesced memory access, shared-memory tiling, register tiling, a fused epilogue and a single launch over a 3-D grid for all groups.",
        "Explained each step with Nsight Compute and Nsight Systems counters, including why shared-memory tiling gained little (L1 already served 77% of loads).",
        "Verified every version against a CPU reference on 22 standard and 27 stress cases.",
      ],
      tags: ["CUDA C++", "Nsight Compute", "Nsight Systems"],
      links: [],
    },
    {
      title: "SMT Co-Scheduling with Hardware Performance Counters",
      context: "High Performance Computer Architecture (E0-243), IISc",
      date: "Oct 2026",
      summary:
        "Paired 10 unknown jobs onto SMT sibling threads so they slow each other down as little as possible, using perf counters to understand each job and measured pair results to choose the schedule.",
      metrics: [
        { value: "1.555", label: "schedule score out of 2.0" },
        { value: "45", label: "job pairs measured" },
        { value: "945", label: "possible schedules searched" },
      ],
      points: [
        "Classified jobs as memory-bound or compute-bound from IPC, cache MPKI and memory-stall cycles measured with perf.",
        "Wrote a C harness that pins two jobs to one core's hardware threads, starts them at a barrier and reads per-thread counters with perf_event_open.",
        "Showed that the usual rule of pairing memory-bound with compute-bound jobs was not optimal (best 1.503 vs 1.555).",
      ],
      tags: ["C", "pthreads", "Linux perf", "perf_event_open", "Python"],
      links: [],
    },
    {
      title: "Hawkeye Cache Replacement Policy in ChampSim",
      context: "High Performance Computer Architecture (E0-243), IISc",
      date: "Sep 2026",
      summary:
        "Implemented the Hawkeye last-level cache replacement policy (ISCA 2016) in the ChampSim simulator and evaluated it against LRU on SPEC CPU2006 traces.",
      points: [
        "Built OPTgen (Belady's optimal decisions on past accesses), a PC-indexed predictor and RRIP insertion and aging as standalone, unit-tested modules.",
        "Found and fixed integration bugs in predict/train ordering, per-set OPTgen state and writeback classification.",
      ],
      tags: ["C++", "ChampSim"],
      links: [{ label: "Code on GitHub", url: "https://github.com/YashwanthMS369/ChampSim-Hawkeye" }],
    },
  ],

  experience: [
    {
      role: "Software Development Engineer (Consultant)",
      company: "Kaaya Tech, Inc. (USA)",
      location: "Remote",
      period: "Sep 2024 – Sep 2025",
      points: [
        "Developed features for Unity-based AR/VR training applications in C#.",
        "Integrated user interfaces with backend services so user data, progress and results moved correctly between the application and the server.",
      ],
    },
    {
      role: "UI/UX Developer",
      company: "Kaaya Virtualization Tech Pvt Ltd (HoloWorld)",
      location: "Karnataka, India",
      period: "Aug 2022 – Aug 2024",
      points: [
        "Designed and built interfaces for Unity-based AR, VR and PC applications, from Figma layouts to in-engine UI.",
        "Connected UI to the backend in C# and built React frontends, including the company website and an analytics dashboard for Tamil Nadu Agricultural University.",
      ],
    },
    {
      role: "Software Development Engineer in Test",
      company: "Kaaya Virtualization Tech Pvt Ltd (HoloWorld)",
      location: "Karnataka, India",
      period: "Aug 2021 – Aug 2022",
      points: [
        "Tested the HoloSuit motion-capture suit sensor by sensor and flashed Raspberry Pi boards for new units.",
        "Tested AR/VR applications and web applications and reported reproducible bugs.",
      ],
    },
    {
      role: "Machine Learning Intern",
      company: "Tequed Labs",
      location: "Karnataka, India",
      period: "Jan 2019 – Mar 2019",
      points: ["Built face recognition and handwritten digit classification models with TensorFlow and OpenCV."],
    },
  ],

  // Apps from industry work, shown as a smaller gallery.
  industryProjects: [
    {
      title: "HoloWorld Website",
      description: "Company website built with React, Node.js and MongoDB.",
      image: "assets/images/projects/holoworld.webp",
      link: "https://drive.google.com/file/d/1sJ9dyuxW9FbWO3gpdKxTbZsC5o_V81o3/view?usp=sharing",
    },
    {
      title: "Tractor Hitching",
      description: "AR, VR and PC training application for TNAU, built in Unity.",
      image: "assets/images/projects/tractor-hitching.webp",
      link: "https://drive.google.com/file/d/13ZKeJIUjKNHE9EOmWyvDd4AUvoQwxExb/view?usp=sharing",
    },
    {
      title: "Cricket VR",
      description: "Virtual reality application built in Unity.",
      image: "assets/images/projects/cricket-vr.webp",
      link: "https://drive.google.com/file/d/1ShMOOc8diDJJBZsRhxeGrBJKjp4BoiNn/view?usp=sharing",
    },
    {
      title: "Agri Metaverse",
      description: "Dashboard tracking students' activity in TNAU's Unity applications.",
      image: "assets/images/projects/agri-metaverse.webp",
      link: "https://drive.google.com/file/d/16fzc3RWuA-E__O1iP89BGRN-ULv-uCnn/view?usp=sharing",
    },
  ],

  education: [
    {
      degree: "M.Tech, Computer Science",
      school: "Indian Institute of Science (IISc), Bangalore",
      period: "Aug 2026 – present",
      details:
        "Coursework: High Performance Computer Architecture, Computer Systems Security, Design and Analysis of Algorithms, Probability and Statistics",
    },
    {
      degree: "GATE 2026, Computer Science and IT",
      school: "All India Rank 85, score 899 / 1000",
      period: "2026",
    },
    {
      degree: "B.E., Computer Science and Engineering",
      school: "Vidya Vikas Institute of Engineering and Technology",
      period: "June 2021",
      details: "CGPA 8.1 / 10",
    },
  ],

  skills: [
    { group: "Languages", items: ["C", "C++", "CUDA", "x86-64 assembly", "Python", "C#", "JavaScript"] },
    {
      group: "Systems and tools",
      items: ["Linux", "Intel MPK", "seccomp-BPF", "perf", "Nsight Compute", "Nsight Systems", "ChampSim", "Git"],
    },
    { group: "Applications and web", items: ["Unity3D", "React", "Node.js", "Express", "MongoDB", "PostgreSQL", "Figma"] },
  ],

  contactNote: "Open to roles in systems software, computer architecture and security. The quickest way to reach me is email.",
};
