import { createSchema } from "graphql-yoga";
import { resolvers } from "./resolvers.js";

export const schema = createSchema({
  typeDefs: `
  
  type Awards {
      wins: Int
      nominations: Int
      text: String
    }

    type Imdb {
      rating: Float
      votes: Int
      id: Int
    }

    type Movie {
      id: ID!
      title: String
      plot: String
      genres: [String]
      runtime: Int
      cast: [String]
      poster: String
      year: Int
      imdb: Imdb
      type: String
      directors: [String]
    }

    type Query {
      movies: [Movie]
      movie(id: ID!): Movie
      getTopDirectors(limit: Int): [TopDirector]
    }

type Query {
  searchMovies(
    keyword: String
    genre: String
    minRating: Float
    maxRating: Float
    minYear: Int
    maxYear: Int
    page: Int
    limit: Int
  ): [Movie]
}

type TopDirector {
  director: String
  avgRating: Float
  movieCount: Int
  topMovie: String
}

  `,
  resolvers,
});
