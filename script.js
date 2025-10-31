//
function fetchUserAndSummarize(){
const fetchUsers = `https://jsonplaceholder.typicode.com/users`;
fetch(fetchUsers)
.then((response) => {
     if (!response.ok){
        throw new Error(`No Network ! Connection try again later ${response.status}` )
     } 
     console.log(response);
     return response.json();

})
.then((user)=>{
    
 const filter = user.filter((user)=> user.address.city.charAt(0).includes(("S")))
    .map((user) =>({
      id: user.id, 
      name: user.name,
      company: user.company.name,
    }
  ))
  .forEach((user)=>{console.log(`user Id ${user.id} ${user.name} works at ${user.company}`) } )
  return user;
})

.catch((err)=> console.error(err.mesage));
}; 
fetchUserAndSummarize()
function testError(){
  const fetchError = `https://jsonplaceholder.typicode.com/u5ers`;
  fetch(fetchError)
  .then((response)=>{
    if (!response.ok){
      throw new Error("Network Failure the site is invalid")
    }
    console.log(response);
    return response.json();
  })
  .catch((err)=>console.error(err.message));
};
testError()

