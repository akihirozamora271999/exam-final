import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const staticReviews = [
  {
    id: 1,
    name: "Ralph Flores",
    role: "Classmate",
    comment:
      "Ralph is a reliable and hardworking teammate who consistently contributes to group projects.",
    rating: 5,
  },
  {
    id: 2,
    name: "Freddie Lord",
    role: "Classmate",
    comment: "Freddie is a great team player and always delivers quality work.",
    rating: 5,
  },
];

export default function Reviews() {
  const [userReviews, setUserReviews] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    const savedReviews = localStorage.getItem("portfolio_reviews");
    if (savedReviews) setUserReviews(JSON.parse(savedReviews));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment) return;
    const newReview = {
      id: Date.now(),
      name,
      comment,
      date: new Date().toLocaleDateString(),
    };
    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    localStorage.setItem("portfolio_reviews", JSON.stringify(updated));
    setName("");
    setComment("");
  };

  const deleteReview = (id) => {
    const updated = userReviews.filter((rev) => rev.id !== id);
    setUserReviews(updated);
    localStorage.setItem("portfolio_reviews", JSON.stringify(updated));
  };

  return (
    <section className="min-h-screen w-full bg-[#0a0416] py-24 px-6 flex flex-col items-center font-mono">
      <div className="max-w-5xl w-full mx-auto">
        {}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Kind <span className="text-red-500">Words</span>
          </h2>
          <p className="text-zinc-400 text-sm">
            TESTIMONIALS FROM COLLEAGUES AND FRIENDS
          </p>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {staticReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 bg-transparent border border-red-500/30 rounded-lg shadow-[0_4px_15px_rgba(255,0,0,0.1)]"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(rev.rating)].map((_, i) => (
                  <span key={i} className="text-red-500">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-zinc-300 italic mb-6 text-sm">
                "{rev.comment}"
              </p>
              <h4 className="text-white font-bold">{rev.name}</h4>
              <span className="text-red-400/60 text-[10px] uppercase">
                {rev.role}
              </span>
            </div>
          ))}
        </div>

        {}
        <div className="max-w-2xl mx-auto w-full">
          <form onSubmit={handleSubmit} className="space-y-4 mb-12">
            <input
              type="text"
              placeholder="NAME"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-900/50 border border-red-500/20 p-4 rounded text-white focus:border-red-500 outline-none transition-all text-xs"
            />
            <textarea
              placeholder="YOUR MESSAGE"
              rows="3"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full bg-zinc-900/50 border border-red-500/20 p-4 rounded text-white focus:border-red-500 outline-none transition-all text-xs"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded transition-all text-xs tracking-widest"
            >
              POST REVIEW
            </button>
          </form>

          {}
          <div className="space-y-4">
            <AnimatePresence>
              {userReviews.map((rev) => (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group p-4 bg-zinc-900/30 border-l-2 border-red-500 flex justify-between items-center"
                >
                  <div className="pr-4">
                    <h4 className="text-white text-xs font-bold">
                      {rev.name}{" "}
                      <span className="text-zinc-600 font-normal ml-2 text-[10px]">
                        {rev.date}
                      </span>
                    </h4>
                    <p className="text-zinc-400 text-xs italic mt-1">
                      "{rev.comment}"
                    </p>
                  </div>
                  <button
                    onClick={() => deleteReview(rev.id)}
                    className="text-red-500 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    REMOVE
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
