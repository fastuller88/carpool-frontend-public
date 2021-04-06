<template>
  <v-flex xs12>
    <v-card class="raduis">
      <div class="FB-Loading-Card">
        <div></div>
        <div></div>
        <div></div>
        <!-- <div></div> -->
      </div>
    </v-card>
  </v-flex>
</template>
<script>
</script>
<style scoped>
.raduis {
  border-radius: 16px;
}

.FB-Loading-Card {

  height: 100px;
  width: 100%;
  padding: 12px;
}

/* FB Loading - First Row */
.FB-Loading-Card>div>div:nth-child(2),
/* FB Loading - Second Row */
.FB-Loading-Card>div>div:nth-child(3),
/* FB Loading - Third Row */
.FB-Loading-Card>div:nth-child(2),
/* FB Loading - Fourth Row */
.FB-Loading-Card>div:nth-child(3),
/* FB Loading - Fifth Row */
.FB-Loading-Card>div:nth-child(4) {
  position: relative;
  background-color: #CCC;
  height: 6px;
  animation-name: shine;
  animation-duration: 8s;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}

@keyframes shine {
  from {
    transition: none;
  }

  to {
    background-color: #f6f7f8;
    transition: all 0.3s ease-out;
  }
}



/* FB Loading - Third Row */
.FB-Loading-Card>div:nth-child(2) {
  left: 0px;
  top: 0px;
  border-radius: 16px;
  height: 30px;
  width: 80%;
}

/* FB Loading - Fourth Row */
.FB-Loading-Card>div:nth-child(3) {
  left: 0px;
  top: 15px;
  border-radius: 16px;
  height: 30px;
  width: 90%;
}

/* FB Loading - Fifth Row */
.FB-Loading-Card>div:nth-child(4) {
  left: 0px;
  top: 30px;
  border-radius: 16px;
  height: 30px;
  width: 50%;
}

</style>
