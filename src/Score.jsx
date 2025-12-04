const loadingURL = "/images/loading.webp";

export default function Score({
  isPending,
  isFromCache,
  home,
  away,
  awayName,
  homeName,
  awayImage,
  homeImage,
}) {
  // Calculate loading states based on cache and pending status
  const shouldDimTitle = !isFromCache && isPending; // Dim title only when no cache and loading
  const shouldDimContent = isPending; // Always dim content when loading
  return (
    <div className="score">
      <div>
        <h2 className={shouldDimTitle ? "loading" : ""}>
          {homeName || "HOME"}
        </h2>
        <h3 className={shouldDimContent ? "loading" : ""}>{home || "-"}</h3>
        <div className="image-container">
          <img
            src={homeImage || loadingURL}
            alt="home team logo"
            className={shouldDimTitle ? "loading" : ""}
          />
        </div>
      </div>
      <div>
        <h2 className={shouldDimTitle ? "loading" : ""}>
          {awayName || "AWAY"}
        </h2>
        <h3 className={shouldDimContent ? "loading" : ""}>{away || "-"}</h3>
        <div className="image-container">
          <img
            src={awayImage || loadingURL}
            alt="away team logo"
            className={shouldDimTitle ? "loading" : ""}
          />
        </div>
      </div>
    </div>
  );
}
