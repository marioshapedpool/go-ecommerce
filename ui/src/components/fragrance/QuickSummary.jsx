export default function QuickSummary({ info }) {
  return (
    <div>
      <h1 className="font-title uppercase ">
        Quick Summary <span>{info.total}</span>
      </h1>
    </div>
  );
}
