// Using native fetch (Node 18+)

// Using native fetch if available (Node 18+), otherwise might fail if node-fetch isn't installed. 
// Since we installed packages earlier, we didn't install node-fetch. 
// Let's assume Node 18+ which has global fetch.
// If not, I'll use http module or install node-fetch. The user has Node v22.17.1 (seen in logs), so native fetch is available.

const BASE_URL = 'http://localhost:3000/api';

async function testAPI() {
    try {
        console.log('--- Starting API Test ---');

        // 1. Register
        const email = `testuser_${Date.now()}@example.com`;
        const password = 'password123';
        console.log(`\n1. Registering user: ${email}`);

        let response = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name: 'Test User' })
        });

        let data = await response.json();
        if (!response.ok) throw new Error(`Register failed: ${JSON.stringify(data)}`);
        console.log('   Success! User ID:', data.user.id);

        // 2. Login
        console.log('\n2. Logging in...');
        response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        data = await response.json();
        if (!response.ok) throw new Error(`Login failed: ${JSON.stringify(data)}`);
        const token = data.token;
        console.log('   Success! Token received.');

        // 3. Create Project
        console.log('\n3. Creating Project...');
        response = await fetch(`${BASE_URL}/projects`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ name: 'Demo Project', description: 'Created via test script' })
        });
        data = await response.json();
        if (!response.ok) throw new Error(`Create Project failed: ${JSON.stringify(data)}`);
        const projectId = data.id;
        console.log('   Success! Project ID:', projectId);

        // 4. Create Task
        console.log('\n4. Creating Task...');
        response = await fetch(`${BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                title: 'First Task',
                projectId: projectId,
                priority: 'HIGH'
            })
        });
        data = await response.json();
        if (!response.ok) throw new Error(`Create Task failed: ${JSON.stringify(data)}`);
        const taskId = data.id;
        console.log('   Success! Task ID:', taskId);

        // 5. Get Analytics
        console.log('\n5. Fetching Analytics...');
        response = await fetch(`${BASE_URL}/analytics/project/${projectId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        data = await response.json();
        if (!response.ok) throw new Error(`Get Analytics failed: ${JSON.stringify(data)}`);
        console.log('   Success! Analytics:', data);

        console.log('\n--- API Test Completed Successfully ---');
    } catch (error) {
        console.error('\n!!! Test Failed !!!');
        console.error(error.message);
    }
}

testAPI();
