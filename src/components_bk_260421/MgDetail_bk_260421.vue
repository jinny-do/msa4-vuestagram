<script setup>
import axios from "axios";
import { onBeforeMount, ref } from "vue";

const board = ref({});

onBeforeMount(async () => {
  try {
    const res = await axios.get("/data/board.json");

    board.value = res.data;
  } catch (err) {
    console.log(err);
  }
});
</script>

<template>
  <div class="container">
    <div
      class="img"
      style="background-image: url(&quot;/dev/osoi.jpg&quot;)"
    ></div>
    <span class="author">작성자 : 둘둘</span>
    <span class="content">내용내용내용</span>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  padding: 20px 5px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: space-between;
}

.img {
  padding-top: 60%;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.content {
  font-weight: 900;
  font-size: 20px;
}
</style>
