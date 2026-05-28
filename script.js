const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
// UL , 배열 가져옴

let todos = [];
// todos 배열 변수 선언

loadTodo();
// 저장 데이터 불러옴

function addTodo() {
    const text = todoInput.value;
     // 입력값 가져옴(입력값을 text 로 저장)
    
    if(text === "") {
        alert("할 일을 입력하세요!");
        return;
    } // 빈칸 입력시 다시 원래대로 돌아감

    todos.push(text);
    // 입력한 값 todos 배열에 저장
        
    saveTodo();
    // 로컬 스토리지 생성
 
    renderTodo();
    // 화면 출력

    todoInput.value = "";
    // 입력칸 비우기
} // 할 일 추가

function renderTodo() {
    todoList.innerHTML = "";
    // todolist 안 내용 삭제(초기화)

    for(let i = 0; i < todos.length; i++) {
       todoList.innerHTML += `
        <li>
            <span class="todo-text">${todos[i]}</span>
            <div>
                <button onclick="deleteTodo(${i})">
                삭제 
                </button>
                <button onclick="editTodo(${i})">
                수정
                </button>
                <button onclick="completeTodo(${i})">
                완료
        </button>
    </div>
</li>
        `;
    } // 반복문
} // 화면에 보여지는 것

function deleteTodo(index) {
    todos.splice(index, 1);
    // 1(2번 항목)삭제
    
    saveTodo();
    // 삭제 후 저장

    renderTodo();
    // 삭제 후 저장 후 다시 원래 화면 로딩
} // 삭제

function editTodo(index) {
    const newTodo = prompt("수정할 내용을 입력하세요");
    // 창 띄우기
    
    if(newTodo !== null) {
    // 입력값 != 0
        todos[index] = newTodo;
        // 갱신
        
        saveTodo();
        renderTodo();
    }
} // 수정

function completeTodo(index) {
    const text = document.querySelectorAll(".todo-text");
    // 투두 내용 전부 가져오기
    text[index].classList.toggle("complete");
} // 완료

function saveTodo() {
    localStorage.setItem("todo", JSON.stringify(todos));
} // 브라우저에 저장(새로고침 초기화 방지)

function loadTodo() {
    todoInput.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        addTodo();
    } 
}); // 엔터키로 입력 가능하게 해

    const data = localStorage.getItem("todo");
    // 로컬스토리지에서 투두 가져오
    if(data !== null) {
        todos = JSON.parse(data);
        // 불러온 투두 리스트 나타냄
        renderTodo();     
    }
} // 불러오기