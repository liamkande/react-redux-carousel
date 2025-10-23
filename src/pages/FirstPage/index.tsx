import {
  useEffect,
  useRef,
  MouseEventHandler,
  ChangeEventHandler,
} from "react";
import { Card as CardType } from "../../context/types/card";
import { Breadcrumbs, Card } from "../../components";
import "./index.css";
import { useAppDispatch, useAppSelector } from "../../redux/store";
import { selectActiveCard, selectCards } from "../../redux/selectors/card";
import { setActiveCard } from "../../redux/slices/card";

// Handles Card's CRUD operations using Context API
export default function FirstPage() {
  const dispatch = useAppDispatch();
  const refs = useRef<Record<string, HTMLDivElement>>({});
  const activeCard = useAppSelector(selectActiveCard);
  const cards = useAppSelector(selectCards);

  // SIDE EFFECTS -------------------------------------------------------------

  // Scroll to the active card
  useEffect(() => {
    if (activeCard?.id) {
      const activeRef = refs.current[activeCard?.id];
      if (activeRef) {
        activeRef.scrollIntoView({
          behavior: "smooth",
          block: "end",
          inline: "nearest",
        });
      }
    }
  }, [activeCard?.id]);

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

    if (!activeCard?.id) {
      dispatch(setActiveCard(cards[0]));
      return;
    }

    const activeIndex = cards.findIndex(({ id }) => id === activeCard?.id);
    if (activeIndex > -1) {
      const newIndex = activeIndex - 1;
      if (newIndex > -1 && newIndex < cards.length) {
        dispatch(setActiveCard(cards[newIndex]));
      }
    }
  };

  const handleClickNext = () => {
    if (!cards.length) return;

    if (!activeCard?.id) {
      dispatch(setActiveCard(cards[0]));
      return;
    }

    const activeIndex = cards.findIndex(({ id }) => id === activeCard?.id);
    if (activeIndex > -1) {
      const newIndex = activeIndex + 1;
      if (newIndex > -1 && newIndex < cards.length) {
        dispatch(setActiveCard(cards[newIndex]));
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
        isActive: id === activeCard?.id,
      };

      return <Card {...props} key={id} />;
    });
  };

  // COMPONENT ----------------------------------------------------------------

  return (
    <div className="first-page">
      <Breadcrumbs />
      <h1 className="header">Page #1 (Redux)</h1>
      <div className="buttons">{renderControlButtons()}</div>
      <div className="objects">{renderCards()}</div>
    </div>
  );
}
