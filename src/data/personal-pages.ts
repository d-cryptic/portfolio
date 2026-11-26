export const oofPageData = {
  intro:
    "A non-work snapshot: hobbies, personal interests, travel plans, and current media.",
  favoriteGallery: [
    {
      src: "https://photos.google.com/album/AF1QipODTilPk6mFgirw-RbpGcouyEDjwzQtZwpVlc7m/photo/AF1QipMyCaxSSpwN5aC_U747Kpch8ds9Fr6A9H5C_2Ht",
      alt: "Favorite gallery image 1",
      width: 1200,
      height: 1200,
    },
    {
      src: "https://photos.fife.usercontent.google.com/pw/AP1GczMRbqhzi7Xog1ZSVjs4XqUkUxGKHvxMDbyhqHf8xCi7PKEs-FkywhE_Bw=w618-h348-no?authuser=0",
      alt: "Favorite gallery image 2",
      width: 618,
      height: 348,
    },
    {
      src: "https://photos.fife.usercontent.google.com/pw/AP1GczPUSTGKsvFzLDMgGEvZ1b5t92HcZFWEyqVbA4W4nneT6kjDK29psvORTQ=w1757-h989-s-no-gm?authuser=0",
      alt: "Favorite gallery image 3",
      width: 1757,
      height: 989,
    },
  ],
  nonWorkUpdates: [
    "Hobbies: manga, systems tinkering, and setup refinement.",
    "Family: making space for consistent quality time and slower weekends.",
    "Side interests: productivity workflows and storytelling through personal writing.",
  ],
  travel: [
    "Planning short trips around conferences and meetups.",
    "Exploring local events that combine technology and community.",
  ],
  readingWatchingListening: [
    "Reading: systems engineering notes, postmortems, and long-form essays.",
    "Watching: engineering talks and practical architecture deep-dives.",
    "Listening: podcasts on systems, startups, and focused execution.",
  ],
};

export const winsPageData = {
  intro:
    "Recent talks on cutting infrastructure cost with Go, Kafka, ClickHouse, and Kubernetes.",
  talks: [
    {
      eyebrow: "WeAreDevelopers India 2026",
      title:
        "From TypeScript to Go: How We Cut Infra Cost 26x Without Rewriting Everything",
      description:
        "How we moved the hot paths of a real-time event platform from TypeScript to Go without stopping product work or rewriting everything. Covers the old and new architecture (Go gateway, Kafka, Go consumers, a ClickHouse redesign, Redis to Dragonfly to Kvrocks), the migration playbook (one service at a time, mirrored traffic, parity checks, blue-green), what broke, and where AI agents helped and where they got it wrong.",
      event: "WeAreDevelopers India 2026 · Stage 2",
      date: "Wednesday, Nov 25, 2026",
      time: "2:50 PM IST",
      location: "Bengaluru",
      speakers: "Barun Debnath",
      photo: {
        src: "/images/talks/wearedevelopers-india-2026-stage.jpg",
        alt: "Barun Debnath standing on stage in front of the WeAreDevelopers Conference India screen",
        width: 1200,
        height: 900,
      },
      links: [
        {
          label: "Watch on YouTube",
          href: "https://www.youtube.com/watch?v=ZoybmTuPiJg",
          external: true,
        },
        {
          label: "View slides",
          href: "/talk/wearedevelopers/ts-to-go.html",
          external: false,
        },
      ],
    },
    {
      eyebrow: "ClickHouse Bangalore User Group",
      title:
        "25x Cheaper Infrastructure, 8x Cheaper Pricing: Real-Time Attribution With ClickHouse as the Backbone",
      description:
        "Real-time attribution systems are analytical workloads: high-volume event ingestion, time-window queries, and heavy aggregations. This session covers how we rebuilt Linkrunner's attribution system from PostgreSQL to ClickHouse, reduced infrastructure cost by roughly 25x, and unlocked pricing around 8x cheaper than competitors.",
      event:
        "Agentic AI Meets Real-Time Data: Building the Intelligence Layer of Tomorrow",
      date: "Saturday, Apr 18, 2026",
      time: "10:00 AM - 2:00 PM IST",
      location: "AWFIS Residency Square, Bengaluru",
      speakers:
        "Darshil Rathod, Co-founder & CTO @ Linkrunner, and Barun Debnath, Founding Engineer @ Linkrunner",
      links: [
        {
          label: "View Meetup event",
          href: "https://www.meetup.com/clickhouse-bangalore-user-group/events/313739871/",
          external: true,
        },
      ],
    },
  ],
};

export const usesPageData = {
  intro:
    "The tools and setup I currently rely on for coding, writing, and operations.",
  hardware: [
    "MacBook setup for day-to-day development.",
    "Reliable external display for longer focused sessions.",
    "Comfort-first keyboard and mouse combination.",
  ],
  software: [
    "Neovim for editing and coding workflows.",
    "Ghostty terminal with tmux and zsh.",
    "Go, TypeScript, and Python toolchains.",
    "Terraform-based infrastructure workflows.",
  ],
  desk: [
    "Minimal desk layout optimized for long work blocks.",
    "Clean cable management to reduce distractions.",
    "Simple lighting setup for day and night focus.",
  ],
  misc: [
    "Note-taking and planning system for weekly execution.",
    "Automation scripts for repetitive development tasks.",
    "Small productivity tools that reduce context switching.",
  ],
};
