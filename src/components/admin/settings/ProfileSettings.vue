<template>
  <div id="companySettings">
    <div class="container-lg">
      <v-container grid-list-md>
        <v-layout row wrap>
          <v-flex md3>
            <MenuVertical active="0"></MenuVertical>
          </v-flex>
          <v-flex md9>
            <v-layout row wrap>
              <v-flex xs12 text-xs-center>
                <h1 class="textpres--text">Perfil</h1>
              </v-flex>
              <v-flex xs12 mb-4>
                <!-- <v-divider></v-divider> -->
              </v-flex>
              <v-flex md12>
                <v-layout row wrap>
                  <v-flex xs12 md7 order-xs2 order-md1>
                    <el-form
                      :model="data"
                      status-icon
                      :rules="rules"
                      ref="ruleForm"
                      label-width="120px"
                    >
                      <v-layout row wrap v-if="data">
                        <v-flex xs12 md6>
                          <span class="body-2">Nombre</span><br />
                          <el-form-item label-width="0" prop="name">
                            <el-input v-model="data.name"></el-input>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12 md6>
                          <span class="body-2">Apellido</span><br />
                          <el-form-item label-width="0" prop="last_name">
                            <el-input v-model="data.last_name"></el-input>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0" prop="email">
                            <span class="body-2">Email</span><br />
                            <el-input
                              :disabled="enabledEmail"
                              v-model="data.email"
                            >
                            </el-input>
                          </el-form-item>
                          <el-button
                            size="small"
                            @click="changeEditEmail"
                            type="text"
                            >{{
                              enabledEmail == true
                                ? "Editar email"
                                : "Cancelar edición email"
                            }}</el-button
                          ><br />
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0" prop="phone">
                            <span class="body-2">Teléfono celular</span><br />
                            <el-input
                              :disabled="enabledPhone"
                              v-model="data.phone"
                            >
                            </el-input>
                          </el-form-item>
                          <el-button
                            size="small"
                            @click="changeEditPhone"
                            type="text"
                            >{{
                              enabledPhone == true
                                ? "Editar teléfono"
                                : "Cancelar edición teléfono"
                            }}</el-button
                          ><br />
                        </v-flex>
                        <v-flex xs12>
                          <el-form-item label-width="0" prop="birthday">
                            <span class="body-2">Fecha de nacimiento</span
                            ><br />
                            <el-input
                              v-mask="'99-99-9999'"
                              v-model="data.birthday"
                            ></el-input>
                          </el-form-item>
                        </v-flex>
                        <v-flex xs12>
                          <span class="body-2">Breve biografía</span><br />
                          <v-layout row wrap>
                            <v-flex xs12 md7 order-xs2 order-md1>
                              <el-form-item label-width="0" prop="bio">
                                <el-input
                                  :rows="5"
                                  type="textarea"
                                  placeholder="Escribe algo breve sobre ti para que la comunidad te conozca mejor."
                                  v-model="data.bio"
                                ></el-input>
                              </el-form-item>
                            </v-flex>
                            <v-flex xs12 md5 order-xs1 order-md2>
                              <span class="small textpres3--text">
                                <strong>No escribas:</strong><br />
                                Un número de teléfono.<br />
                                Los detalles de tus cuentas de redes
                                sociales.<br />
                                Detalles sobre viajes concretos.<br />
                              </span>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        <div
                          class="flex justify-center sticky-bottom py-l u-separator-top"
                        >
                          <v-flex xs12 text-xs-center>
                            <v-btn
                              round
                              @click="updateInfoCompany"
                              class="button-completion"
                              >Actualizar información</v-btn
                            >
                          </v-flex>
                        </div>
                      </v-layout>
                    </el-form>
                  </v-flex>
                  <v-flex md5 pl-3 xs12 order-xs1 order-md2>
                    <v-card flat>
                      <v-layout row wrap>
                        <v-flex
                          xs12
                          text-xs-center
                          layout
                          align-center
                          justify-center
                          v-if="!showUpload"
                          class="px-3"
                        >
                          <img
                            height="90px"
                            width="90px"
                            class="avatar-logo"
                            :src="logo"
                          />
                        </v-flex>
                        <v-flex text-xs-center v-if="!showUpload">
                          <el-button type="text" @click="changeImage"
                            >Cambiar imagen</el-button
                          >
                        </v-flex>
                        <v-flex
                          xs12
                          text-xs-center
                          layout
                          align-center
                          justify-center
                          v-if="showUpload"
                        >
                          <!-- 
                                                    <el-upload :on-error="handlerErrorUpload" :on-change="hanlderChangeUpload" :headers='uploadHeader' class="avatar-uploader" name="foo" :action="urlEndPoint" :show-file-list="false" accept="image/*" :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
                            <img v-if="imageUrl" :src="imageUrl" class="avatar">
                            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                          </el-upload> -->
                          <v-layout row wrap>
                            <v-flex text-xs-center v-if="showUpload">
                              <h3 class="textorange--text font-weight-regular">
                                Sube una foto de tu rostro, donde sólo te
                                encuentres tú. Evita gafas y sombrero.
                              </h3>
                            </v-flex>
                            <v-flex xs12>
                              <vue-avatar
                                :color="colorCroppingBorder"
                                :width="200"
                                :height="200"
                                :borderRadius="borderRadius"
                                :rotation="rotation"
                                :scale="scale"
                                ref="vueavatar"
                                @vue-avatar-editor:image-ready="onImageReady"
                              >
                              </vue-avatar>
                            </v-flex>
                            <v-flex xs12 px-5>
                              <v-layout row wrap>
                                <v-flex xs12 text-xs-center>
                                  <el-button
                                    @click="openUploadImage"
                                    type="text"
                                    >Buscar una foto</el-button
                                  ><br />
                                </v-flex>
                                <v-flex xs12 text-xs-left>
                                  <span class="textpres3--text">Zoom</span>
                                  <el-slider
                                    :show-tooltip="false"
                                    :min="1"
                                    :max="3"
                                    :step="0.02"
                                    v-model="scale"
                                  ></el-slider>
                                </v-flex>
                              </v-layout>
                            </v-flex>
                          </v-layout>
                        </v-flex>
                        <v-flex text-xs-center v-if="showUpload" mb-5 pb-5 mt-3>
                          <v-btn
                            small
                            class="button-secondary"
                            dark
                            @click="
                              showUpload = false;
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
                            @click="uploadFile"
                            flat
                            >Guardar</v-btn
                          >
                          <!-- <v-btn small class="button-completion" dark @click="uploadFile" flat>Guardar</v-btn> -->
                        </v-flex>
                      </v-layout>
                    </v-card>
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
  URLWEB,
  MBOX_ACC_TOKEN,
} from "../../../app.config";
import moment from "moment";
import { VueAvatar } from "vue-avatar-editor-improved";
var uuid = require("uuid");

