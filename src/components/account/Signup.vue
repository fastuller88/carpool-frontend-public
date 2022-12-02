<template>
  <div>
    <!--  <v-layout row wrap style="padding-top:75px">  -->
    <v-layout row wrap justify-center align-center py-3>
      <v-btn
        :loading="loading"
        :disabled="submitDisabled"
        @click="submit()"
        color="redintense"
        dark
        absolute
        bottom
        right
        fab
        v-if="steps != 3 && steps != 0 && $vuetify.breakpoint.xsOnly"
      >
        <v-icon>arrow_forward</v-icon>
      </v-btn>
      <v-flex xs12 text-xs-center>
        <v-layout row wrap justify-center align-center class="mb-4">
          <v-flex xs12 text-xs-center px-3 v-if="steps < 10">
            <h1 class="textpres--text font-weight-bold">
              {{ stepsWords[steps] }}
            </h1>
            <!-- <span class="subheading textpres3--text">Otra experiencia de viajar</span><br /> -->
          </v-flex>
        </v-layout>
        <v-layout row wrap justify-center align-center mt-0 class="fill-height">
          <v-card width="600" flat>
            <v-form v-model="valid" ref="form" @submit.prevent="submit">
              <v-layout row wrap px-3>
                <v-flex xs12 v-if="steps == 0" mt-0>
                  <!--                   <v-facebook-login  @sdk-init="handleSdkInit" @click="clickFb" :login-options="optionsFB" v-model="dataFb" @login="handlerLogin" @logout="handlerLogout" class="textpres2--text text-xs-left" :version="'v8.0'" app-id="EXAMPLE_CREDENTIAL_3D730D32_NOT_VALID">
                    <template slot="login">
                      <v-list-tile-content class="text-xs-left">
                        <v-list-tile-title class="textpres2--text text-xs-left">
                          <div>
                            <h4>Próximamente con Facebook</h4>
                          </div>
                        </v-list-tile-title>
                      </v-list-tile-content>
                    </template>
                    <template slot="logout">
                      <h4>Cerrar sesión con Facebook</h4>
                    </template>
                    <template slot="working">
                      <span>Por favor espera...</span>
                    </template>
                    <template slot="after" class="px-3">
                    </template>
                    <template slot="logo">
                      <v-list-tile-action>
                        <v-avatar size="25px">
                          <img src="/static/img/icons/fb.png">
                        </v-avatar>
                      </v-list-tile-action>
                    </template>
                  </v-facebook-login> -->
                  <v-flex xs12>
                    <v-list two-line>
                      <template>
                        <v-divider px-2></v-divider>
                        <v-list-tile
                          @click="$router.push('?step=1')"
                          class="pt-0"
                          style="padding-top: 0px ! important"
                        >
                          <v-list-tile-action>
                            <v-icon color="textpres3">email</v-icon>
                          </v-list-tile-action>
                          <v-list-tile-content class="text-xs-left">
                            <v-list-tile-title
                              class="textpres2--text text-xs-left"
                            >
                              <h4>Usar mi email</h4>
                            </v-list-tile-title>
                          </v-list-tile-content>
                          <v-list-tile-action>
                            <v-icon color="textpres3"
                              >fas fa-angle-right</v-icon
                            >
                          </v-list-tile-action>
                        </v-list-tile>
                        <v-divider px-2></v-divider>
                      </template>
                    </v-list>
                  </v-flex>
                </v-flex>
                <v-flex xs12 v-if="steps == 1">
                  <v-text-field
                    ref="email"
                    type="email"
                    :autofocus="true"
                    @input="emailError = ''"
                    :disabled="loading"
                    :error-messages="emailError"
                    clearable
                    validate-on-blur
                    outline
                    single-line
                    label="Correo electrónico"
                    v-model="registro.email"
                    :rules="[rules.required, rules.email]"
                  ></v-text-field>
                </v-flex>
                <v-flex xs12 v-if="errorEmailExist">
                  <v-alert
                    outline
                    class="ma-3 text-xs-center"
                    color="error"
                    icon="warning"
                    value="true"
                    transition="scale-transition"
                  >
                    Ya eres un usuario registrado
                  </v-alert>
                </v-flex>
                <v-flex xs9 sm6 text-xs-left mt-2 d-flex v-if="steps == 0">
                  <h4 class="textpres--text">¿Ya tienes una cuenta?</h4>
                  <router-link to="/account/login" active-class="active">
                    <h4 class="bluelight--text">
                      Iniciar sesión
                    </h4>
                  </router-link>
                </v-flex>
                <v-flex xs12 text-xs-left v-if="steps == 0" mt-2>
                  <span class="caption grey--text"
                    >Al continuar estás de acuerdo con los
                    <router-link to="/we/terms"
                      >términos del servicio</router-link
                    >
                    de {{ APP_NAME }}. Recopilamos esta información con el fin
                    de crear tu cuenta, gestionar tus reservas, usar y mejorar
                    nuestros servicios, así como garantizar la seguridad de
                    nuestra plataforma. Tienes derechos sobre tus datos
                    personales y puedes ejercerlos contactando con
                    {{ APP_NAME }}. Puedes obtener más información sobre tus
                    derechos y la forma en la que gestionamos tus datos
                    personales en nuestras
                    <router-link to="/we/privacy"
                      >Políticas de privacidad.</router-link
                    ></span
                  ><br />
                </v-flex>
                <v-flex xs12 v-if="steps == 2">
                  <v-layout row wrap>
                    <v-flex xs12>
                      <v-text-field
                        :autofocus="true"
                        clearable
                        validate-on-blur
                        outline
                        single-line
                        label="Nombre"
                        v-model="registro.name"
                        :rules="[rules.required, rules.nombre]"
                      ></v-text-field>
                    </v-flex>
                    <v-flex xs12>
                      <v-text-field
                        @keyup.enter="submit"
                        clearable
                        validate-on-blur
                        outline
                        single-line
                        label="Apellido"
                        v-model="registro.lastName"
                        :rules="[rules.required, rules.nombre]"
                      ></v-text-field>
                    </v-flex>
                  </v-layout>
                </v-flex>
                <v-flex
                  xs12
                  class="textpres3--text"
                  text-xs-center
                  v-if="steps == 3"
                >
                  <!--                   <v-radio-group v-model="gender" row :rules="[rules.required]" @click="submit">
                    <v-radio label="Sra." value="female" color="primary"></v-radio>
                    <v-radio label="Sr." value="male" color="primary"></v-radio>
                  </v-radio-group> -->
                  <v-list two-line>
                    <template>
                      <v-list-tile
                        @click="
                          gender = 'male';
                          submit();
                        "
                      >
                        <v-list-tile-content class="text-xs-left">
                          <v-list-tile-title
                            class="textpres--text text-xs-left font-weight-black"
                          >
                            <h3 class="font-weight-black">Sr.</h3>
                          </v-list-tile-title>
                        </v-list-tile-content>
                        <v-list-tile-action>
                          <v-icon color="textpres3">fas fa-angle-right</v-icon>
                        </v-list-tile-action>
                      </v-list-tile>
                      <v-list-tile
                        @click="
                          gender = 'female';
                          submit();
                        "
                      >
                        <v-list-tile-content class="text-xs-left">
                          <v-list-tile-title
                            class="textpres--text text-xs-left font-weight-black"
                          >
                            <h3 class="font-weight-black">Sra./Srta.</h3>
                          </v-list-tile-title>
                        </v-list-tile-content>
                        <v-list-tile-action>
                          <v-icon color="textpres3">fas fa-angle-right</v-icon>
                        </v-list-tile-action>
                      </v-list-tile>
                    </template>
                  </v-list>
                </v-flex>
                <v-flex xs12 v-if="steps == 4">
                  <v-text-field
                    :autofocus="true"
                    clearable
                    validate-on-blur
                    outline
                    single-line
                    :mask="mascaraFNacimiento"
                    placeholder="DD/MM/AAAA"
                    label="Fecha de nacimiento"
                    v-model="registro.birthDay"
                    :rules="[rules.required, rules.birthday]"
                  ></v-text-field>
                </v-flex>
                <v-flex xs12>
                  <v-text-field
                    v-if="steps == 5"
                    ref="idDcoument"
                    @keyup.enter="submit"
                    @input="errorIdentityExist = ''"
                    :disabled="loading"
                    :error-messages="errorIdentityExist"
                    mask="##########"
                    autofocus
                    clearable
                    validate-on-blur
                    outline
                    single-line
                    label="Cédula"
                    placeholder="14006212461"
                    v-model="registro.identification"
                    :rules="[rules.required, rules.identification]"
                  ></v-text-field>
                </v-flex>
                <v-flex xs12 v-if="steps == 5" text-xs-left>
                  <h3 class="textpres3--text font-weight-regular">
                    Tu cédula no será visible al público ¿Por qué pedimos esto?
                    {{ APP_NAME }} es una comunidad de confianza. Para seguridad
                    de los viajeros y conductores queremos que todos los
                    usuarios tengan una indetidad verificada.
                  </h3>
                </v-flex>
                <!--                 <v-flex xs12 v-if="errorIdentityExist">
                  <v-alert outline class="ma-3 text-xs-center" color="error" icon="warning" value="true" transition="scale-transition">
                    Documento de indentidad ya registrado
                  </v-alert>
                </v-flex>  -->
                <v-flex xs12 v-if="steps == 6" d-flex>
                  <v-select
                    style="width:100px"
                    outline
                    disabled
                    hide-details
                    v-model="dialcode"
                    item-text="country"
                    single-line
                    :items="dialcodes"
                    return-object
                  ></v-select>
                  <v-text-field
                    clearable
                    autofocus
                    validate-on-blur
                    outline
                    @keyup.enter="submit"
                    single-line
                    mask="##########"
                    placeholder="0983809918"
                    label="Celular"
                    v-model="registro.telefono"
                    :rules="[rules.required, rules.phone]"
                  ></v-text-field>
                </v-flex>
                <!--                 <v-flex xs12>
                  <v-autocomplete v-model="country" :loading="loading" :rules="[rules.required]" :items="items" item-text="name" no-data-text="Escribe el País" item-value="name" :search-input.sync="search" cache-items placeholder="Escribe el País" label="País" return-object></v-autocomplete>
                </v-flex> -->
                <v-flex xs12>
                  <v-text-field
                    v-if="steps == 7 && !modalFb"
                    :autofocus="true"
                    validate-on-blur
                    outline
                    single-line
                    label="Contraseña"
                    v-model="registro.clave"
                    :rules="[rules.required, rules.clave]"
                    :append-icon="e1 ? 'visibility' : 'visibility_off'"
                    hint="Mínimo 8 caracteres"
                    :append-icon-cb="() => (e1 = !e1)"
                    :type="e1 ? 'password' : 'text'"
                  ></v-text-field>
                </v-flex>
                <v-flex xs12>
                  <v-alert
                    outline
                    class="ma-3 text-xs-center"
                    color="error"
                    icon="warning"
                    value="true"
                    v-if="error"
                    transition="scale-transition"
                  >
                    El correo electrónico debe existir
                  </v-alert>
                </v-flex>
                <v-flex
                  class="text-xs-center"
                  xs12
                  mt-2
                  v-if="steps != 3 && steps != 0 && !$vuetify.breakpoint.xsOnly"
                >
                  <v-btn
                    :loading="loading"
                    :disabled="submitDisabled"
                    class="btn-pri-round white--text"
                    @click="submit"
                    >{{ getNameStep() }}</v-btn
                  >
                </v-flex>
                <div></div>
              </v-layout>
            </v-form>
          </v-card>
        </v-layout>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
