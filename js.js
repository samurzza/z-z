let parent = document.querySelector(`div.parent`);

fetch(`/data.json`)
  .then((a) => a.json())
  .then((a) => {
    for (let i = 0; i < a.length; i++) {
      let meal = document.createElement(`div`);
      meal.setAttribute(`class`, `meal`);
      // ____________________________________________
      let img = document.createElement(`img`);
      img.setAttribute(`src`, a[i].image.desktop);
      img.setAttribute(`id`, `img`);

      meal.appendChild(img);
      // ____________________________________________
      let bottun = document.createElement(`button`);
      bottun.setAttribute(`class`, `addCar`);

      let imgINbottun = document.createElement(`img`);
      imgINbottun.setAttribute(`src`, `/assets/images/icon-add-to-cart.svg`);

      bottun.appendChild(imgINbottun);

      let txt = document.createTextNode(`Add to Cart`);

      bottun.appendChild(txt);

      meal.appendChild(bottun);
      //   ______________________________________________________________

      let bottunAddCar = document.createElement(`button`);
      bottunAddCar.setAttribute(`class`, `add`);
      bottunAddCar.style.display = `none`;
      // ____________________________________________

      let imgINbottunmainec = document.createElement(`img`);
      imgINbottunmainec.setAttribute(
        `src`,
        `/assets/images/icon-decrement-quantity.svg`
      );
      imgINbottunmainec.setAttribute(`id`, `maines`);

      bottunAddCar.appendChild(imgINbottunmainec);

      // _____

      let span1 = document.createElement(`span`);
      let numb = document.createTextNode(0);

      span1.appendChild(numb);

      bottunAddCar.appendChild(span1);
      // _____

      let imgINbottunplace = document.createElement(`img`);
      imgINbottunplace.setAttribute(
        `src`,
        `/assets/images/icon-increment-quantity.svg`
      );
      imgINbottunplace.setAttribute(`id`, `place`);

      bottunAddCar.appendChild(imgINbottunplace);

      meal.appendChild(bottunAddCar);
      // ____________________________________________
      let type = document.createElement(`p`);
      let txttype = document.createTextNode(a[i].category);
      type.setAttribute(`class`, `type`);
      type.appendChild(txttype);
      meal.appendChild(type);

      let mealName = document.createElement(`p`);
      mealName.setAttribute(`class`, `mealName`);
      let txtmealName = document.createTextNode(a[i].name);
      mealName.appendChild(txtmealName);
      meal.appendChild(txtmealName);

      let price = document.createElement(`p`);
      price.setAttribute(`class`, `price`);
      let txtprice = document.createTextNode("$" + a[i].price.toFixed(2));
      price.appendChild(txtprice);
      meal.appendChild(price);
      // ____________________________________________

      parent.appendChild(meal);

      let pla = document.querySelectorAll(`button.add span`);

      // ____________________________________________###############################

      let cart = document.querySelector(`div.car .content`);
      let hid = document.querySelector(`div.car .content .hid`);
      let h2 = document.querySelector(`div.car h2 span`);

      bottun.addEventListener(`click`, function () {
        // let im = document.querySelector(`#img`);

        // console.log(im);

        img.style.border = `2px solid hsl(14, 86%, 42%)`;

        bottun.style.display = `none`;
        bottunAddCar.style.display = `flex`;
        pla[i].textContent++;
        +h2.textContent++;

        if (+h2.textContent === 1) {
          hid.style.display = `none`;
          let pey = document.querySelector(`.pey`);
          pey.style.display = `block`;
        }
      });

      bottun.addEventListener(`click`, function () {
        let getImg = document.querySelectorAll(`.meal #img`);
        let copyImg = getImg[i].cloneNode(true);

        let food = document.createElement(`div`);
        food.setAttribute(`class`, `food`);

        let foodName = document.createElement(`p`);
        foodName.setAttribute(`class`, `foodName`);
        foodName.appendChild(document.createTextNode(a[i].name));

        food.appendChild(foodName);

        let tafasil = document.createElement(`div`);
        tafasil.setAttribute(`class`, `tafasil`);

        let math = document.createElement(`p`);
        math.setAttribute(`class`, `math`);
        math.appendChild(document.createTextNode(+pla[i].textContent));

        let salery = document.createElement(`p`);
        salery.setAttribute(`class`, `salery`);
        salery.textContent = a[i].price.toFixed(2);

        let total = document.createElement(`p`);
        total.setAttribute(`class`, `total`);
        let y = +a[i].price * +pla[i].textContent;
        total.textContent = y.toFixed(2);

        let span$ = document.createElement(`span`);
        span$.setAttribute(`class`, `daler`);
        span$.textContent = `$`;

        let span3 = document.createElement(`span`);
        span3.setAttribute(`class`, `daler`);
        span3.textContent = `@`;

        let spanx = document.createElement(`span`);
        spanx.setAttribute(`class`, `daler x`);
        spanx.textContent = `x`;

        let imgx = document.createElement(`img`);
        imgx.setAttribute(`src`, `/assets/images/icon-remove-item.svg`);

        tafasil.appendChild(math);
        tafasil.appendChild(spanx);
        tafasil.appendChild(span3);
        tafasil.appendChild(salery);
        tafasil.appendChild(span$);
        tafasil.appendChild(total);
        tafasil.appendChild(imgx);

        food.appendChild(tafasil);

        let hr = document.createElement(`hr`);

        food.prepend(copyImg);
        food.appendChild(hr);

        cart.appendChild(food);
        imgINbottunplace.addEventListener(`click`, function () {
          +math.textContent++;

          let u = +math.textContent * +salery.textContent;
          total.textContent = u.toFixed(2);
        });

        imgINbottunmainec.addEventListener(`click`, function () {
          +math.textContent--;

          let u = +math.textContent * +salery.textContent;
          total.textContent = u.toFixed(2);

          if (+math.textContent === 0) {
            food.remove();
          }
        });

        let food_img = document.querySelectorAll(`.food div.tafasil img`);

        for (let i = 0; i < food_img.length; i++) {
          food_img[food_img.length - 1].addEventListener(`click`, function () {
            h2.textContent -= math.textContent;
            math.textContent = 0;
            pla[pla.length - 1].textContent -= pla[pla.length - 1].textContent;
            food.remove();
            bottun.style.display = `block`;
            bottunAddCar.style.display = `none`;

            if (+h2.textContent === 0) {
              hid.style.display = `block`;
              let pey = document.querySelector(`.pey`);
              pey.style.display = `none`;
            }
          });
        }
      });

      // ________________________________#############################____________

      imgINbottunplace.addEventListener(`click`, function () {
        +pla[i].textContent++;
        +h2.textContent++;
      });

      imgINbottunmainec.addEventListener(`click`, function () {
        pla[i].textContent--;
        +h2.textContent--;

        if (pla[i].textContent <= 0) {
          bottun.style.display = `block`;
          bottunAddCar.style.display = `none`;
        }

        if (+h2.textContent === 0) {
          hid.style.display = `block`;
          let nonePey = document.querySelector(`div.pey`);

          nonePey.style.display = `none`;
        }
      });
    }

    // ##########################################################################

    // #####################################################################

    let addBu = document.querySelectorAll(`.addCar`);

    for (let i = 0; i < addBu.length; i++) {
      let carToplam = document.querySelector(`.carToplam`);

      addBu[i].addEventListener(`click`, function () {
        let ar = [];
        let bu = document.querySelectorAll(`p.total`);

        for (let i = 0; i < bu.length; i++) {
          ar.push(bu[i].innerHTML);
        }

        let toplam = 0;

        ar.map((a) => (toplam = +a + toplam));

        carToplam.textContent = `$` + toplam.toFixed(2);
        // /_________________________________________________________/

        let food_img = document.querySelectorAll(`.food div.tafasil img`);

        food_img[food_img.length - 1].addEventListener(`click`, function () {
          let ar = [];
          let bu = document.querySelectorAll(`p.total`);

          for (let i = 0; i < bu.length; i++) {
            ar.push(bu[i].innerHTML);
          }

          let toplam = 0;

          ar.map((a) => (toplam = +a + toplam));

          carToplam.textContent = `$` + toplam.toFixed(2);
        });

        // /_________________________________________________________/

        let place = document.querySelectorAll(`img#place`);
        let maines = document.querySelectorAll(`img#maines`);

        for (let i = 0; i < place.length; i++) {
          place[i].addEventListener(`click`, function () {
            let ar = [];
            let bu = document.querySelectorAll(`p.total`);
            for (let i = 0; i < bu.length; i++) {
              ar.push(bu[i].innerHTML);
            }

            let toplam = 0;

            ar.map((a) => (toplam = +a + toplam));

            carToplam.textContent = `$` + toplam.toFixed(2);
          });

          maines[i].addEventListener(`click`, function () {
            let ar = [];
            let bu = document.querySelectorAll(`p.total`);
            for (let i = 0; i < bu.length; i++) {
              ar.push(bu[i].innerHTML);
            }

            let toplam = 0;

            ar.map((a) => (toplam = +a + toplam));

            carToplam.textContent = `$` + toplam.toFixed(2);
          });
        }
      });
    }
  });

document.body.appendChild(parent);

let conferm = document.querySelector(`.car button.conferm`);

let confirmBtn = document.querySelector(`.confirmBtn`);

let modalContent = document.querySelector(`.modalContent`);

let carTotal = document.querySelector(`.car .carTotal`);

let car = document.querySelector(`.car`);

conferm.addEventListener(`click`, function () {
  confirmBtn.style.display = `flex`;

  let content = document.querySelector(`.content`);

  let contentCopy = content.cloneNode(true);

  let carTotal = document.querySelector(`.car .carTotal`);

  let carTotalCopy = carTotal.cloneNode(true);

  modalContent.appendChild(contentCopy);

  modalContent.appendChild(carTotalCopy);

  car.style.display = `none`;
});

let closeModal = document.getElementById(`closeModal`);

closeModal.addEventListener(`click`, () => {
  confirmBtn.style.display = `none`;
  window.location.reload();

  car.style.display = `block`;
});
