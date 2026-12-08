export type StackStep<T> =
  | { kind: "create-item"; id: number; value: T }
  | { kind: "place-on-top"; id: number }
  | { kind: "highlight-top"; id: number }
  | { kind: "remove-item"; id: number }
  | { kind: "error"; message: string };

export class Stack<T> {
  private items: { id: number; value: T }[] = [];
  private nextId = 1;

  push(value: T): StackStep<T>[] {
    const id = this.nextId++;
    this.items.push({ id, value });
    return [
      { kind: "create-item", id, value },
      { kind: "place-on-top", id },
    ];
  }

  pop(): StackStep<T>[] {
    const top = this.items.pop();
    if (!top) return [{ kind: "error", message: "Stack is empty" }];
    return [
      { kind: "highlight-top", id: top.id },
      { kind: "remove-item", id: top.id },
    ];
  }
}