require("../../../static/css/style.css");
import axios from "axios";
import { HTTP, APP_NAME } from "../../app.config";
import moment from "moment";
import VFacebookLogin from "vue-facebook-login-component";

moment.locale("es");
const actionScope = `loader`;

export default {
  components: {
    VFacebookLogin,
  },
  data() {
    return {
      dialcodes: [{ value: "593", country: "Ecuador", countrycode: "ec" }],
      dialcode: "",
      errorIdentityExist: "",
      modalFb: false,
      emailError: "",
      APP_NAME: APP_NAME,
      birthDayParse: "",
      errorEmailExist: false,
      ecuador: {
        country: "Ecuador",
        timezones: ["UTC-06:00", "UTC-05:00"],
        currencies: [
          { code: "USD", name: "United States dollar", symbol: "$" },
        ],
        languages: [
          {
            iso639_1: "es",
            iso639_2: "spa",
            name: "Spanish",
            nativeName: "Español",
          },
        ],
        altSpellings: ["EC", "Republic of Ecuador", "República del Ecuador"],
      },
      country: "",
      stepsWords: [
        "Únete a " + APP_NAME,
        "¿Cuál es tu email?",
        "¿Cómo te llamas?",
        "¿Cómo prefieres el trato?",
        "¿Cuál es tu fecha de nacimiento?",
        "¿Cuál es tu número de cédula?",
        "¿Cuál es tu número de celular?",
        "Escribe una contraseña",
      ],
      steps: 1,
      submitDisabled: false,
      items: [],
      gender: "female",
      search: null,
      loading: false,
      error: false,
      mascara_ci: "##########",
      mascaraFNacimiento: "##/##/####",
      email_existe: true,
      mascara_telefono: "############",
      e1: true,
      validacion_email: true,
      validIdDocument: true,
      e2: true,
      valid: true,
      registro: {
        emailVerificated: "initial",
        birthDay: "",
        country: "",
        domain: "",
        name: "",
        lastName: "",
        user: "",
        nombre: "",
        apellido: "",
        ci: "",
        email: "",
        telefono: "",
        clave: "",
        clave_repetir: "",
        identification: "",
        logo: "",
      },
      // optionsFB: { scope: 'email, pages_show_list, user_birthday, user_friends, user_gender' },
      optionsFB: { scope: "email, pages_show_list" },
      FB: {},
      loading: false,
      scope: {},
      dataFb: {},
      modalLogin: true,
      typeLogin: "fb",
      posts: [],
      error: null,
      errors: [],
      mensaje: "",
      validacionDomain: false,
      rules: {
        required: (value) => !!value || "Campo necesario",
        email_existe: (value) =>
          this.email_existe || "El correo tiene que existir",
        email: (value) => {
          if (value) {
            const pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return (
              pattern.test(value.trim()) ||
              "Formato del correo electrónico inválido"
            );
          } else {
            return "Formato del correo electrónico inválido";
          }
        },
        nombre: (v) => (v && v.length <= 64) || "Tamaño máximo 64 caracteres",
        phone: (v) => (v && v.length == 10) || "Faltan números",
        ci: (v) => (v && v.length === 10) || "Tamaño 10 caracteres",
        clave: (v) =>
          (v && v.length >= 8 && v.length <= 16) ||
          "Tamaño mínimo 8 y máximo 16 caracteres",
        clave_repetir: (v) =>
          (v && v == this.registro.clave) || "Las contraseñas no son inguales",
        // email_unico: (v) => {
        //   if (v) this.consultarEmail();
        //   return v && this.validacion_email || 'Ya eres un usuario registrado'
        // },
        domain_unico: (v) => {
          if (v) this.consultarDomain();
          return (v && this.validacionDomain) || "Este dominio ya está tomado";
        },
        domain: (v) => {
          (v && v.length === 10) || "Tamaño 10 caracteres";
        },
        identification: (v) => {
          return (v && this.vCed(v)) || "Número de identificación inválido";
        },
        birthday: (v) => {
          return (
            (v && this.validBirthday(v)) ||
            "Colocar en el formato correcto y tener más de 16 años"
          );
        },
      },
    };
  },
  watch: {
    search(val) {
      this.getCountries(val);
    },
    $route(val) {
      // console.log(val)
      this.steps = val.query.step || 0;
      if (this.steps == 1) {
        try {
          this.scope.logout();
        } catch (e) {
          console.log(e);
        }
        this.$store.dispatch(`${actionScope}/hide`);
        this.errorEmailExist = false;
        this.emailError = "";
        this.$refs.form.reset();
        this.modalFb = false;
        this.registro = {
          birthDay: "",
          emailVerificated: "initial",
          country: "",
          domain: "",
          name: "",
          lastName: "",
          user: "",
          nombre: "",
          apellido: "",
          ci: "",
          email: "",
          telefono: "",
          clave: "",
          clave_repetir: "",
          identification: "",
          logo: "",
        };
      }
      if (this.steps == 0) {
        // this.scope.logout();
      }
    },
  },
  computed: {
    uppercase() {
      return this.registro.nombre.toUpperCase();
    },
  },
  beforeRouteEnter(to, from, next) {
    // if(to.query.modal !== 'email')
    //   next(to.path+'?modal=email')
    // else
    //   next();
    if (localStorage.getItem("token")) {
      next(`/${localStorage.getItem("domain")}/dashboard`);
    } else {
      next();
    }
  },
  methods: {
    clickFb() {
      // this.loading = true;
      this.modalFb = true;
    },
    handleSdkInit({ FB, scope }) {
      this.FB = FB;
      this.scope = scope;
    },
    handlerLogin(val) {
      this.loading = false;
      this.$store.dispatch(`${actionScope}/show`);
      if (val) {
        // console.log(val);
        this.getData(val);
      } else {
        this.$store.dispatch(`${actionScope}/hide`);
      }
    },
    async getData(access) {
      // console.log("obteniendo datos FB")
      try {
        let profile = await this.getDataFB();
        // console.log(profile);
        profile.token = access.authResponse.accessToken;
        profile.expiresIn = access.authResponse.expiresIn;
        this.loading = false;
        this.$store.dispatch(`${actionScope}/hide`);
        let resultLoginApp = this.fillData(profile);
        // let login = this.autoLogin(resultLoginApp);
      } catch (err) {
        this.loading = false;
        console.log(err);
        this.$store.dispatch(`${actionScope}/hide`);
      }
    },
    fillData(profile) {
      // console.log(profile)
      let country = this.ecuador;
      // registro: {
      //   birthDay: '',
      //   country: '',
      //   domain: '',
      //   name: '',
      //   lastName: '',
      //   user: '',
      //   nombre: '',
      //   apellido: '',
      //   ci: '',
      //   email: '',
      //   telefono: '',
      //   clave: '',
      //   clave_repetir: '',
      //   identification: ''
      // },

      this.registro.birthDay = moment(profile.birthday, "DD/MM/YYYY").format(
        "DD-MM-YYYY"
      );
      this.registro.name = profile.first_name;
      this.registro.lastName = profile.last_name;
      this.registro.email = profile.email;
      this.registro.domain = profile.id;
      this.gender = profile.gender;
      this.registro.logo = profile.picture;
      this.registro.emailVerificated = "valid";

      // console.log(this.registro)
      this.modalFb = true;
      this.consultarEmail();

      // const formData = {
      //   idetification_document: '',
      //   birthday: moment(profile.birthday, "DD/MM/YYYY").format("DD-MM-YYYY"),
      //   gender: profile.gender,
      //   domain: profile.name.split(' ')[0] + profile.id,
      //   email: profile.email,
      //   password: '',
      //   name: profile.name.split(' ')[0],
      //   last_name: profile.name.split(' ')[1],
      //   telefono: '',
      //   user: profile.email,
      //   country: country.country,
      //   timezone: country.timezones,
      //   currencies: country.currencies,
      //   languages: country.languages,
      //   altSpellings: country.altSpellings,
      //   token: profile.token,
      //   expiresIn: profile.expiresIn,
      //   logo: profile.picture
      // }
    },
    getDataFB() {
      return new Promise(function(resolve, reject) {
        // let data = { fields: ['id', 'first_name', 'last_name', 'email', 'picture.type(large)', 'gender', 'birthday', 'friends'] };
        let data = {
          fields: [
            "id",
            "first_name",
            "last_name",
            "email",
            "picture.type(large)",
          ],
        };
        FB.api("/me", data, function(response) {
          // console.log('Good to see you, ' + response.first_name + '.');
          resolve(response);
        });
      });
    },
    autoLogin(res) {
      // console.log("push token and redirect")
      this.loading = false;
      if (res.data.idToken) {
        // console.log("datos response")
        const expirationDate = new Date(res.data.expiresIn * 1000);
        localStorage.setItem("token", res.data.idToken);
        localStorage.setItem("expirationDate", res.data.expirationDate);
        localStorage.setItem("domain", res.data.domain);
        localStorage.setItem("name", res.data.name);
        localStorage.setItem("logo", res.data.logo);
        this.$root.$emit("refreshMenu", "reload");
        this.$router.replace(`/${res.data.domain}/dashboard?phone=true`);
      }
    },
    handlerLogout() {
      this.loading = false;
      // console.log(this.dataFb)
    },
    withFb() {
      // this.$router.push('?modal=fb')
    },
    getNameStep() {
      let label = "";
      if (this.steps == 6 && this.modalFb) {
        label = "Crear cuenta";
      } else {
        label = this.steps < 7 ? "Continuar" : "Crear cuenta";
      }
      return label;
    },
    validBirthday(value) {
      let date = moment(value, "DDMMYYYY").format("DD-MM-YYYY");
      this.birthDayParse = date;
      let birthDayIsBefore = moment().isAfter(moment(date, "DD-MM-YYYY"));
      let age = moment().diff(moment(date, "DD-MM-YYYY"), "years");
      let isMajorAge = age >= 16 && age <= 100;
      return birthDayIsBefore && isMajorAge;
    },
    vCed(v) {
      let cedula = v;
      if (cedula.length == 10 && cedula != "2222222222") {
        //Obtenemos el digito de la region que sonlos dos primeros digitos
        var digito_region = cedula.substring(0, 2);

        //Pregunto si la region existe ecuador se divide en 24 regiones
        if (digito_region >= 1 && digito_region <= 24) {
          // Extraigo el ultimo digito
          var ultimo_digito = cedula.substring(9, 10);

          //Agrupo todos los pares y los sumo
          var pares =
            parseInt(cedula.substring(1, 2)) +
            parseInt(cedula.substring(3, 4)) +
            parseInt(cedula.substring(5, 6)) +
            parseInt(cedula.substring(7, 8));

          //Agrupo los impares, los multiplico por un factor de 2, si la resultante es > que 9 le restamos el 9 a la resultante
          var numero1 = cedula.substring(0, 1);
          var numero1 = numero1 * 2;
          if (numero1 > 9) {
            var numero1 = numero1 - 9;
          }

          var numero3 = cedula.substring(2, 3);
          var numero3 = numero3 * 2;
          if (numero3 > 9) {
            var numero3 = numero3 - 9;
          }

          var numero5 = cedula.substring(4, 5);
          var numero5 = numero5 * 2;
          if (numero5 > 9) {
            var numero5 = numero5 - 9;
          }

          var numero7 = cedula.substring(6, 7);
          var numero7 = numero7 * 2;
          if (numero7 > 9) {
            var numero7 = numero7 - 9;
          }

          var numero9 = cedula.substring(8, 9);
          var numero9 = numero9 * 2;
          if (numero9 > 9) {
            var numero9 = numero9 - 9;
          }

          var impares = numero1 + numero3 + numero5 + numero7 + numero9;

          //Suma total
          var suma_total = pares + impares;

          //extraemos el primero digito
          var primer_digito_suma = String(suma_total).substring(0, 1);

          //Obtenemos la decena inmediata
          var decena = (parseInt(primer_digito_suma) + 1) * 10;

          //Obtenemos la resta de la decena inmediata - la suma_total esto nos da el digito validador
          var digito_validador = decena - suma_total;

          //Si el digito validador es = a 10 toma el valor de 0
          if (digito_validador == 10) var digito_validador = 0;

          //Validamos que el digito validador sea igual al de la cedula
          if (digito_validador == ultimo_digito) {
            return true;
          } else {
            return false;
          }
        } else {
          // imprimimos en consola si la region no pertenece
          return false;
        }
      } else {
        //imprimimos en consola si la cedula tiene mas o menos de 10 digitos
        return false;
      }
    },
    getPrefix() {
      let domain = this.APP_NAME.toLowerCase();
      return "https://" + domain + ".com/";
    },
    submit() {
      this.loading = true;
      if (this.steps == 1) {
        if (this.registro.email) {
          this.consultarEmail();
        } else {
          this.emailError = "Para continuar ingresa tu email";
          this.loading = false;
          this.$refs.email.focus();
        }
      } else if (this.steps == 5) {
        // alert('')
        if (this.registro.identification) {
          this.checkIdentificationDocument();
        } else {
          this.emailError = "Para continuar ingresa tu ci";
          this.loading = false;
          this.$refs.idDcoument.focus();
        }
      } else {
        console.log(this.$refs.form.validate());
        this.$refs.form.validate();
        this.save();
      }

      // }
    },
    save() {
      console.log(this.registro.telefono);

      this.$store.dispatch(`${actionScope}/show`);
      let stupidCod = "vy" + moment().format("DDYY");
      let domain = this.registro.email.split("@")[0].toLowerCase() + stupidCod;
      this.birthDayParse = this.modalFb
        ? this.registro.birthDay
        : this.birthDayParse;
      if (this.steps == 7 || (this.steps == 6 && this.modalFb)) {
        try {
          // console.log("envinado datos")
          this.submitDisabled = true;
          this.country = this.ecuador;
          if (
            this.$refs.form.validate() &&
            this.validacion_email &&
            this.validIdDocument
          ) {
            const formData = {
              registrationToken: localStorage.getItem("registrationToken"),
              idetification_document: this.registro.identification,
              birthday: this.birthDayParse,
              gender: this.gender,
              domain: domain,
              email: this.registro.email.trim().toLowerCase(),
              password: this.registro.clave.trim(),
              name: this.capitalLetter(this.registro.name.trim()),
              last_name: this.capitalLetter(this.registro.lastName.trim()),
              // telefono: this.registro.telefono.trim(),
              telefono: {
                dialcode: this.dialcode.value,
                number: this.registro.telefono,
                country: this.dialcode.country,
                countrycode: this.dialcode.countrycode,
              },
              user: this.registro.email.trim().toLowerCase(),
              country: this.country.name,
              timezone: this.country.timezones,
              currencies: this.country.currencies,
              languages: this.country.languages,
              altSpellings: this.country.altSpellings,
              logo: this.modalFb ? this.registro.logo : null,
              emailVerificated: this.registro.emailVerificated,
            };
            this.error = false;
            this.loading = false;
            this.$store.dispatch("signup", formData);
            this.$store.dispatch(`${actionScope}/hide`);
          } else {
            this.$store.dispatch(`${actionScope}/hide`);
            this.submitDisabled = false;
            this.loading = false;
          }
        } catch (err) {
          this.loading = false;
          this.$store.dispatch(`${actionScope}/hide`);
          console.log(err);
        }
      } else {
        if (this.$refs.form.validate()) {
          // console.log("con")
          this.loading = false;
          this.steps++;
          this.$router.push("?step=" + this.steps);
        } else {
          this.loading = false;
        }
        this.$store.dispatch(`${actionScope}/hide`);
      }
    },
    capitalLetter(str) {
      str = str.split(" ");
      for (var i = 0, x = str.length; i < x; i++) {
        str[i] = str[i][0].toUpperCase() + str[i].substr(1).toLowerCase();
      }

      return str.join(" ");
    },
    clear() {
      this.$refs.form.reset();
      this.error = false;
    },
    checkIdentificationDocument() {
      this.loading = true;
      HTTP.get(
        "user/checkIdetificationDocument/" + this.registro.identification
      )
        .then((response) => {
          if (response.data.message == "ok") {
            this.validIdDocument = true;
            this.loading = false;
            if (this.$refs.form.validate()) {
              this.steps++;
              this.$router.push("?step=" + this.steps);
            }
          } else {
            this.validIdDocument = false;
            this.loading = false;
            this.errorIdentityExist = "Cédula ya registrada";
          }
        })
        .catch((e) => {
          console.log(this.errors);
          this.validIdDocument = false;
          this.loading = false;
          this.errorIdentityExist = "Ya eres un usuario registrado";
        });
    },
    consultarEmail() {
      // console.log("consultando email ", this.registro.email);
      this.loading = true;
      HTTP.get("user/auth/" + this.registro.email)
        .then((response) => {
          if (response.data.message == "ok") {
            this.validacion_email = true;
            this.loading = false;
            if (this.modalFb) {
              this.$router.push("?step=3");
            } else {
              if (this.$refs.form.validate()) {
                this.steps++;
                this.$router.push("?step=" + this.steps);
              }
            }
          } else {
            this.validacion_email = false;
            this.loading = false;
            // console.log('ya es un usuario registrado')
            if (this.modalFb) {
              this.errorEmailExist = true;
            } else {
              this.emailError = "Ya eres un usuario registrado";
              if (this.modalFb) {
                // console.log("modal fb")
                this.$refs.form.reset();
              }
            }
            try {
              // console.log("tratando de cerrar sesion")
              this.scope.logout();
              // this.scope
              // console.log(this.scope)
              // console.log(this.dataFb)
            } catch (err) {
              console.log(err);
            }
          }
        })
        .catch((e) => {
          console.log(this.errors);
          this.validacion_email = false;
          this.loading = false;
          if (this.modalFb) {
            this.errorEmailExist = true;
          } else {
            this.emailError = "Ya eres un usuario registrado";
            if (this.modalFb) this.$refs.form.reset();
            try {
              this.scope.logout();
            } catch (err) {
              console.log(err);
            }
          }
        });
    },
    consultarDomain() {
      //console.log(this.registro.domain.trim())
      HTTP.get("user/auth/domain/name/" + this.registro.domain.trim())
        .then((response) => {
          if (response.data.message === "ok") this.validacionDomain = true;
          else this.validacionDomain = false;
        })
        .catch((e) => {
          console.log("Dominio tomado");
          console.log(this.errors);
          this.validacionDomain = false;
        });
    },
    getCountries(query) {
      this.loading = true;
      var vm = this;
      if (query !== "") {
        this.loading = true;
        axios
          .get("https://restcountries.eu/rest/v2/name/" + query)
          .then(function(response) {
            // console.log(response);
            vm.items = response.data;
            vm.loading = false;
            this.loading = false;
          })
          .catch(function(error) {
            console.log(error);
            this.loading = false;
          });
      } else {
        this.options4 = [];
      }
    },
  },
  crated() {
    try {
      this.scope.logout();
    } catch (err) {
      console.log(err);
    }
  },
  mounted() {
    // let res = this.capitalLetter('MUNDO MAGICO mundo magico Mundo Magico mUNDO mAgico')
    // console.log(res)
    this.steps = 0;
    this.dialcode = this.dialcodes[0];
    // this.$router.push('?step=' + this.steps)
    // alert(this.steps == 2)
  },
};
</script>
<style scoped>
a {
  text-decoration-line: none;
}

.v-btn--bottom.v-btn--absolute {
  bottom: 24px !important;
  padding: 24px !important;
}

.v-facebook-login[data-v-c9fa963e] {
  background-color: transparent !important;
  width: 100% !important;
  border-color: transparent !important;
  display: flex;
  font-size: 16px;
  font-weight: 400;
  height: 72px;
  margin: 0;
  padding: 0 16px;
  position: relative;
  text-decoration: none;
  justify-content: left !important;
}

.v-facebook-login:hover {
  background-color: rgba(0, 0, 0, 0.04) !important;
  border-color: transparent !important;
}

.v-facebook-login:focus {
  background-color: rgba(0, 0, 0, 0.04) !important;
  border-color: transparent !important;
}

.theme--light.v-list {
  padding-top: 0px !important;
}
</style>
