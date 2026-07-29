let editRow = null;
function addrow() {
    const nameValue = document.getElementById('studentName').value;
    const rollValue = document.getElementById('studentRoll').value;
    const banglaValue = document.getElementById('banglaMarks').value;
    const englishValue = document.getElementById('englishMarks').value;

    // Fixed the missing || (OR) operators in your if statement
    if (nameValue === "" || rollValue === "" || banglaValue === "" || englishValue === "") {
        alert('Please fill all the fields');
        return false;
    }

    const noData = document.getElementById("noData");
    if (noData) {
        noData.remove();
    }

    const tableBody = document.getElementById('tableBody');
    const totalMarks = Number(banglaValue) + Number(englishValue);
    if (editRow !== null) { // existing take edit kortesi
        editRow.cells[1].textContent = nameValue
        editRow.cells[2].textContent = rollValue
        editRow.cells[3].textContent = banglaValue
        editRow.cells[4].textContent = englishValue
        editRow.cells[5].textContent = totalMarks
        editRow = null
        document.querySelector('.submit-btn').textContent = 'submit'
    } 
    
    else { // new add kortesi 
        const slNo = tableBody.rows.length + 1;

        const newRow = tableBody.insertRow(-1);
        const cell1 = newRow.insertCell(0);
        const cell2 = newRow.insertCell(1);
        const cell3 = newRow.insertCell(2);
        const cell4 = newRow.insertCell(3);
        const cell5 = newRow.insertCell(4);
        const cell6 = newRow.insertCell(5);
        const cell7 = newRow.insertCell(6); // oi action button gular jonoh new row create

        cell1.textContent = slNo;
        cell2.textContent = nameValue;
        cell3.textContent = rollValue;
        cell4.textContent = banglaValue;
        cell5.textContent = englishValue;
        cell6.textContent = totalMarks;

        // Notun edit ar delete button er jonoh

        // 1. Create Edit Button
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.className = 'action-btn edit-btn';

        // Edit Button er Logic: notun edited value gula diye niche new row create kora ar jei row edit korteso oita delete kora
        editBtn.onclick = function () {
            document.getElementById('studentName').value = nameValue;
            document.getElementById('studentRoll').value = rollValue;
            document.getElementById('banglaMarks').value = banglaValue;
            document.getElementById('englishMarks').value = englishValue;
            // nicher aita diye ager row ta delete kora hosche
           editRow = newRow
           document.querySelector('.submit-btn').textContent = 'update'
        };

        // 2. Create Delete Button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'action-btn delete-btn';

        // Delete botton er Logic: Click korle Remove the row from the table
        deleteBtn.onclick = function () {
            newRow.remove();
            updateSl();
        };

        // 3. Action column e 2 ta button append kora (cell7)
        cell7.appendChild(editBtn);
        cell7.appendChild(deleteBtn);
    }


    // ----------------------------------------

    // Clear the form fields after successful submission
    document.getElementById('studentName').value = '';
    document.getElementById('studentRoll').value = '';
    document.getElementById('banglaMarks').value = '';
    document.getElementById('englishMarks').value = '';

    return false;
}

function updateSl() {
    const tableBody = document.getElementById('tableBody')
    const rows = tableBody.getElementsByTagName('tr')
    for (let i = 0; i < rows.length; i++) {
        rows[i].cells[0].textContent = i + 1
    }
}