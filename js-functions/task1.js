// Function declaration

function RectangleArea(width, height) {
  return width * height;
}

const declarationResult = RectangleArea(5, 10);

console.log("Function declaration:", declarationResult);


// Function expression

const RectangleAreaExpression = function (width, height) {
  return width * height;
};

const expressionResult = RectangleAreaExpression(6, 10);

console.log("Function expression:", expressionResult);


// Arrow function

const RectangleAreaArrow = (width, height) => {
  return width * height;
};

const arrowResult = RectangleAreaArrow(7, 10);

console.log("Arrow function:", arrowResult);