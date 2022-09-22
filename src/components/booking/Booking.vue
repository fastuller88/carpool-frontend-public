<template>
  <div id="booking">
    <v-layout row wrap class="steps-booking menu-phones" align-center v-if="$vuetify.breakpoint.lgAndUp">
      <v-container grid-list-xs style="max-width:85%;">
        <v-layout row wrap align-center>
          <v-flex xs12 sm2>
            <h2 :class="paso>=1 ? ' white--text font-weight-black' : ' gris--text font-weight-thin'">Reserva de viaje</h2>
          </v-flex>
        </v-layout>
      </v-container>
    </v-layout>
    <v-layout row wrap class="steps-booking-phone menu-phones" align-center justify-center v-else pb-5>
      <v-toolbar height="55px" class="elevation-0 " color="transparent">
        <v-btn flat large icon>
          <v-icon large color="grey lighten-1" @click="$router.go(-1)">arrow_back_ios</v-icon>
        </v-btn>
        <v-flex xs12 text-xs-left>
          <h2 class="font-weight-black white--text pr-4">{{paso==1 ? 'Reserva de viaje' : $t('booking-step-2')}}</h2>
        </v-flex>
      </v-toolbar>
      <v-container grid-list-xs>
        <v-layout row wrap align-center pb-5 mt-3 pl-2>
          <v-flex xs12 sm2>
            <h2 :class="paso>=1 ? ' white--text font-weight-black' : ' gris--text font-weight-thin'">{{ $t('detail-trip-title') }}</h2>
          </v-flex>
        </v-layout>
      </v-container>
    </v-layout>
    <v-container grid-list-xs v-if="showSummary">
      <v-layout row wrap>
        <v-flex d-flex v-if="paso == 1" xs12 sm12 md12 lg8 xl8 order-sm3 order-md3 order-lg1 order-xs3 mt-1 :class="$vuetify.breakpoint.lgAndUp ? '' : 'v-sheet--offset-phone'">
          <v-layout row wrap>
            <v-flex xs12 md10 v-show="paso == 1" order-xs2 order-lg1>
              <v-slide-y-transition>
                <v-card flat class="transparent " v-show="paso == 1">
                  <v-form ref="formPassanger" lazy-validation>
                    <v-layout row wrap>
                      <v-flex xs12 mb-4 mt-2>
                        <h3 class="textpres--text">VIAJEROS</h3>
                      </v-flex>
                      <v-flex xs12 v-if="pasajeros.length >= 1">
                        <Passang ref="p0" :isMain="true" :data="pasajeros[0]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      </v-flex>
                      <v-flex xs12 mt-2 v-if="pasajeros.length >= 2">
                        <Passang ref="p1" :isMain="false" :data="pasajeros[1]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      </v-flex>
                      <v-flex xs12 mt-2 v-if="pasajeros.length >= 3">
                        <Passang ref="p2" :isMain="false" :data="pasajeros[2]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      </v-flex>
                      <v-flex xs12 mt-2 v-if="pasajeros.length >= 4">
                        <Passang ref="p3" :isMain="false" :data="pasajeros[3]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      </v-flex>
                      <v-flex xs12 mt-2 v-if="pasajeros.length >= 5">
                        <Passang ref="p4" :isMain="false" :data="pasajeros[4]" @updatePassanger="updateTypePassaanger($event)"></Passang>
                      </v-flex>
                      <!--                       <v-flex xs12 mt-3>
                        <el-alert :title="`Se le notificará a ${pasajeros[0].email} cuando el conductor responda la solicitud.`" type="info" :closable="false">
                        </el-alert>
                      </v-flex> -->
                    </v-layout>
                  </v-form>
                </v-card>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-flex>
        <v-flex xs12 sm12 md12 lg4 xl4 order-xs1 order-lg2 class="mt-4 pt-3" v-if="$vuetify.breakpoint.lgAndUp">
          <SummaryTrip :method="selectMethod" modal="debit" :currency="currency" :horario="horario" :passangers="pasajeros" class="v-sheet--offset"></SummaryTrip>
          <SummaryPricesTrip @isCharged="isCharged($event)" :method="selectMethod" modal="debit" :currency="currency" :key="idSummaryTrip" :horario="horario" :passangers="pasajeros" class="v-sheet--offset" @updateTotalToPay="updateTotalToPay($event)"></SummaryPricesTrip>
          <v-layout row wrap>
            <v-flex xs12 class="v-sheet--offset" d-flex my-1>
              <div>
                <v-form ref="formTerms" v-model="validFormTerms" lazy-validation>
                  <v-checkbox :rules="[rules.required]" v-model="doIAgree" color="primary" single-line hide-details class="ma-0 pa-0"></v-checkbox>
                </v-form>
              </div>
              <div>
                <span class="grey--text">
                  {{ $t('accept') }} <a @click="open('terms')">{{ $t('terms')
                    }}</a> {{ $t('agree') }} <a @click="open('privacy')">{{
                    $t('politics') }}</a> {{ $t('of') }} Kombicar 
                </span>
              </div>
              <br />
            </v-flex>
            <v-flex xs12 mt-1>
              <v-btn :loading="isCompleted" large block @click.native="preSubmit" style="height:56px;" dark class="btn-pri hidden-md-and-down v-sheet--offset">
                <v-icon small class="mr-2">{{ doIAgree ? 'fas fa-unlock' : 'fas fa-lock'}}</v-icon>
                {{ $t('pay-now') }} {{currency}}{{totalToPay}}
              </v-btn>
            </v-flex>
          </v-layout>
        </v-flex>
        <!-- /////////////////////////////VERSION WEB/////////////////////////////////////// -->
        <v-flex xs12 sm12 md12 lg4 xl4 order-xs1 class="mt-4 pt-3" v-else>
          <SummaryTrip :method="selectMethod" modal="debit" :currency="currency" v-if="showSummary" :horario="horario" :passangers="pasajeros" class="v-sheet--offset-phone"></SummaryTrip>
        </v-flex>
        <!-- /////////////////////////////VERSION PHONE/////////////////////////////////////// -->
        <v-flex xs12 sm12 md12 lg4 xl4 order-xs5 class="v-sheet--offset-phone" v-if="!$vuetify.breakpoint.lgAndUp && showSummary">
          <SummaryPricesTrip @isCharged="isCharged($event)" :method="selectMethod" modal="debit" :currency="currency" :key="idSummaryTrip" v-if="showSummary" :horario="horario" :passangers="pasajeros" @updateTotalToPay="updateTotalToPay($event)">
          </SummaryPricesTrip>
          <!--           <v-btn v-if="paso == 1 && showButtonDetails && !isOwner" :disabled="!transporteAsigado" large v-show="paso == 1" @click.native="next" block dark style="height:56px;" class="btn-pri mt-3 ">{{ $t('review-details') }}</v-btn> -->
          <v-layout row wrap>
            <v-flex xs12 d-flex my-3 px-2>
              <div>
                <v-form ref="formTerms" v-model="validFormTerms" lazy-validation>
                  <v-checkbox :rules="[rules.required]" v-model="doIAgree" color="primary" single-line hide-details class="ma-0 pa-0"></v-checkbox>
                </v-form>
              </div>
              <div>
                <span class="grey--text">
                  {{ $t('accept') }} <a @click="open('terms')">{{ $t('terms')
                    }}</a> {{ $t('agree') }} <a @click="open('privacy')">{{
                    $t('politics') }}</a> {{ $t('of') }} Kombicar 
                </span>
              </div>
              <br />
            </v-flex>
            <v-flex xs12 mt-1>
              <v-btn :loading="isCompleted" large block @click.native="preSubmit" style="height:56px;" dark class="btn-pri">
                <v-icon small class="mr-2">{{ doIAgree ? 'fas fa-unlock' : 'fas fa-lock'}}</v-icon>
                {{ $t('pay-now') }} {{currency}}{{totalToPay}}
              </v-btn>
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </v-container>
    <v-dialog v-model="dialogTimeout" max-width="380" persistent :fullscreen="true">
      <v-card flat class="pa-4" color="white">
       <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center mb-4>
            <!-- <v-icon color="gray" size="130px">access_time</v-icon> -->
            <img src="../../../static/img/ilustrations/undraw_instant_support_elxh.svg" height="200" />
          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-center px-5">
            <h2 class="textpres--tex">{{ $t('mssg-time-finish-no-tour')}}</h2><br />
            <!-- <v-btn large @click="afterPayment" dark color="btn-pri-round">{{ $t('refresh') }}</v-btn><br /> -->
            <v-btn large dark @click="$router.replace('/search/car/passenger')" color="btn-pri-round">{{ $t('back') }}</v-btn>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogError" max-width="320" persistent :fullscreen="true"> 
      <v-card flat class="pa-4" color="white">
        <v-layout row wrap align-center justify-center py-5>
          <v-flex xs12 text-xs-center mb-4>
            <!-- <v-icon color="gray" size="130px">access_time</v-icon> -->
             <!-- <img src="../../../static/img/ilustrations/undraw_instant_support_elxh.svg" height="200" /> -->
             <v-icon color="error" size="100px">fas fa-exclamation-triangle</v-icon>

          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-center px-5" mt-3>
            <h2 class="textpres3--text">Problemas al reservar este viaje</h2><br/>
            <v-btn large dark @click="$router.replace('/search/car/passenger')" color="btn-pri-round">{{ $t('back') }}</v-btn>
            <!-- <v-btn mt-2 large flat @click="$router.replace('/')" block color="primary white--text mt-3">{{ $t('refresh') }}</v-btn> -->
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog v-model="isSoldSuccess" max-width="360" persistent :fullscreen="true">
      <v-card flat class="pa-4" color="textpres2">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center>
            <!-- <v-icon color="greengit" size="130px">fas fa-check-circle</v-icon><br/> -->
            <img src="../../../static/img/ilustrations/undraw_Astronaut_xkogreen.svg" height="300" />
          </v-flex>
          <v-flex xs12 text-xs-center py-2 mt-5>
            <!-- <h2 class="textpres3--text">{{ $t('mssg-success-buy') }}</h2> -->
            <h1 class="textgreen--text">¡Felicidades!<br />Tu reserva fue exitosa</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-4>
            <v-btn large dark style="height:56px;" @click="goToTickets" color="btn-pri-round">{{ $t('menu-print') }}</v-btn>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog v-model="isPreBooking" max-width="360" :fullscreen="true">
      <v-card flat class="pa-4" color="textgreen">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center>
            <img src="../../../static/img/ilustrations/undraw_Letter_re_8m03.svg" height="300" />
            <!-- <v-icon color="greengit" size="130px">fas fa-check-circle</v-icon> -->
          </v-flex>
          <v-flex xs12 text-xs-center py-2 mt-5>
            <h1 class="white--text">Tu solicitud ha sido enviada al conductor</h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-4>
            <v-btn large style="height:56px;" dark @click="gotoMessages" color="btn-pri-round">Estupendo</v-btn>
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
require("../../../static/css/style.css");
import io from "socket.io-client";
import {
  URLWEB,
  HTTP,
  SERVER_TURURUTA,
  SERVICE_TOURS,
  TOKEN_BCF,
  APIENDPOINT,
  MINUTES4BOOKING,
  TOKEN_PAYPHONE,
  URL_REDIRECT_PAYMENT_PREPARE,
  URL_REDIRECT_PAYMENT_CONFIRM,
  APP_URL_HOME,
} from "../../app.config";
import axios from "axios";
// import LoadingCard from "../cards/Loading";
import SummaryTrip from "./SummaryTrip";

