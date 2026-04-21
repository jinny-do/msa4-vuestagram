<script setup>
import axios from "axios";
import { onBeforeMount, ref } from "vue";

const boardList = ref([]);

onBeforeMount(getBoardList);

async function getBoardList() {
  try {
    const res = await axios.get("/data/boards.json");
    console.log(res);
    boardList.value.push(...res.data);
  } catch (err) {
    console.log(err);
  }
}

const props = defineProps({
  componentNameMgDetail: String,
});
const emit = defineEmits(["changeComponent"]);
</script>

<template>
  <div class="container">
    <div
      class="card"
      v-for="item in boardList"
      :key="item.id"
      :style="{ backgroundImage: `url('${item.img}')` }"
      @click="emit('changeComponent', props.componentNameMgDetail)"
    ></div>
  </div>
  <button type="button" class="btn btn-gray btn-big" @click="getBoardList">
    Show more posts from Kanna_kamui
  </button>
</template>

<style scoped>
.container {
  width: 100%; /*강제로 지정*/
  padding: 20px 5px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

.card {
  padding-top: 100%;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  border-radius: 15px;
}
</style>