import store from "../../../store";
const actionScope = `loader`;
require("../../../../static/css/style.css");
export default {
  name: "list-unity-company",
  components: {
    MenuVertical,
    VueAvatar,
  },
  data() {
    var validateEmail = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("Requerido"));
      } else {
        if (value.trim() != this.originalEmail.trim()) {
          HTTP.get("user/auth/" + value.trim())
            .then((response) => {
              if (response.data.message != "ok")
                callback(new Error("Email ya registrado"));
              else callback();
            })
            .catch((e) => {
              // console.log("Email ya registrado");
              callback(new Error("Email ya registrado"));
            });
        } else callback();
      }
    };
    var validBirthday = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("Requerido"));
      } else {
        let isValid = this.validBirthday(value);
        if (!isValid)
          callback(
            new Error("Colocar en el formato correcto y tener mas de 16 años")
          );
        else callback();
      }
    };
    return {
      dialcodes: [{ value: "593", country: "Ecuador", countrycode: "ec" }],
      dialcode: "",
      objectPhone: {},
      objectEmail: {},
      originalPhone: "",
      originalEmail: "",
      enabledPhone: true,
      colorCroppingBorder: [112, 140, 145, 0.5],
      rotation: 0,
      scale: 1,
      borderRadius: 200,
      disabledSendDoc: true,
      birthDayParse: "",
      isVisible: false,
      keyMenu: "1",
      enabledEmail: true,
      snackbar: false,
      APP_NAME: APP_NAME,
      validacionDomain: false,
      data: null,
      nameFile: "",
      originalDomain: "",
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      imageUrl: "",
      logoDefault: "company_default.svg",
      logo: "",
      showUpload: false,
      urlEndPoint: APIENDPOINT + "upload",
      uploadHeader: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      urlLogos: "/upload/",
      dialog: false,
      companyId: null,
      rules: {
        name: [{ required: true, message: "Requerido" }],
        last_name: [{ required: true, message: "Requerido" }],
        phone: [
          { required: true, message: "Requerido", trigger: "blur" },
          {
            min: 10,
            max: 10,
            message: "Ingresa 10 dígitos sin espacios",
            trigger: "blur",
          },
        ],
        birthday: [
          { required: true, message: "Requerido" },
          { validator: validBirthday },
        ],
        email: [
          { required: true, message: "Requerido", trigger: "blur" },
          { type: "email", message: "Correo inválido", trigger: "blur" },
          { validator: validateEmail, trigger: "blur" },
        ],
      },
    };
  },
  filters: {},
  computed: {},
  watch: {
    imageUrl(val) {
      this.disabledSendDoc = val == "" ? true : false;
      if (!val) {
        this.$store.dispatch(`${actionScope}/hide`);
      }
    },
    "$store.state.company": function(val) {
      console.log("cambio etado, profile set recibe");
      this.configPage(this.$store.state.company);
    },
  },
  methods: {
    openUploadImage() {
      this.$refs.vueavatar.clicked("val");
    },
    changeImage() {
      this.disabledSendDoc = true;
      this.showUpload = true;
      this.nameFile = "";
      this.imageUrl = "";
      let vm = this;
      setTimeout(function() {
        vm.openUploadImage();
      }, 200);
      // this.$refs.vueavatar.clicked();
    },
    checkForPhone(text) {
      let Regex = /\b[\+]?[(]?[0-9]{2,6}[)]?[-\s\.]?[-\s\/\.0-9]{3,15}\b/m;
      let tenDigits = (text.match(/\d/g) || []).length >= 10;
      return Regex.test(text) || tenDigits;
    },
    dataURLtoFile(dataurl, filename) {
      var arr = dataurl.split(","),
        mime = arr[0].match(/:(.*?);/)[1],
        bstr = atob(arr[1]),
        n = bstr.length,
        u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new File([u8arr], filename, { type: mime });
    },
    uploadFile() {
      this.$store.dispatch(`${actionScope}/show`);
      var img = this.$refs.vueavatar.getImageScaled();
      this.imageUrl = img.toDataURL("image/png");
      let fileToSend = this.dataURLtoFile(this.imageUrl, "avatar.jpg");
      let formData = new FormData();
      let fileName = uuid.v4() + ".jpg";
      formData.append("files", fileToSend, fileName);
      formData.append("type", "avatar");
      formData.append("nameFile", fileName);
      formData.append("companyId", this.companyId);
      // console.log('>> formData >> ', formData);
      HTTP.post("upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
        .then((res) => {
          // this.$store.dispatch(`${actionScope}/hide`);
          this.nameFile = fileName;
          this.updateLogoCompany();
          // console.log(res)
          // alert('ok')
        })
        .catch((e) => {
          console.log(e);
          this.$store.dispatch(`${actionScope}/hide`);
        });
    },
    saveClicked: function saveClicked() {
      var img = this.$refs.vueavatar.getImageScaled();
      this.$refs.image.src = img.toDataURL();
      // console.log(img.toDataURL());
    },
    onImageReady() {
      this.scale = 1;
      this.rotation = 0;
      this.disabledSendDoc = false;
    },
    handlerErrorUpload() {
      this.$store.dispatch(`${actionScope}/hide`);
      this.$notify({
        title: "Error",
        message: "Algo salió mal",
        type: "error",
      });
    },
    validBirthday(value) {
      let date = moment(value, "DD-MM-YYYY").format("DD-MM-YYYY");
      this.birthDayParse = date;
      let birthDayIsBefore = moment().isAfter(moment(date, "DD-MM-YYYY"));
      let age = moment().diff(moment(date, "DD-MM-YYYY"), "years");
      let isMajorAge = age >= 16 && age <= 100;
      return birthDayIsBefore && isMajorAge;
    },
    beforeAvatarUpload(file) {
      // console.log(file)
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
    showError(message) {
      this.$notify({
        title: "Error",
        message: message,
        type: "error",
      });
    },
    showInfo(message) {
      this.$notify({
        title: "Exitoso",
        message: message,
        type: "success",
      });
    },
    changeEditEmail() {
      // console.log(this.originalEmail)
      this.enabledEmail = !this.enabledEmail;
      if (this.enabledEmail) this.data.email = this.originalEmail;
    },
    changeEditPhone() {
      this.enabledPhone = !this.enabledPhone;
      if (this.enabledPhone) this.data.phone = this.originalPhone;
    },
    consultarDomain(value) {},
    validDomain(value) {
      //console.log(value)
      const pattern = /^[a-z0-9]*$/;
      let isvalid = pattern.test(value.trim());
      return isvalid;
    },
    updateInfoCompany() {
      let numberPhoneInText = this.checkForPhone(this.data.bio);
      if (numberPhoneInText) {
        this.$notify({
          title: "Bio inválida",
          message: "Por favor no escribas números de teléfonos",
          type: "error",
        });
      } else {
        this.$refs["ruleForm"].validate((valid) => {
          if (valid) {
            let parsePhone = {};
            let parseEmail = {};

            if (this.data.phone == this.originalPhone) {
              parsePhone = this.objectPhone;
            } else {
              this.objectPhone.number = this.data.phone;
              this.objectPhone.valid = "initial";
              parsePhone = this.objectPhone;
            }

            if (this.data.email == this.originalEmail) {
              parseEmail = this.objectEmail;
            } else {
              this.objectEmail.email = this.data.email;
              this.objectEmail.valid = "initial";
              parseEmail = this.objectEmail;
            }
            // console.log(parseEmail)
            // console.log(parsePhone)
            let data = {
              id: this.data._id,
              data: {
                name: this.data.name,
                last_name: this.data.last_name,
                email: parseEmail,
                birthday: this.data.birthday,
                phone: parsePhone,
                domain: this.data.domain,
                languages: this.data.languages,
                timezones: this.data.timezones,
                bio: this.data.bio,
                //private: this.data.private,
                coutry: this.data.country,
                currencies: this.data.currencies,
              },
            };
            HTTP.post("admin/company", data)
              .then((response) => {
                this.originalDomain = this.data.domain;
                this.originalEmail = this.data.email.email;
                this.originalPhone = this.data.phone.number;
                this.enabledEmail = true;
                this.isUpdateCompany = false;
                this.$store.commit("setCompany", data.data);
                this.$router.push(this.COMPANY_DOMAIN + "/dashboard");
              })
              .catch((e) => {
                this.$store.dispatch("emitError", e);
              });
          }
        });
      }
    },
    updatePrivacyCompany() {
      let data = {
        id: this.data._id,
        data: {
          private: !this.isVisible,
        },
      };
      HTTP.post("admin/company", data)
        .then((response) => {
          this.showInfo("Has cambiado la visibilidad de tu empresa");
          localStorage.setItem("private", !this.isVisible);
          this.$root.$emit("refreshMenu", "reload");
        })
        .catch((e) => {
          this.$store.dispatch("emitError", e);
        });
    },
    updateLogoCompany() {
      let data = { id: this.companyId, data: { logo: this.nameFile } };
      HTTP.post("admin/company", data).then((response) => {
        let urlweb = URLWEB + "upload/";
        this.showUpload = false;
        this.data.logo = urlweb + this.nameFile;
        this.logo = urlweb + this.nameFile;
        localStorage.setItem("logo", this.nameFile);
        //console.log(this.nameFile)
        if (this.nameFile == "") {
          this.data.logo = urlweb + "company_default.svg";
          this.logo = this.data.logo;
          localStorage.setItem("logo", this.logoDefault);
        }

        this.$store.commit("setCompany", data.data);
        this.$root.$emit("refreshMenu", "reload");
      });
    },
    // handleAvatarSuccess(res, file) {
    //   this.$store.dispatch(`${actionScope}/hide`);
    //   this.imageUrl = URL.createObjectURL(file.raw);
    //   this.nameFile = res.nameFile
    // },
    configPage(dataFromState) {
      console.log("config data", dataFromState);
      if (!dataFromState) return;
      this.data = { ...dataFromState };
      this.isVisible = !this.data.private;
      this.originalDomain = this.data.domain;
      this.originalEmail = this.data.email.email;
      this.originalPhone = this.data.phone.number;
      this.objectEmail = this.data.email;
      this.objectPhone = this.data.phone;
      this.data.email = this.data.email.email;
      this.data.phone = this.data.phone.number;
      let urlweb = URLWEB + "upload/";
      if (this.data.logo == "") {
        this.data.logo = urlweb + "company_default.svg";
        this.data.private = !this.data.private;
        this.logo = urlweb + this.logoDefault;
        localStorage.setItem("logo", this.logoDefault);
      } else {
        this.logo = urlweb + this.data.logo;
      }
    },
    loadData() {
      this.$Progress.start();
      HTTP.get("admin/company/" + this.companyId)
        .then((response) => {
          this.data = response.data.company;
          this.isVisible = !this.data.private;
          this.originalDomain = this.data.domain;
          this.originalEmail = this.data.email.email;
          this.originalPhone = this.data.phone.number;
          this.objectEmail = this.data.email;
          this.objectPhone = this.data.phone;
          this.data.email = this.data.email.email;
          this.data.phone = this.data.phone.number;
          let urlweb = URLWEB + "upload/";
          if (this.data.logo == "") {
            this.data.logo = urlweb + "company_default.svg";
            this.data.private = !this.data.private;
            this.logo = urlweb + this.logoDefault;
            localStorage.setItem("logo", this.logoDefault);
          } else {
            this.logo = urlweb + this.data.logo;
          }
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
    console.log("estado", this.$store.state.company);
    this.configPage(this.$store.state.company);
    /*this.loadData();*/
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
}

.avatar-logo {
  object-fit: cover;
  border-radius: 50%;
  vertical-align: middle;
  display: inline-block;
  overflow: hidden;
  line-height: 1;
  max-height: 40 !important;
}

.logo {
  font-family: "Montserrat", sans-serif;
  font-size: 32px;
  letter-spacing: -0.07em;
  font-weight: bold;
  font-style: italic;
  color: white;
  padding: 5px;
}

.el-dropdown-link2 {
  cursor: pointer;
  color: white;
  font-size: 18px;
}

.el-icon-arrow-down {
  font-size: 14px;
}

.el-dropdown-menu__item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB,
    Microsoft YaHei, SimSun, sans-serif;
}

.dropdown-divider {
  height: 1px;
  margin: 8px 1px;
  background-color: #e1e4e8;
}

.item {
  font-family: Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB,
    Microsoft YaHei, SimSun, sans-serif;
  list-style-type: none;
}

.sticky-bottom {
  position: -webkit-sticky;
  position: sticky;
  flex: 1 100%;
  bottom: 0;
  background: #fff;
}

.u-separator-top {
  border-top: 1px solid #ddd;
}

.py-l {
  padding-top: 16px !important;
  padding-bottom: 16px !important;
}

.justify-center {
  justify-content: center !important;
}
</style>
