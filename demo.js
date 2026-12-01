const BASE_URL = 'http://localhost:3000';

async function runDemo() {
    try {
        console.log('\n===== STUDENT MANAGEMENT SYSTEM =====');

        // 1. Check server
        console.log('\n1. Checking server...');
        let response = await fetch(`${BASE_URL}/`);
        console.log(await response.text());

        // 2. Check database
        console.log('\n2. Checking database...');
        response = await fetch(`${BASE_URL}/test-db`);
        console.log(await response.json());

        // 3. Add student
        console.log('\n3. Adding student...');
        response = await fetch(`${BASE_URL}/students`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Demo Student',
                email: `demo${Date.now()}@example.com`,
                age: 21
            })
        });

        const added = await response.json();
        console.log(added);

        if (!response.ok) throw new Error('Student creation failed');

        const id = added.studentId;

        // 4. View all students
        console.log('\n4. Viewing all students...');
        response = await fetch(`${BASE_URL}/students`);
        console.log(await response.json());

        // 5. View one student
        console.log('\n5. Viewing one student...');
        response = await fetch(`${BASE_URL}/students/${id}`);
        console.log(await response.json());

        // 6. Update student
        console.log('\n6. Updating student...');
        response = await fetch(`${BASE_URL}/students/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Demo Student Updated',
                email: `demo${Date.now()}@example.com`,
                age: 22
            })
        });
        console.log(await response.json());

        // 7. Delete student
        console.log('\n7. Deleting student...');
        response = await fetch(`${BASE_URL}/students/${id}`, {
            method: 'DELETE'
        });
        console.log(await response.json());

        // 8. Verify deletion
        console.log('\n8. Verifying deletion...');
        response = await fetch(`${BASE_URL}/students/${id}`);
        console.log(await response.json());

        console.log('\n===== DEMO COMPLETED =====');

    } catch (error) {
        console.log('Demo failed:', error.message);
    }
}

runDemo();
