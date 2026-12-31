export type Video = { name: string; provider: "youtube" | "vimeo"; id: string; thumb: string; note?: string };

// Video reviews from clients of the Booked Town team, on the Booked Town
// YouTube channel (youtube.com/@BookedTown).
const yt = (name: string, id: string, note: string): Video => ({ name, provider: "youtube", id, note, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` });

export const VIDEOS: Video[] = [
  yt("PMCA Solutions", "CDsLUu6SqbA", "Lead generation"),
  yt("Marshall Montalto", "8qCsuwKhS_4", "Orthopedic surgery practice and medical concierge company"),
  yt("Fred Ridley", "8q68ih2vOWc", "Video review"),
  yt("Jola Cruise", "-RJ80g86MhY", "Cruise Plastic Surgery"),
  yt("Luca Shelesky", "DK3E7D7rARc", "LuX Ventures"),
];
