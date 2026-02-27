import axios from 'axios';

const API_KEY = 'd2a41bd6';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const requests = {
  fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
  fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
};

export const instance = axios.create({
  baseURL: BASE_URL,
});

export const getImageUrl = (path: string | null, size: string = 'w500'): string => {
  if (!path) return '';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export type Movie = {
  id: number;
  title?: string;
  name?: string;
  original_name?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  genre_ids?: number[];
};

// Sample movie data for fallback when API fails
const sampleMovies: Record<string, Movie[]> = {
  netflixOriginals: [
    { id: 1, name: "Stranger Things", title: "Stranger Things", poster_path: "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg", backdrop_path: "/56v2KjBlU4XaOv9rVYEQypROD7P.jpg", overview: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.", vote_average: 8.6, first_air_date: "2016-07-15" },
    { id: 2, name: "The Witcher", title: "The Witcher", poster_path: "/cZ0d3rtvXPVvuiX22sP79K3HmjZ.jpg", backdrop_path: "/jBJWaqoSCiARWtfV0GlqHrcdidd.jpg", overview: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.", vote_average: 8.2, first_air_date: "2019-12-20" },
    { id: 3, name: "Wednesday", title: "Wednesday", poster_path: "/9PFonBhy4cQy7Jz20NpMygczOkv.jpg", backdrop_path: "/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg", overview: "Follows Wednesday Addams' years as a student, when she attempts to master her emerging psychic ability, thwart and solve the mystery that embroiled her parents.", vote_average: 8.4, first_air_date: "2022-11-23" },
    { id: 4, name: "Squid Game", title: "Squid Game", poster_path: "/dDlEmu3EZ0Pgg93KZSVwlYvRCpk.jpg", backdrop_path: "/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg", overview: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits with deadly high stakes.", vote_average: 7.8, first_air_date: "2021-09-17" },
    { id: 5, name: "Dark", title: "Dark", poster_path: "/apbrbWs8M9lyOpJYU5WXrFVCGLQ.jpg", backdrop_path: "/3lBDg3i6nnwR8E9H5K2mE2J8v8y.jpg", overview: "A missing child causes four families to help each other for answers. What they could not imagine is that this mystery is connected to many other secrets.", vote_average: 8.4, first_air_date: "2017-12-01" },
    { id: 6, name: "Money Heist", title: "Money Heist", poster_path: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg", backdrop_path: "/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg", overview: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.", vote_average: 8.2, first_air_date: "2017-05-02" },
  ],
  trending: [
    { id: 101, title: "Avatar: The Way of Water", name: "Avatar: The Way of Water", poster_path: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg", backdrop_path: "/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg", overview: "Set more than a decade after the events of the first film, learn the story of the Sully family.", vote_average: 7.7, release_date: "2022-12-14" },
    { id: 102, title: "The Super Mario Bros. Movie", name: "The Super Mario Bros. Movie", poster_path: "/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg", backdrop_path: "/nLBRD7UPR6GjmWQV6VIOL6I7X7y.jpg", overview: "While working underground to fix a water main, Brooklyn plumbers are transported down a mysterious pipe.", vote_average: 7.8, release_date: "2023-04-05" },
    { id: 103, title: "Guardians of the Galaxy Vol. 3", name: "Guardians of the Galaxy Vol. 3", poster_path: "/r2J02Z2OpVRv2OvDVGyRwkw4nAu.jpg", backdrop_path: "/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg", overview: "Peter Quill, still reeling from the loss of Gamora, must rally his team around him to defend the universe.", vote_average: 8.0, release_date: "2023-05-03" },
    { id: 104, title: "Fast X", name: "Fast X", poster_path: "/fiVW06jE7z9YnO4trhaMEdclSiC.jpg", backdrop_path: "/4XM8DUTQb3lhLemC5DGRRYp5ZW.jpg", overview: "Over many missions and against impossible odds, Dom Toretto and his family have outsmarted every enemy.", vote_average: 7.2, release_date: "2023-05-17" },
    { id: 105, title: "Spider-Man: Across the Spider-Verse", name: "Spider-Man: Across the Spider-Verse", poster_path: "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg", backdrop_path: "/4HodYYKEIsGOdinkGi2Uohm6Fae.jpg", overview: "After reuniting with Gwen Stacy, Brooklyn's full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse.", vote_average: 8.4, release_date: "2023-05-31" },
  ],
  topRated: [
    { id: 201, title: "The Shawshank Redemption", name: "The Shawshank Redemption", poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg", backdrop_path: "/kXfqCq3Q7fJk9YHvTGJqD2Xuw5.jpg", overview: "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison.", vote_average: 8.7, release_date: "1994-09-23" },
    { id: 202, title: "The Godfather", name: "The Godfather", poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", backdrop_path: "/tmU7GeKVybMWFButWEGl2M4GeiP.jpg", overview: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family.", vote_average: 8.7, release_date: "1972-03-14" },
    { id: 203, title: "The Dark Knight", name: "The Dark Knight", poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg", backdrop_path: "/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg", overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent.", vote_average: 8.5, release_date: "2008-07-16" },
    { id: 204, title: "Pulp Fiction", name: "Pulp Fiction", poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", backdrop_path: "/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg", overview: "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling crime caper.", vote_average: 8.5, release_date: "1994-09-10" },
    { id: 205, title: "Inception", name: "Inception", poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg", backdrop_path: "/s3TBrRGB1iav7gFOCNx3H31MoES.jpg", overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life.", vote_average: 8.4, release_date: "2010-07-15" },
  ],
  action: [
    { id: 301, title: "John Wick: Chapter 4", name: "John Wick: Chapter 4", poster_path: "/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg", backdrop_path: "/h8gHn0OzBoaefsYseUByqsmEDMY.jpg", overview: "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table.", vote_average: 7.8, release_date: "2023-03-22" },
    { id: 302, title: "Extraction 2", name: "Extraction 2", poster_path: "/7gKI9hpEMcZUQpNgKrkDzJpdnNS.jpg", backdrop_path: "/rPBeEi1tU8IhQ9rbdnlLU0d0NR.jpg", overview: "Tasked with extracting a family who is at the mercy of a Georgian gangster, Tyler Rake infiltrates one of the world's deadliest prisons.", vote_average: 7.5, release_date: "2023-06-09" },
    { id: 303, title: "Mission: Impossible - Dead Reckoning", name: "Mission: Impossible - Dead Reckoning", poster_path: "/NNxYkU70HPurnNCSiCjYAmacwm.jpg", backdrop_path: "/rMvPXy8PUjj1o8o1pzgQbdNCsvj.jpg", overview: "Ethan Hunt and his IMF team embark on their most dangerous mission yet: To track down a terrifying new weapon.", vote_average: 7.7, release_date: "2023-07-08" },
    { id: 304, title: "Top Gun: Maverick", name: "Top Gun: Maverick", poster_path: "/62HCnUTziyWcpDaBO2i1DX17ljH.jpg", backdrop_path: "/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg", overview: "After more than thirty years of service as one of the Navy's top aviators, Pete Mitchell is where he belongs.", vote_average: 8.3, release_date: "2022-05-24" },
    { id: 305, title: "The Batman", name: "The Batman", poster_path: "/74xTEUT7IYf1IBoD8BWOzW5pPkl.jpg", backdrop_path: "/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg", overview: "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family.", vote_average: 7.7, release_date: "2022-03-01" },
  ],
  comedy: [
    { id: 401, title: "Barbie", name: "Barbie", poster_path: "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg", backdrop_path: "/tTfnd2VrlaZJSBD9HUbtSF3CqPJ.jpg", overview: "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land.", vote_average: 7.3, release_date: "2023-07-19" },
    { id: 402, title: "The Hangover", name: "The Hangover", poster_path: "/ulrhlFTxllH0o4b3Ffs77y5oaV5.jpg", backdrop_path: "/9RqPvK1lNrHZxN7U8VvQ5y9w8.jpg", overview: "When three friends finally come to after a raucous night of bachelor-party revelry, they find a baby in the closet and a tiger in the bathroom.", vote_average: 7.3, release_date: "2009-06-02" },
    { id: 403, title: "Bridesmaids", name: "Bridesmaids", poster_path: "/gJtA7hYsWjN9dY9k4wYJ8pD8.jpg", backdrop_path: "/k0LCz0L0w8X8Q8Z8Z8Z8Z8Z8Z8.jpg", overview: "Annie's life is a mess. But when she finds out her lifetime best friend is engaged, she simply must serve as Lillian's maid of honor.", vote_average: 6.8, release_date: "2011-05-13" },
    { id: 404, title: "Superbad", name: "Superbad", poster_path: "/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg", backdrop_path: "/1n00NlO1Z9u3dF9G9j7k8h7h7h7.jpg", overview: "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.", vote_average: 7.2, release_date: "2007-03-20" },
    { id: 405, title: "Step Brothers", name: "Step Brothers", poster_path: "/dEYnvnUfXtdvvC9H2kKlK9I0O9O.jpg", backdrop_path: "/k0LCz0L0w8X8Q8Z8Z8Z8Z8Z8Z8.jpg", overview: "Brennan Huff and Dale Doback might be grown men. But that doesn't stop them from living at home and turning into jealous, competitive stepbrothers.", vote_average: 6.7, release_date: "2008-07-25" },
  ],
  horror: [
    { id: 501, title: "The Conjuring", name: "The Conjuring", poster_path: "/wVYREutTvI2tmxr6ujrHT704wGF.jpg", backdrop_path: "/l5yp73K2eD9f6z0g1I1LJ8Z8Z8Z.jpg", overview: "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.", vote_average: 7.5, release_date: "2013-07-18" },
    { id: 502, title: "Hereditary", name: "Hereditary", poster_path: "/lHV8HHlhwNup2VbhQ5y0r7RhP8.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "When Ellen, the matriarch of the Graham family, passes away, her daughter's family begins to unravel cryptic and increasingly terrifying secrets.", vote_average: 7.3, release_date: "2018-06-08" },
    { id: 503, title: "Get Out", name: "Get Out", poster_path: "/tFXcEccSQMfVigqHp4dR1R7r7Y.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "Chris and his girlfriend Rose go upstate to visit her parents for the weekend. At first, Chris reads the family's overly accommodating behavior.", vote_average: 7.6, release_date: "2017-02-24" },
    { id: 504, title: "A Quiet Place", name: "A Quiet Place", poster_path: "/nAU74GkpUkagtY5sjgD3rnj0R3.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "A family is forced to live in silence while hiding from creatures that hunt by sound.", vote_average: 7.4, release_date: "2018-04-03" },
    { id: 505, title: "It", name: "It", poster_path: "/9E2y5Q7WlCVNEhP5GiVTjhEhx9o.jpg", backdrop_path: "/tcheoA2nB1JvyAzexV041IxZZm.jpg", overview: "In a small town in 1989, seven children are terrorized by a shape-shifting entity that emerges from the sewer every 27 years.", vote_average: 7.2, release_date: "2017-09-06" },
  ],
  romance: [
    { id: 601, title: "The Notebook", name: "The Notebook", poster_path: "/rNzQyW4f8B8cQeg7Dgj3n6eT5k.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "An epic love story centered around an older man who reads aloud to a woman with Alzheimer's. From a faded notebook, the old man's words bring to life.", vote_average: 7.9, release_date: "2004-06-25" },
    { id: 602, title: "La La Land", name: "La La Land", poster_path: "/uDO8zWDhfWWwo7F4NxCk6u5D0V.jpg", backdrop_path: "/qJeU7KM4nT2C1WpOr1PcRfGfnAD.jpg", overview: "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs.", vote_average: 7.9, release_date: "2016-12-01" },
    { id: 603, title: "Titanic", name: "Titanic", poster_path: "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", backdrop_path: "/fq3wyOs1RHyz2yfzsb4s6ueRDrP.jpg", overview: "101-year-old Rose DeWitt Bukater tells the story of her life aboard the Titanic, 84 years later.", vote_average: 7.9, release_date: "1997-11-18" },
    { id: 604, title: "Crazy Rich Asians", name: "Crazy Rich Asians", poster_path: "/1BLx3DDYg1xsVSrwhXy9OcM6T1g.jpg", backdrop_path: "/zeGzsJdPqNWBIxWz7fZw5e9cP.jpg", overview: "An American-born Chinese economics professor accompanies her boyfriend to Singapore for his best friend's wedding.", vote_average: 7.1, release_date: "2018-08-15" },
    { id: 605, title: "Pride & Prejudice", name: "Pride & Prejudice", poster_path: "/sGjIvtVvTlWnia2zfJfHz81pZ9Q.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "A story of love and life among the landed English gentry during the Georgian era.", vote_average: 8.1, release_date: "2005-09-16" },
  ],
  documentaries: [
    { id: 701, title: "Free Solo", name: "Free Solo", poster_path: "/uTylq8v3lfMUHMt3n0Y6B3I7.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "Follow Alex Honnold as he attempts to become the first person to ever free solo climb Yosemite's 3,000-foot El Capitan wall.", vote_average: 8.0, release_date: "2018-09-28" },
    { id: 702, title: "My Octopus Teacher", name: "My Octopus Teacher", poster_path: "/y3V1H7wLPLfX8k4y3J8Q8Q8Q8.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "After years of swimming every day in the freezing ocean at the tip of Africa, Craig Foster meets an unlikely teacher.", vote_average: 8.0, release_date: "2020-09-04" },
    { id: 703, title: "The Social Dilemma", name: "The Social Dilemma", poster_path: "/lfJh8g4nw4I2Yg7y8y8y8y8y8.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "This documentary-drama hybrid explores the dangerous human impact of social networking, with tech experts sounding the alarm.", vote_average: 7.6, release_date: "2020-01-26" },
    { id: 704, title: "13th", name: "13th", poster_path: "/y3V1H7wLPLfX8k4y3J8Q8Q8Q8.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "An in-depth look at the prison system in the United States and how it reveals the nation's history of racial inequality.", vote_average: 8.0, release_date: "2016-10-07" },
    { id: 705, title: "Won't You Be My Neighbor?", name: "Won't You Be My Neighbor?", poster_path: "/lfJh8g4nw4I2Yg7y8y8y8y8y8.jpg", backdrop_path: "/wIg8C7z1Y9s8wK8z8z8z8z8z8z.jpg", overview: "Fred Rogers used puppets and play to explore complex social issues with children, and he formed meaningful connections with them.", vote_average: 8.1, release_date: "2018-06-08" },
  ],
};

export const fetchMovies = async (url: string): Promise<Movie[]> => {
  try {
    const response = await instance.get(url);
    if (response.data.results && response.data.results.length > 0) {
      return response.data.results as Movie[];
    }
    throw new Error('No results from API');
  } catch (error) {
    console.warn('TMDB API failed, using sample data. Error:', error);
    // Return sample data based on the URL pattern
    if (url.includes('netflix') || url.includes('tv')) return sampleMovies.netflixOriginals;
    if (url.includes('trending')) return sampleMovies.trending;
    if (url.includes('top_rated')) return sampleMovies.topRated;
    if (url.includes('28')) return sampleMovies.action;
    if (url.includes('35')) return sampleMovies.comedy;
    if (url.includes('27')) return sampleMovies.horror;
    if (url.includes('10749')) return sampleMovies.romance;
    if (url.includes('99')) return sampleMovies.documentaries;
    return sampleMovies.trending;
  }
};
