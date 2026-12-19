import { calculatePerDay } from "./tripHelpers.js";
import createIdGenerator from "./tripHelpers.js";

const nextId = createIdGenerator(101);

console.log(nextId());
console.log(nextId());

const perDayCost = calculatePerDay(24000, 4);
console.log(perDayCost);
