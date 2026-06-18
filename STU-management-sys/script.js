let selectedRow = null;

function editStudent(button) {
selectedRow = button.parentElement.parentElement;

```
document.getElementById("studentId").value = selectedRow.cells[0].innerText;
document.getElementById("studentName").value = selectedRow.cells[1].innerText;
document.getElementById("department").value = selectedRow.cells[2].innerText;
document.getElementById("email").value = selectedRow.cells[3].innerText;
document.getElementById("phone").value = selectedRow.cells[4].innerText;
```

}

document.getElementById("updateBtn").addEventListener("click", function () {

```
if (selectedRow == null) {
    alert("Please click Edit first");
    return;
}

selectedRow.cells[0].innerText =
    document.getElementById("studentId").value;

selectedRow.cells[1].innerText =
    document.getElementById("studentName").value;

selectedRow.cells[2].innerText =
    document.getElementById("department").value;

selectedRow.cells[3].innerText =
    document.getElementById("email").value;

selectedRow.cells[4].innerText =
    document.getElementById("phone").value;

alert("Student Updated Successfully!");
```

});
