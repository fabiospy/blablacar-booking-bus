const $URL = "http://10.69.4.8:3000/v1";
const $APIKEY = 123;

const $form = document.querySelector("#trips-form");

const $dialog = document.querySelector("dialog");
const $button = document.querySelector("#add-trips");
const $test = document.querySelector("#test");
const $buttonsearch = document.querySelector("#dialogshow");
const $serachDepart = document.querySelector("#resherche-depart");
const $serchArriver = document.querySelector("#search-arriver");

const $inputdepart = document.querySelector("#depart");
const $inputarriver = document.querySelector("#arriver");
const $temph = document.querySelector("#temph");
const $tempm = document.querySelector("#tempm");
const $prix = document.querySelector("#prix");
const $list = document.querySelector("#trips-list");

let total = 0;

document.addEventListener("DOMContentLoaded", async () => {
	let data = await fetch(`${URL}/trips/paris?=departure`, {
		method: "GET",
		headers: {
			'Authorization': 'Bearer 123',
			"content-type": "application/json",
		},
	});

	data = data.json();
	console.log(data);
});

// $button.addEventListener("click", (e) => {
// 	console.log("submite");
// 	e.preventDefault();
// 	$dialog.showModal();
// 	console.log("coucou");
// });

// $test.addEventListener("click", async (e) => {
// 	let data = await fetch(`${URL}/trips/`, {
// 		method: "POST",
// 		headers: {
// 			Authorization: 123,
// 			"content-type": "application/json",
// 		},
// 		body: JSON.stringify({
//       /*departure */: $inputarriver
//       /*arrival */: $inputdepart
//       /*price */: $prix
//       /*durationHours */: $temph
//       /*durationMinutes */: $tempm
//
// 	});
// }),
// 	});
// 	data = data.json();

// 	console.log(data);
// 	total++;
// });

// $buttonsearch.addEventListener("click", async (e) => {
// 	e.preventDefault();
// 	let data = await fetch(`${URL}/trips/`, {
// 		method: "GET",
// 		headers: {
// 			Authorization: 123,
// 			"content-type": "application/json",
// 		},
// 	});
// 	data = data.json();
// 	for (let i = 0; i < data.length; i++) {
//      if($serachDepart.value == data[i]./*laputaind'APIquej'arrivepasaouvrire*/ || $serchArriver.value == data[i]./*laputaind'APIquej'arrivepasaouvrire*/) {
//       create(data[i])
//      }
//   }
// });

