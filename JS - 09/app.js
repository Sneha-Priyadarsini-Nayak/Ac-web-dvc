let images = document.getElementsByClassName("oldImg");
for(let i =0;i<images.length;i++)
    {
        images[i].src = "assets/spiderman_img.png";
        console.log(`value of image no. ${i} is changed.`);
    }
    console.dir(document.querySelector("h1"));
    
