<template>
  <div id="companySettings">
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3 hidden-xs-only>
            <MenuVertical active="2"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap>
              <v-flex xs12 md10 text-xs-center pb-3>
                <h1 class="textpres--text">Certificaciones</h1>
              </v-flex>
              <v-flex xs12 md10 text-xs-center pb-4>
                <span class="textpres3--text subheding"
                  >En Kombicar nos preocupamos por la seguridad de todos.
                  Completa todas las certificaciones para generar más
                  confianza.</span
                >
              </v-flex>
              <v-flex md12 v-if="!isUploadImg">
                <v-layout row wrap>
                  <v-flex md10>
                    <el-form
                      :model="data"
                      ref="ruleForm"
                      label-width="120px"
                      class="demo-ruleForm"
                    >
                      <v-layout
                        row
                        wrap
                        v-if="data"
                        style="font-size: 18px ! important;"
                      >
                        <!--
                        <v-flex xs12>
                          <div v-if="data.email.valid == 'valid'">
                            <v-icon small class="pr-2" color="textgreen">fas fa-check-circle</v-icon>
                            <span class="textgreen--text">Foto de perfil</span>
                          </div>
                          <div v-if="data.email.valid == 'pending'">
                            <v-icon small class="pr-2" color="textpres3">fas fa-check-circle</v-icon>
                            <span class="textpres3--text">Estamos verificando tu foto de perfil</span>
                            <el-button type="text" @click="sendEmailValidate">Volver a enviar</el-button>
                          </div>
                          <div v-if="data.email.valid == 'initial'">
                            <v-icon small class="pr-2" color="textorange">fas fa-exclamation-circle</v-icon>
                            <el-button type="text" @click="sendEmailValidate">Sube una foto de perfil</el-button>
                          </div>
                        </v-flex>
                        -->
                        <v-flex xs12>
                          <div v-if="data.email.valid == 'valid'">
                            <v-icon small class="pr-2" color="textgreen"
                              >fas fa-check-circle</v-icon
                            >
                            <span class="textgreen--text"
                              >Email verificado</span
                            >
                          </div>
                          <div v-if="data.email.valid == 'pending'">
                            <v-icon small class="pr-2" color="textpres3"
                              >fas fa-check-circle</v-icon
                            >
                            <span class="textpres3--text"
                              >Enviada. Revisa tu correo</span
                            >
                            <el-button
                              v-if="showSendEmailAgain"
                              type="text"
                              @click="sendEmailValidate"
                              >Volver a enviar</el-button
                            >
                          </div>
                          <div v-if="data.email.valid == 'initial'">
                            <v-icon small class="pr-2" color="textorange"
                              >fas fa-exclamation-circle</v-icon
                            >
                            <el-button type="text" @click="sendEmailValidate"
                              >Enviar correo de verificación</el-button
                            >
                          </div>
                        </v-flex>
                        <!--
                        <v-flex xs12>
                          <div v-if="data.phone.valid == 'valid'">
                            <v-icon small class="pr-2" color="textgreen">fas fa-check-circle</v-icon>
                            <span class="textgreen--text">Teléfono verificado</span>
                          </div>
                          <div v-if="data.phone.valid == 'pending'">
                            <v-icon small class="pr-2" color="textpres3">fas fa-check-circle</v-icon>
                            <span class="textpres3--text">Enviado. Revisa tu teléfono</span>
                            <el-button type="text" @click="redirectToSetCode">Ya tengo el código</el-button>
                            <el-button type="text"
                              @click="reSendPhoneValidate">Volver a enviar código</el-button>
                          </div>
                          <div v-if="data.phone.valid == 'initial'">
                            <v-icon small class="pr-2" color="textorange">fas fa-exclamation-circle</v-icon>
                            <el-button type="text" @click="sendPhoneValidate">Enviar código de verificación al {{data.phone.number}}</el-button>
                          </div>
                        </v-flex>
