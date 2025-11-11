import fs from 'fs';
import readline from 'readline';

const BASE_URL = 'http://localhost:8080/api';
const TOKEN_FILE = './token.txt';

async function main() {
    try {
        if (!fs.existsSync(TOKEN_FILE)) {
            console.log('no token found, run login.js first.');
            return;
        }

        const token = fs.readFileSync(TOKEN_FILE, 'utf-8').trim();

        //fetch /me profile
        const profileRes = await fetch(`${BASE_URL}/user/me`, {
            headers: { 'Authorization': `Bearer ${token}` },
        });

        const profileData = await profileRes.json();

        if (!profileRes.ok) {
            console.error('failed to fetch profile:', profileData);
            return;
        }

        console.log('\nUser Profile:');
        console.log(`User ID: ${profileData.userId}`);
        console.log(`User Name: ${profileData.userName}`);

        console.log('\nCategories:');
        if (profileData.categories?.length) {
            profileData.categories.forEach(cat => {
                console.log(`  - [${cat.categoryId}] ${cat.categoryName}`);
            });
        } else {
            console.log('  (no categories found)');
            return;
        }

        //ask for categoryId and listName
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const ask = (q) => new Promise(res => rl.question(q, res));

        const categoryId = await ask('\nEnter category ID to create list in: ');
        const listName = await ask('Enter new list name: ');
        rl.close();

        if (!categoryId || !listName) {
            console.log('both category ID and list name are required.');
            return;
        }

        //call /api/list/create
        const createRes = await fetch(`${BASE_URL}/list/create`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ categoryId: parseInt(categoryId), listName })
        });

        const createData = await createRes.json();

        //display result
        console.log('\nResponse:');
        console.log(createData);

        if (createRes.ok) {
            console.log(`List "${listName}" created successfully in category ${categoryId}.`);
        } else {
            console.log('Failed to create list.');
        }

    } catch (err) {
        console.error('Error:', err);
    }
}

main();
