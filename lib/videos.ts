export type Video = {
  name: string;
  provider: "youtube" | "vimeo";
  id: string;
  thumb: string;
  note?: string;
  logo?: string;
  logoInvert?: boolean;
};

// Video reviews from clients of the Booked Town team, on the Booked Town
// YouTube channel (youtube.com/@BookedTown). Company logos sit beside each
// review where the client has one on file.
const yt = (name: string, id: string, note: string, logo?: string, logoInvert?: boolean): Video => ({
  name,
  provider: "youtube",
  id,
  note,
  logo,
  logoInvert,
  thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
});

export const VIDEOS: Video[] = [
  yt("PMCA Solutions", "CDsLUu6SqbA", "Lead generation", "/clients/ai-pmcasolutions-com.webp"),
  yt("Marshall Montalto", "8qCsuwKhS_4", "PPO Patients", "/clients/ppopatients-com.svg"),
  yt("Fred Ridley", "8q68ih2vOWc", "Tribe Solar", "/clients/tribesolar-io.svg"),
  yt("Jola Cruise", "-RJ80g86MhY", "Cruise Plastic Surgery", "/clients/cruise-plastic-surgery.png", true),
  yt("Luca Shelesky", "DK3E7D7rARc", "LuX Web Designs", "/clients/luxwebdesigns-com.webp"),
  yt("Sarah Bueno", "nEXhGaoThzg", "Queen of Hearts Wallcoverings", "/clients/queen-of-hearts.webp"),
  yt("Ryan Marshall", "BOS5DylmW_U", "Vinx Pest Control", "/clients/vinxpestcontrol-com.webp"),
  yt("Adriana Martin", "jY4lLWX129A", "Martin Digital Group", "/clients/martindigitalgroup-com.webp"),
  yt("Becky P", "oBLkLSfmLd0", "Owner of a consulting firm"),
  yt("Abhilasha Jain", "XliznK8gFJ0", "Rhythm N Routes", "/clients/rhythmnroutes.webp"),
  yt("Jason Klein", "w2AazE56mJM", "Longevity Functional Fitness", "/clients/longevityfunctionalfit.webp"),
  yt("Cathy McReynolds", "KJwaIEQkyKE", "Bible Business Academy", "/clients/biblebusinessacademy-com.webp"),
  yt("Margo Sun", "6s1UAXSmBtg", "Video review"),
  yt("Tim Barnes", "fODS2nKMeEU", "Video review"),
];