-->
                        <v-flex xs12>
                          <div v-if="data.phone.valid == 'valid'">
                            <v-icon small class="pr-2" color="textgreen"
                              >fas fa-check-circle</v-icon
                            >
                            <span class="textgreen--text"
                              >Teléfono verificado</span
                            >
                          </div>
                          <div v-if="data.phone.valid == 'pending'">
                            <v-icon small class="pr-2" color="textpres3"
                              >fas fa-check-circle</v-icon
                            >
                            <span class="textpres3--text"
                              >Pronto recibirás un whatsapp</span
                            >
                          </div>
                          <div v-if="data.phone.valid == 'initial'">
                            <v-icon small class="pr-2" color="textorange"
                              >fas fa-exclamation-circle</v-icon
                            >
                            <el-button
                              type="text"
                              @click="sendPhoneManualValidate"
                              >Solictar verificar mi número
                              {{ data.phone.number }}</el-button
                            >
                          </div>
                        </v-flex>
                        <v-flex xs12 mt-2>
                          <div
                            v-if="data.idetification_document.valid == 'valid'"
                          >
                            <v-icon small class="pr-2" color="textgreen"
                              >fas fa-check-circle</v-icon
                            >
                            <span class="textgreen--text"
                              >Doc. identidad verificado</span
                            >
                          </div>
                          <div
                            v-if="
                              data.idetification_document.valid == 'rejected'
                            "
                          >
                            <v-icon small class="pr-2" color="textorange"
                              >fas fa-exclamation-circle</v-icon
                            >
                            <el-button
                              type="text"
                              @click="showUploadDoc('identification')"
                              >Doc. identidad devuelto. Volver a
                              enviar</el-button
                            >
                          </div>
                          <div
                            v-if="
                              data.idetification_document.valid == 'pending'
                            "
                          >
                            <v-icon small class="pr-2" color="textpres3"
                              >fas fa-check-circle</v-icon
                            >
                            <span class="textpres3--text"
                              >Estamos verificando tu doc. de identidad</span
                            >
                            <el-button
                              type="text"
                              @click="showUploadDoc('identification')"
                              >Volver a enviar</el-button
                            >
                          </div>
                          <div
                            v-if="
                              data.idetification_document.valid == 'initial' ||
                                data.idetification_document.valid == 'false'
                            "
                          >
                            <v-icon small class="pr-2" color="textorange"
                              >fa-exclamation-circle</v-icon
                            >
                            <el-button
                              type="text"
                              @click="showUploadDoc('identification')"
                              >Subir foto del doc. de identidad</el-button
                            >
                          </div>
                        </v-flex>
                        <v-flex xs12 mt-2>
                          <div v-if="data.driving_license.valid == 'valid'">
                            <v-icon small class="pr-2" color="textgreen"
                              >fas fa-check-circle</v-icon
                            >
                            <span class="textgreen--text"
                              >Licencia de conducir verificada</span
                            >
                          </div>
                          <div v-if="data.driving_license.valid == 'pending'">
                            <v-icon small class="pr-2" color="textpres3"
                              >fas fa-check-circle</v-icon
                            >
                            <span class="textpres3--text"
                              >Estamos verificando tu licencia de conducir</span
                            >
                            <el-button
                              type="text"
                              @click="showUploadDoc('driving_license')"
                              >Volver a enviar</el-button
                            >
                          </div>
                          <div v-if="data.driving_license.valid == 'initial'">
                            <v-icon small class="pr-2" color="textorange"
                              >fas fa-exclamation-circle</v-icon
                            >
                            <el-button
                              type="text"
                              @click="showUploadDoc('licence_driver')"
                              >Subir foto de la licencia de conducir</el-button
                            >
                          </div>
                          <div v-if="data.driving_license.valid == 'rejected'">
                            <v-icon small class="pr-2" color="textorange"
                              >fas fa-exclamation-circle</v-icon
                            >
                            <el-button
                              type="text"
                              @click="showUploadDoc('driving_license')"
                              >Lic. de conducir devuelto. Volver a
                              enviar</el-button
                            >
                          </div>
                        </v-flex>
                      </v-layout>
                    </el-form>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 md10 v-else>
                <v-layout row wrap class="textpres2--text">
                  <v-flex xs12 pb-3>
                    <!-- <h2>Subir fotografía de {{typeDoc == 'identification' ? 'la cédula' : 'la licencia'}}</h2><br/> -->
                    <h2
                      class="textpres3--text"
                      v-if="typeDoc == 'identification'"
                    >
                      Certifica tu identidad subiendo una fotografía de tu
                      cédula.
                    </h2>
                    <h2
                      class="textpres3--text"
                      v-if="typeDoc == 'licence_driver'"
                    >
                      Certifica tu licencia de conducir subiendo una fotografía.
                    </h2>
                  </v-flex>
                  <v-flex
                    xs12
                    text-xs-center
                    layout
                    align-center
                    justify-center
                  >
                    <el-upload
                      :on-change="hanlderChangeUpload"
                      :headers="uploadHeader"
                      class="avatar-uploader"
                      name="foo"
                      :action="urlEndPoint"
                      :show-file-list="false"
                      accept="image/*"
                      :on-success="handleAvatarSuccess"
                      :on-error="handlerErrorUpload"
                      :before-upload="beforeAvatarUpload"
                      :data="{ typeDoc }"
                    >
                      <img v-if="imageUrl" :src="imageUrl" class="avatar" />
                      <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                    </el-upload>
                  </v-flex>
                  <v-flex text-xs-center mt-3>
                    <v-btn
                      small
                      class="button-secondary"
                      dark
                      @click="
                        isUploadImg = false;
                        imageUrl = '';
                      "
                      flat
                      >Cancelar</v-btn
                    >
                    <v-btn
                      small
                      :disabled="disabledSendDoc"
                      class="button-completion"
                      dark
                      @click="updateCompanyDocument(typeDoc)"
                      flat
                      >Enviar</v-btn
                    >
                  </v-flex>
                </v-layout>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-container>
    </div>
  </div>
