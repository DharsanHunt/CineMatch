const genres = [
  { id: 1, name: "Action", icon: "💥", color: "#E50914" },
  { id: 2, name: "Sci-Fi", icon: "🚀", color: "#00D4FF" },
  { id: 3, name: "Thriller", icon: "🔪", color: "#FF6B35" },
  { id: 4, name: "Romance", icon: "💕", color: "#FF69B4" },
  { id: 5, name: "Comedy", icon: "😂", color: "#FFD700" },
  { id: 6, name: "Animation", icon: "🎨", color: "#7B68EE" },
  { id: 7, name: "Drama", icon: "🎭", color: "#20B2AA" },
  { id: 8, name: "Horror", icon: "👻", color: "#8B0000" }
];

const moods = [
  { id: 1, label: "I want something funny", emoji: "😂", genres: ["Comedy"], tags: ["hilarious", "quirky", "witty", "absurd"] },
  { id: 2, label: "I want something mind-blowing", emoji: "🤯", genres: ["Sci-Fi", "Thriller"], tags: ["mind-bending", "twist", "philosophical", "innovative"] },
  { id: 3, label: "I want something emotional", emoji: "😢", genres: ["Drama", "Romance"], tags: ["emotional", "heartwarming", "tearjerker", "bittersweet"] },
  { id: 4, label: "I want something scary", emoji: "😱", genres: ["Horror"], tags: ["terrifying", "scary", "disturbing", "supernatural"] },
  { id: 5, label: "I want an adrenaline rush", emoji: "⚡", genres: ["Action"], tags: ["intense", "chase", "revenge", "epic"] },
  { id: 6, label: "I want something beautiful", emoji: "✨", genres: ["Animation", "Romance"], tags: ["beautiful", "visually-stunning", "magical", "colorful"] }
];

export { genres, moods };