// const SummaryTrip = () => import(
//    webpackChunkName: "Payment"
//   './SummaryTrip'
// );

// import SummaryTrip from "./SummaryTrip";

const SummaryPricesTrip = () =>
  import(/* webpackChunkName: "SummaryPricesTrip" */
  "./SummaryPricesTrip");

// import SummaryPricesTrip from "./SummaryPricesTrip";

const Passang = () =>
  import(/* webpackChunkName: "Passang" */
  "./Passang");

import VueTimers from "vue-timers/mixin";
const uuidv4 = require("uuid/v4");
import { _ } from "underscore";
import moment from "moment";
let socket = "";

export default {
  components: {
    // Payment,
    SummaryTrip,
    SummaryPricesTrip,
    Passang,
    mixins: [VueTimers],
    // LoadingCard,
  },
  data() {
    return {
      isPostPaid: false,
      cleanSeats: true,
      isOwner: true,
      isPreBooking: false,
      automaticBooking: false,
      infoCompany: {},
      showButtonDetails: false,
      rules: {
        required: (value) => !!value || "Acepta los términos y políticas",
      },
      idNotification: "",
      idBooking: "",
      affiliate: {},
      isSoldSuccess: false,
      methodFee: 0,
      ownFee: 0,
      taxes: 0,
      subTotal: 0,
      validFormTerms: true,
      defaultValuesPassanger: {},
      wasAddedDefaultValues: false,
      doIAgree: false,
      selectMethod: null,
      language: "es",
      valueToPay: 0.0,
      loadingData: false,
      payments: [],
      listServiceTours: [],
      dataPayment: {
        nombre: "",
        apellido: "",
        numeroTarjeta: "",
        expiracion: "",
        cvv: "",
        mes: "",
        anio: "",
        valid: false,
      },
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      prices: {},
      dialogError: false,
      dialogTimeout: false,
      idBusType: 1,
      listUnitys: [],
      unitySelected: {},
      transporteAsigado: true,
      isCompleted: false,
      dialog: false,
      currency: "",
      seatsSelected: [],
      showSummary: false,
      codeView: "",
      passagers: 1,
      idBookingtemp: "",
      idTrack: "",
      idTour: "",
      idUser: "",
      contadorMin: 0,
      show: false,
      isVisbleBus: false,
      paso: 1,
      horario: {},
      asientos: {},
      numeroPasajeros: 1,
      tramo: "",
      idHorario: "",
      pasajeros: [],
      totalPasajeros: 0,
      totalSeats: 0,
      idSummaryTrip: 1,
      totalToPay: 0,
      globalSession: {},
      dataTicket: {},
      passangersAfterPaid: [],
      numberPassBoard: 1,
      serviceTour: "",
      config: "",
    };
  },
  watch: {
    doIAgree: function(val) {
      if (this.isValid && val) {
        // console.log(true)
      }
    },
    $route(to, from) {
      let step = to.query.step;
      if (step == "2") {
        this.siguiente();
      } else {
        this.paso = 1;
      }
    },
  },
  computed: {
    valorTotal: function() {
      // `this` points to the vm instance
      return (
        this.horario.numero_personas * this.horario.precio +
        this.horario.valor_servicio
      );
    },
  },
  methods: {
    isCharged(val) {
      // console.log("is isCharged " + val)
      if (val) {
        this.showButtonDetails = true;
      }
    },
    gotoMessages() {
      // this.$router.replace(this.COMPANY_DOMAIN + "/admin/messages/list/notification/"+this.idNotification)
      this.$router.replace(this.COMPANY_DOMAIN + "/admin/messages/list");
    },
    goToTickets() {
      this.$router.replace("/booking/find/" + this.idBooking);
    },
    handlerChangeMethod(val) {
      this.selectMethod = val;
    },
    open(val) {
      window.open(`${URLWEB}we/${val}`, "_blank");
    },
    handlerReload(val) {
      this.reloadSeats();
    },
    updateNumberPassBoard(val) {
      this.numberPassBoard++;
      if (this.numberPassBoard > this.passangersAfterPaid.length)
        this.afterPayment();
    },
    showError() {
      this.$notify({
        title: "Error",
        message: "Ya no se pueden reservar estos asientos",
        type: "error",
        // offset: 50,
        // position: 'top-left'
      });
    },
    updateTotalToPay(value) {
      // console.log("total to pay " + value);
      this.taxes = value.taxes;
      this.subTotal = value.subTotal;
      this.totalToPay = value.total;
      this.ownFee = value.ownFee;
      this.methodFee = value.methodFee;

      // console.log("////////////////fer " + this.methodFee)
    },
    setGlobalMainPasajnger(passanger) {
      let parsePassanger = {
        name: passanger.nombre,
        last_name: passanger.apellido,
        type: passanger.tipo,
        country: passanger.pais,
        identity_type: passanger.tipo_identificacion,
        identity_number: passanger.identifiacion,
        type_passanger: passanger.tipo_pasajero,
        email: passanger.email,
      };
      localStorage.setItem("passanger", JSON.stringify(parsePassanger));
    },
    next() {},

    updateTypePassaanger() {
      this.idSummaryTrip++;
    },
    isTrackPartOfPath(track, bookingTracks) {
      const trackSplit = track.split(" - ");
      let isBooking = false;
      if (bookingTracks) {
        if (bookingTracks.length > 0) {
          _.each(bookingTracks, (bkt) => {
            const bktSplit = bkt.name.split(" - ");
            var contadorTramos = 0;
            _.each(bktSplit, (sectionBookingTrack) => {
              _.each(trackSplit, (sectionTrack) => {
                if (sectionTrack == sectionBookingTrack) contadorTramos++;
                if (contadorTramos >= 2) isBooking = true;
              });
            });
          });
        }
      }
      return isBooking;
    },
    startRealTime() {
      // console.log("inicio real time")
      this.totalSeats = 0;
      let idTour = this.$route.params.idTour;

      socket.on("disconnect", () => {
        // console.log("Desconetado " + socket.disconnected);
        socket.close();
      });

      socket.on("connect", () => {
        // console.log("Conectado a socket " + socket.connected);
        socket.emit("ROOM", idTour);
        // Connected, let's sign-up for to receive messages for this room
      });

      socket.on("USER_JOINED", (data) => {
        // console.log("Se ha unido al room " + data.room)
      });

      //configuro para escuchar MESSAGE
      socket.on("MESSAGE", (data) => {
        // esto es para actualizar la
        // vista de los otros usuarios sin perder sus propios selecionados
        // console.log("valor recibido " + data.number)
        if (data.number) {
          let isTrackPartOfPath = this.isTrackPartOfPath(
            this.tramo,
            data.booking_tracks
          );

          //alert(data.booking_tracks[0].code + "   " + this.codeView);

          //FIXME: porque tiene ser diferente el usuario?????
          //if(data.booking_tracks[0].code!=this.codeView && isTrackPartOfPath){
          if (isTrackPartOfPath) {
            this.asientos.push(data);
            this.totalSeats =
              this.horario.unity.seats[0].number - this.asientos.length;
            this.idBusType++;
          }
        } else {
          // console.log("asientos recargados")
          this.reloadSeats();
        }
      });
    },
    // esta funcion es para recargar el estado actual de los asientos
    reloadSeats() {
      this.totalSeats = 0;
      //alert("dsjdshj")
      //this.$Progress.start();
      const idTour = this.globalSession.idTour;
      const idTrack = this.globalSession.idTrack;
      const idUser = this.globalSession.idUser;
      // console.log("---------------------- reload seaets")
      // console.log(`admin/tour/reload/seats/${idTour}/${idTrack}/${idUser}/${this.globalSession.code}`)
      // console.log("----------------------" + this.globalSession.code)
      if (idTour) {
        axios
          .get(
            `admin/tour/reload/seats/${idTour}/${idTrack}/${idUser}/${
              this.globalSession.code
            }`,
            this.config
          )
          .then((response) => {
            //this.$Progress.finish();
            this.asientos = response.data.seats;
            this.totalSeats =
              this.horario.unity.seats[0].number - this.asientos.length;
            this.idBusType++;
          })
          .catch((e) => {
            this.$Progress.fail();
            console.log(e);
          });
      }
    },
    sendSeat(seat) {
      //console.log("intentando mandar mensaje");
      socket.emit("SEND_MESSAGE", {
        room: this.$route.params.idTour,
        seat: seat,
      });
    },

    afterPayment() {
      this.$router.push("/");
    },
    preSubmit() {
      let countOkPass = 0;
      _.each(this.pasajeros, (pasajero, index) => {
        let element = String("p" + index);
        //console.log(element)
        this.$refs[element].valid().then((res) => {
          pasajero.valid = res;
          if (res == true) countOkPass++;
          if (this.pasajeros.indexOf(pasajero) + 1 == this.pasajeros.length) {
            // this.setGlobalMainPasajnger(this.pasajeros[0]);
            if (
              this.pasajeros.length > 0 &&
              countOkPass == this.pasajeros.length
            ) {
              if (this.doIAgree && !this.isPostPaid) {
                /*this.submit(); when add payphone delete*/
                this.payWithPayPhone();
              } else {
                this.$notify({
                  title: "Oops",
                  message: "Aún no has aceptado los términos y condiciones",
                  type: "warning",
                  // offset: 50,
                  // position: 'top-left'
                });
              }
            }
          }
        });
      });
    },
    preSubmitWithCards() {
      this.$refs.paycomp.validPayment().then((res) => {
        if (res) {
          if (this.$refs.formTerms.validate()) {
            this.submit();
          }
          // if (this.doIAgree) {
          // this.submit();
          // }
        } else {
          // this.$notify({
          //   title: "Oops",
          //   message: "La información del método de pago es incorrecta",
          //   type: "warning"
          //   // offset: 50,
          //   // position: 'top-left'
          // });
        }
      });
    },
    payWithPayPhone() {
      const payment = {
        subTotal: this.subTotal,
        ownFee: this.ownFee,
        methodFee: this.methodFee,
        taxes: this.taxes,
        total: this.subTotal,
        ownTotal: this.totalToPay,
      };

      const dataForPayphone = {
        amount: payment.total * 100,
        amountWithoutTax: payment.total * 100,
        clientTransactionId: uuidv4(),
        responseUrl: `${APP_URL_HOME}${this.$route.path}?response=payphone`,
        cancellationUrl: `${APP_URL_HOME}${this.$route.path}`,
      };
      console.log(dataForPayphone);

      /*window.location.href = "https://www.google.com"*/
      this.cleanSeats = false;
      localStorage.setItem(
        "clientTransactionId",
        dataForPayphone.clientTransactionId
      );

      const dataForPostPayment = {
        passengers: this.pasajeros,
        payment: {
          subTotal: this.subTotal,
          ownFee: this.ownFee,
          methodFee: this.methodFee,
          taxes: this.taxes,
          total: this.subTotal,
          ownTotal: this.totalToPay,
          payer: undefined,
          agent: this.userId,
          channel: "internet",
        },
        typesPrices: this.horario.prices.types[0].types,
        tourId: this.idTour,
        track: this.tramo,
        idTrack: this.idTrack,
        code: this.codeView,
        companyId: localStorage.getItem("companyId"),
        trackCities: this.tramoCities,
        methodPayment: this.selectMethod,
        serviceTour: this.serviceTour,
        tour: this.horario,
        total: this.totalToPay,
        affiliate: this.affiliate,
        token: localStorage.getItem("token"),
        url_service: APIENDPOINT,
        sender: localStorage.getItem("companyId"),
        automatic_booking: this.automaticBooking,
      };

      localStorage.setItem(
        "dataForPostPayment",
        JSON.stringify(dataForPostPayment)
      );

      // just for test
      /*this.$router.replace("?clientTransactionId="+dataForPayphone.clientTransactionId);*/

      axios
        .post(URL_REDIRECT_PAYMENT_PREPARE, dataForPayphone, {
          headers: {
            Authorization: `Bearer ${TOKEN_PAYPHONE}`,
          },
        })
        .then(function(res) {
          const urlRedirect = res.data.payWithCard;
          window.location.href = urlRedirect;
        })
        .catch(function(error) {
          console.log(error);
        });
    },
    confirmBookingAfterPayment() {
      this.$Progress.start();
      const data = JSON.parse(localStorage.getItem("dataForPostPayment"));

      let typesPrices = data.typesPrices;
      let types = Object.keys(typesPrices);
      let typesValuePrices = Object.keys(typesPrices).map(
        (i) => typesPrices[i]
      );

      let pasajeros = data.passengers;

      pasajeros = _.map(pasajeros, (pasajero) => {
        let valor = 0;
        _.each(types, (type, index) => {
          if (type == pasajero.tipo_pasajero) valor = typesValuePrices[index];
        });
        pasajero.value = valor;
        return pasajero;
      });

      let passangers = _.map(pasajeros, (pasajero, index) => {
        let pass = {
          name: pasajero.nombre,
          last_name: pasajero.apellido,
          email: pasajero.email,
          type: pasajero.tipo,
          number: pasajero.seat,
          country: pasajero.pais,
          identity_type: pasajero.tipo_identificacion,
          identity_number: pasajero.identifiacion,
          type_passanger: pasajero.tipo_pasajero,
          id_ticket: pasajero.id_ticket,
          value: pasajero.value.value,
        };
        return pass;
      });

      let mainPassanger = passangers[0];
      passangers = _.map(passangers, (passanger) => {
        passanger.name =
          passanger.name == "" ? mainPassanger.name : passanger.name;
        passanger.last_name =
          passanger.last_name == ""
            ? mainPassanger.last_name
            : passanger.last_name;
        return passanger;
      });

      const payer = passangers[0];
      const payment = data.payment;

      payment.payer = payer;

      const formData = {
        tourId: data.tourId,
        track: data.track,
        idTrack: data.idTrack,
        code: data.code,
        companyId: data.companyId,
        trackCities: data.tramoCities,
        passangers: passangers,
        payment: data.payment,
        methodPayment: data.methodPayment,
        serviceTour: data.serviceTour,
        tour: data.tour,
        total: data.total,
        affiliate: data.affiliate,
        token: data.token,
        url_service: data.url_service,
        sender: data.sender,
        automatic_booking: data.automatic_booking,
        typeBooking: "passanger",
        link: "",
      };

      this.automaticBooking = data.automatic_booking;

      this.COMPANY_DOMAIN = localStorage.getItem("domain");

      console.log("data to send for finally booking after payment", formData);

      HTTP.post("/external/booking", formData)
        .then((res) => {
          this.$Progress.finish();
          this.isCompleted = false;
          this.idBooking = res.data.data[0].id_booking;
          this.passangersAfterPaid = res.data.data;
          if (!this.automaticBooking) {
            this.isPreBooking = true;
          } else {
            this.isSoldSuccess = true;
          }
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
          this.isCompleted = false;
          this.dialogError = true;
        });
    },
    submit() {
      this.isCompleted = true;
      this.$Progress.start();

      let typesPrices = this.horario.prices.types[0].types;
      let types = Object.keys(typesPrices);
      let typesValuePrices = Object.keys(typesPrices).map(
        (i) => typesPrices[i]
      );

      this.pasajeros = _.map(this.pasajeros, (pasajero) => {
        let valor = 0;
        _.each(types, (type, index) => {
          if (type == pasajero.tipo_pasajero) valor = typesValuePrices[index];
        });
        pasajero.value = valor;
        return pasajero;
      });

      let passangers = _.map(this.pasajeros, (pasajero, index) => {
        console.log("este es le index", index);
        let pass = {
          name: pasajero.nombre,
          last_name: pasajero.apellido,
          email: pasajero.email,
          type: pasajero.tipo,
          number: pasajero.seat,
          country: pasajero.pais,
          identity_type: pasajero.tipo_identificacion,
          identity_number: pasajero.identifiacion,
          type_passanger: pasajero.tipo_pasajero,
          id_ticket: pasajero.id_ticket,
          value: pasajero.value.value,
        };
        return pass;
      });

      console.log("aqui2");

      return;

      let mainPassanger = passangers[0];
      passangers = _.map(passangers, (passanger) => {
        passanger.name =
          passanger.name == "" ? mainPassanger.name : passanger.name;
        passanger.last_name =
          passanger.last_name == ""
            ? mainPassanger.last_name
            : passanger.last_name;
        return passanger;
      });

      //console.log(this.payments)

      const payer = passangers[0];
      const payment = {
        subTotal: this.subTotal,
        ownFee: this.ownFee,
        methodFee: this.methodFee,
        taxes: this.taxes,
        total: this.subTotal,
        ownTotal: this.totalToPay,
        payer: payer,
        agent: this.userId,
        channel: "internet",
      };

      // console.log("payment///////////////")
      // console.log(payment)

      // console.log('=================== ' + this.automaticBooking)

      const formData = {
        tourId: this.idTour,
        track: this.tramo,
        idTrack: this.idTrack,
        code: this.codeView,
        companyId: localStorage.getItem("companyId"),
        trackCities: this.tramoCities,
        passangers: passangers,
        payment: payment,
        methodPayment: this.selectMethod,
        serviceTour: this.serviceTour,
        tour: this.horario,
        total: this.totalToPay,
        link: "",
        affiliate: this.affiliate,
        token: localStorage.getItem("token"),
        url_service: APIENDPOINT,
        sender: localStorage.getItem("companyId"),
        automatic_booking: this.automaticBooking,
        typeBooking: "passanger",
      };

      console.log("data to send for finally booking after payment", formData);

      HTTP.post("/external/booking", formData)
        .then((res) => {
          // console.log(res)
          this.$Progress.finish();
          this.isCompleted = false;
          this.idBooking = res.data.data[0].id_booking;
          // this.idNotification = res.data.data[0].id_notification;
          // console.log("nooooooooootify")
          // console.log(res)
          this.passangersAfterPaid = res.data.data;
          if (!this.automaticBooking) {
            this.isPreBooking = true;
          } else {
            this.isSoldSuccess = true;
          }

          // this.$router.replace("/booking/find?id="+idBooking);
          //console.log(this.passangersAfterPaid)
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
          this.isCompleted = false;
          this.dialogError = true;
        });

      // axios.post('admin/seat/booking/pay', formData, this.config)
      //   .then(response => {
      //     this.$Progress.finish();
      //     this.isCompleted = false;
      //     this.passangersAfterPaid = response.data.data;
      //     //this.$router.replace("/payment/after");
      //     this.paso++;
      //     //console.log(this.passangersAfterPaid)

      //   })
      //   .catch(e => {
      //     console.log(e)
      //     this.$Progress.fail();
      //     this.isCompleted = false;
      //     this.dialogError = true;
      //   })
    },
    updatePassangers(seat) {
      //console.log("estes es el asiento")
      //console.log(seat)
      let seatRecived = seat;
      if (seat.isAdd) {
        this.totalPasajeros++;
        this.newPassanger(seat);
        this.seatsSelected.push(seat.seat);
        this.sendSeat(seat);
        this.totalSeats--;
      } else {
        this.totalPasajeros--;
        this.deletePassager(seat.seat.number);
        this.seatsSelected = _.filter(this.seatsSelected, (seat) => {
          return seat.number != seatRecived.seat.number;
        });
        this.totalSeats++;
        socket.emit("SEND_MESSAGE", { room: this.$route.params.idTour });
      }
      //console.log("----"+this.totalPasajeros)
    },
    newPassanger(seat) {
      let newPassanger = {
        nombre: "",
        apellido: "",
        email: "",
        pais: "",
        tipo: "",
        numero: "",
        seat: seat.seat.number,
        valid: false,
        tipo_identificacion: "CI",
        identifiacion: "",
        tipo_pasajero: "adult",
        value: 0,
        id_ticket: seat.seat.id_ticket,
      };
      // console.log('addPassangers')
      if (
        this.pasajeros.length == 0 &&
        !this.wasAddedDefaultValues &&
        this.defaultValuesPassanger
      ) {
        // console.log('add default Passangers')
        this.wasAddedDefaultValues = true;
        newPassanger.nombre = this.defaultValuesPassanger.name;
        newPassanger.apellido = this.defaultValuesPassanger.last_name;
        newPassanger.tipo = this.defaultValuesPassanger.type;
        newPassanger.pais = this.defaultValuesPassanger.country;
        newPassanger.tipo_identificacion = this.defaultValuesPassanger.identity_type;
        newPassanger.identifiacion = this.defaultValuesPassanger.identity_number;
        newPassanger.email = this.defaultValuesPassanger.email;
      }
      /*console.log("nuevo pasajeros")*/
      //console.log(seat)
      this.pasajeros.push(newPassanger);
    },
    deletePassager(seat) {
      this.pasajeros = _.filter(this.pasajeros, (pasajero) => {
        return pasajero.seat != seat;
      });
    },
    beforeLoadPage(data) {
      //console.log("--------- destruid tdo ----------------")
      //console.log(data)
      //se recupera los aientos, borrando todo lo que no este guardado por este agente
      // console.log("código a borrar " + data.code);
      // alert("apaga y vamos")
      const clientTransactionIdSent = localStorage.getItem(
        "clientTransactionId"
      );

      const clientTransactionIdReceived = this.$route.query.clientTransactionId;

      console.log("clientTransactionIdSent", clientTransactionIdSent);

      /*if (clientTransactionIdSent !== clientTransactionIdReceived) {*/
      /*console.log("cleaning seats because clientTransactionId are different")*/
      axios
        .get(
          `admin/tour/seats/${data.idTour}/${data.idTrack}/${data.idUser}/${
            data.code
          }/true`
        )
        .then((response) => {
          console.log("seats cleaned");
          //luego de que se han borrado los aientos no comprados por este agente se avisa a los otros agentes o usuario
          //avisar a los otros clientes que he abandonado la página enviando en blaco los datos
          socket.emit("SEND_MESSAGE", { room: this.$route.params.idTour });
        })
        .catch((e) => {
          console.log(e);
          this.$router.replace("/timeout");
        });
      /*}else{*/
      /*console.log("seats checking keept, clientTransactionId", clientTransactionIdReceived)*/
      /*}*/
    },
    siguiente() {
      let firstPassanger = this.pasajeros[0];
      this.pasajeros[0].valid =
        firstPassanger.nombre != "" && firstPassanger.apellido != "";
      //console.log("primer pasajero" + this.pasajeros[0].valid)
      let isValidPajsaros = false;
      var isAllSeats = true;
      if (!isAllSeats) {
        this.$notify({
          title: "Oops",
          message: "Parece que has olvidado seleccionar los asientos",
          type: "warning",
          // offset: 50,
          // position: 'top-left'
        });
      } else {
        isValidPajsaros = true;
        isValidPajsaros = isValidPajsaros && this.pasajeros[0].valid;
      }

      if (isValidPajsaros) this.paso++;
      else {
        this.$notify({
          title: "Oops",
          message: "Completa la información requerida para los pasajeros",
          type: "warning",
          // offset: 50,
          // position: 'top-left'
        });
      }
    },
    log() {
      //console.log(this.contadorMin);
      let minutosEspera = MINUTES4BOOKING;
      this.contadorMin += 1;
      if (this.contadorMin == minutosEspera) {
        const idTour = this.$route.params.idTour;
        const idTrack = this.$route.params.idTrack;
        const idUser = localStorage.getItem("userId");
        let session = {
          idTour: this.idTour,
          idTrack: this.idTrack,
          idUser: idUser,
          code: this.codeView,
        };
        //console.log("beferodestroy")
        this.beforeLoadPage(session);
        //this.$router.replace("/timeout");
        this.dialogTimeout = true;
      }
    },
    getPaymentMethods() {
      HTTP.get("settings/find/affiliate/")
        .then((res) => {
          this.payments = res.data.payments;
          this.affiliate = res.data.affiliate;
        })
        .catch((e) => {
          console.log(e);
        });
    },

    loadBooking() {
      this.totalSeats = 0;

      let urlRealtime = APIENDPOINT;
      urlRealtime =
        process.env.NODE_ENV === "production"
          ? urlRealtime.replace("/api/", "")
          : urlRealtime.replace("/lomodeboa/", "");
      socket = io(urlRealtime);
      this.startRealTime();
      this.$Progress.start();

      if (!localStorage.getItem("view"))
        this.$store.dispatch("generateCodeView");

      // this.codeView = localStorage.getItem('view') || this.$store.state.codeView; /  para cuando no se necesita login para reserver
      this.codeView = localStorage.getItem("userId");
      this.idTour = this.$route.params.idTour;
      this.idTrack = this.$route.params.idTrack;
      this.idUser = localStorage.getItem("userId");

      let storeBk = this.$store.state.codeView;

      const idTour = this.$route.params.idTour;
      const idTrack = this.$route.params.idTrack;
      const idUser = localStorage.getItem("userId");

      axios
        .get(
          `admin/tour/seats/${idTour}/${idTrack}/${idUser}/${
            this.codeView
          }/true`
        )
        .then((response) => {
          console.log("seats cleaned and reloaded");
          // console.log(response.data)
          this.asientos = response.data.seats;
          this.tramo = response.data.tramo;
          this.horario = response.data.track;
          this.isOwner =
            this.horario.company._id == localStorage.getItem("companyId");
          // console.log('horario')
          // console.log(this.horario)
          this.automaticBooking = this.horario.automatic_booking;
          // this.horario.fullCompany = this.infoCompany;
          this.tramoCities = response.data.tramo_cities;
          this.currency = response.data.track.prices.currency.symbol;
          //this.prices = response.data.prices;

          this.horario.tourId = idTour;
          if (this.horario.unity) {
            this.transporteAsigado = true;
            this.totalSeats = this.horario.unity.seats[0].number;
            this.totalSeats = this.totalSeats - this.asientos.length;
            //console.log("dddd" + this.totalSeats, this.horario.unity.seats[0].number, this.asientos.length)
          } else {
            this.transporteAsigado = false;
            let minimalUnity = { seats: 20 };
            this.horario.unity = minimalUnity;
          }
          // this.getPaymentMethods();

          this.bookingManySeats();

          this.showSummary = true;
          this.isVisbleBus = true;

          this.$Progress.finish();
          //console.log(this.horario)
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
          this.dialogTimeout = true;
        });

      let session = {
        idTour: idTour,
        idTrack: idTrack,
        idUser: idUser,
        code: this.codeView,
      };
      this.globalSession = session;

      // console.log('this.globalSession')
      // console.log(this.globalSession)

      document.addEventListener("beforeunload", this.beforeLoadPage(session));
      //document.addEventListener('onbeforeunload',this.beforeLoadPage(session));
      if (this.$route.query.step == 2) {
        this.$router.replace("");
        this.paso = 1;
      }
    },
    sentSeat(formData) {
      // console.log('---------configurando asiento-------------')
      HTTP.post("admin/seat/booking", formData)
        .then((response) => {
          formData.seat.id_ticket =
            response.data.data.booking_tracks[0].id_ticket;
          let seatToSend = { isAdd: true, seat: formData.seat };
          this.updatePassangers(seatToSend);
        })
        .catch((e) => {
          alert(
            "Lo sentimos el asiento ha sido reservado, seleccione otro por favor."
          );
          this.reloadSeats();
          console.log(e);
        });
    },
    bookingManySeats() {
      // console.log(this.horario)
      // console.log(this.totalSeats)
      let requestedSeats = this.$route.params.totalPassangers;
      let seatsConfigToRequest = [];
      let seatsToBooking = [];
      let seatsToSend = [];
      if (requestedSeats <= this.totalSeats) {
        seatsToBooking = this.configSeats();
        seatsToBooking = _.filter(seatsToBooking, (seat, index) => {
          return index <= requestedSeats - 1;
        });
        seatsToSend = _.map(seatsToBooking, (seat) => {
          let formData = {
            tourId: this.horario.tourId,
            seat: {
              number: seat.numero,
              booking_tracks: [
                {
                  name: seat.tramo,
                  track: seat.cities,
                  req_status: this.automaticBooking ? "ok" : "sent",
                  is_local_sale: true,
                  is_payment: false,
                  status: "checking",
                  seller: localStorage.getItem("userId"),
                  main_passanger: localStorage.getItem("companyId"),
                  code: this.codeView,
                },
              ],
            },
          };
          return formData;
        });

        _.each(seatsToSend, (seat) => {
          /*console.log("=========")*/
          // console.log(seat)
          this.sentSeat(seat);
        });
      } else {
        this.$router.replace("/search/car/passanger");
      }
    },
    configSeats() {
      let numberSeats = [];
      let totalSeats = 0;
      let listSeats = [];
      let seats = this.asientos;
      let seatsToBooking = [];
      _.each(this.horario.unity.seats, (seat) => {
        totalSeats = +seat.number;
        numberSeats.push(seat);
      });

      for (var i = 0; i < totalSeats; i++) {
        let seat = {
          nombre: "seat" + (i + 1),
          isOcupado: false,
          seleccionado: false,
          numero: i + 1,
          horario: "",
          tramo: "",
          visible: true,
          is_payment: false,
          updated: false,
          passanger: {},
        };
        listSeats.push(seat);
      }
      let totalSeatsInBd = seats ? seats.length : 0;
      for (var i = 0; i < totalSeatsInBd; i++) {
        var numSeat = seats[i].number - 1;
        if (!listSeats[numSeat].updated) {
          listSeats[numSeat].updated = true;
          listSeats[numSeat].isOcupado = true;
          if (seats[i].booking_tracks.length > 1) {
            let amountBougth = _.filter(seats[i].booking_tracks, (bkt) => {
              return bkt.is_payment == true;
            });
            if (amountBougth.length > 0) {
              listSeats[numSeat].is_payment = true;
              let bktTramo = _.filter(seats[i].booking_tracks, (bkt) => {
                return bkt.name == this.tramo;
              });
              listSeats[numSeat].passanger = bktTramo[0].passanger;
            } else {
              listSeats[numSeat].is_payment = false;
            }
          } else {
            listSeats[numSeat].is_payment =
              seats[i].booking_tracks[0].is_payment;
            listSeats[numSeat].passanger = seats[i].booking_tracks[0].passanger;
          }
        }
      }

      for (var i = 0; i < totalSeats; i++) {
        listSeats[i].horario = this.horario.tourId;
        listSeats[i].tramo = this.tramo;
        listSeats[i].cities = this.tramoCities;
        listSeats[i].code = this.codeView;
      }
      seatsToBooking = _.filter(listSeats, (seat) => {
        return !seat.is_payment;
      });

      return seatsToBooking;
    },
    postRedirectPayment() {
      console.log("postRedirectPayment");
      this.doIAgree = true;
      const transaction = this.$route.query.id;
      const client = this.$route.query.clientTransactionId;
      const paramsConfirmPayphone = {
        id: transaction,
        clientTxId: client,
      };

      axios
        .post(URL_REDIRECT_PAYMENT_CONFIRM, paramsConfirmPayphone, {
          headers: {
            Authorization: `Bearer ${TOKEN_PAYPHONE}`,
          },
        })
        .then(function(res) {
          const transactionStatus = res.data.transactionStatus;
          console.log(res);
          this.confirmBookingAfterPayment();
        })
        .catch(function(error) {
          alert(error);
          console.log(error);
        });
    },
  },
  mounted() {
    this.isPostPaid = this.$route.query.clientTransactionId ? true : false;
    let companyId = localStorage.getItem("companyId");
    HTTP.get("admin/company/" + companyId)
      .then((response) => {
        console.log("company data gotten");
        let infoCompany = response.data.company;
        this.infoCompany = infoCompany;
        this.defaultValuesPassanger = {
          name: `${this.infoCompany.name} ${this.infoCompany.last_name}`,
          identity_number: this.infoCompany.idetification_document.number,
          last_name: this.infoCompany.last_name,
          type: "",
          country: "Ecuador",
          identity_type: "ci",
          email: this.infoCompany.email.email,
        };
        if (!this.isPostPaid) this.loadBooking();

        if (this.isPostPaid) this.postRedirectPayment();
      })
      .catch((e) => {
        console.log(e);
        this.$Progress.fail();
      });
  },
  created() {
    // console.log("------route--------")
    // console.log(this.$router)
    moment.locale(this.lenguaje);
    // It looks OK for the first look
    // But imagine that you have more than one timer
    this.$options.interval = setInterval(this.log, 60000);
    // Ok? What about check if timer works?
    // And it's not reactive so you should create data option
    //console.log(this.$options.interval !== null);
    // Still ok? So what about reusable timers?
    // New method for that? Rly?
    // this.getServiceTours();
  },
  // beforeDestroy() {
  //   clearInterval(this.$options.interval);
  //   const idTour = this.$route.params.idTour;
  //   const idTrack = this.$route.params.idTrack;
  //   const idUser = localStorage.getItem('userId');
  //   let session = {
  //     idTour: this.idTour,
  //     idTrack: this.idTrack,
  //     idUser: this.idUser,
  //     code: this.codeView
  //   };
  //   this.beforeLoadPage(session);

  // },
  beforeRouteLeave(to, from, next) {
    // console.log("antes de salir se borran las reservas");
    // console.log(this.globalSession);
    if (this.cleanSeats) {
      console.log("isClean", this.cleanSeats);
      console.log("cleanign seats");
      clearInterval(this.$options.interval);
      this.beforeLoadPage(this.globalSession);
      /*localStorage.setItem("")*/
    }
    if (!this.cleanSeats) {
      console.log("isClean", this.cleanSeats);
      console.log("leaving page without cleaning seats");
    }
    next();
  },
  beforeDestroy(to, from, next) {
    // console.log("before destroy")
  },
  // beforeRouteLeave (to, from, next) {
  //   console.log(to)
  //   //next();
  // }
};
</script>
<style>
.stepper__content {
  border-left: none !important;
}

