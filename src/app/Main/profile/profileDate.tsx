export const user = {
  name: "Arjun Mehra",
  username: "@arjunmehra",
  avatar:
    "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=300&q=90",
  banner:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=90",
  bio: "Productivity nerd | Building better habits | Love polls, data & meaningful conversations.",
  location: "Bangalore, India",
  joined: "May 2023",
  website: "arjunmehra.com",
  linkedin: "linkedin.com/in/arjunmehra",
};

export const profileStats = [
  { label: "Picks", value: "128" },
  { label: "Followers", value: "2.4K" },
  { label: "Following", value: "312" },
  { label: "Badges", value: "42" },
];

export const picks = [
  {
    category: "Workspace",
    title: "Which workspace do you prefer for maximum productivity?",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=500&q=80",
    votes: "1,245 votes",
    status: "Ends in 2 days",
    options: [
      { label: "Minimal and clean", percent: 65 },
      { label: "Cozy and warm", percent: 35 },
    ],
  },
  {
    category: "Technology",
    title: "Do you think AI will replace human jobs in the next 10 years?",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=500&q=80",
    votes: "2,410 votes",
    status: "Ends in 5 days",
    options: [
      { label: "Yes, significantly", percent: 68 },
      { label: "No, humans will adapt", percent: 32 },
    ],
  },
  {
    category: "Lifestyle",
    title: "What's your go-to playlist while working?",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=500&q=80",
    votes: "982 votes",
    status: "Ended",
    options: [
      { label: "Lo-fi Beats", percent: 62 },
      { label: "Deep Focus", percent: 38 },
    ],
  },
];

export const votedPicks = [
  {
    category: "Work-Life Balance",
    title: "What's your biggest challenge while working from home?",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=500&q=80",
    votes: "884 votes",
    status: "You voted: Distractions",
    options: [
      { label: "Distractions", percent: 54 },
      { label: "Communication", percent: 46 },
    ],
  },
  {
    category: "Health",
    title: "What's your go-to morning routine?",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80",
    votes: "730 votes",
    status: "You voted: Coffee",
    options: [
      { label: "Coffee", percent: 61 },
      { label: "Workout", percent: 39 },
    ],
  },
];

export const savedPicks = [
  {
    category: "Productivity",
    title: "Which productivity habit has the biggest impact on your day?",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=500&q=80",
    votes: "1,032 votes",
    status: "Saved yesterday",
    options: [
      { label: "Planning", percent: 57 },
      { label: "Deep work", percent: 43 },
    ],
  },
];

export const comments = [
  {
    text: "Great point! I think flexibility is the key here. Everyone's situation is different.",
    time: "2h ago",
    likes: 24,
    topic: "Work-Life Balance",
    question: "What's your biggest challenge while working from home?",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=600&auto=format&fit=crop",
  },
  {
    text: "AI will definitely change the landscape, but I don't think human creativity can ever be replaced.",
    time: "5h ago",
    likes: 63,
    topic: "Technology",
    question: "Do you think AI will replace human jobs in the next 10 years?",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600&auto=format&fit=crop",
  },
  {
    text: "Productivity tools help, but consistency is what delivers real results.",
    time: "1d ago",
    likes: 18,
    topic: "Productivity",
    question: "Which productivity habit has the biggest impact on your day?",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=600&auto=format&fit=crop",
  },
  {
    text: "Totally agree! Starting small and staying consistent works wonders.",
    time: "2d ago",
    likes: 31,
    topic: "Health",
    question: "What's your go-to morning routine?",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop",
  },
];

export const activity = [
  { text: "voted on a poll", time: "2h ago" },
  { text: "commented on Technology poll", time: "5h ago" },
  { text: "saved a productivity pick", time: "1d ago" },
  { text: "created a new workspace poll", time: "2d ago" },
];

export const sidebarStats = [
  { label: "Polls Created", value: "42", type: "polls" },
  { label: "Total Votes", value: "1.2K", type: "votes" },
  { label: "Comments", value: "312", type: "comments" },
  { label: "Topics Followed", value: "28", type: "topics" },
];

export const topTopics = [
  { name: "Productivity", count: "24 Picks", percent: 88 },
  { name: "Technology", count: "18 Picks", percent: 74 },
  { name: "Lifestyle", count: "14 Picks", percent: 58 },
  { name: "WorkLife", count: "9 Picks", percent: 44 },
  { name: "Design", count: "6 Picks", percent: 30 },
];
