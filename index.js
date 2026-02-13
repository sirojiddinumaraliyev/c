const colors = document.querySelectorAll('.color');

colors.forEach(color => {
    color.addEventListener('click', function () {


        colors.forEach(item => {
            item.classList.remove('active');
        });


        color.classList.add('active');

        if (color.classList.contains("del")) {
            document.body.style.backgroundColor = "white";
          
        }

        if (color.classList.contains("red")) {
            document.body.style.backgroundColor = "red";
             
        }

        if (color.classList.contains("yellow")) {
            document.body.style.backgroundColor = "yellow";
           
        }

        if (color.classList.contains("blue")) {
            document.body.style.backgroundColor = "blue";
              
        }

        if (color.classList.contains("black")) {
            document.body.style.backgroundColor = "black";
             
        }



    });
});