import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: String,
  plot: String,
  fullplot: String,
  genres: [String],
  runtime: Number,
  cast: [String],
  poster: String,
  languages: [String],
  released: Date,
  directors: [String],
  writers: [String],
  awards: {
    wins: Number,
    nominations: Number,
    text: String,
  },
  year: Number,
  imdb: {
    rating: Number,
    votes: Number,
    id: Number,
  },
  countries: [String],
  type: String,
  tomatoes: {
    viewer: {
      rating: Number,
      numReviews: Number,
    },
    production: String,
    lastUpdated: Date,
  },
});

export const Movie = mongoose.model("Movies", movieSchema);
