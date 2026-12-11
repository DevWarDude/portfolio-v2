export type ElementKind = "heading" | "paragraph" | "button";

export type Alignment = "left" | "center" | "right";

export type CanvasElement = {
  id: number;
  kind: ElementKind;
  content: string;
  alignment: Alignment;
  accent: boolean;
};

export type EditorState = {
  elements: CanvasElement[];
  selectedId: number | null;
  nextId: number;
};

type ElementProperties = Pick<
  CanvasElement,
  "content" | "alignment" | "accent"
>;

export type EditorAction =
  | { type: "add"; kind: ElementKind }
  | { type: "select"; id: number }
  | { type: "update"; properties: Partial<ElementProperties> }
  | { type: "move"; direction: "up" | "down" }
  | { type: "remove" }
  | { type: "reset" };

const defaultContent: Record<ElementKind, string> = {
  heading: "New heading",
  paragraph: "Write something meaningful.",
  button: "Get started",
};

export const initialEditorState: EditorState = {
  selectedId: 1,
  nextId: 4,
  elements: [
    {
      id: 1,
      kind: "heading",
      content: "Make the web yours.",
      alignment: "left",
      accent: false,
    },
    {
      id: 2,
      kind: "paragraph",
      content: "Good ideas deserve thoughtful interfaces.",
      alignment: "left",
      accent: false,
    },
    {
      id: 3,
      kind: "button",
      content: "Start building",
      alignment: "left",
      accent: true,
    },
  ],
};

export function editorReducer(
  state: EditorState,
  action: EditorAction,
): EditorState {
  switch (action.type) {
    case "add": {
      const element: CanvasElement = {
        id: state.nextId,
        kind: action.kind,
        content: defaultContent[action.kind],
        alignment: "left",
        accent: false,
      };

      return {
        elements: [...state.elements, element],
        selectedId: element.id,
        nextId: state.nextId + 1,
      };
    }

    case "select": {
      if (!state.elements.some((item) => item.id === action.id)) {
        return state;
      }

      return {
        ...state,
        selectedId: action.id,
      };
    }

    case "update": {
      return {
        ...state,
        elements: state.elements.map((element) =>
          element.id === state.selectedId
            ? { ...element, ...action.properties }
            : element,
        ),
      };
    }

    case "move": {
      const index = state.elements.findIndex(
        (element) => element.id === state.selectedId,
      );

      const target = action.direction === "up" ? index - 1 : index + 1;

      if (index < 0 || target < 0 || target >= state.elements.length) {
        return state;
      }

      const elements = [...state.elements];
      const [element] = elements.splice(index, 1);

      elements.splice(target, 0, element);

      return {
        ...state,
        elements,
      };
    }

    case "remove": {
      const index = state.elements.findIndex(
        (element) => element.id === state.selectedId,
      );

      if (index === -1) {
        return state;
      }

      const elements = state.elements.filter(
        (element) => element.id !== state.selectedId,
      );

      return {
        ...state,
        elements,
        selectedId: elements[Math.min(index, elements.length - 1)]?.id ?? null,
      };
    }

    case "reset":
      return initialEditorState;

    default:
      return state;
  }
}
