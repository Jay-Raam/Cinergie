import { Movie } from "../models/movieModel.js";

export const getAllMovies = async () => {
  try {
    const movies = await Movie.find().limit(20);
    return movies;
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw new Error("Failed to fetch movies");
  }
};

export const getMovieById = async (id) => {
  try {
    const movie = await Movie.findById(id);
    if (!movie) throw new Error("Movie not found");
    return movie;
  } catch (error) {
    console.error("Error fetching movie:", error);
    throw new Error("Failed to fetch movie");
  }
};

// add searchMovies
export const searchMovies = async (
  _,
  {
    keyword,
    genre,
    minRating,
    maxRating,
    minYear,
    maxYear,
    page = 1,
    limit = 10,
  }
) => {
  try {
    const query = {};

    // 🔎 Keyword filter (title)
    if (keyword) query.title = { $regex: keyword, $options: "i" };

    // 🎭 Genre filter
    if (genre) query.genres = { $in: [genre] };

    // ⭐ Rating filter
    if (minRating || maxRating) {
      query["imdb.rating"] = {};
      if (minRating) query["imdb.rating"].$gte = minRating;
      if (maxRating) query["imdb.rating"].$lte = maxRating;
    }

    // 📅 Year filter
    if (minYear || maxYear) {
      query.year = {};
      if (minYear) query.year.$gte = minYear;
      if (maxYear) query.year.$lte = maxYear;
    }

    // 📄 Pagination
    const skip = (page - 1) * limit;

    // 🎯 Query execution
    const results = await Movie.find(query).skip(skip).limit(limit);

    return results;
  } catch (error) {
    console.error("Error searching movies:", error);
    throw new Error("Failed to search movies");
  }
};

export const getTopDirectors = async (limit = 5) => {
  try {
    const results = await Movie.aggregate([
      { $unwind: "$directors" },
      {
        $group: {
          _id: "$directors",
          avgRating: { $avg: "$imdb.rating" },
          movieCount: { $sum: 1 },
          topMovie: {
            $first: "$title",
          },
        },
      },
      { $sort: { avgRating: -1 } },
      { $limit: limit },
      {
        $project: {
          _id: 0,
          director: "$_id",
          avgRating: { $round: ["$avgRating", 2] },
          movieCount: 1,
          topMovie: 1,
        },
      },
    ]);

    return results;
  } catch (error) {
    console.error("Error fetching top directors:", error);
    throw new Error("Failed to fetch top directors");
  }
};
