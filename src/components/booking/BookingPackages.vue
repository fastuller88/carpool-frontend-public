<template>
  <div id="booking">
    <v-layout
      row
      wrap
      class="steps-booking menu-phones"
      align-center
      v-if="$vuetify.breakpoint.lgAndUp"
    >
      <v-container grid-list-xs style="max-width:85%;">
        <v-layout row wrap align-center>
          <v-flex xs12 sm2>
            <h2
              :class="
                paso >= 1
                  ? ' white--text font-weight-black'
                  : ' gris--text font-weight-thin'
              "
            >
              {{ "Encomiendas" }}
            </h2>
          </v-flex>
        </v-layout>
      </v-container>
    </v-layout>
    <v-layout
      row
      wrap
      class="steps-booking-phone menu-phones"
      align-center
      justify-center
      v-else
      pb-5
    >
      <v-toolbar height="55px" class="elevation-0 " color="transparent">
        <v-btn flat large icon>
          <v-icon large color="grey lighten-1" @click="$router.go(-1)"
            >arrow_back_ios</v-icon
          >
        </v-btn>
        <v-flex xs12 text-xs-center>
          <h2 class="font-weight-black white--text pr-4">
            {{ paso == 1 ? "Encomiendas" : $t("booking-step-2") }}
          </h2>
        </v-flex>
      </v-toolbar>
      <v-container grid-list-xs>
        <v-layout row wrap align-center pb-5 mt-3 pl-2>
          <v-flex xs12 sm2>
            <h2
              :class="
                paso >= 1
                  ? ' white--text font-weight-black'
                  : ' gris--text font-weight-thin'
              "
            >
              {{ $t("detail-trip-title") }}
            </h2>
          </v-flex>
        </v-layout>
      </v-container>
    </v-layout>
    <v-container grid-list-xs v-if="showSummary">
      <v-layout row wrap>
        <v-flex
          d-flex
          v-if="paso == 1"
          xs12
          sm12
          md12
          lg8
          xl8
          order-sm3
          order-md3
          order-lg1
          order-xs3
          mt-1
          :class="$vuetify.breakpoint.lgAndUp ? '' : 'v-sheet--offset-phone'"
        >
          <v-layout row wrap>
            <v-flex xs12 md10 v-show="paso == 1" order-xs2 order-lg1>
              <v-slide-y-transition>
                <v-card flat class="transparent " v-show="paso == 1">
                  <v-form ref="formPassanger" lazy-validation>
                    <v-layout row wrap>
                      <v-flex xs12 v-if="!transporteAsigado" text-xs-center>
                        <v-layout wrap>
                          <v-flex xs12 mt-3 text-xs-left>
                            <el-alert
                              :closable="false"
                              title="Transporte aún no asignado"
                              description="Pronto estará disponible"
                              type="error"
                            >
                            </el-alert>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12>
                        <v-card
                          flat
                          width="100%"
                          class="card-resumen-summary pa-3"
                        >
                          <v-layout row wrap>
                            <v-flex xs12 md12>
                              <span class="body-2 textpres3--text">
                                <v-icon small color="textpres3">person</v-icon>
                                Envía
                              </span>
                            </v-flex>
                            <v-flex xs12 md6>
                              <h4 class="textpres3--text">
                                {{ pasajeros[0] ? pasajeros[0].nombre : "" }}
                              </h4>
                              <h4 class="textpres3--text">
                                {{
                                  pasajeros[0] ? pasajeros[0].identifiacion : ""
                                }}
                              </h4>
                            </v-flex>
                            <v-flex 12 md12>
                              <v-divider></v-divider>
                            </v-flex>
                          </v-layout>
                        </v-card>
                      </v-flex>
                      <v-flex xs12>
                        <v-card
                          flat
                          width="100%"
                          class="card-resumen-summary pa-3"
                        >
                          <v-form
                            v-model="valid"
                            ref="formReceiver"
                            @submit.prevent="submit"
                          >
                            <v-layout row wrap>
                              <v-flex xs12 mt-3>
                                <h3 class="textpres2--text">
                                  Describe lo que envías
                                </h3>
                                <v-textarea
                                  :rules="[rules.required]"
                                  height="120"
                                  no-resize
                                  outline
                                  single-line
                                  hide-details
                                  v-model="descriptionPackages.description"
                                  placeholder="Envío una caja mediana que contiene alimentos, de aproximadamente 50cmx20cm."
                                ></v-textarea>
                              </v-flex>
                              <v-flex 12 md12>
                                <h3 class="textpres2--text">
                                  ¿Quién recibe tu encomienda?
                                </h3>
                              </v-flex>
                              <v-flex xs12 md6>
                                <v-text-field
                                  no-resize
                                  :rules="[rules.required]"
                                  outline
                                  single-line
                                  hide-details
                                  v-model="descriptionPackages.receiver"
                                  placeholder="Nombre"
                                ></v-text-field>
                              </v-flex>
                              <v-flex xs12 md6>
                                <v-text-field
                                  no-resize
                                  outline
                                  :rules="[rules.required]"
                                  single-line
                                  hide-details
                                  v-model="descriptionPackages.contact"
                                  placeholder="Teléfono"
                                ></v-text-field>
                              </v-flex>
                            </v-layout>
                          </v-form>
                        </v-card>
                      </v-flex>
                    </v-layout>
                  </v-form>
                </v-card>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-flex>
        <v-flex
          d-flex
          xs12
          lg8
          order-xs2
          order-lg1
          v-if="paso == 2"
          :class="
            $vuetify.breakpoint.lgAndUp ? '' : 'v-sheet--offset-phone mt-3'
          "
        >
          <!-- ++++++++++++++++++++++++++++ PASO 2 +++++++++++++++++++++++++++++++++ -->
          <v-slide-y-transition>
            <v-card
              flat
              v-show="paso == 2"
              class="transparent"
              v-if="pasajeros.length > 0"
            >
              <v-layout row wrap>
                <v-flex 12>
                  <v-card flat v-show="paso == 2" class="transparent">
                    <v-layout row wrap>
                      <v-flex xs10>
                        <span
                          class="subheading negrita textpres--text text-uppercase"
                          >{{ "Encomiendas" }}</span
                        >
                      </v-flex>
                      <v-flex xs2 text-xs-center> </v-flex>
                      <v-flex xs12>
                        <v-layout row wrap>
                          <v-flex xs12 sm12 md12 lg12 xl12>
                            <v-layout row wrap>
                              <v-flex
                                xs12
                                sm12
                                md12
                                lg6
                                mt-2
                                :key="index"
                                v-for="(pasajero, index) in pasajeros"
                                class="mb-2"
                              >
                                <v-icon small color="textpres">person</v-icon>
                                <span class="body-1"
                                  >{{ $t("pasanger-other") }}
                                  {{ index + 1 }}</span
                                ><br />
                                <span
                                  style="margin-left:20px"
                                  class="body-2 textpres--text"
                                  >{{ pasajero.nombre }}</span
                                >
                              </v-flex>
                            </v-layout>
                          </v-flex>
                          <v-flex
                            xs12
                            v-if="automaticBooking"
                            sm11
                            md11
                            class="font-weight-regular subheading"
                          >
                            <el-alert
                              :title="
                                $t('mssg-send-email') +
                                  ': ' +
                                  pasajeros[0].email
                              "
                              type="info"
                              :closable="false"
                            >
                            </el-alert>
                          </v-flex>
                          <v-flex v-else xs12 sm11 md11>
                            <el-alert
                              :title="
                                `Se le notificará a ${pasajeros[0].email} cuando el conductor responda la solicitud.`
                              "
                              type="info"
                              :closable="false"
                            >
                            </el-alert>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                    </v-layout>
                  </v-card>
                </v-flex>
              </v-layout>
            </v-card>
          </v-slide-y-transition>
        </v-flex>
        <v-flex
          xs12
          sm12
          md12
          lg4
          xl4
          order-xs1
          order-lg2
          class="mt-4 pt-3"
          v-if="$vuetify.breakpoint.lgAndUp"
        >
          <SummaryTrip
            :method="selectMethod"
            modal="debit"
            :currency="currency"
            v-if="showSummary"
            :horario="horario"
            :passangers="pasajeros"
            class="v-sheet--offset"
          ></SummaryTrip>
          <SummaryPricesTrip
            @isCharged="isCharged($event)"
            :method="selectMethod"
            modal="debit"
            :currency="currency"
            :key="idSummaryTrip"
            v-if="showSummary"
            :horario="horario"
            :passangers="pasajeros"
            class="v-sheet--offset"
            @updateTotalToPay="updateTotalToPay($event)"
          ></SummaryPricesTrip>
          <v-layout row wrap>
            <v-flex xs12 class="v-sheet--offset" d-flex my-1>
              <div>
                <v-form
                  ref="formTerms"
                  v-model="validFormTerms"
                  lazy-validation
                >
                  <v-checkbox
                    :rules="[rules.required]"
                    v-model="doIAgree"
                    color="primary"
                    single-line
                    hide-details
                    class="ma-0 pa-0"
                  ></v-checkbox>
                </v-form>
              </div>
              <div>
                <span class="grey--text">
                  {{ $t("accept") }}
                  <a @click="open('terms')">{{ $t("terms") }}</a>
                  {{ $t("agree") }}
                  <a @click="open('privacy')">{{ $t("politics") }}</a>
                  {{ $t("of") }} Kombicar
                </span>
              </div>
              <br />
            </v-flex>
            <v-flex xs12 mt-1>
              <v-btn
                :loading="isCompleted"
                v-if="!isOwner"
                large
                block
                @click.native="preSubmit"
                style="height:56px;"
                dark
                class="btn-pri hidden-md-and-down v-sheet--offset"
              >
                <v-icon small class="mr-2">{{
                  doIAgree ? "fas fa-unlock" : "fas fa-lock"
                }}</v-icon>
                {{ $t("pay-now") }} {{ currency }}{{ totalToPay }}
              </v-btn>
            </v-flex>
          </v-layout>
        </v-flex>
        <!-- /////////////////////////////VERSION WEB/////////////////////////////////////// -->
        <v-flex xs12 sm12 md12 lg4 xl4 order-xs1 class="mt-4 pt-3" v-else>
          <SummaryTrip
            :method="selectMethod"
            modal="debit"
            :currency="currency"
            v-if="showSummary"
            :horario="horario"
            :passangers="pasajeros"
            class="v-sheet--offset-phone"
          ></SummaryTrip>
        </v-flex>
        <!-- /////////////////////////////VERSION PHONE/////////////////////////////////////// -->
        <v-flex
          xs12
          sm12
          md12
          lg4
          xl4
          order-xs5
          class="v-sheet--offset-phone"
          v-if="!$vuetify.breakpoint.lgAndUp"
        >
          <SummaryPricesTrip
            @isCharged="isCharged($event)"
            :method="selectMethod"
            modal="debit"
            :currency="currency"
            :key="idSummaryTrip"
            v-if="showSummary"
            :horario="horario"
            :passangers="pasajeros"
            @updateTotalToPay="updateTotalToPay($event)"
          >
          </SummaryPricesTrip>
          <v-layout row wrap>
            <v-flex xs12 d-flex my-3 px-2>
              <div>
                <v-form
                  ref="formTerms"
                  v-model="validFormTerms"
                  lazy-validation
                >
                  <v-checkbox
                    :rules="[rules.required]"
                    v-model="doIAgree"
                    color="primary"
                    single-line
                    hide-details
                    class="ma-0 pa-0"
                  ></v-checkbox>
                </v-form>
              </div>
              <div>
                <span class="grey--text">
                  {{ $t("accept") }}
                  <a @click="open('terms')">{{ $t("terms") }}</a>
                  {{ $t("agree") }}
                  <a @click="open('privacy')">{{ $t("politics") }}</a>
                  {{ $t("of") }} Kombicar
                </span>
              </div>
              <br />
            </v-flex>
            <v-flex xs12 mt-1 v-if="!isOwner">
              <v-btn
                :loading="isCompleted"
                large
                block
                @click.native="preSubmit"
                style="height:56px;"
                dark
                class="btn-pri"
              >
                <v-icon small class="mr-2">{{
                  doIAgree ? "fas fa-unlock" : "fas fa-lock"
                }}</v-icon>
                {{ $t("pay-now") }} {{ currency }}{{ totalToPay }}
              </v-btn>
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </v-container>
    <v-dialog
      v-model="dialogTimeout"
      max-width="380"
      persistent
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="white">
        <v-layout row wrap align-center justify-center class="py-5 container-sm">
          <v-flex xs12 text-xs-center mb-4>
            <img
              src="../../../static/img/ilustrations/timeout-min.png"
              height="400"
            />
          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-center px-5">
            <h2 class="textpres--tex">{{ $t("mssg-time-finish-no-tour") }}</h2>
            <br />
            <v-btn
              large
              dark
              @click="$router.replace('/search/car/package')"
              color="btn-pri-round"
              >{{ $t("back") }}</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="dialogError"
      max-width="320"
      persistent
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="white">
        <v-layout row wrap align-center justify-center py-5>
          <v-flex xs12 text-xs-center mb-4>
            <img
              src="../../../static/img/ilustrations/error-min.png"
              height="300"
            />
          </v-flex>
          <v-flex xs12 ml-2 class="text-xs-center px-5" mt-3>
            <h2 class="textpres3--text">Problemas al reservar este viaje</h2>
            <br />
            <v-btn
              large
              dark
              @click="$router.replace('/search/car/passenger')"
              color="btn-pri-round"
              >{{ $t("back") }}</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="isSoldSuccess"
      max-width="360"
      persistent
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="textgreen">
        <v-layout row wrap align-center justify-center class="py-5 container-sm">
          <v-flex xs12 text-xs-center>
            <img
              src="../../../static/img/ilustrations/horsegirl-min.png"
              height="330"
            />
          </v-flex>
          <v-flex xs12 text-xs-center py-2 mt-5>
            <h1 class="secondary--text">
              ¡Felicidades!<br />Tu reserva fue exitosa
            </h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-4>
            <v-btn
              large
              dark
              style="height:56px;"
              @click="goToTickets"
              color="btn-pri-round"
              >{{ $t("menu-print") }}</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
    <v-dialog
      v-model="isPreBooking"
      max-width="360"
      persistent
      :fullscreen="true"
    >
      <v-card flat class="pa-4" color="textgreen">
        <v-layout row wrap align-center justify-center class="py-5">
          <v-flex xs12 text-xs-center>
            <img
              src="../../../static/img/ilustrations/requestsent-min.png"
              height="400"
            />
          </v-flex>
          <v-flex xs12 text-xs-center py-2 mt-5>
            <h1 class="secondary--text">
              Tu solicitud ha sido enviada al conductor
            </h1>
          </v-flex>
          <v-flex xs12 class="text-xs-center" px-3 mt-4>
            <v-btn
              large
              style="height:56px;"
              dark
              @click="gotoMessages"
              color="btn-pri-round"
              >Estupendo</v-btn
            >
          </v-flex>
        </v-layout>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import {
  URLWEB,
  HTTP,
  APIENDPOINT,
  MINUTES4BOOKING,
} from "../../app.config";
import axios from "axios";
import SummaryTrip from "./SummaryTrip";
import VueTimers from "vue-timers/mixin";
import * as _ from "underscore";


