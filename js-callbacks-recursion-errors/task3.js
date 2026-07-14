function divide(numerator, denominator) {
    if (typeof numerator !== "number" || typeof denominator !== "number") {
        throw new Error("Both arguments must be numbers");
    }

    if (denominator === 0) {
        throw new Error("Cannot divide by zero");
    }

    return numerator / denominator;
}

try {
    const result = divide(10, 2);
    console.log(result);
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Execution finished");
}

try {
    const result = divide(10, 0);
    console.log(result);
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Execution finished");
}

try {
    const result = divide("10", 2);
    console.log(result);
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Execution finished");
}