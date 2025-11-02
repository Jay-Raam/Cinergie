import {
  getAllMovies,
  getMovieById,
  searchMovies,
  getTopDirectors,
} from "../controllers/movieController.js";

export const resolvers = {
  Query: {
    movies: async () => await getAllMovies(),
    movie: async (_, { id }) => await getMovieById(id),
    searchMovies: async (_, args) => await searchMovies(_, args),
    getTopDirectors: async (_, { limit }) => await getTopDirectors(limit),
  },
};
