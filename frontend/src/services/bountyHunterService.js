export const API_URL = "http://localhost:8080/api/gerald.monsterbounty"; // your backend URL

export async function addBountyHunter(bountyHunter) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bountyHunter),
    });

    if (!response.ok) {
        throw new Error("Failed to submit application");
    }

    return await response.json();
}