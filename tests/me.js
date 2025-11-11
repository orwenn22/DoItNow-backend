import fs from 'fs';

const BASE_URL = 'http://localhost:8080/api/user';
const TOKEN_FILE = './token.txt';

async function main() {
    try {
        if (!fs.existsSync(TOKEN_FILE)) {
            console.log('no token found. rerun login.js.');
            return;
        }

        const token = fs.readFileSync(TOKEN_FILE, 'utf-8').trim();

        const res = await fetch(`${BASE_URL}/me`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        const data = await res.json();
        console.log('\nresponse:', data);
    } catch (err) {
        console.error('error:', err);
    }
}

main();
