fileInput.onchange = e =>{
    preview.src = URL.createObjectURL(e.target.files[0]);

}