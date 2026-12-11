export type TaskItem = {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
};

export type Endpoint = "health" | "get-all" | "get-one" | "create" | "update";

type ApiResponse<T> = {
  message: string;
  success: boolean;
  data: T | null;
};

export type ApiResult = {
  status: number;
  statusText: string;
  body: ApiResponse<unknown>;
  tasks: TaskItem[];
};

export const endpoints: {
  value: Endpoint;
  label: string;
}[] = [
  { value: "health", label: "GET /api/health" },
  { value: "get-all", label: "GET /api/tasks" },
  { value: "get-one", label: "GET /api/tasks/{id}" },
  { value: "create", label: "POST /api/tasks" },
  { value: "update", label: "PUT /api/tasks/{id}" },
];

export const initialTasks: TaskItem[] = [
  {
    id: 1,
    title: "Explore dependency injection",
    description: "Understand service lifetimes in ASP.NET Core.",
    isCompleted: false,
    createdAt: "2026-12-01T09:00:00Z",
  },
  {
    id: 2,
    title: "Configure PostgreSQL",
    description: "Set up the database and EF Core context.",
    isCompleted: true,
    createdAt: "2026-12-01T10:00:00Z",
  },
];

const statusTexts: Record<number, string> = {
  200: "OK",
  201: "Created",
  400: "Bad Request",
  404: "Not Found",
};

function response(
  tasks: TaskItem[],
  status: number,
  message: string,
  data: unknown = null,
): ApiResult {
  return {
    status,
    statusText: statusTexts[status] ?? "Unknown",
    tasks,
    body: {
      message,
      success: status >= 200 && status < 300,
      data,
    },
  };
}

export function simulateRequest(
  tasks: TaskItem[],
  endpoint: Endpoint,
  taskId: string,
  requestBody: string,
  timestamp: string,
): ApiResult {
  if (endpoint === "health") {
    return response(tasks, 200, "API is healthy.", {
      status: "healthy",
    });
  }

  if (endpoint === "get-all") {
    return response(tasks, 200, "Tasks retrieved successfully.", tasks);
  }

  const id = Number(taskId);

  if (endpoint === "get-one" || endpoint === "update") {
    if (!Number.isSafeInteger(id) || id <= 0) {
      return response(tasks, 400, "Invalid task ID.");
    }

    if (!tasks.some((task) => task.id === id)) {
      return response(tasks, 404, "Task not found.");
    }
  }

  if (endpoint === "get-one") {
    const task = tasks.find((item) => item.id === id);

    return response(tasks, 200, "Task retrieved successfully.", task);
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(requestBody);
  } catch {
    return response(tasks, 400, "Invalid JSON request body.");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return response(tasks, 400, "Expected a JSON object.");
  }

  const body = parsed as Record<string, unknown>;

  if (typeof body.title !== "string" || body.title.trim().length === 0) {
    return response(tasks, 400, "Title is required.");
  }

  if (typeof body.description !== "string") {
    return response(tasks, 400, "Description must be a string.");
  }

  if (endpoint === "create") {
    const task: TaskItem = {
      id: Math.max(0, ...tasks.map((item) => item.id)) + 1,
      title: body.title.trim(),
      description: body.description.trim(),
      isCompleted: false,
      createdAt: timestamp,
    };

    return response([...tasks, task], 201, "Task created successfully.", task);
  }

  if (endpoint === "update") {
    if (typeof body.isCompleted !== "boolean") {
      return response(tasks, 400, "IsCompleted must be a boolean.");
    }

    const existingTask = tasks.find((task) => task.id === id);

    if (!existingTask) {
      return response(tasks, 404, "Task not found.");
    }

    const updatedTask: TaskItem = {
      ...existingTask,
      title: body.title.trim(),
      description: body.description.trim(),
      isCompleted: body.isCompleted,
    };

    const updatedTasks = tasks.map((task) =>
      task.id === id ? updatedTask : task,
    );

    return response(
      updatedTasks,
      200,
      "Task updated successfully.",
      updatedTask,
    );
  }

  return response(tasks, 400, "Unsupported operation.");
}
