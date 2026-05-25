
const API_URL='http://localhost:3000';

async function testLogin(payload, testName) {
    console.log('\n ${testName}');
    console.log('Payload: ', JSON.stringify(payload));

    const response = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(payload)
    });
    const data = await response.json();
    console.log(data);
    const result = response.ok ? 'Exito (Vulnerable)'
                                : 'Fallo (Seguro)';
    console.log('${result} - Status: ${response.status}');
    return response.ok
};//Fin de testLogin

async function main() {
    //Test 1: Test Login normal (debe funcionar)node
    await testLogin(
        {email: 'admin@admin.com', password: 'Admin.2026#'},
        '1. Login Normal'
    )
    //Test 2: Intento de password con $ne  (debe de fallar)
    await testLogin(
        {email: 'admin@admin.com', password: {'$ne' : null}},
        '2. Attaque en password'
    )
    //Test 2: Intento de password con $ne  (debe de fallar)
    await testLogin(
        {email: 'admin@admin.com', password: {'$ne' : null}},
        '2. Attaque en password'
    )


}7//FIN DE main
main().catch(console.error);