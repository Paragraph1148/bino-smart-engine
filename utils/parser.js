export function parseQuery(query) {
  const text = query.toLowerCase();

  let category = "other";
  let sub_category = "general";

  // CATEGORY DETECTION
  if (text.includes("repair") || text.includes("fix")) {
    category = "repair";

    if (text.includes("bike") || text.includes("car")) {
      sub_category = "vehicle";
    } else if (
      text.includes("ac") ||
      text.includes("tv") ||
      text.includes("fan")
    ) {
      sub_category = "electronics";
    }
  }

  if (
    text.includes("cake") ||
    text.includes("food") ||
    text.includes("order")
  ) {
    category = "food";
    sub_category = "custom_order";
  }

  if (text.includes("lawyer") || text.includes("legal")) {
    category = "professional";
    sub_category = "legal";
  }

  // INTENT
  let intent = "normal";
  if (text.includes("urgent") || text.includes("asap")) {
    intent = "urgent";
  }

  // LOCATION
  let location = "unknown";
  if (text.includes("raipur")) location = "Raipur";
  if (text.includes("bangalore")) location = "Bangalore";
  if (text.includes("bhilai")) location = "Bhilai";

  return {
    category,
    sub_category,
    intent,
    location,
  };
}
