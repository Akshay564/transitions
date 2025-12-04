import { useEffect, useState, useTransition, useRef } from "react";
import getScore from "./getScore";
import Score from "./Score";

export default function App() {
  const [isPending, startTransition] = useTransition(true);
  const [game, setGame] = useState(1);
  const [score, setScore] = useState({ home: "-", away: "-" });
  const [isFromCache, setIsFromCache] = useState(false);
  const abortControllerRef = useRef(null);
  const scoreCache = useRef(new Map());

  async function getNewScore(gameId) {
    // Cancel any in-flight request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new AbortController for this request
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    // Check cache first
    const cachedScore = scoreCache.current.get(gameId);
    if (cachedScore) {
      // Show cached data immediately
      setIsFromCache(true);
      setScore(cachedScore);
    } else {
      setIsFromCache(false);
    }

    setGame(gameId);
    startTransition(async () => {
      try {
        const newScore = await getScore(gameId, abortController.signal);
        // Only update score if this is still the current request
        if (abortControllerRef.current === abortController) {
          // Update cache and state
          scoreCache.current.set(gameId, newScore);
          setScore(newScore);
        }
      } catch (error) {
        // Ignore aborted request errors
        if (error.name !== "AbortError") {
          console.error("Error fetching score:", error);
        }
      }
    });
  }

  useEffect(() => {
    getNewScore(game);
    // Cleanup function to abort any pending request when component unmounts
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return (
    <div className="app">
      <h1>Game</h1>
      <select
        onChange={(e) => {
          getNewScore(e.target.value);
        }}
      >
        <option value={1}>Game 1</option>
        <option value={2}>Game 2</option>
        <option value={3}>Game 3</option>
        <option value={4}>Game 4</option>
        <option value={5}>Game 5</option>
        <option value={6}>Game 6</option>
        <option value={7}>Game 7</option>
      </select>
      <div className={`loading-container ${isPending ? "loading" : ""}`}>
        <span className="spinner">⚽️</span>
      </div>
      <div>
        <Score
          isPending={isPending}
          isFromCache={isFromCache}
          homeImage={score.homeImage}
          homeName={score.homeName}
          awayImage={score.awayImage}
          awayName={score.awayName}
          home={score.home}
          away={score.away}
        />
      </div>
    </div>
  );
}