.stepper,
.stepper__header {
  box-shadow: none !important;
}

.card-resumen {
  background-color: #f2f2f2;
  border-radius: 12px;
  padding-bottom: 10px;
}

.card-resumen-inside {
  background-color: #fff;
  border-radius: 6px;
  margin-left: 20px;
  margin-right: 20px;
  padding: 10px;
  margin-bottom: 20px;
}

.negrita {
  font-weight: bold;
}

.demo-input-label {
  display: inline-block;
  width: 130px;
}

.stepper__step__step {
  background-color: red !important;
}

.bus {
  padding: 15px;
  margin-right: 30px;
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, 0.2) !important;
  border-radius: 35px;
}

.steps-booking {
  height: 75px;
}

.steps-booking-phone {
  /*height: 250px;*/
}

.v-sheet--offset {
  top: -100px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

.v-sheet--offset-phone {
  top: -160px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

.el-alert--info {
  color: #3366a2 !important;
  background-color: #f5f9fd !important;
  padding: 12px 12px 12px !important;
  border: 1px solid #5e90cc !important;
}

.el-alert--warning {
  color: #ffca0c !important;
  background-color: #ffca0c !important;
  padding: 12px 12px 12px !important;
  border: 1px solid #5e90cc !important;
}

.el-alert--error {
  color: #df1b0a !important;
  background-color: #fff2f1 !important;
  padding: 12px 12px 12px !important;
  border: 1px solid #f53727 !important;
}

.el-alert__title {
  font-size: 15px !important;
}

.menu-phones {
  background: linear-gradient(302deg, #0a3741, #0a3741) !important;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  -webkit-font-smoothing: antialiased;
}
</style>
