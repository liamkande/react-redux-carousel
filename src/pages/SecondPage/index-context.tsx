import { Breadcrumbs } from "../../components";
import { useActiveCard } from "../../context/CardContext";
import "./index.css";

export default function SecondPage() {
  const activeCard = useActiveCard();

  // COMPONENT ----------------------------------------------------------------

  return (
    <div className="second-page">
      <Breadcrumbs />
      <h1 className="header">Page #2 (Context API)</h1>
      <h2>Active Card:</h2>
      <p>ID: {activeCard?.id}</p>
      <p>Name: {activeCard?.name}</p>
    </div>
  );
}
