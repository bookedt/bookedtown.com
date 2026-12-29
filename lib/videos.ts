export type Video = { name: string; provider: "youtube" | "vimeo"; id: string; thumb: string; note?: string };

// Video testimonials for Code Nova HQ, the team that builds Booked Town sites, from its own YouTube channel.
// Source: https://codenovahq.com/testimonials. These are NOT Booked Town client videos.
const yt = (name: string, id: string, note: string): Video => ({ name, provider: "youtube", id, note, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` });

export const VIDEOS: Video[] = [
  yt("Marshall Montalto", "7Y1e6BDh9PA", "Orthopedic surgery practice and medical concierge company"),
  yt("Jola Cruise", "BxMQANe3OVg", "Cruise Plastic Surgery"),
  yt("Adriana Martin", "jXrFuZy0A34", "Martin Digital Group"),
  yt("PMCA Solutions", "Cga37UNm57g", "Lead generation"),
  yt("Luca Shelesky", "N8Z5YPJzgRo", "LuX Web Designs"),
  yt("Becky P", "f4fKI7N2nGA", "Owner of a consulting firm"),
];
