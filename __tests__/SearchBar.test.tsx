// ============================================================
// FILE: __tests__/SearchBar.test.tsx
// PURPOSE: Unit tests for the SearchBar component.
//
// SearchBar uses Next.js hooks (useRouter, useSearchParams) and
// React's useTransition. We mock all of these since they
// require the Next.js runtime to work.
//
// Key concept tested: the DEBOUNCE behaviour.
// vi.useFakeTimers() lets us control time in tests —
// we can fast-forward 400ms without actually waiting.
// ============================================================
import "@testing-library/jest-dom";import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event"; // Simulates real user typing
import SearchBar from "@/components/SearchBar/SearchBar";

// Mock Next.js navigation hooks
const mockPush = vi.fn(); // Tracks calls to router.push()
const mockSearchParams = new URLSearchParams(); // Empty params (clean slate)

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  usePathname: () => "/",
  useSearchParams: () => mockSearchParams,
}));

// Mock React's useTransition to call the callback synchronously
// (by default it defers — we want immediate execution in tests)
vi.mock("react", async () => {
  const actual = await vi.importActual<typeof import("react")>("react");
  return {
    ...actual, // Keep all real React functions
    useTransition: () => [false, (fn: () => void) => fn()], // Execute fn immediately
  };
});

describe("SearchBar", () => {
  beforeEach(() => {
    mockPush.mockClear(); // Reset mock between tests (no leftover call counts)
    vi.useFakeTimers();   // Take control of setTimeout (for debounce testing)
  });

  afterEach(() => {
    vi.useRealTimers(); // Restore real timers after each test
  });

  it("renders with the correct placeholder", () => {
    render(<SearchBar />);
    expect(screen.getByPlaceholderText("Search movies…")).toBeInTheDocument();
  });

  it("renders with an initial value", () => {
    render(<SearchBar initialValue="Inception" />);
    const input = screen.getByRole("searchbox"); // type="search" → role "searchbox"
    expect(input).toHaveValue("Inception");
  });

  it("updates the input value on typing", async () => {
    // userEvent.setup with advanceTimers so fake timers work with async events
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<SearchBar />);
    const input = screen.getByRole("searchbox");
    await user.type(input, "Matrix");
    expect(input).toHaveValue("Matrix");
  });

  it("debounces navigation by at least 300ms", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<SearchBar />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "Mat");
    // Immediately after typing — debounce hasn't fired yet
    expect(mockPush).not.toHaveBeenCalled();

    // Fast-forward 400ms (past our 350ms debounce delay)
    vi.advanceTimersByTime(400);
    await waitFor(() => {
      // Now it should have navigated with ?query=Mat
      expect(mockPush).toHaveBeenCalledWith("/?query=Mat");
    });
  });

  it("clears the query when input is emptied", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<SearchBar initialValue="Inception" />);
    const input = screen.getByRole("searchbox");

    await user.clear(input); // Empty the input
    vi.advanceTimersByTime(400); // Wait for debounce
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/"); // No query param
    });
  });

  it("does not navigate for very short queries", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<SearchBar />);
    const input = screen.getByRole("searchbox");

    await user.type(input, "A"); // Single character
    vi.advanceTimersByTime(400);
    // Should not navigate (minimum 2 characters)
    expect(mockPush).not.toHaveBeenCalled();
  });
});

function afterEach(arg0: () => void) {
    throw new Error("Function not implemented.");
}