</template>
<script>
// import ViewCardRoute from './ViewCardRoute'
import MenuVertical from "./Menu";
import axios from "axios";
import {
  APIENDPOINT,
  APP_NAME,
  HTTP,
  MBOX_ACC_TOKEN,
} from "../../../app.config";
import store from "../../../store";
const actionScope = `loader`;
require("../../../../static/css/style.css");
export default {
  name: "certifications-settings",
  components: {
    MenuVertical,
  },
  data() {
    return {
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      APP_NAME: APP_NAME,
      disabledSendDoc: true,
      data: null,
      dialog: false,
      companyId: null,
      isUploadImg: false,
      typeDoc: "",
      uploadHeader: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      urlEndPoint: APIENDPOINT + "upload",
      nameFile: "",
      imageUrl: "",
      showSendEmailAgain: true,
    };
  },
  filters: {},
  computed: {},
  watch: {
    "data.preferences.smoke"(val) {
      // console.log(val)
    },
    "$route.query"(val) {
      this.isUploadImg = val.show ? true : false;
      if (!this.isUploadImg) this.loadData();
    },
    "$store.state.company": function() {
      this.configPage(this.$store.state.company);
    },
    imageUrl(val) {
      this.disabledSendDoc = val == "" ? true : false;
    },
  },
  methods: {
    configPage(data) {
      /*console.log("refre data", data)*/
      if (data) this.data = data;
    },
    redirectToSetCode() {
      this.$router.push(
        this.COMPANY_DOMAIN +
          "/admin/settings/certifications/phone?resend=false&id=" +
          localStorage.getItem("reqId")
      );
    },
    sendPhoneValidate() {
      let data = {
        client: this.companyId,
      };
      if (this.companyId) {
        HTTP.post("phonevalidation", data)
          .then((response) => {
            /*console.log(response);*/
            let reqId = response.data.data.request_id;
            localStorage.setItem("reqId", reqId);
            this.$router.push(
              this.COMPANY_DOMAIN +
                "/admin/settings/certifications/phone?resend=true&id=" +
                reqId
            );
          })
          .catch((e) => {
            this.$notify({
              title: "Aviso",
              message: "No se puede enviar el código en estos momentos",
              type: "warning",
              // duration: 4000
            });
            console.log(e);
          });
      }
    },
    reSendPhoneValidate() {
      /*console.log(this.data.phone.requestid);*/
      let data = {
        client: this.companyId,
        requestId: this.data.phone.requestid,
      };
      if (this.companyId) {
        HTTP.post("phonevalidation", data)
          .then((response) => {
            /*console.log(response);*/
            if (response.data.data.status == "19") {
              this.$notify({
                title: "Aviso",
                message:
                  "No se puede reenviar el código en estos momentos. Inténtalo en 5 minutos",
                type: "warning",
              });
            } else {
              let reqId = response.data.data.request_id;
              this.$router.push(
                this.COMPANY_DOMAIN +
                  "/admin/settings/certifications/phone?id=" +
                  reqId
              );
            }
          })
          .catch((e) => {
            console.log(e);
            this.$notify({
              title: "Aviso",
              message:
                "No se puede reenviar el código en estos momentos. Inténtalo en 5 minutos.",
              type: "warning",
              // duration: 4000
            });
          });
      }
    },
    handlerErrorUpload(err) {
      /*console.log(err)*/
      this.$store.dispatch(`${actionScope}/hide`);
      this.$notify({
        title: "Error",
        message: "Algo salió mal",
        type: "error",
      });
    },
    hanlderChangeUpload() {
      if (!this.imageUrl) this.$store.dispatch(`${actionScope}/show`);
    },
    beforeAvatarUpload(file) {
      const isJPG = file.type === "image/jpeg" || file.type === "image/png";
      const isLt2M = file.size / 1024 / 1024 < 20;
      if (!isJPG) {
        this.showError("La imagen debe estar en formato JPG o PNG!");
      }
      if (!isLt2M) {
        this.showError("La imagen excede los 20MB!");
      }
      return isJPG && isLt2M;
    },
    updateCompanyDocument(doc) {
      /*console.log(doc);*/
      let data;
      if (doc == "identification") {
        this.data.idetification_document.file_name = this.nameFile;
        data = {
          id: this.companyId,
          data: {
            idetification_document: this.data.idetification_document,
          },
        };
      } else if (doc == "licence_driver" || doc == "driving_license") {
        this.data.driving_license.file_name = this.nameFile;
        data = {
          id: this.companyId,
          data: {
            driving_license: this.data.driving_license,
          },
        };
        /*console.log("s", data);*/
      }
      this.updateCompany(data);
    },
    updateCompany(data) {
      /*console.log("data", data);*/
      HTTP.post("admin/company", data)
        .then((response) => {
          /*console.log("response", response);*/
          // this.showInfo("Documento enviado para revisión");
          this.sendDocumentValidation(this.typeDoc);

          if (data.data.idetification_document) {
            this.$store.commit("setCompany", {
              idetification_document: {
                ...this.data.idetification_document,
                valid: "pending",
              },
            });
          }

          if (data.data.driving_license) {
            this.$store.commit("setCompany", {
              driving_license: {
                ...this.data.driving_license,
                valid: "pending",
              },
            });
          }

          this.isUploadImg = false;
          this.imageUrl = "";
          this.$router.go(-1);
        })
        .catch((e) => {
          this.$store.dispatch("emitError", e);
        });
    },
    handleAvatarSuccess(res, file) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.nameFile = res.nameFile;
      this.$store.dispatch(`${actionScope}/hide`);
    },
    showInfo(message) {
      this.$notify({
        title: "Exitoso",
        message: message,
        type: "success",
        // offset: 50,
        // position: 'top-left'
      });
    },
    showUploadDoc(doc) {
      this.isUploadImg = true;
      this.typeDoc = doc;
      this.$router.push("?show=true");
    },
    sendDocumentValidation(doc) {
      let apiRouteValidation =
        doc == "identification"
          ? "identificationvalidationrequest"
          : "licensevalidationrequest";
      let data = {
        company: this.companyId,
      };
      // console.log(apiRouteValidation)
      HTTP.post(apiRouteValidation, data)
        .then((response) => {
          // console.log(response)
          // this.showInfo("Tu documento ha sido enviado para revisión");
        })
        .catch((e) => {
          this.$store.dispatch("emitError", e);
        });
      // this.isUploadImg = true;
    },
    sendPhoneManualValidate() {
      let data = {
        company: this.companyId,
      };
      HTTP.post("phonemanualvalidatiorequest", data)
        .then((response) => {
          console.log(response);
          this.loadData();
        })
        .catch((e) => {
          console.log(e);
          this.$store.dispatch("emitError", e);
        });
    },
    sendEmailValidate() {
      this.$store.dispatch(`${actionScope}/show`);
      let data = {
        company: this.companyId,
      };
      this.showSendEmailAgain = false;
      HTTP.post("emailvalidationrequest", data)
        .then((response) => {
          this.$store.dispatch(`${actionScope}/hide`);

          // console.log(response)
          // this.showInfo("Te hemos enviado el link de validación. Por favor, revisa el correo electrónico");
          this.loadData();
        })
        .catch((e) => {
          this.$store.dispatch("emitError", e);
        });
    },
    loadData() {
      this.$Progress.start();
      HTTP.get("admin/company/" + this.companyId)
        .then((response) => {
          this.data = response.data.company;
          this.$store.commit("setCompany", this.data);
          this.$Progress.finish();
        })
        .catch((e) => {
          console.log(e);
          this.$Progress.fail();
        });
    },
  },
  created() {
    this.companyId = localStorage.getItem("companyId");
    /*this.configPage(this.$store.state.company);*/
    this.loadData();
  },
  mouted() {},
};
</script>
<style>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #00aff5;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px !important;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
  border-radius: 4px !important;
  object-fit: contain;
  object-position: center center;
}
</style>
