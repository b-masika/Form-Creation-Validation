async function fetchUserData() {

    const apiUrl = 'https://jsonplaceholder.typicode.com/users';
    const dataContainer = document.getElementById('api-data');

    try {
        //fetch data
        const response = await fetch(apiUrl);

        //check if response is ok
        if (!response.ok) {
            throw new Error('HTTP error! status: ${response.status}');
        }

        const users = await response.json();

        //clear loading message
        dataContainer.innerHTML = '';
        
        const userList = document.createElement('ul');

        users.forEach(user => {
            const li = document.createElement('li');
            li.textContent = user.name;
            userList.appendChild(li);
        });

        dataContainer.appendChild(userList);

        } catch (error) {
            //catch handles errors in the try block
            console.error('Error fetching data:', error);
            dataContainer.innerHTML = 'Failed to load user data.';
        }
}

document.addEventListener('DOMContentLoaded', fetchUserData);
