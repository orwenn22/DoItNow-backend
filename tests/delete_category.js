import fs from 'fs';
import readline from 'readline';

const BASE_URL = 'http://localhost:8080/api';
const TOKEN_FILE = './token.txt';

async function main() {
    try {
        //check token
        if (!fs.existsSync(TOKEN_FILE)) {
            console.log('no token found. Run login.js first.');
            return;
        }

        const token = fs.readFileSync(TOKEN_FILE, 'utf-8').trim();

        // fetch user profile
        const profileRes = await fetch(`${BASE_URL}/user/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const profileData = await profileRes.json();

        if (!profileRes.ok) {
            console.error('❌ Failed to fetch profile:', profileData);
            return;
        }

        console.log('\nUser Profile:');
        console.log(`User: ${profileData.userName} (#${profileData.userId})`);

        //show categories
        const categories = profileData.categories || [];

        if (categories.length === 0) {
            console.log('\n⚠️ No categories found.');
            return;
        }

        console.log('\n📁 Categories:');
        for (const cat of categories) {
            console.log(
                `  [${cat.categoryId}] ${cat.categoryName}${cat.isShared ? ' (shared)' : ''}`
            );
        }

        //ask for category ID
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const ask = (q) => new Promise(res => rl.question(q, res));

        const categoryId = await ask('\nEnter the category ID to delete: ');
        rl.close();

        if (categoryId === "") {
            console.log('categoryId is required.');
            return;
        }

        //call /api/category/delete
        const deleteRes = await fetch(`${BASE_URL}/category/delete`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ categoryId: parseInt(categoryId) })
        });

        const deleteData = await deleteRes.json();

        //show response
        console.log('\nResponse:');
        console.log(deleteData);

        if (deleteRes.ok && deleteData.result) {
            console.log(`✅ Category #${categoryId} deleted successfully.`);
        } else {
            console.log(`⚠️ Failed to delete category #${categoryId}.`);
        }

    } catch (err) {
        console.error('Error:', err);
    }
}

main();
