export function calculatePerDay(totalBudget, days) {
    return Math.round(totalBudget / days);
}

export default function createIdGenerator(start = 1) {
    let id = start;
    return function () {
        return id++;
    }
}
