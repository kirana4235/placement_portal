document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.querySelector('#internships-table tbody');

    fetch('/api/internships')
        .then(response => response.json())
        .then(internships => {
            if (internships.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="4">No internships available at the moment.</td></tr>';
                return;
            }

            const rows = internships.map(internship => `
                <tr>
                    <td>${internship.company}</td>
                    <td>${internship.role}</td>
                    <td>${internship.stipend}</td>
                    <td><button class="apply-btn" data-job-id="${internship.id}">Apply</button></td>
                </tr>
            `).join('');

            tableBody.innerHTML = rows;
        })
        .catch(error => {
            console.error('Error fetching internships:', error);
            tableBody.innerHTML = '<tr><td colspan="4">Could not load internships.</td></tr>';
        });
});

// You can also include the "Apply" button logic here from script.js
// or load both script.js and internships.js in internships.html