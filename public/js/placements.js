// public/js/placements.js
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.querySelector('#placements-table tbody');

    fetch('/api/placements')
        .then(response => response.json())
        .then(placements => {
            if (!placements || placements.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="3">No placement opportunities available right now.</td></tr>';
                return;
            }

            const rows = placements.map(p => `
                <tr>
                    <td>${p.company}</td>
                    <td>${p.role}</td>
                    <td>${p.package}</td>
                </tr>
            `).join('');

            tableBody.innerHTML = rows;
        })
        .catch(error => {
            console.error('Error fetching placements:', error);
            tableBody.innerHTML = '<tr><td colspan="3">Could not load placements data.</td></tr>';
        });
});