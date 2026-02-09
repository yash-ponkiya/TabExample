export function createTodos() {
  const todos = [];
  for (let i = 0; i < 50; i++) {
    todos.push({
      id: i,
      text: 'Todo ' + (i + 1),
      completed: Math.random() > 0.5,
    });
  }
  return todos;
}

export function filterTodos(todos, tab) {
  console.log(
    '[ARTIFICIALLY SLOW] Filtering ' +
      todos.length +
      ' todos for "' +
      tab +
      '" tab.'
  );

  let startTime = performance.now();
  while (performance.now() - startTime < 500) {
  }

  return todos.filter(todo => {
    if (tab === 'all') return true;
    if (tab === 'active') return !todo.completed;
    if (tab === 'completed') return todo.completed;
    return false; 
  });
}
