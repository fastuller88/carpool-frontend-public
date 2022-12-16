<template>
  <div class="mx-0">
    <v-flex xs12 mt-3>
      <div class="flex-text">
        <div class="box">
          <v-icon :color="preferences.smoke.color" small class="mr-2">{{
            preferences.smoke.icon
          }}</v-icon>
        </div>
        <div>
          <span class="textpres3--text">{{ preferences.smoke.text }}</span>
        </div>
      </div>
    </v-flex>
    <v-flex xs12 mt-3>
      <div class="flex-text">
        <div class="box">
          <v-icon :color="preferences.petFriendly.color" small class="mr-2">{{
            preferences.petFriendly.icon
          }}</v-icon>
        </div>
        <span class="textpres3--text">{{ preferences.petFriendly.text }}</span>
      </div>
    </v-flex>
    <v-flex xs12 mt-3>
      <div class="flex-text">
        <div class="box">
          <v-icon :color="preferences.music.color" small class="mr-2">{{
            preferences.music.icon
          }}</v-icon>
        </div>
        <span class="textpres3--text">{{ preferences.music.text }}</span>
      </div>
    </v-flex>
    <v-flex xs12 mt-3>
      <div class="flex-text">
        <div class="box">
          <v-icon :color="preferences.talk.color" small class="mr-2">{{
            preferences.talk.icon
          }}</v-icon>
        </div>
        <span class="textpres3--text">{{ preferences.talk.text }}</span>
      </div>
    </v-flex>
  </div>
</template>

<script scoped>
export default {
  props: ["preferences"],
};
</script>

<style>
.box {
  width: 30px;
}
.flex-text {
  display: flex;
}
</style>
