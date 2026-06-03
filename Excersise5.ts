async function getAccount(){
    const response = await fetch('/accounts');
    const data = await response.json();
    return data;
}