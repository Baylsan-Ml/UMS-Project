const getUsers=async(page)=>{
  const skip= (page-1)*5;
   const response= await axios.get(`http://ums12.runasp.net/api/users?limit=5&skip=${skip}`);
    if (response.status ==200)
      return response;
}

const displyUsers= async(page=1)=>{
  const response= await getUsers(page);
  const numberOfPages= Math.ceil(response.data.totalCount / 5);
   const result= response.data.users.map(user=>`
            <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><img src=${user.imageURL} width="200px"/></td>
            <td>
            <a href="./details.html?userId=${user.id}" target="_blank" class="btn btn-info">Details</a>
            </td>
            <td>
            <button class= 'btn btn-danger' onclick=deleteUser(${user.id})>Delete</button>
            </td>
            </tr>
            `).join (' ');
            document.querySelector(".user-data").innerHTML=result;

            let paginationLink=``;

            if(page > 1){
            paginationLink += `<li class="page-item"><button class="page-link" onclick="displyUsers(${page -1})">Previous</button></li>`;
            }else{
            paginationLink += `<li class="page-item"><button class="page-link disabled">Previous</button></li>`;
            }

            for(let i=1 ; i<= numberOfPages; i++){

              if(i==1 || i==numberOfPages || (i > page-2 && i < page+2))
              paginationLink+=`<li class="page-item"><button class="page-link ${i==page?".active":''} " onclick="displyUsers(${i})">${i}</button></li>`;
            }

            if(page < numberOfPages){
            paginationLink += `<li class="page-item"><button class="page-link" onclick="displyUsers(${parseInt(page) +1})">Next</button></li>`;
            }else{
            paginationLink += `<li class="page-item"><button class="page-link disabled" >Next</button></li>`;

            }

            document.querySelector(".pagination").innerHTML=paginationLink;

}
displyUsers();

const deleteUser=(id)=>{
    Swal.fire({
    title: "Do you want to save the changes?",
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: "Save",
    denyButtonText: `Don't save`
}).then( async (result) => {
  /* Read more about isConfirmed, isDenied below */
  if (result.isConfirmed) {

        const response=await axios.delete(`http://ums12.runasp.net/api/users/${id}`);
         if (response.status==200){
                Swal.fire("User Deleted", "", "success");
                getUsers() 
         }
  } else if (result.isDenied) {
    Swal.fire("Changes are not saved", "", "info");
  }
});
  
}
