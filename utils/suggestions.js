export function generateSuggestions(parsed) {
  const { category, sub_category, location, intent } = parsed;

  const suggestions = [];

  // 1. Location fallback
  if (location === "Raipur") {
    suggestions.push("Try nearby city: Bhilai");
  } else if (location === "unknown") {
    suggestions.push("Please provide your location to get better results");
  }

  // 2. Category fallback (broaden search)
  if (category === "repair") {
    suggestions.push(
      "Try searching for general repair services instead of specific ones",
    );
  }

  if (category === "food") {
    suggestions.push(
      "Try simpler food queries or remove customization for more options",
    );
  }

  // 3. Intent fallback
  if (intent === "urgent") {
    suggestions.push("Remove urgency filter to increase available matches");
  }

  // 4. Generic fallback
  suggestions.push("Try rephrasing your request with fewer constraints");

  return suggestions;
}
