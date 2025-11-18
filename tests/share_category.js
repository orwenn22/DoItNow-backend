import fs from 'fs';
import readline from 'readline';

const BASE_URL = 'http://localhost:8080/api/category';
const USER_URL = 'http://localhost:8080/api/user';
const TOKEN_FILE = './token.txt';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
    try {
        //read token
        if (!fs.existsSync(TOKEN_FILE)) {
            console.log('No token found. Run login.js first.');
            rl.close();
            return;
        }

        const token = fs.readFileSync(TOKEN_FILE, 'utf-8').trim();

        //display /me profile
        console.log("\nFetching /me profile...");
        const meRes = await fetch(`${USER_URL}/me`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const meData = await meRes.json();
        console.log("\n/me response:", meData);

        if (!meRes.ok) {
            console.log("Failed to fetch profile.");
            rl.close();
            return;
        }

        //ask for categoryId & userEmail
        const categoryId = await ask("\nEnter categoryId to share: ");
        const userEmail = await ask("Enter the email of the user to share with: ");

        //call /api/category/share
        console.log("\nSending share request...");
        const shareRes = await fetch(`${BASE_URL}/share`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ categoryId, userEmail })
        });

        const shareData = await shareRes.json();
        console.log("\n/share response:", shareData);

        rl.close();

    } catch (err) {
        console.error("Error:", err);
        rl.close();
    }
}

main();
