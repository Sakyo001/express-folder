let todos = [
  {
    id: 1,
    title: "Learn Express",
    completed: false,
  },
];

const getTodos = (req, res) => {
  res.json(todos);
};

const getTodo = (req, res) => {
  const todo = todos.find(
    (todo) => todo.id === Number(req.params.id)
  );

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  res.json(todo);
};

const createTodo = (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  const newTodo = {
    id: Date.now(),
    title,
    completed: false,
  };

  todos.push(newTodo);

  console.log("CREATE TODO HIT");

  res.status(201).json(newTodo);
};

const updateTodo = (req, res) => {
  const todo = todos.find(
    (todo) => todo.id === Number(req.params.id)
  );

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    todo.title = title;
  }

  if (completed !== undefined) {
    todo.completed = completed;
  }

  res.json(todo);
};

const deleteTodo = (req, res) => {
  todos = todos.filter(
    (todo) => todo.id !== Number(req.params.id)
  );

  res.json({
    message: "Todo deleted successfully",
  });
};

export {deleteTodo, updateTodo, createTodo, getTodos, getTodo};