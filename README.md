# Bino Smart Query Engine

A lightweight query processing and fallback system designed to improve how user requests are handled in conversational services like Bino.

---

## Problem

While testing Bino, I noticed that certain queries (especially in locations with limited providers) result in no response or unclear behavior.

This creates a poor user experience and leads to drop-offs.

---

## Solution

This project introduces a **smart preprocessing and decision layer** that:

- Converts unstructured user queries into structured data
- Detects when services are unavailable in a given location
- Suggests intelligent alternatives to keep users engaged

---

## Key Features

- **Query Parsing**  
  Extracts category, sub-category, intent, and location from raw user input

- **Availability Detection**  
  Simulates provider availability across locations

- **Failure-Aware Suggestions**  
  Provides alternatives such as:
  - Nearby cities
  - Broader service categories
  - Relaxed constraints

- **Simple UI Demo**  
  Allows real-time testing of queries via a browser interface

---

## Example

### Input

- bike repair in raipur urgent

### Output

- Category: repair
- Sub-category: vehicle
- Location: Raipur
- Status: No providers available

### Suggestions

- Try nearby city: Bhilai
- Try general repair services
- Remove urgency filter
- Rephrase request

---

## Tech Stack

- Node.js (Express)
- JavaScript (ES Modules)
- Simple HTML frontend

---

## Why This Matters

Instead of failing silently, systems should guide users toward successful outcomes.

This project focuses on handling failure states intelligently, which is critical for real-world conversational products.

---

## Future Improvements

- Smarter NLP-based query understanding

- Real-time provider integration

- Dynamic location detection

- Ranking-based suggestion system
