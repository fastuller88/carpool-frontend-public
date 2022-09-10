import axios from 'axios'

// Environment configuration

var endpoint
let url
let server

if (process.env.NODE_ENV === 'production') {
  endpoint = 'http://ec2-54-86-1-93.compute-1.amazonaws.com/api/'
  url = 'http://ec2-54-86-1-93.compute-1.amazonaws.com/'
  server = 'http://ec2-54-86-1-93.compute-1.amazonaws.com/'
} else {
  endpoint = 'http://localhost:3000/lomodeboa/'
  url = 'http://localhost:8080/'
  server = 'http://localhost:3000'
  // endpoint = 'https://vayallevando.com/api/'
  // url = 'https://vayallevando.com/'
  // server = 'https://vayallevando.com/'
}

export const URLWEB = url

export const MEETING_PLACE = false

//tiempo de anticipacion que puede reservar
export const DEFAULT_LEAD = 15

//tiempo para finalizar el booking
export const MINUTES4BOOKING = 10

export const OPTIONS_PLACES = optionsPlaces

export const OPEN_CALENDAR = true

export const SERVER = server

export const APIENDPOINT = endpoint

export const VALOR_SERVICIO = 1.20

export const APP_NAME = 'Vaya llevando'

export const TIEMPO_CADUCA = 60

export const HTTP = axios.create({
  baseURL: APIENDPOINT
})

export const HTTPFREE = axios.create({
  baseURL: APIENDPOINT
})


// esto se pone en el create de cada componente
// axios.defaults.headers.common['Authorization'] = "Bearer " +localStorage.getItem('token');

export const MBOX_ACC_TOKEN = 'EXAMPLE_CREDENTIAL_1B5E9BA2_NOT_VALID'

export const PLACES_ALGOLIA_TOKEN = 'EXAMPLE_CREDENTIAL_FFD62AC7_NOT_VALID'

export const PLACES_ALGOLIA_API_ID = 'plPDIG46ZYXW'

export const TOKEN_BCF = 'EXAMPLE_CREDENTIAL_3830C086_NOT_VALID'

export const KEY_TIMEZONEDB = 'EXAMPLE_CREDENTIAL_DBFDADEC_NOT_VALID'
export const URL_TIMEZINEDB = 'https://api.timezonedb.com/'



let optionsPlaces = {
  countries: ['ec'],
  apiKey: PLACES_ALGOLIA_TOKEN,
  language: "es",
  appId: PLACES_ALGOLIA_API_ID
}

//Este token se configura craendo una cuenta de vayallevando y cambiando el rol a global
export const TOKEN_VAYA_LLEVANDO = 'EXAMPLE_CREDENTIAL_3830C086_NOT_VALID'

export const ID_FB_DEV =  'EXAMPLE_CREDENTIAL_3D730D32_NOT_VALID'
// export const ID_FB_DEV =  '232219678141465'
// var TOKEN_FB_MIO = 'EXAMPLE_CREDENTIAL_3D730D32_NOT_VALID'


