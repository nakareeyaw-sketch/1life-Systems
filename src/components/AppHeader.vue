<template>
  <header class="header">
    <div class="flex items-center gap-4">
      <img :src="place" alt="place" class="img-place" />:
      <select class="selectplace" name="หน่วยบริการ" id="">
        <option value="1">หน่วยบริการ A</option>
      </select>
    </div>

    <div class="profile-section">
      <i class="bi bi-bell-fill"></i>

      <i class="bi bi-person-circle"></i>

      <div class="profile-info">
        <div class="text-info">
          <div class="name">นายพัธรนัส จิตภักดี</div>
          <div class="position">เจ้าหน้าที่รังสี</div>
        </div>

        <i class="bi bi-chevron-down"></i>
      </div>
    </div>
  </header>
</template>
<style>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
}

.profile-section {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #20409c;
}
.bi-person-circle {
  font-size: 1.5rem;
  color: #20409c;
  padding: 10px;
}
.selectplace {
  width: 260;
  height: 40;
  justify-content: space-between;
  padding-top: 8px;
  padding-right: 16px;
  padding-bottom: 8px;
  padding-left: 16px;
  border-radius: 32px;
  border-width: 1px;
  border-color: #e6e6e6;
  font-family: Sarabun;
  font-weight: 400;
  font-style: Regular;
  font-size: 16px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  vertical-align: middle;
  color: black;
}
.img-place {
  width: 32px;
  height: 32px;
  margin-right: 20px;
}
.position {
  font-family: Sarabun;
  font-weight: 400;
  font-style: Regular;
  font-size: 12px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  text-align: left;
  vertical-align: middle;
  color: #636363;
}
.name {
  font-family: Sarabun;
  font-weight: 600;
  font-style: SemiBold;
  font-size: 14px;
  leading-trim: NONE;
  line-height: 140%;
  letter-spacing: 0%;
  text-align: right;
  vertical-align: middle;
  color: #20409c;
}
.profile-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.text-info {
  display: flex;
  flex-direction: column;
}

.bi-chevron-down {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #20409c;
}
</style>
<script setup>
import { h } from "vue";

defineProps({
  title: String,
});
import place from "../assets/image/place.png";
</script>
