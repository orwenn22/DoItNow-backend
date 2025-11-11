import fs from 'fs';
import readline from 'readline';

const BASE_URL = 'http://localhost:8080/api';
const TOKEN_FILE = './token.txt';

async function main() {
    try {
        // check for token
        if (!fs.existsSync(TOKEN_FILE)) {
            console.log('no token found. run login.js first.');
            return;
        }

        const token = fs.readFileSync(TOKEN_FILE, 'utf-8').trim();

        // fetch user profile
        const profileRes = await fetch(`${BASE_URL}/user/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const profileData = await profileRes.json();

        if (!profileRes.ok) {
            console.error('Failed to fetch profile:', profileData);
            return;
        }

        console.log('\nUser Profile:');
        console.log(`User: ${profileData.userName} (#${profileData.userId})`);

        // display entries
        const entries = [];

        console.log('\n📂 Categories / Lists / Entries:');
        if (profileData.categories?.length) {
            for (const cat of profileData.categories) {
                console.log(`  📁 [${cat.categoryId}] ${cat.categoryName}`);
                if (cat.lists?.length) {
                    for (const list of cat.lists) {
                        console.log(`    🗒 [${list.listId}] ${list.listName}`);
                        if (list.entries?.length) {
                            for (const entry of list.entries) {
                                console.log(
                                    `      ✏ [${entry.entryId}] ${entry.entryTitle} (status: ${entry.entryStatus})`
                                );
                                entries.push(entry);
                            }
                        } else {
                            console.log('      (no entries)');
                        }
                    }
                } else {
                    console.log('    (no lists)');
                }
            }
        } else {
            console.log('(no categories found)');
        }

        if (!entries.length) {
            console.log('\nno entries found to toggle.');
            return;
        }

        // ask for entry ID
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        const ask = (q) => new Promise(res => rl.question(q, res));

        const entryId = await ask('\nEnter the entry ID to toggle: ');
        rl.close();

        if (entryId === "") {
            console.log('entryId is required.');
            return;
        }

        // call /api/entry/toggle
        const toggleRes = await fetch(`${BASE_URL}/entry/toggle`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ entryId: parseInt(entryId) })
        });

        const toggleData = await toggleRes.json();

        // display response
        console.log('\nresponse:');
        console.log(toggleData);

        if (toggleRes.ok) {
            console.log(`✅ entry #${entryId} toggled successfully.`);
        } else {
            console.log('failed to toggle entry.');
        }

    } catch (err) {
        console.error('error:', err);
    }
}

main();
