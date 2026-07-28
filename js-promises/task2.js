function fetchTodo() {
  return fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Todo request failed: ${response.status}`);
      }

      return response.json();
    });
}

function fetchUser() {
  return fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`User request failed: ${response.status}`);
      }

      return response.json();
    });
}

const allPromises = Promise.all([fetchTodo(), fetchUser()]);

allPromises
  .then((results) => {
    console.log("Promise.all result:");
    console.log(results);
  })
  .catch((error) => {
    console.error("Promise.all error:", error.message);
  });

const racePromises = Promise.race([fetchTodo(), fetchUser()]);

racePromises
  .then((result) => {
    console.log("Promise.race result:");
    console.log(result);
  })
  .catch((error) => {
    console.error("Promise.race error:", error.message);
  });