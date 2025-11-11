import readline from 'readline';
import fs from 'fs';

const BASE_URL = 'http://localhost:8080/api/auth';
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
        const userEmail = await ask('Enter email: ');
        const userPassword = await ask('Enter password: ');

        const res = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userEmail, userPassword }),
        });

        const data = await res.json();
        console.log('\nresponse:', data);

        if (data.token) {
            fs.writeFileSync(TOKEN_FILE, data.token);
            console.log(`token saved to ${TOKEN_FILE}`);
        }
    } catch (err) {
        console.error('error:', err);
    } finally {
        rl.close();
    }
}

main();
