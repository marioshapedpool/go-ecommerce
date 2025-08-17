import { useState, useEffect, useCallback } from "react";
import { fetchUser, postRecommendation } from "../../api/user";

const processUserData = (data) => {
  const prompts = data.user.PerfumePrompts || [];
  const recommendations = data.user.PerfumeRecommendations || [];
  return prompts.map((prompt, index) => ({
    id: index,
    prompt,
    recommendation:
      recommendations[index] || "Recommendation is being generated...",
  }));
};

export const useUserRecommendations = () => {
  const [pairs, setPairs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetchUser();
        setPairs(processUserData(response));
      } catch (err) {
        console.error("Failed to fetch user data:", err);
        setError(
          "Could not load your recommendations. Please try again later."
        );
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  const addRecommendation = useCallback(async (prompt) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const optimisticPair = {
        id: "temp-" + Date.now(),
        prompt,
        recommendation: "Crafting your personal recommendation...",
      };
      setPairs((prev) => [...prev, optimisticPair]);

      const newRecommendationData = await postRecommendation(prompt);
      const response = await fetchUser();
      setPairs(processUserData(response));
    } catch (err) {
      console.error("Failed to post recommendation:", err);
      setError("We couldn't create your recommendation. Please try again.");
      setPairs((prev) => prev.filter((p) => p.id !== "temp-" + Date.now()));
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return { pairs, isLoading, isSubmitting, error, addRecommendation };
};
