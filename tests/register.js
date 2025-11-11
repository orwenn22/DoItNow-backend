import readline from 'readline';

const BASE_URL = 'http://localhost:8080/api/auth';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
    try {
        const userName = await ask('Enter username: ');
        const userEmail = await ask('Enter email: ');
        const userPassword = await ask('Enter password: ');

        const res = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userName, userEmail, userPassword }),
        });

        const data = await res.json();
        console.log('\nresponse:', data);
    } catch (err) {
        console.error('error:', err);
    } finally {
        rl.close();
    }
}

main().then(r => "done");
