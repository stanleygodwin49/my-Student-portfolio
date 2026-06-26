 
        const taskInput=document.getElementById("taskInput");
        const addBtn=document.getElementById("addBtn");
        const taskList=document.getElementById("taskList");
        addBtn.addEventListener('click', ()=>{
            if(taskInput.value.trim() === ""){
                alert("please enter a task");
                return;
            }
            const li=document.createElement("li")
            li.innerHTML=` 
               <span>${taskInput.value}</span>
               <div>
                  <button class="complete">Complete</button>
                   <button class="delete">Delete</button>
                </div>
                `;
                taskList.appendChild(li);
                taskInput.value="";
        });
        taskList.addEventListener('click',(e)=>{

            if(e.target.classList.contains("complete")) {
                const task=e.target
                   .parentElement
                   .parentElement;
                   task.classList.toggle("Done");
            }
            if (e.target.classList.contains("delete")){
                const task=e.target
                   .parentElement
                   .parentElement;
                   task.remove();

            }
        });
    
        //contact us//
        const form=document.querySelector("#contactForm");
        const error=document.querySelector("#error");
      if(form) {
        form.addEventListener('submit', e=> {
            e.preventDefault();

            const name=document.querySelector("#name").value.trim();
            const email=document.querySelector("#email").value.trim();
            const phone=document.querySelector("#phone").value.trim();
            const message=document.querySelector("#message").value.trim();

            if(!name || !email || !phone || !message)
                return error.textContent="All field are required";

            if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                return error.textContent="Invalid email";

            if(!/^\d+$/.test(phone));
                return error.textContent="phone number must contain only digits";

                error.textContent="message sent successfully!";
                form.reset();

        });
     };