const SummaryPricesTrip = () =>
  import(
    /* webpackChunkName: "SummaryPricesTrip" */
    "./SummaryPricesTrip"
  );


export default {
  components: {
    SummaryTrip,
    SummaryPricesTrip,
    mixins: [VueTimers],
  },
  data() {
    return {
      driverId: undefined,
      valid: true,
      isOwner: true,
      rules: {
        required: (value) => !!value || "Campo necesario",
      },
      receiver: { name: "", phone: "" },
      descriptionPackages: { description: "", contact: "", receiver: "" },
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
      boxes: {},
      folders: {},
      numeroPasajeros: 1,
      tramo: "",
      idHorario: "",
      pasajeros: [],
      totalPasajeros: 0,
      totalBoxes: 0,
      totalFolders: 0,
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
    open(val) {
      window.open(`${URLWEB}we/${val}`, "_blank");
    },
    handlerReload(val) {
      this.reloadPackages();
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
      console.log("total to pay " + value);
      this.taxes = value.taxes;
      this.subTotal = value.subTotal;
      this.totalToPay = value.total;
      this.ownFee = value.ownFee;
      this.methodFee = value.methodFee;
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
    next() {
      this.$router.push("?step=2");
    },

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
    // esta funcion es para recargar el estado actual de los asientos
    reloadPackages() {
      this.totalBoxes = 0;
      this.totalFolders = 0;
      this.$Progress.start();
      const idTour = this.globalSession.idTour;
      const idTrack = this.globalSession.idTrack;
      const idUser = this.globalSession.idUser;
      if (idTour) {
        axios
          .get(
            `admin/tour/reload/packages/${idTour}/${idTrack}/${idUser}/${this.globalSession.code}`,
            this.config
          )
          .then((response) => {
            this.$Progress.finish();
            this.boxes = response.data.boxes;
            console.log("******* total pacakages ***************");
            this.totalBoxes =
              this.horario.packages.box.total - this.boxes.length;
            this.totalFolders =
              this.horario.packages.folder.total - this.boxes.length;
            this.idBusType++;
          })
          .catch((e) => {
            this.$Progress.fail();
            console.log(e);
          });
      }
    },
    afterPayment() {
      this.$router.push("/");
    },
    preSubmit() {
      if (this.$refs.formReceiver.validate()) {
        if (this.doIAgree) {
          this.submit();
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
    },
    submit() {
      this.confirmBooking();
    },
    confirmBooking() {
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
        pasajero.detalles_encomienda.description = this.descriptionPackages.description;
        pasajero.detalles_encomienda.receiver.name = this.descriptionPackages.receiver;
        pasajero.detalles_encomienda.receiver.phone = this.descriptionPackages.contact;
        return pasajero;
      });

      let passangers = _.map(this.pasajeros, (pasajero) => {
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
          type_package: pasajero.tipo_encomienda,
          details_packages: pasajero.detalles_encomienda,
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

      console.log("passangers=======");
      console.log(passangers);

      let passsangerBoxes = _.filter(passangers, (pass) => {
        return pass.type_package == "box";
      });

      let passsangerFolders = _.filter(passangers, (pass) => {
        return pass.type_package == "folder";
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

      console.log("payment///////////////");
      console.log(payment);

      console.log("=================== " + this.automaticBooking);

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
        /*affiliate: this.affiliate,*/
        affiliate: {
          id: this.driverId,
        },
        token: localStorage.getItem("token"),
        url_service: APIENDPOINT,
        sender: localStorage.getItem("companyId"),
        automatic_booking: this.automaticBooking,
        typeBooking: "packages",
        boxes: passsangerBoxes,
        folders: passsangerFolders,
      };

      console.log(formData);

      HTTP.post("/external/booking", formData)
        .then((res) => {
          this.$Progress.finish();
          this.isCompleted = false;
          this.idBooking = res.data.data[0].id_booking;
          console.log("nooooooooootify");
          console.log(res);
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
    updatePackages(seat) {
      let seatRecived = seat;
      if (seat.isAdd) {
        this.totalPasajeros++;
        this.newPackage(seat);
        this.seatsSelected.push(seat.box);
        this.totalBoxes--;
      } else {
        this.totalPasajeros--;
        this.deletePassager(seat.box.number);
        this.seatsSelected = _.filter(this.seatsSelected, (seat) => {
          return seat.number != seatRecived.seat.number;
        });
        this.totalBoxes++;
        // socket.emit('SEND_MESSAGE', { room: this.$route.params.idTour });
      }
    },
    newPackage(seat) {
      console.log("newPackage?????");
      console.log(seat);
      let newPackage = {
        nombre: "",
        apellido: "",
        email: "",
        pais: "",
        tipo: "",
        numero: "",
        seat: seat.box.number,
        valid: false,
        tipo_identificacion: "CI",
        identifiacion: "",
        tipo_pasajero: seat.box.type_package,
        detalles_encomienda: {
          description: "",
          receiver: { name: "", phone: "" },
        },
        value: 0,
        id_ticket: seat.box.id_ticket,
        tipo_encomienda: seat.box.type_package,
      };
      console.log("addPassangers");

      if (
        this.pasajeros.length == 0 &&
        !this.wasAddedDefaultValues &&
        this.defaultValuesPassanger
      ) {
        console.log("add default Passangers");
        this.wasAddedDefaultValues = true;
        newPackage.nombre = this.defaultValuesPassanger.name;
        newPackage.apellido = this.defaultValuesPassanger.last_name;
        newPackage.tipo = this.defaultValuesPassanger.type;
        newPackage.pais = this.defaultValuesPassanger.country;
        newPackage.tipo_identificacion = this.defaultValuesPassanger.identity_type;
        newPackage.identifiacion = this.defaultValuesPassanger.identity_number;
        newPackage.email = this.defaultValuesPassanger.email;
      }

      this.pasajeros.push(newPackage);
    },
    deletePassager(seat) {
      this.pasajeros = _.filter(this.pasajeros, (pasajero) => {
        return pasajero.seat != seat;
      });
    },
    beforeLoadPage(data) {
      axios
        .get(
          `admin/tour/packages/${data.idTour}/${data.idTrack}/${data.idUser}/${data.code}/true`
        )
        .then((response) => {
          //luego de que se han borrado los aientos no comprados por este agente se avisa a los otros agentes o usuario
          //avisar a los otros clientes que he abandonado la página enviando en blaco los datos
          // socket.emit('SEND_MESSAGE', { room: this.$route.params.idTour });
        })
        .catch((e) => {
          console.log(e);
          this.$router.replace("/timeout");
        });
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
      this.totalBoxes = 0;
      this.$Progress.start();
      if (!localStorage.getItem("view")) {
        this.$store.dispatch("generateCodeView");
      }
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
          `admin/tour/packages/${idTour}/${idTrack}/${idUser}/${this.codeView}/true`
        )
        .then((response) => {
          this.boxes = response.data.boxes;
          this.folders = response.data.folders;
          this.tramo = response.data.tramo;
          this.horario = response.data.track;
          this.driverId = response.data.track.company._id;
          this.isOwner =
            this.horario.company._id == localStorage.getItem("companyId");
          console.log("horario");
          this.horario.prices.types = [
            {
              name: "default",
              active: true,
              description: "Ventanilla",
              types: {
                box: {
                  value: this.horario.packages.box.price,
                  accounting: {
                    code: "",
                  },
                },
                folder: {
                  value: this.horario.packages.folder.price,
                  accounting: {
                    code: "",
                  },
                },
              },
            },
          ];

          console.log(this.horario);
          this.automaticBooking = this.horario.automatic_booking;
          this.tramoCities = response.data.tramo_cities;
          this.currency = response.data.track.prices.currency.symbol;
          this.horario.tourId = idTour;
          if (this.horario.packages) {
            this.transporteAsigado = true;
            this.totalBoxes = this.horario.packages.box.total;
            this.totalBoxes = this.totalBoxes - this.boxes.length;
            this.totalFolders = this.horario.packages.folder.total;
            this.totalFolders = this.totalFolders - this.folders.length;
          } else {
            this.transporteAsigado = false;
            let minimalUnity = { seats: 20 };
            this.horario.unity = minimalUnity;
          }
          this.bookingManyBoxes();
          this.bookingManyFolders();
          this.showSummary = true;
          this.isVisbleBus = true;
          this.$Progress.finish();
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
      document.addEventListener("beforeunload", this.beforeLoadPage(session));
      if (this.$route.query.step == 2) {
        this.$router.replace("");
        this.paso = 1;
      }
    },
    sentBox(formData) {
      formData.box.type_package = "box";
      console.log("---------configurando box-------------");
      HTTP.post("admin/box/booking", formData)
        .then((response) => {
          console.log("---------respuesta-------------");
          console.log(response.data.data);
          formData.box.id_ticket =
            response.data.data.booking_tracks[0].id_ticket;
          let seatToSend = { isAdd: true, box: formData.box };
          this.updatePackages(seatToSend);
        })
        .catch((e) => {
          alert("Lo sentimos el paquete no ha sido reservado");
          this.reloadPackages();
          console.log(e);
        });
    },
    sentFolder(formData) {
      formData.box.type_package = "folder";
      console.log("---------configurando folder-------------");
      HTTP.post("admin/folder/booking", formData)
        .then((response) => {
          console.log("---------respuesta-------------");
          console.log(response.data.data);
          formData.box.id_ticket =
            response.data.data.booking_tracks[0].id_ticket;
          let seatToSend = { isAdd: true, box: formData.box };
          this.updatePackages(seatToSend);
        })
        .catch((e) => {
          alert("Lo sentimos el sobre no ha sido reservado");
          this.reloadPackages();
          console.log(e);
        });
    },
    bookingManyBoxes() {
      console.log("-----> bookingManyBoxes <--------");
      let requestedBoxes = this.$route.params.totalBox;
      let boxesToBooking = [];
      let boxesToSend = [];
      if (requestedBoxes <= this.totalBoxes) {
        boxesToBooking = this.configBoxes();
        boxesToBooking = _.filter(boxesToBooking, (seat, index) => {
          return index <= requestedBoxes - 1;
        });
        boxesToSend = _.map(boxesToBooking, (seat) => {
          let formData = {
            tourId: this.horario.tourId,
            box: {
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
        _.each(boxesToSend, (seat) => {
          console.log("=========");
          console.log(seat);
          this.sentBox(seat);
        });
      } else {
        this.$router.replace("/search/car/packages");
      }
    },
    bookingManyFolders() {
      console.log("-----> bookingManyFolders <--------");
      let requestedBoxes = this.$route.params.totalFolder;
      let foldersToBooking = [];
      let foldersToSend = [];
      if (requestedBoxes <= this.totalFolders) {
        foldersToBooking = this.configFolders();
        foldersToBooking = _.filter(foldersToBooking, (seat, index) => {
          return index <= requestedBoxes - 1;
        });
        foldersToSend = _.map(foldersToBooking, (seat) => {
          let formData = {
            tourId: this.horario.tourId,
            box: {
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
        _.each(foldersToSend, (seat) => {
          console.log("=========");
          console.log(seat);
          this.sentFolder(seat);
        });
      } else {
        this.$router.replace("/search/car/packages");
      }
    },
    configFolders() {
      return this.configPackage(
        this.folders,
        this.horario.packages.folder.total
      );
    },
    configBoxes() {
      return this.configPackage(this.boxes, this.horario.packages.box.total);
    },
    configPackage(packages, totalP) {
      let numberSeats = [];
      let totalBoxes = 0;
      let listSeats = [];
      let seats = packages;
      let packagesToBooking = [];
      totalBoxes = totalP;
      for (var i = 0; i < totalBoxes; i++) {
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
      let totalBoxesInBd = seats ? seats.length : 0;
      for (var i = 0; i < totalBoxesInBd; i++) {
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

      for (var i = 0; i < totalBoxes; i++) {
        listSeats[i].horario = this.horario.tourId;
        listSeats[i].tramo = this.tramo;
        listSeats[i].cities = this.tramoCities;
        listSeats[i].code = this.codeView;
      }
      packagesToBooking = _.filter(listSeats, (seat) => {
        return !seat.is_payment;
      });

      return packagesToBooking;
    },
  },
  mounted() {
    let companyId = localStorage.getItem("companyId");
    HTTP.get("admin/company/" + companyId)
      .then((response) => {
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
        console.log(this.infoCompany);
        this.loadBooking();
      })
      .catch((e) => {
        console.log(e);
        this.$Progress.fail();
      });
  },
  created() {
    this.$options.interval = setInterval(this.log, 60000);
  },
  beforeRouteLeave(to, from, next) {
    clearInterval(this.$options.interval);
    this.beforeLoadPage(this.globalSession);
    next();
  },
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
