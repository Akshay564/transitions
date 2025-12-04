export default async function getScore(game, signal) {
  const response = await fetch(`/score?game=${game}`, { signal });
  return await response.json();
}
