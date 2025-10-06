const getDetails= async()=>{
    const params= new URLSearchParams(window.location.search);
    const userId= params.get("userId");
    const response= await axios.get(`http://ums12.runasp.net/api/users/${userId}`);

    console.log(userId);
    document.querySelector(".user-name").textContent+=response.data.data.name;
    document.querySelector(".user-email").textContent+=response.data.data.email;
    document.querySelector(".user-age").textContent+=response.data.data.age;

}

getDetails();