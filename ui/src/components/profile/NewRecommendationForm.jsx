import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function NewRecommendationForm({ onSubmit, isSubmitting }) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim() || isSubmitting) return;
    onSubmit(prompt);
    setPrompt("");
  };

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h3 className="font-title text-2xl font-light text-gray-900 mb-2 tracking-tight">
        Discover Your Next Signature Scent
      </h3>
      <p className="text-gray-600 font-light text-sm mb-6 max-w-prose">
        Describe the mood, notes, or occasion. We'll interpret your desire and
        craft a unique perfume recommendation.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="prompt-input" className="sr-only">
            Fragrance Preferences
          </label>
          <input
            id="prompt-input"
            type="text"
            value={prompt}
            placeholder="e.g., A scent for a rainy evening, with notes of leather and smoke..."
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-200 font-light"
            disabled={isSubmitting}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting || !prompt.trim()}
          className="w-full py-3 flex items-center justify-center bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl hover:from-amber-700 hover:to-orange-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 font-light tracking-wide focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Crafting...
            </>
          ) : (
            "Reveal My Scent"
          )}
        </button>
      </form>
    </article>
  );
}
