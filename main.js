let title= document.getElementById('title');
let price= document.getElementById("price");
let taxes= document.getElementById("taxes");
let count= document.getElementById("count");
let category= document.getElementById("category");
let search= document.getElementById("search");
let ads= document.getElementById("ads");
let discount= document.getElementById("discount");
let submit= document.getElementById("submit");
let total= document.getElementById("total");
let moode = 'create';
let tmp;
let searchMoode = 'title';


// get total function
function getTotal()
    {
    const priceNum = Number(price.value || 0);
    const taxesNum = Number(taxes.value || 0);
    const adsNum = Number(ads.value || 0);
    const discountNum = Number(discount.value || 0);

    // keep your original UI behavior: if price is empty, clear total
    if(price.value === ''){
        total.innerHTML = '';
        total.style.background = "#a00d02";
        return;
    }
  const result = priceNum + taxesNum + adsNum - discountNum;

    // avoid NaN showing
    if(Number.isNaN(result)){
        total.innerHTML = '';
        total.style.background = "#a00d02";
        return;
    }

    total.innerHTML = result;
    total.style.background = "#040";
}



// we will save it in array of objects because we can have more than one product
let dataPro;
if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product);
}
else{
    dataPro = [];
}


// create product function
 function createProduct(){
    let newProduct = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    if(title.value != '' && price.value != '' && category.value != ''){

    if(moode === 'create'){
    if(newProduct.count > 1){
        for(let i = 0; i < newProduct.count; i++){
            dataPro.push(newProduct);
        }
    }else{
        dataPro.push(newProduct);
    }
}else{
    dataPro[tmp] = newProduct;
    moode = 'create';
    submit.innerHTML = 'create';
    count.style.display = 'block';
    
}

clearData();
}
        localStorage.setItem("product", JSON.stringify(dataPro));
        showData();    
}

// clear data function
function clearData(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
    total.style.background = "#a00d02";
}

//  onclick function
submit.onclick = function(){
    createProduct();
    clearData();
}

//show data in table function
function showData(){
    getTotal();
    let table = '';
    for(let i = 0; i < dataPro.length; i++){
        table += `
        <tr>
            <td>${i+1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateProduct(${i})" class="update">update</button></td>
            <td><button onclick="deleteProduct(${i})" class="delete">delete</button></td>
        </tr>
        `
    }
    document.getElementById("tbody").innerHTML = table;
    let btnDelete = document.getElementById("deleteAll");
    if(dataPro.length > 0){
        btnDelete.innerHTML = 
        `<button onclick="deleteAll()">Delete All (${dataPro.length})</button>`;  //${dataPro.length} means the number of products in the array 
    }else{
        btnDelete.innerHTML = '';   }
    }

    // delete product function
    function deleteProduct(i){
        dataPro.splice(i, 1);
        localStorage.product = JSON.stringify(dataPro);
        showData();
    }


// delete all function
function deleteAll(){
    localStorage.removeItem("product");
    dataPro.splice(0);
    showData();
}


//update product function
function updateProduct(i){
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    category.value = dataPro[i].category;
    count.style.display = 'none';
    submit.innerHTML = 'Update';
    moode = 'update';
    tmp = i;
    scroll({
        top:0,
        behavior:"smooth",
    })
    
}


// search function
function searchProduct(id){
   let search = document.getElementById("search");
   
    if( id == 'searchTitle'){
        searchMoode = 'title';
        search.placeholder = 'Search By ' + id;
        search.focus();
        
    }
    else{
        searchMoode = 'category'
        search.placeholder = 'Search By ' + id;
        search.focus();

    }
    showData();
}
//search data function when i click on search button and write something in the input field
function searchData(value){
    let table = '';

    for(let i = 0; i < dataPro.length; i++){

        if(searchMoode == 'title'){

            if(dataPro[i].title.includes(value)){
                table += `
                <tr>
                    <td>${i+1}</td>
                    <td>${dataPro[i].title}</td>
                    <td>${dataPro[i].price}</td>
                    <td>${dataPro[i].taxes}</td>
                    <td>${dataPro[i].ads}</td>
                    <td>${dataPro[i].discount}</td>
                    <td>${dataPro[i].total}</td>
                    <td>${dataPro[i].category}</td>
                    <td><button onclick="updateProduct(${i})" class="update">update</button></td>
                    <td><button onclick="deleteProduct(${i})" class="delete">delete</button></td>
                </tr>
                `;
            }

        }else{

            if(dataPro[i].category.includes(value)){
                table += `
                <tr>
                    <td>${i+1}</td>
                    <td>${dataPro[i].title}</td>
                    <td>${dataPro[i].price}</td>
                    <td>${dataPro[i].taxes}</td>
                    <td>${dataPro[i].ads}</td>
                    <td>${dataPro[i].discount}</td>
                    <td>${dataPro[i].total}</td>
                    <td>${dataPro[i].category}</td>
                    <td><button onclick="updateProduct(${i})" class="update">update</button></td>
                    <td><button onclick="deleteProduct(${i})" class="delete">delete</button></td>
                </tr>
                `;
            }

        }
    }

    document.getElementById("tbody").innerHTML = table;
}

showData(); 