// function create(data) {
// for(let i = 0; i < 4; i++) {
// 	if (total == 0) {
// 		$list.innerHTML = `<div class="trips-card">
// 						<img class="trips-card-img" src="${data./*putaind'API*/}" alt="lille" />
// 						<div class="trips-card-content">
// 							<div class="trips-card-route">
// 								<div class="trips-card-routing">
// 									<svg
// 										width="17"
// 										height="60"
// 										viewBox="0 0 17 60"
// 										fill="none"
// 										xmlns="http://www.w3.org/2000/svg"
// 									>
// 										<path
// 											d="M16.3635 8.18182C16.3635 11.7545 14.0999 14.7818 10.909 15.9L10.909 44.1C14.0999 45.2182 16.3635 48.2455 16.3635 51.8182C16.3635 53.9881 15.5015 56.0692 13.9671 57.6036C12.4327 59.138 10.3517 60 8.18171 60C6.01175 60 3.93068 59.138 2.39629 57.6036C0.861898 56.0692 -0.000110626 53.9881 -0.000110626 51.8182C-0.000110626 48.2455 2.26353 45.2182 5.45443 44.1L5.45443 15.9C2.26353 14.7818 -0.000110626 11.7545 -0.000110626 8.18182C-0.000110626 6.01186 0.861898 3.93079 2.39629 2.3964C3.93068 0.862011 6.01175 0 8.18171 0C10.3517 0 12.4327 0.862011 13.9671 2.3964C15.5015 3.93079 16.3635 6.01186 16.3635 8.18182Z"
// 											fill="#001536"
// 										/>
// 									</svg>
// 									<div class="trips-card-cities">
// 										<p class="name">${data./*putaind'API*/}</p>
// 										<p class="arriver">${data./*putaind'API*/}</p>
// 									</div>
// 								</div>
// 								<div class="trips-card-duration">
// 									<p>Durée</p>
// 									${data./*putaind'API*/}
// 								</div>
// 							</div>
// 							<hr />
// 							<div class="trips-card-append">
// 								<div class="trips-card-price">
// 									<h6>Dès</h6>
// 									<span>
// 										${data./*putaind'API*/}
// 									</span>
// 								</div>
// 								<button class="btn trips-btn">
// 									<svg
// 										width="16"
// 										height="16"
// 										viewBox="0 0 16 16"
// 										fill="none"
// 										xmlns="http://www.w3.org/2000/svg"
// 									>
// 										<path
// 											d="M0 6.92V8.92H12L6.5 14.42L7.92 15.84L15.84 7.92L7.92 0L6.5 1.42L12 6.92H0Z"
// 											fill="white"
// 										/>
// 									</svg>
// 								</button>
// 							</div>
// 						</div>
// 					</div>`;
// 	} else {
// 		$list.innerHTML += `<div class="trips-card">
// 						<img class="trips-card-img" src="${data./*putaind'API*/}" alt="lille" />
// 						<div class="trips-card-content">
// 							<div class="trips-card-route">
// 								<div class="trips-card-routing">
// 									<svg
// 										width="17"
// 										height="60"
// 										viewBox="0 0 17 60"
// 										fill="none"
// 										xmlns="http://www.w3.org/2000/svg"
// 									>
// 										<path
// 											d="M16.3635 8.18182C16.3635 11.7545 14.0999 14.7818 10.909 15.9L10.909 44.1C14.0999 45.2182 16.3635 48.2455 16.3635 51.8182C16.3635 53.9881 15.5015 56.0692 13.9671 57.6036C12.4327 59.138 10.3517 60 8.18171 60C6.01175 60 3.93068 59.138 2.39629 57.6036C0.861898 56.0692 -0.000110626 53.9881 -0.000110626 51.8182C-0.000110626 48.2455 2.26353 45.2182 5.45443 44.1L5.45443 15.9C2.26353 14.7818 -0.000110626 11.7545 -0.000110626 8.18182C-0.000110626 6.01186 0.861898 3.93079 2.39629 2.3964C3.93068 0.862011 6.01175 0 8.18171 0C10.3517 0 12.4327 0.862011 13.9671 2.3964C15.5015 3.93079 16.3635 6.01186 16.3635 8.18182Z"
// 											fill="#001536"
// 										/>
// 									</svg>
// 									<div class="trips-card-cities">
// 										<p class="name">${data./*putaind'API*/}</p>
// 										<p class="arriver">${data./*putaind'API*/}</p>
// 									</div>
// 								</div>
// 								<div class="trips-card-duration">
// 									<p>Durée</p>
// 									${data./*putaind'API*/}
// 								</div>
// 							</div>
// 							<hr />
// 							<div class="trips-card-append">
// 								<div class="trips-card-price">
// 									<h6>Dès</h6>
// 									<span>
// 										${data./*putaind'API*/}
// 									</span>
// 								</div>
// 								<button class="btn trips-btn">
// 									<svg
// 										width="16"
// 										height="16"
// 										viewBox="0 0 16 16"
// 										fill="none"
// 										xmlns="http://www.w3.org/2000/svg"
// 									>
// 										<path
// 											d="M0 6.92V8.92H12L6.5 14.42L7.92 15.84L15.84 7.92L7.92 0L6.5 1.42L12 6.92H0Z"
// 											fill="white"
// 										/>
// 									</svg>
// 								</button>
// 							</div>
// 						</div>
// 					</div>`;
// 	}}
// }
/*PS: fleme de faire des create ellement alors que je connais meme pas comment acceder a l'API 11h19*/
