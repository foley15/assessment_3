const nameInput = document.getElementById('nameInput')
const gradeInput = document.getElementById('gradeInput')
const addBtn = document.getElementById('addBtn')

// Shows initial array state from our empty array or data from local storage
let students = JSON.parse(localStorage.getItem('studentData')) || [];
let nextId = parseInt(localStorage.getItem('nextIdCounter')) || 1;

// Call updateUI immediately so the saved data shows up on page load
updateUI();

addBtn.addEventListener('click', addstudents)

function saveToLocalStorage() {
    localStorage.setItem('studentData', JSON.stringify(students));
    localStorage.setItem('nextIdCounter', nextId.toString());
    }

function addstudents () {

    const name = nameInput.value.trim()
    const grade = parseFloat(gradeInput.value)

    if (name === '' || isNaN(grade) || grade < 0 || grade > 100) {
        alert('Please enter a valid name and grade between 0 and 100')
        console.log(name, grade)
        return
    }
    
    //Create student object
    const newStudent = {
        id: nextId,
        name: name,
        grade: grade
    }
    
    //Increment counter for new student
    nextId++
    students.push(newStudent)
    nameInput.value = ''
    gradeInput.value = ''

    saveToLocalStorage()

    updateUI()
}

function deleteStudent(id) {
    //Filter out the student with the matching id
    students = students.filter(student => student.id !== id)
    
    saveToLocalStorage()

    updateUI()
}

function calculateAverage() {
    if(students.length === 0)
        return 0
        const total = students.reduce((sum, student) => sum + student.grade, 0)
        return (total/students.length).toFixed(2)
}

function updateUI() {
    const listElement = document.getElementById('studentList')
    const averageGrade = document.getElementById('averageDisplay')

    listElement.innerHTML = ''
    students.forEach(student => {
        const li = document.createElement('li')

     //Displaying list of students .
        li.innerHTML = `<span class="studentId"><strong>#${student.id}</strong></span> <span class="studentName">${student.name}</span> <span class="studentGrade">${student.grade}</span> <button class="deleteBtn" onclick="deleteStudent(${student.id})">Remove</button>`
        listElement.appendChild(li)

        //Highlight students who scored above average.
        if(student.grade > Number(calculateAverage())) {
        li.style.backgroundColor = '#f4f4f9'
    }
    })

    averageGrade.innerText = calculateAverage()
}



