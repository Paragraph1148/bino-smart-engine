export function checkAvailability(parsed) {
  const { category, location } = parsed;

  // Simulated provider availability (fake DB)
  const providers = {
    Raipur: ["food"], // limited services
    Bhilai: ["food", "repair"],
    Bangalore: ["food", "repair", "professional"],
  };

  // If location unknown → cannot check
  if (location === "unknown") {
    return {
      available: false,
      reason: "location_missing",
    };
  }

  const cityServices = providers[location] || [];

  if (!cityServices.includes(category)) {
    return {
      available: false,
      reason: "no_providers_in_location",
    };
  }

  return {
    available: true,
    reason: null,
  };
}
