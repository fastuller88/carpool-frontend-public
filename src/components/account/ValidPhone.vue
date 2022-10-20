<template>
  <div>
    <div class="container-xxl">
      <v-container grid-list-md fill-height>
        <v-layout wrap justify-center row fill-height>
          <v-flex xs12>
            <v-slide-y-transition>
              <v-layout wrap justify-center row fill-height align-center>
                <v-card flat class="pa-4 text-xs-center justify-center" color="white" v-if="!showOk">
                  <v-layout row wrap align-center justify-center>
                    <v-flex xs12 text-xs-center py-2 mt-5>
                      <h1 class="textpres--text">Escribe el código<br />que has recibido por SMS</h1>
                    </v-flex>
                    <v-flex xs8 md4 mt-4 text-xs-center>
                      <v-text-field :rules="[rules.required]" mask="####" autofocus outline single-line id="code" label="Código de 4 dígitos" v-model="code"></v-text-field>
                    </v-flex>
                    <v-flex xs12 v-if="$route.query.resend === false">
                      <v-list>
                        <template>
                          <v-list-tile @click="sendPhoneValidate('pending')" v-if="showResend">
                            <v-list-tile-content class="text-xs-left">
                              <v-list-tile-title class="primary--text font-weight-regular">Volver a enviar código</v-list-tile-title>
                            </v-list-tile-content>
                          </v-list-tile>
                        </template>
                      </v-list>
                    </v-flex>
                    <v-flex xs12>
                      <h4 class="textpres3--text">Recibir el mensaje podría tardar unos instantes. <br /> Si por algún motivo no recibes el mensaje,<br /> inmediatamente recibirás una llamada con el código.</h4>
                    </v-flex>
                    <v-flex xs12 class="text-xs-center" px-3 mt-3 v-if="!showOk">
                      <v-btn large :disabled="code.length < 4" style="height:56px;" dark @click="verifyCode" round color="primary">Continuar</v-btn>
                    </v-flex>
                  </v-layout>
                </v-card>
                <v-card v-else flat>
                  <v-layout row wrap align-center justify-center>
                    <v-flex xs12 text-xs-center py-2 mt-5>
                      <h1 class="textpres--text">Validación exitosa</h1>
                    </v-flex>
                    <v-flex xs12 v-if="showOk" align-center text-xs-center>
                      <v-icon size="100" color="textgreen">far fa-check-circle</v-icon>
                    </v-flex>
                    <v-flex xs12 align-center text-xs-center>
                      <v-btn dark color="btn-pri"
                        @click="$router.replace('/kombi/admin/settings/certifications')">Continuar</v-btn>
                    </v-flex>
                  </v-layout>
                </v-card>
              </v-layout>
            </v-slide-y-transition>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
import {
  HTTP,
} from '../../app.config';

export default {
  name: 'valid-hone',
  components: {

  },
  data() {
    return {
      showOk: false,
      showResend: true,
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      code: '',
      rules: {
        required: (value) => !!value || 'Campo necesario'
      }
    }
  },
  filters: {

  },
  computed: {

  },

  watch: {

  },
  created() {


  },
  mounted() {

  },
  methods: {
    sendPhoneValidate(status) {
      let data = {
        client: localStorage.getItem('companyId')
      }
      if (status == 'pending') {
        data.requestId = this.$route.query.id;
      }
      if (localStorage.getItem('companyId')) {
        HTTP.post('phonevalidation', data)
          .then(response => {
            this.showResend = false;
            console.log(response)
            if (response.data.data.status == '19') {
              this.$notify({
                title: "Aviso",
                message: 'No se puede reenviar el código en estos momentos. Inténtalo en 5 minutos',
                type: "warning"
              });
            } else {
              let reqId = response.data.data.request_id;
              this.$route.query.id = reqId;
            }
          }).catch(e => {
            console.log(e)
            this.$notify({
              title: "Aviso",
              message: 'No se puede reenviar el código en estos momentos. Espeara el mensaje o inténtalo en 5 minutos.',
              type: "warning",
              // duration: 4000
            });
          });
      }
    },
    verifyCode() {
      // this.$router.replace(this.COMPANY_DOMAIN + '/admin/settings/certifications/');
      let data = {
        client: localStorage.getItem('companyId'),
        code: this.code,
        requestId: this.$route.query.id
      }
      // console.log(data)
      if (this.$route.query.id) {
        HTTP.post('phonevalresponse', data)
          .then(response => {
            console.log(response)
            if (response.data.data.status == '16') {
              this.$notify({
                title: "Código inválido",
                message: 'Verifica el número enviado a tu teléfono',
                type: "error"
              });

            } else if (response.data.data.status == '19') {
              this.$notify({
                title: "Aviso",
                message: 'No se puede reenviar el código en estos momentos. Espeara el mensaje o inténtalo en 5 minutos',
                type: "warning"
              });
            } else if (response.data.data.status == '0') {
              this.showOk = true;
              setTimeout(function() {
                this.$router.go(-1);
              }, 1500);
            } else {
              console.log(response)
            }
          }).catch(e => {
            console.log(e)
            this.$notify({
              title: "Aviso",
              message: 'Número ya validado',
              type: "info",
              // duration: 4000
            });
          });


      }
    }

  }
};

</script>
<style>
</style>
