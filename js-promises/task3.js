async function fetchTodo() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/1"
  );

  if (!response.ok) {
    throw new Error(`Todo request failed: ${response.status}`);
  }

  return await response.json();
}

async function fetchUser() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users/1"
  );

  if (!response.ok) {
    throw new Error(`User request failed: ${response.status}`);
  }

  return await response.json();
}

async function getResults() {
  try {
    const allResults = await Promise.all([
      fetchTodo(),
      fetchUser()
    ]);

    console.log("Promise.all result:");
    console.log(allResults);

    const raceResult = await Promise.race([
      fetchTodo(),
      fetchUser()
    ]);

    console.log("Promise.race result:");
    console.log(raceResult);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

getResults();