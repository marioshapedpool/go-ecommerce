import { Cross } from "lucide-react";

export default function Unauthorized() {
  return (
    <div className="bg-gray-50 flex w-screen h-screen justify-center text-light">
      <span>
        <Cross />
      </span>{" "}
      Unauthorized
    </div>
  );
}
