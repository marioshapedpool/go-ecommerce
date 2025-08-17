import { useState, useCallback } from "react";
import { useUserRecommendations } from "../hooks/useUserRecommendations";
import RecommendationCarousel from "./RecommendationCarousel";
import NewRecommendationForm from "./NewRecommendationForm";
import { RecommendationSkeleton } from "./Skeletons";
import { AlertTriangle, CheckCircle, Sparkles } from "lucide-react";

export default function ProfileRecommendations() {
  const { pairs, isLoading, isSubmitting, error, addRecommendation } =
    useUserRecommendations();

  const [isGenerating, setIsGenerating] = useState(false);
  const [showNewRecommendation, setShowNewRecommendation] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleNewRecommendation = useCallback(
    async (formData) => {
      try {
        setIsGenerating(true);
        setSuccessMessage("");

        await addRecommendation(formData);

        setSuccessMessage("¡Nueva recomendación generada exitosamente!");
        setShowNewRecommendation(true);

        setTimeout(() => {
          const carousel = document.querySelector("[data-carousel]");
          if (carousel) {
            carousel.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        }, 100);

        setTimeout(() => {
          setSuccessMessage("");
          setShowNewRecommendation(false);
        }, 4000);
      } catch (err) {
        console.error("Error al generar recomendación:", err);
      } finally {
        setIsGenerating(false);
      }
    },
    [addRecommendation]
  );

  return (
    <section className="max-w-4xl mx-auto px-4 py-8 font-body">
      {/* Mensaje de Error */}
      {error && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center space-x-3 animate-fadeIn">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="mb-8 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl flex items-center space-x-3 animate-slideInDown">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">{successMessage}</span>
          <Sparkles className="w-4 h-4 animate-pulse text-emerald-500" />
        </div>
      )}

      {isGenerating && (
        <div className="mb-8 p-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl animate-pulse">
          <div className="flex items-center justify-center space-x-4">
            <div className="relative">
              <Sparkles className="w-8 h-8 text-amber-500 animate-spin" />
              <div className="absolute inset-0 w-8 h-8 border-2 border-amber-300 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <div className="text-center">
              <p className="text-amber-800 font-medium text-lg">
                Creando tu recomendación personalizada...
              </p>
              <p className="text-amber-600 text-sm mt-1">
                Analizando tus preferencias con IA
              </p>
            </div>
          </div>

          <div className="mt-4 w-full bg-amber-100 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-400 to-orange-500 h-full rounded-full animate-progressBar"></div>
          </div>
        </div>
      )}

      <div
        data-carousel
        className={`transition-all duration-500 ${
          showNewRecommendation ? "animate-bounceIn" : ""
        }`}
      >
        {isLoading ? (
          <RecommendationSkeleton />
        ) : (
          <div className="relative">
            <RecommendationCarousel
              pairs={
                showNewRecommendation && pairs.length > 0
                  ? [pairs[pairs.length - 1]]
                  : pairs
              }
            />

            {showNewRecommendation && pairs.length > 0 && (
              <div className="absolute -top-4 -right-4 z-20">
                <div className="bg-gradient-to-r from-emerald-400 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase shadow-lg animate-bounce">
                  ¡Nuevo!
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-12">
        <div className="relative">
          {isGenerating && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl z-10 flex items-center justify-center">
              <div className="text-center">
                <Sparkles className="w-6 h-6 text-amber-500 animate-spin mx-auto mb-2" />
                <p className="text-sm text-gray-600 font-medium">
                  Generando...
                </p>
              </div>
            </div>
          )}

          <NewRecommendationForm
            onSubmit={handleNewRecommendation}
            isSubmitting={isSubmitting || isGenerating}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes progressBar {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }

        .animate-slideInDown {
          animation: slideInDown 0.6s ease-out;
        }

        .animate-bounceIn {
          animation: bounceIn 0.8s ease-out;
        }

        .animate-progressBar {
          animation: progressBar 2s linear infinite;
        }
      `}</style>
    </section>
  );
}
