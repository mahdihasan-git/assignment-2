


function isElevatorSafe(weights) {
  // guard against non-array input first
    if (!Array.isArray(weights)) {
        return "Invalid";
    }

    let totalWeight = 0;

    for (let i = 0; i < weights.length; i++) {
       
        if (typeof weights[i] !== "number") {
            return "Invalid";
        }
        totalWeight += weights[i];
    }

    if (totalWeight <= 400) {
        return true;
    } else {
        return false;
    }
}