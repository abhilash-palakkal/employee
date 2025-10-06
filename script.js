
    var employees = [];
    var editIndex = -1;

    // Load employees from localStorage
    // window.onload = function() {
    //   var saved = localStorage.getItem("employees");
    //   if(saved) {
    //     employees = JSON.parse(saved);
    //     showList();
    //   }
    // }

    function addEmployee() {
      var name = document.getElementById("name").value;
      var phone = document.getElementById("phone").value;

      if(name === "" || phone === "") {
        alert("Please enter both name and phone");
        return;
      }

      if(editIndex === -1) {
        // Add new employee
        employees.push({name: name, phone: phone});
      } else {
        // Edit existing employee
        employees[editIndex].name = name;
        employees[editIndex].phone = phone;
        editIndex = -1;
      }

      localStorage.setItem("employees", JSON.stringify(employees));

      // Clear input
      document.getElementById("name").value = "";
      document.getElementById("phone").value = "";

      showList();
    }

    function showList() {
      var listDiv = document.getElementById("employeeList");
      listDiv.innerHTML = "";

      for(var i = 0; i < employees.length; i++) {
        var emp = employees[i];

        listDiv.innerHTML += "<div class='employee-item'>"
          + emp.name + " - " + emp.phone
          + " <button onclick='editEmployee(" + i + ")'>Edit</button>"
          + " <button onclick='deleteEmployee(" + i + ")'>Delete</button>"
          + "</div>";
      }
    }

    function editEmployee(index) {
      document.getElementById("name").value = employees[index].name;
      document.getElementById("phone").value = employees[index].phone;
      editIndex = index;
    }

    function deleteEmployee(index) {
      if(confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        localStorage.setItem("employees", JSON.stringify(employees));
        showList();
      }
    }
  