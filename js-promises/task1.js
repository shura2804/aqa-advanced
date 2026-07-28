function printTextWithDelay(text, milliseconds) {
  setTimeout(() => {
    console.log(text);
  }, milliseconds);
}

printTextWithDelay("Hello after 2 seconds", 2000);