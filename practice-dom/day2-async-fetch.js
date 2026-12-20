import { json } from "express";

const trip = {
    destination: "Tokyo",
    days: 5,
    totalBudget: 95000
};

const temp = JSON.stringify(trip);
console.log(temp);

const data = JSON.parse(temp);

console.log(data.destination);

function findTripAsync(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id === 1) {
                resolve({
                    id: 1,
                    destination: "Tokyo",
                    budget: 95000
                });
            } else {
                reject(new Error("Trip not found"));
            }
        }, 500);
    });
}

async function runDemo() {
    try {
        const trip = await findTripAsync(1);
        console.log("Trip found:", trip);
    } catch (error) {
        console.log("Error:", error.message);
    }
    try {
        const trip = await findTripAsync(99);
        console.log("Trip found:", trip);
    } catch (error) {
        console.log("Error:", error.message);
    }

    try {
        const res = await fetch(
            "https://countries.dev/alpha/JP?fields=name,capital"
        );

        if (!res.ok) {
            throw new Error("Failed to fetch country data");
        }

        const data = await res.json();

        console.log("Japan's capital:", data.capital);

    } catch (error) {
        console.log("Fetch error:", error.message);
    }
}

runDemo();