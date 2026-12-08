import { describe, it, expect } from "vitest";
import { Stack } from "./stack";

describe("Stack", () => {
  it("push returns create then place steps", () => {
    const s = new Stack<number>();
    expect(s.push(7)).toEqual([
      { kind: "create-item", id: 1, value: 7 },
      { kind: "place-on-top", id: 1 },
    ]);
  });

  it("pop on empty returns an error step", () => {
    const s = new Stack<number>();
    expect(s.pop()).toEqual([{ kind: "error", message: "Stack is empty" }]);
  });
});