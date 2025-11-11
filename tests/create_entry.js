import fs from 'fs';
import readline from 'readline';

const BASE_URL = 'http://localhost:8080/api';
const TOKEN_FILE = './token.txt';

async function main() {
    try {
        //check token
        if (!fs.existsSync(TOKEN_FILE)) {
            console.log("no token found rerun login.js.");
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

        //display categories and lists
        if (profileData.categories?.length) {
            console.log('\n📁 Categories and Lists:');
            for (const cat of profileData.categories) {
                console.log(`  [${cat.categoryId}] ${cat.categoryName}`);
                if (cat.lists?.length) {
                    for (const list of cat.lists) {
                        console.log(`    → [${list.listId}] ${list.listName}`);
                    }
                } else {
                    console.log('    (no lists)');
                }
            }
        } else {
            console.log('\n(no categories or lists found)');
            return;
        }

        //ask for listId and entryTitle
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const ask = (q) => new Promise(res => rl.question(q, res));

        const listId = await ask('\nEnter the list ID to add the entry to: ');
        const entryTitle = await ask('Enter the entry title: ');
        rl.close();

        if (!listId || !entryTitle) {
            console.log('Both list ID and entry title are required.');
            return;
        }

        //call /api/entry/create
        const createRes = await fetch(`${BASE_URL}/entry/create`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ listId: parseInt(listId), entryTitle })
        });

        const createData = await createRes.json();

        //display result
        console.log('\nResponse:');
        console.log(createData);

        if (createRes.ok) {
            console.log(`✅ Entry "${entryTitle}" created successfully in list ${listId}.`);
        } else {
            console.log('Failed to create entry.');
        }

    } catch (err) {
        console.error('Error:', err);
    }
}

main();
