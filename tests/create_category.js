import fs from 'fs';
import readline from 'readline';

const BASE_URL = 'http://localhost:8080/api/category';
const TOKEN_FILE = './token.txt';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
    try {
        // Check if user token exists
        if (!fs.existsSync(TOKEN_FILE)) {
            console.log('no token found. rerun login.js.');
            return;
        }

        const token = fs.readFileSync(TOKEN_FILE, 'utf-8').trim();

        // Category name to create (change this for each test)
        const categoryName = await ask("category name");

        const res = await fetch(`${BASE_URL}/create`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ categoryName })
        });

        const data = await res.json();

        console.log('\nresponse:', data);

        if (res.ok) {
            console.log(`Category "${categoryName}" created successfully.`);
        } else {
            console.log('Failed to create category.');
        }

    } catch (err) {
        console.error('error:', err);
    } finally {
        rl.close();
    }
}

main();
