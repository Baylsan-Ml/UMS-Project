const createForm= document.forms['createForm'];
const preview= document.querySelector("#preview");


createForm.image.addEventListener('change', ()=>{
  const file=createForm.image.files[0];

  const reader= new FileReader();
  reader.readAsDataURL(file);

  reader.onload= (e)=>{
    preview.setAttribute("src", e.target.result);
  }
})

createForm.addEventListener('submit' , async (e)=>{
      e.preventDefault();

    let formData= new FormData(createForm);
      

    //printing the data in Form Data --> we use for each//
     /*  formData.forEach((value, key)=>{
        console.log(key,value);
      }) */


      const response = await axios.post("http://ums12.runasp.net/api/users" ,formData );

      if (response==200){
        location.href= 'index.html';
      }

})