export default function PromptForm({ handleSubmit, prompt, setPrompt }) {
  return (
    <div className="mb-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="space-y-4"
      >
        <label
          htmlFor="prompt"
          className="block text-sm font-medium text-gray-700"
        >
          Write your fragrance preferences:
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          rows={4}
          placeholder="e.g. Me gustan los perfumes con cuero, oud, y algo especiados como Ombre Leather Parfum..."
          className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm font-light"
        />

        <button
          type="submit"
          disabled={!prompt.trim()}
          className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition disabled:opacity-50"
        >
          Get Recommendation
        </button>
      </form>
    </div>
  );
}
