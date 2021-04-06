<template>
  <div class="header2"> 
  <div id="reset_password" class="mt-1" style="max-width: 700px; margin: auto;">
    <div class="text-xs-center mb-2 mt-2 px-2">
      <h1 class="textpres2--text font-weight-bold">Restablecer tu contraseña</h1>
    </div>
    <v-form v-model="valid" ref="form" lazy-validation>
      <v-card full-width flat>
        <v-container fluid grid-list-md style="max-width: 700px;" > 
          <v-layout justify-center row wrap>
            <v-flex xs12 class="textpres2--text text-xs-center">
              <h3 class="textpres3--text">
                    Ingresa tu correo electrónico y te enviaremos los pasos para restablecer tu contraseña
                  </h3>
            </v-flex>
            <v-flex></v-flex>
            <v-flex xs12>
              <v-text-field v-show="false"></v-text-field>
              <v-flex></v-flex>
            </v-flex>
            <v-flex xs12>
              <v-text-field validate-on-blur outline single-line label="Correo electrónico" v-model="email" :rules="[rules.required, rules.email]" v-on:keyup="keymonitor"></v-text-field>
            </v-flex>
            <v-flex class="text-xs-center" xs12 sm12>
              <v-btn large round block color="btn-pri large white--text" @click="submit" :disabled="!valid">enviar</v-btn>
            </v-flex>
          </v-layout>
        </v-container>
      </v-card>
    </v-form>
    <v-alert outline class="ma-3 text-xs-center" color="error" icon="warning" value="true" v-if="error" transition="scale-transition">
      Es necesario un correo electrónico válido
    </v-alert>
    <v-layout row justify-center>
      <v-dialog persistent v-model="dialog" max-width="290">
        <v-card>
          <v-card-title class="textpres2--text"><h2>Recuperar contraseña</h2></v-card-title>
          <v-card-text class="textpres2--text"><h4>Revisa tu correo electrónico para reestablecer la contraseña</h4></v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="primary" flat="flat" @click.native="$router.push('/account/login')">Aceptar</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-layout>
  </div>
  </div>
</template>
<script>
import Logo from "../../../static/img/icons/tururutaUnbox.vue"
import axios from 'axios';
import { HTTP } from '../../app.config';

export default {
  components: {
    Logo,
  },
  data() {
    return {
      dialog: false,
      error: false,
      valid: true,
      alert: false,
      email: null,
      rules: {
        required: (value) => !!value || 'Requerido',
        email: (value) => {
          const pattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          return pattern.test(value) || 'Correo electrónico inválido'
        }
      }
    }
  },
  methods: {
    submit() {
      if (this.email) {
        if (this.$refs.form.validate()) {
          HTTP.get('user/auth/reset_password/' + this.email)
            .then(response => {
              if (response.data.message === 'ok') {
                this.dialog = true
                this.error = false
              } else {
                this.error = true
              }
            })
            .catch(e => {
              console.log(e)
              this.validacion_email = false;
            })


        }
      } else {
        this.alert = false
        this.error = true
      }
    },
    keymonitor: function(event) {
      if (event.key == "Enter")
        this.submit();
    }
  }
};

</script>
<style scoped>
.header2 {
  /*background-image:linear-gradient(to bottom right,#7753eb,#4264fb) !important;*/
  /*background-color: #4264fb!important;*/
  /*background-image: url(/static/img/ilustraciones/home-top-grid-xl.svg);*/
  /*background: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  -webkit-font-smoothing: antialiased;
  /*min-height: 1000px !important;*/
}
.btn-buscar {
  color: #fff;
  background-color: #28a745;
  background-image: linear-gradient(-180deg, #ff595e 0%, #e64a4e 90%);
}

</style>
