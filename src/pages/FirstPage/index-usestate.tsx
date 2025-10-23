import {
  useState,
  useEffect,
  useRef,
  MouseEventHandler,
  ChangeEventHandler,
} from "react";
import { Card as CardType } from "../../redux/types/card";
import { Breadcrumbs, Card } from "../../components";
import "./index.css";

// Handles Card's CRUD operations using useState
export default function FirstPage() {
  const refs = useRef<Record<string, HTMLDivElement>>({});

  // State management with useState
  const [cards, setCards] = useState<CardType[]>([]);
  const [activeCardId, setActiveCardId] = useState<string>();

  // SIDE EFFECTS -------------------------------------------------------------

  // Scroll to the active card
  useEffect(() => {
    if (activeCardId) {
      const activeRef = refs.current[activeCardId];
      if (activeRef) {
        activeRef.scrollIntoView({
          behavior: "smooth",
          block: "end",
          inline: "nearest",
        });
      }
    }
  }, [activeCardId]);

  // HANDLERS -----------------------------------------------------------------

  const handleCreateCard = () => {
    const newCard: CardType = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
    };
  };

  const handleSelectCard =
    (cardId: string): MouseEventHandler<HTMLDivElement> =>
    () => {};

  const handleNameChange =
    (cardId: string): ChangeEventHandler<HTMLInputElement> =>
    (event) => {};

  const handleDelete =
    (cardId: string): MouseEventHandler<HTMLButtonElement> =>
    () => {};

  const handleClickPrev = () => {
    if (!cards.length) return;

    if (!activeCardId) {
      setActiveCardId(cards[0].id);
      return;
    }

    const activeIndex = cards.findIndex(({ id }) => id === activeCardId);
    if (activeIndex > -1) {
      const newIndex = activeIndex - 1;
      if (newIndex > -1 && newIndex < cards.length) {
        setActiveCardId(cards[newIndex].id);
      }
    }
  };

  const handleClickNext = () => {
    if (!cards.length) return;

    if (!activeCardId) {
      setActiveCardId(cards[0].id);
      return;
    }

    const activeIndex = cards.findIndex(({ id }) => id === activeCardId);
    if (activeIndex > -1) {
      const newIndex = activeIndex + 1;
      if (newIndex > -1 && newIndex < cards.length) {
        setActiveCardId(cards[newIndex].id);
      }
    }
  };

  const handleCarouselClick = (direction: "prev" | "next") => () => {};

  // METHODS ------------------------------------------------------------------

  const renderControlButtons = () => {
    const disabledPrev = cards.length === 0;
    const disabledNext = cards.length === 0;

    return (
      <>
        <button
          className="secondary"
          onClick={handleClickPrev}
          disabled={disabledPrev}
        >
          Prev
        </button>
        <button className="primary" onClick={handleCreateCard}>
          Create Card
        </button>
        <button
          className="secondary"
          onClick={handleClickNext}
          disabled={disabledNext}
        >
          Next
        </button>
      </>
    );
  };

  const renderCards = () => {
    return cards.map((card) => {
      const { id } = card;
      const props = {
        refs,
        card,
        onDelete: handleDelete(id),
        onName: handleNameChange(id),
        onSelect: handleSelectCard(id),
        isActive: id === activeCardId,
      };

      return <Card {...props} key={id} />;
    });
  };

  // COMPONENT ----------------------------------------------------------------

  return (
    <div className="first-page">
      <Breadcrumbs />
      <h1 className="header">Page #1 (useState)</h1>
      <div className="buttons">{renderControlButtons()}</div>
      <div className="objects">{renderCards()}</div>
    </div>
  );
}
