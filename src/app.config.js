import axios from "axios";

// Environment configuration

const urlapp = "https://kombicar.com/";

var endpoint;
let url;
let server;

if (process.env.NODE_ENV === "production") {
  endpoint = `${urlapp}api/`;
  url = urlapp;
  server = urlapp;

  //endpoint = 'http://localhost:3000/lomodeboa/'
  //endpoint = 'http://ec2-3-212-243-153.compute-1.amazonaws.com/api/'
  //url = 'http://localhost:8080/'
  //server = 'http://localhost:3000'
} else {
  endpoint = "http://localhost:3000/lomodeboa/";
  url = "http://localhost:8080/";
  server = "http://localhost:3000";

  //endpoint = `${urlapp}api/`
  //url = urlapp;
  //server = urlapp;
}

export const URLWEB = url;

export const MEETING_PLACE = true;

//tiempo de anticipacion que puede reservar
export const DEFAULT_LEAD = 15;

//tiempo para finalizar el booking
export const MINUTES4BOOKING = 10;

export const OPTIONS_PLACES = optionsPlaces;

export const OPEN_CALENDAR = true;

export const SERVER = server;

export const APIENDPOINT = endpoint;

export const VALOR_SERVICIO = 1.2;

export const APP_NAME = "Kombicar";

export const APP_URL_HOME = "www.kombicar.com";

export const TIEMPO_CADUCA = 60;

export const HTTP = axios.create({
  baseURL: APIENDPOINT,
});

export const HTTPFREE = axios.create({
  baseURL: APIENDPOINT,
});

// esto se pone en el create de cada componente
// axios.defaults.headers.common['Authorization'] = "Bearer " +localStorage.getItem('token');

export const MBOX_ACC_TOKEN =
  "EXAMPLE_CREDENTIAL_1B5E9BA2_NOT_VALID";

export const PLACES_ALGOLIA_TOKEN = "EXAMPLE_CREDENTIAL_FFD62AC7_NOT_VALID";

export const PLACES_ALGOLIA_API_ID = "plPDIG46ZYXW";

export const TOKEN_BCF = "EXAMPLE_CREDENTIAL_3830C086_NOT_VALID";

export const KEY_TIMEZONEDB = "EXAMPLE_CREDENTIAL_DBFDADEC_NOT_VALID";
export const URL_TIMEZINEDB = "https://api.timezonedb.com/";

let optionsPlaces = {
  countries: ["ec"],
  apiKey: PLACES_ALGOLIA_TOKEN,
  language: "es",
  appId: PLACES_ALGOLIA_API_ID,
};

//Este token se configura craendo una cuenta de carpool y cambiando el rol a global
export const TOKEN_CARPOOL = "EXAMPLE_CREDENTIAL_3830C086_NOT_VALID";

export const ID_FB_DEV = "EXAMPLE_CREDENTIAL_3D730D32_NOT_VALID";
// export const ID_FB_DEV =  '232219678141465'
// var TOKEN_FB_MIO = 'EXAMPLE_CREDENTIAL_3D730D32_NOT_VALID'

export const TOKEN_PAYPHONE =
  "EXAMPLE_CREDENTIAL_48A6EC6A_NOT_VALID";

export const URL_REDIRECT_PAYMENT_PREPARE =
  "https://pay.payphonetodoesposible.com/api/button/Prepare";
export const URL_REDIRECT_PAYMENT_CONFIRM =
  "https://pay.payphonetodoesposible.com/api/button/V2/Confirm";
export const RESPONSE_URL_PAYMENT = "https://kombicar.com";
export const RESPONSE_URL_PAYMENT_DONATE =
  "https://kombicar.com/we/donate/thank-you";

export const ACTIVATE_DONATE = true;

export const LEVEL_USER = [
  { text: "Conocido", color: "userLevel1" },
  { text: "Amigo", color: "userLevel2" },
  { text: "Familia", color: "userLevel3" },
  { text: "Guardián", color: "userLevel4" },
];
